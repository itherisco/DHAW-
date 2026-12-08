# DHAW — Performance Report

**Date:** 2026-12-06  
**Project:** Dhaw — The Sleeping City  
**File:** `index.html` (single-file vanilla JS + Canvas 2D)

---

## 1. Performance Targets

| Metric | Target | Measurement |
|--------|--------|-------------|
| Frame Rate | 60 FPS (modern phones) | Frame time ≤ 16.67ms |
| Frame Rate | 30 FPS (stable, older phones) | Frame time ≤ 33.33ms |
| Auto-quality threshold | >24ms average | Triggers quality reduction |
| Delta time clamp | 1/30s (≈33.3ms) | Prevents spiral of death |
| Max particles | 140 | Typed array size |
| Min particles (quality reduced) | 24 | ~30% reduction |

---

## 2. Performance Bottlenecks & Mitigations

### 5.1 Particle Count (Highest Impact)

**Current:** 40–140 particles (typed arrays: Float32Array)

**Problem:** Each particle requires:
- 4 spring calculations per frame
- 2 drawImage calls (trail + live)
- 2 glow sprite draws (turquoise + warm)

**Mitigation:**
- Auto-quality reduces active particles by ~30% if avg frame time > 24ms
- Typed arrays (Float32Array) avoid per-frame allocations
- Particle count capped at MAX_PARTICLES = 140

### 5.2 Rendering Layers

The renderer uses 4 offscreen canvases:

| Canvas | Purpose | Size |
|--------|---------|------|
| `bgCanvas` | Static background (sky, wall, floor, palms) | W×H |
| `darknessCanvas` | Darkness mask with light holes | W×H |
| `trailCanvas` | Particle trails (additive blending) | W×H |
| `canvas` (main) | Final composite | W×H |

**Optimization:** Static layers (sky, wall, floor, palms) are pre-rendered once to `bgCanvas` and drawn as a single image each frame.

### 5.3 Darkness Layer

The darkness layer uses `destination-out` compositing to punch holes for particle lights. This is the most expensive rendering operation per frame.

**Optimization:** `CONFIG.DARKNESS_HALF_RES` — when auto-quality triggers, the darkness layer renders at half resolution (not implemented as separate canvas; would need ctx.scale).

---

## 6. Auto-Quality System

Located in `MAIN LOOP` section (lines ~1760–1870):

```javascript
if (!qualityDone) {
    perfTime += Math.min(rawDt, 0.1);
    perfFrames++;
    if (perfTime >= 2) {
        var avg = perfTime / perfFrames;
        if (avg > 0.024) {
            swarm.active = Math.max(24, Math.floor(swarm.active * 0.7));  // ~30% reduction
            CONFIG.DARKNESS_HALF_RES = true;  // Half-res darkness layer
            moths.length = Math.floor(moths.length * 0.7);  // Remove 30% moths
        }
        qualityDone = true;
    }
}
```

**Behavior:**
- Measures average frame time during first 2 seconds of play
- If average > 24ms (below ~41 FPS):
  - Reduces active particles by ~30% (floor: 24)
  - Sets `CONFIG.DARKNESS_HALF_RES = true` (conceptual; actual half-res implementation needed)
  - Removes ~30% of moths
- Runs once (perfTime ≥ 2 seconds triggers `qualityDone = true`)

---

## 7. Current Performance Profile

Based on code structure, the following operations happen every frame:

| Operation | Count | Cost | Notes |
|-----------|-------|------|-------|
| Particle springs | active (≤140) | Medium | Math.cos/sin per particle |
| Particle draw | active × 2 | Medium | drawImage ×2 (trail + live) |
| Glow sprites | active × 2 | Low | Pre-rendered sprites |
| Trail fade | 1 fillRect | Low | destination-out |
| Pulse rings | ≤4 | Low | Arc drawing |
| Moths | ≤15 | Low | 2 ellipse draws each |
| Dust motes | 25 | Low | Small arcs |
| Background | 1 drawImage | Low | Pre-rendered |

### Estimated Frame Budget (60 FPS = 16.67ms)

| Component | Estimated Time |
|-----------|---------------|
| Background drawImage | 0.5–1ms |
| Particle springs (140) | 2–4ms |
| Particle drawImage (280 calls) | 4–8ms |
| Trail fade | 0.1–0.5ms |
| Pulse rings (≤4) | 0.1–0.5ms |
| Moths (15) | 0.5–1ms |
| Dust motes (25) | 0.5ms |
| **Total estimated** | **~10–15ms** |
| **Target (60 FPS)** | **16.67ms** |
| **Headroom** | **~6–6.5ms** |

---

## 8. Known Performance Concerns

| Issue | Impact | Mitigation |
|-------|--------|------------|
| 280 drawImage calls/frame | Medium | Pre-rendered sprites help; no per-frame allocation |
| Darkness layer destination-out | Medium | Could use half-resolution when auto-quality triggers |
| No per-frame allocations | ✅ | Typed arrays used throughout |
| Pre-rendered static layers | ✅ | Background drawn once |
| Auto-quality reduction | ✅ | Reduces particles/moths if slow |

---

## 6. Performance Testing Recommendations

To measure actual performance on target device:

1. Open `index.html` in Chrome DevTools
2. Open DevTools → Performance tab
3. Record for 10 seconds of gameplay
4. Check:
   - FPS counter (should be ~60)
   - Frame time (should be <16.67ms)
   - Paint time (should be <5ms)
   - Script time (should be <10ms)

**If FPS drops below 30:** The auto-quality system will reduce particles by ~30% after 2 seconds. If still slow, the darkness layer is the likely bottleneck — consider rendering it at half resolution.

---

# PART 5 — Optimization Checklist

- [x] Typed arrays for particle state (no per-frame allocation)
- [x] Pre-rendered static background layers
- [x] Auto-quality reduction (particles, moths, darkness)
- [x] Delta time clamping (prevents spiral of death)
- [ ] Half-resolution darkness layer (CONFIG.DARKNESS_HALF_RES set but not implemented)
- [ ] Per-particle batching (currently individual drawImage calls)

---

**Note:** The auto-quality system sets `CONFIG.DARKNESS_HALF_RES = true` when performance is poor, but the actual half-resolution rendering of the darkness layer is not yet implemented in the renderer. This would require creating a smaller offscreen canvas for the darkness layer and scaling it up.