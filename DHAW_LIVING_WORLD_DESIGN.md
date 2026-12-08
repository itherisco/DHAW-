# Dhaw — Living World Design

**Document:** `DHAW_LIVING_WORLD_DESIGN.md`  
**Purpose:** Define how the swarm, world objects, environment, and player experience work together as a cohesive living system.  
**Project:** Dhaw — The Sleeping City  
**File:** `index.html` (single-file vanilla JS + Canvas 2D)

---

## 1. Design Philosophy

Dhaw is not a game with levels, scores, or objectives. It is an **ambient experience** — a quiet night in a courtyard where the player controls a swarm of glowing lights (the wanderer) and observes how the world reacts.

The world is not just a backdrop; it is a participant. Every object has its own state, mood, and memory. The player does not "win" — they witness and participate.

---

## 2. The Swarm (Wanderer)

### 2.1 Concept
The player controls a swarm of glowing lights — the last spark of an oasis courtyard's old lamps. The swarm moves as a single living body: the leader follows the finger, and each particle springs toward its target with independent stiffness and damping. This creates a "living body" feel where outer particles lag, stretch, and catch up.

### 2.2 States

| State | Visual | Behavior |
|-------|--------|----------|
| **FLOW** | Warm turquoise glow, particles spread | Finger follows finger; particles stretch based on drag speed |
| **GATHER** | Warm white glow, particles contract | Finger holds still; swarm contracts, brightens, breathes; energy fills |
| **PULSE** | Expanding ring, warm glow | Finger lifts after gathering; ring expands; particles burst outward then spring back |

### 2.3 Particle Behavior
Each particle has:
- Random offset around leader
- Random spring stiffness (18–34)
- Random damping (5–7)
- Random size (0.6–1.4)

Particles spring toward their target with individual stiffness/damping, creating the "living body" stretch effect.

---

## 3. World Objects

### 3.1 Metal Can
- **Visual:** Small metallic can lying on its side
- **State:** Hidden → Near → Awake
- **React:** Gently vibrates when player near; releases tiny ring on pulse; scatters slightly
- **Sound:** Metallic ting

### 3.2 Window
- **Visual:** Window frame on building wall, dark by default
- **State:** Hidden → Near → Awake (glows warm)
- **React:** Glows brighter when player near; pulses brighter on pulse; releases soft glow on pulse

### 3.3 Bell
- **Visual:** Small hanging bell
- **State:** Hidden → Near → Awake
- **React:** Sways gently; rings on pulse; longer sustain on strong pulse

### 3.4 Hidden Wall Symbol
- **Visual:** Geometric relief pattern on wall, almost invisible until lit
- **State:** Hidden → Near → Awake (glows with pattern)
- **React:** Faintly glows when near; flares on pulse; releases temporary glow on wall

### 5. Water Channel
- **Visual:** Thin turquoise line running through courtyard
- **Behavior:** Faintly reflects light; ripples when swarm passes nearby; glows softly when pulse passes over
- **Interaction:** Swarm passing over creates ripples; pulse creates larger ring reflection

---

## 6. Stage 3 Additions

### 6.1 Moths
- Small drifting moths with wing-flap animation
- Visible only inside light
- Scatter away from pulse center, slowly drift back
- Pure toy effect, cheap to render

### 6.2 Night Blooms
- Small flower buds clustered around courtyard
- Pulse opens petals; plays soft chime from SCALE notes
- Sends tiny ring that wakes neighbors after short delay (chain reaction)
- Opened blooms stay softly lit, close after ~20 seconds
- Each bloom releases 2–3 sparks

### 6.3 Wall Plants
- Plants growing on courtyard walls
- Subtle sway; react to nearby light
- Reveal hidden details when lit

### 6.4 Environmental Memory
- Records pulses, lamp wakes, lamp notes
- Fades over time (~120 seconds)
- Affects how brightly lamps glow; influences song playback

---

## 7. Stage 4: Ending & Dawn

### 7.1 Ending Sequence (12 seconds total)
1. **Lines connect lamps** (2 seconds): Thin glowing lines connect all three awake lamps
2. **Door opens** (3 seconds): Door picture brightens; halves slide apart revealing warm light
3. **Dawn begins** (6 seconds): Sky transitions indigo → deep blue → dawn peach; stars fade; walls warm
4. **Song plays**: Recorded lamp notes replay in wake order, scaled to fit time limits
5. **Summary phase:** Painting appears; Save image / Play again buttons

### 7.2 Dawn Pad
- Low drone (87 Hz, F2) mixed with filtered noise breath
- Fades in over 4 seconds when dawn begins
- Fades out gently by end of song

---

## 8. Wall Pictures (Wall Art)

