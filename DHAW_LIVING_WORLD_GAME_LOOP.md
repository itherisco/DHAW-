# DHAW — Game Loop Architecture

**File:** `index.html` — Sections: SWARM (line ~1300), WORLD (line ~700), RECORDING (line ~1200), MAIN LOOP (line ~1760)

---

## 1. Main Loop Architecture

The game uses a single `requestAnimationFrame` loop that runs every frame (~16.67ms at 60 FPS). Each frame executes subsystems in a fixed order to ensure deterministic behavior.

### 5.1 Loop Structure

```
requestAnimationFrame(loop)   ← schedule NEXT frame FIRST
if paused: return
dt = clamp((now - lastTime) / 1000, 0, MAX_DT)   // clamp to 1/30s
autoQualityCheck()                                    // first 2 seconds only
swarm.update(dt)                                      // particle springs, state, pulse age
world.update(dt)                                      // dust, pulse reactions
lamps.update(dt)                                      // lamp states, gather, hum
wallPictures.update(dt, phase)                        // picture draw progress
updateMoths(dt)                                       // moth orbit
onboarding.update(dt)                                 // ghost dot, hints
playSong() if ENDING && !played                       // song playback
swarm.draw(dt)                                        // render bg → darkness → trail → particles
```

### 5.2 Why `requestAnimationFrame` First?

The `requestAnimationFrame(loop)` call is made **at the top** of the loop function, before any work. This ensures:
- The next frame is always scheduled, even if the current frame throws
- Frame timing remains consistent
- No frame is ever skipped due to an error in the previous frame

### 5.3 Delta Time Clamping

```javascript
var dt = Math.min(rawDt, CONFIG.MAX_DT);  // MAX_DT = 1/30 ≈ 0.033s
if (dt <= 0) dt = 0.001;
```

This prevents large time jumps (e.g., when tab regains focus) from causing physics explosions.

---

## 6. Swarm Update Loop

The swarm update is the most computationally expensive part of the loop. It runs every frame and handles:

### 6.1 State Machine (FLOW ↔ GATHER)

```
if input.down:
    if state === GATHER:
        if speed ≥ stillSpeed:  → FLOW (stop gathering)
    else:
        if speed < stillSpeed:
            gatherTimer += dt
            if gatherTimer ≥ GATHER_DELAY (0.45s):
                state = GATHER; energy = 0
        else: gatherTimer = 0
else:
    gatherTimer = 0
```

### 6.2 Leader Smoothing

When finger is down, the leader follows the finger with exponential smoothing:

```
k = 1 - exp(-dt * LEADER_SMOOTHING)   // LEADER_SMOOTHING = 10
leaderX += (targetX - leaderX) * k
leaderY += (targetY - leaderY) * k
```

When idle (no finger), offsets rotate slowly for idle orbit:

```
ang = IDLE_ORBIT_SPEED * dt           // 0.35 rad/s
ox' = ox * cos(ang) - oy * sin(ang)
oy' = ox * sin(ang) + oy * cos(ang)
```

### 6.3 Springs (Per-Particle)

Each particle has its own stiffness (18–34) and damping (5–7):

```
tx = leaderX + ox[i] * spread
ty = leaderY + oy[i] * spread
ax = stiff[i] * (tx - px[i]) - damp[i] * vx[i]
ay = stiff[i] * (ty - py[i]) - damp[i] * vy[i]
vx[i] += ax * dt
vy[i] += ay * dt
px[i] += vx[i] * dt
py[i] += vy[i] * dt
```

### 6.4 Pulses

On finger lift during GATHER with energy ≥ MIN_PULSE_ENERGY:
- Add pulse object {x, y, strength, age}
- Kick particles outward from leader:
  `vx[i] += (dx / d) * burst * falloff`
- Particles spring back via springs

---

## 6. Main Loop Order (Critical)

The order of `swarm.update()` vs `world.update()` vs `lamps.update()` matters for correct state propagation:

| Order | System | Reason |
|-------|--------|--------|
| 1 | swarm.update() | Leader/target positions updated first |
| 2 | world.update() | Dust/pulse reactions use swarm position |
| 3 | lamps.update() | Lamps need swarm position for hum |
| 4 | wallPictures.update() | Wall pictures may react to lamps |
| 5 | updateMoths() | Moths react to pulse reactions |
| 6 | onboarding.update() | Hints based on swarm state |
| 7 | playSong() | Ending song playback |
| 8 | swarm.draw() | Render everything |

---

## 6. Auto-Quality System

Runs only during first 2 seconds of play:

```javascript
perfTime += Math.min(rawDt, 0.1);
perfFrames++;
if (perfTime >= 2) {
    var avg = perfTime / perfFrames;
    if (avg > 0.024) {  // >24ms average
        swarm.active = Math.max(24, Math.floor(swarm.active * 0.7));  // -30%
        CONFIG.DARKNESS_HALF_RES = true;  // Half-res darkness
        moths.length = Math.floor(moths.length * 0.7);  // Reduce moths
    }
    qualityDone = true;
}
```

This runs once during the first 2 seconds of play. If average frame time exceeds 24ms:
- Reduce active particles by 30%
- Enable half-resolution darkness layer
- Remove 30% of moths

---

## 6. Render Pipeline

The draw order in `swarm.draw()`:

1. **Background** — `ctx.drawImage(bgCanvas, 0, 0, W, H)` — Static sky/wall/floor/palms
2. **Darkness layer** — `ctx.drawImage(darknessCanvas, 0, 0, W, H)` — Punches holes for lights
3. **Pulse reactions** — Pulse rings
4. **Wall pictures** — Animated stroke drawings
5. **Lamps** — Lamp glows and flares
6. **Trail canvas fade** — destination-out fill
7. **Particles into trail** — trailCtx with additive blending
8. **Composite trail** — `ctx.drawImage(trailCanvas, ...)`
9. **Live particles** — Bright glow particles
10. **Moths** — Moth sprites
11. **Dust motes** — Small dust particles
12. **Gather ring** — If in GATHER state
13. **Pulse rings** — Expanding pulse rings
14. **Flash** — Full-screen flash on pulse
15. **Onboarding hints** — Ghost dot, hold ring
16. **Ending visuals** — Dawn, song visuals

---

## 6. Performance Budget

| Component | Budget | Notes |
|-----------|--------|-------|
| Particles | 80–140 | Typed arrays, no per-frame alloc |
| Moths | 15 max | Simple shapes |
| Dust motes | 25 | Tiny circles |
| Background layers | 4 canvases | Pre-rendered once |
| Pulses | Max 4 rings | Expanding circles |
| Lamps | 3 max | Soft glows |
| Trail particles | Same as swarm | Trailing glow |

**Target:** 60 FPS on modern phones, stable 30 FPS on older devices.

**Auto-quality threshold:** If average frame time > 24ms during first 2 seconds:
- Reduce particles by ~30%
- Render darkness layer at half resolution
- Remove ~30% of moths

---

# PART 3 — Key Files and Sections

| File | Sections | Purpose |
|------|----------|---------|
| `index.html` | Lines 1–3468 | Entire game: HTML, CSS, all JS |
| `CONFIG` | Lines 62–360 | All tuning constants |
| `UTIL` | Lines 364–398 | Math helpers |
| `Canvas Setup` | 394–420 | Canvas layers |
| `Background` | 400–480 | Sky, wall, floor, palms |
| `Darkness Layer` | 480–520 | Darkness mask, hole-punching |
| `Glow Sprites` | 520–560 | Glow sprite generation |
| `Audio Engine` | 560–700 | Web Audio synthesis |
| `World` | 700–760 | Dust, pulse reactions, lamp lights |
| `Wall Pictures` | 760–900 | Wall art pictures |
| `Lamps` | 900–1100 | Lamp states, wake logic |
| `Moths` | 1100–1140 | Moth drift & flap |
| `Onboarding` | 1140–1200 | Ghost dot, hold hint |
| `Recording` | 1200–1240 | Leader path, pulse/lamp recording |
| `Input` | 1240–1300 | Pointer events, double-tap reset |
| `Swarm` | 1300–1760 | Particle springs, state machine |
| `Main Loop` | 1760–1870 | Frame loop, auto-quality, story |
| `Boot` | 1870+ | Initialization, loop start |

---

# PART 6 — Code Style Guidelines

1. **No external libraries** — Vanilla JS + Canvas 2D only
2. **No per-frame allocations** — Typed arrays for particle state
3. **Pre-render static layers** — Sky, wall, floor, palms drawn once to offscreen canvas
4. **Layout in fractions of W/H** — Never hard-coded pixels
5. **Typed arrays** — Float32Array for particle state
6. **Per-subsystem try/catch** — Each subsystem wrapped in try/catch in main loop
7. **Clear section labels** — CONFIG, UTIL, INPUT, AUDIO, SWARM, WORLD, LAMPS, MOTHS, STORY, PAINTING, UI, MAIN LOOP
8. **Comment for beginners** — Explain what each section does