Each lamp wakes → draws picture on wall (animated stroke, 2 seconds):

| Lamp | Picture | Position | Elements |
|------|---------|----------|----------|
| Lamp 1 | Well | x = 0.2W | Ellipse rim, two posts, crossbeam, bucket line |
| Lamp 2 | Palm | x = 0.5W | Curved trunk, 5 fronds |
| Lamp 3 | Door Frame | x = 0.8W | Rectangle, rounded arch top |

Pictures fade in with animated stroke (warm white, soft glow); stay on wall permanently.

---

## 9. Color Palette

All colors defined in `CONFIG.PALETTE`. See `DHAW_CONFIG_GUIDE.md` for full palette table.

---

## 10. Input

- Pointer Events (pointerdown/move/up/cancel)
- First finger only; extra fingers ignored
- setPointerCapture for first pointer
- Start AudioContext on first pointerdown (iOS requirement)
- pause simulation & audio when document.hidden
- Double-tap top-left corner resets night (debug/testing)

---

# Part 4 — Performance

## Auto-Quality

Measure average frame time during first 2 seconds:
- If average frame time > 24 ms:
  - Reduce particle count by ~30%
  - Reduce moth count by ~30%
  - Darkness layer rendered at half resolution

This happens automatically once during the first 2 seconds of play.

---

## 6. Code Organization

| Section | Line Range | Contents |
|---------|-----------|----------|
| CONFIG | 62–360 | All tuning constants |
| UTIL | 364–398 | clamp, lerp, lerp, rand, clamp, clamp, clamp |
| CANVAS SETUP | 394–420 | canvas, ctx, trailCanvas, bgCanvas, darknessCanvas |
| BACKGROUND | 400–480 | Sky, stars, wall, floor, palms, dust |
| DARKNESS LAYER | 480–520 | Darkness sprites, updateDarknessLayer |
| GLOW SPRITES | 520–560 | makeGlowSprite, glowTurquoise, glowWarm |
| AUDIO ENGINE | 560–700 | Web Audio, master gain, delay, hum, dawn pad |
| WORLD | 700–760 | Dust, pulse reactions, lamp lights |
| WALL PICTURES | 760–900 | Well, palm, door pictures; connecting lines; door opening |
| LAMPS | 900–1100 | HIDDEN/NEAR/AWAKE states, wake logic, hum |
| MOTHS | 1100–1140 | Drifting moths, wing flap |
| ONBOARDING | 1140–1200 | Ghost dot, hold hint |
| RECORDING | 1200–1240 | Path sampling, pulse/lamp recording |
| INPUT | 1240–1300 | Pointer Events, double-tap reset |
| SWARM | 1300–1760 | Particle springs, state machine, pulse release |
| MAIN LOOP | 1760–1870 | Frame loop, auto-quality, state management |
| BOOT | 1870+ | Init, loop start |

---

# Part 5 — Performance Rules

- **No per-frame allocations:** Typed arrays for all particle state; objects allocated once
- **Pre-render static layers:** Sky, wall, floor, palms drawn once to offscreen canvas
- **Darkness layer:** Destination-out holes for particle lights; half-res optional
- **Auto-quality:** First 2 seconds measure average frame time; if >24ms, reduce particles by ~30%, remove moth trails, half-res darkness
- **Target:** 60 FPS modern phones; stable 30 FPS older phones
- **Typed arrays only:** Float32Array for particle state; no per-frame object creation

---

# Part 6 — Code Organization Summary

| Section | Lines | What It Does |
|---------|-------|--------------|
| CONFIG | 62–360 | All tuning constants |
| UTIL | 364–398 | Math helpers, random |
| CANVAS SETUP | 394–420 | Canvas layers setup |
| BACKGROUND | 400–480 | Sky, stars, wall, floor, palms |
| DARKNESS LAYER | 480–520 | Darkness mask, light holes |
| GLOW SPRITES | 520–560 | Glow sprite generation |
| AUDIO ENGINE | 560–700 | Web Audio synthesis |
| WORLD | 700–760 | Dust, pulse reactions, lamp lights |
| WALL PICTURES | 760–900 | Wall art pictures |
| LAMPS | 900–1100 | Lamp states, wake logic |
| MOTHS | 1100–1140 | Moth drift & flap |
| ONBOARDING | 1140–1200 | Ghost dot, hold hint |
| RECORDING | 1200–1240 | Leader path, pulse/wake recording |
| INPUT | 1240–1300 | Pointer events, double-tap reset |
| SWARM | 1300–1760 | Particle springs, state machine |
| MAIN LOOP | 1760–1870 | Frame loop, auto-quality, story |
| BOOT | 1870+ | Initialization, boot |
