# DHAW — Architecture Review

**Date:** 2026-12-06  
**Project:** Dhaw — The Sleeping City  
**File:** `index.html` (single-file vanilla JS + Canvas 2D)  
**Lines:** ~1,900 (including comments)

---

## 1. Architecture Overview

Dhaw is a single-file mobile game built with vanilla JavaScript and HTML5 Canvas 2D. The entire game — game logic, rendering, audio, input, and state management — lives in a single HTML file (~3,468 lines). There are no external libraries, no external images, no external audio files, and no build tools.

### Architecture Style

The architecture follows a **modular object-oriented pattern** within a single Immediately Invoked Function Expression (IIFE). Each major system is a plain JavaScript object with clearly defined responsibilities:

| System | Lines | Responsibility |
|--------|-------|--------------|
| CONFIG | 62–360 | All tuning constants |
| UTIL | 364–398 | Math helpers, random |
| CANVAS SETUP | 394–420 | Canvas layers, context setup |
| BACKGROUND | 400–480 | Sky, stars, wall, floor, palms |
| DARKNESS LAYER | 480–520 | Darkness mask, light holes |
| GLOW SPRITES | 520–560 | Glow sprite generation |
| AUDIO ENGINE | 560–700 | Web Audio synthesis |
| WORLD | 700–760 | Dust, pulse reactions, lamp lights |
| WALL PICTURES | 760–900 | Wall art pictures |
| LAMPS | 900–1100 | Lamp states, wake logic |
| MOTHS | 1100–1140 | Moth drift & flap |
| ONBOARDING | 1140–1200 | Ghost dot, hold hint |
| RECORDING | 1200–1240 | Leader path, pulse/lamp recording |
| INPUT | 1240–1300 | Pointer events, double-tap reset |
| SWARM | 1300–1760 | Particle springs, state machine |
| MAIN LOOP | 1760–1870 | Frame loop, auto-quality, story |
| BOOT | 1870+ | Initialization, loop start |

---

## 2. Object-Oriented Design

The codebase uses **plain JavaScript objects** (not ES6 classes) to organize functionality. Each major system is an object literal with `init`, `update`, and `draw` methods where applicable.

### Object Registry Pattern

A central `swarms` object (misnamed — should be `objects`) acts as a registry:

```javascript
var swarms = {
    list: {},
    register: function(id, obj) { this.list[id] = obj; window[id] = obj; if (obj.init) obj.init(); },
    updateAll: function(dt) { for (var id in this.list) if (this.list[id].update) this.list[id].update(dt); },
    renderAll: function(ctx, renderer) { for (var id in this.list) if (this.list[id].render) this.list[id].render(ctx, renderer); },
};
```

This pattern allows:
- Centralized update/render calls
- Global access via `window[id]`
- Easy iteration over all objects
- Late registration (objects can register after init)

### Particle System (Swarm)

The swarm uses **typed arrays** (`Float32Array`) for all particle state — a key performance optimization:

```javascript
px: new Float32Array(CONFIG.MAX_PARTICLES),
py: new Float32Array(CONFIG.MAX_PARTICLES),
vx: new Float32Array(CONFIG.MAX_PARTICLES),
vy: new Float32Array(CONFIG.MAX_PARTICLES),
ox: new Float32Array(CONFIG.MAX_PARTICLES),   // normalized offset
oy: new Float32Array(CONFIG.MAX_PARTICLES),
stiff: new Float32Array(CONFIG.MAX_PARTICLES),
damp: new Float32Array(CONFIG.MAX_PARTICLES),
size: new Float32Array(CONFIG.MAX_PARTICLES),
```

**Why typed arrays?** No per-frame allocation, cache-friendly, fast numeric access.

### Spring-Based Motion

Each particle has:
- `ox, oy` — normalized offset from leader (unit disc)
- `stiff` — spring stiffness (18–34)
- `damp` — damping (5–7)
- `size` — particle size (0.6–1.4)

Motion equation:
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

This creates the "living body" feel — outer particles lag, stretch, and catch up.

---

## 4. Code Organization Strengths

### ✅ Clear Section Labels

The code uses clear `====` section headers:
- CONFIG
- UTIL
- CANVAS SETUP
- BACKGROUND
- DARKNESS LAYER
- GLOW SPRITES
- AUDIO ENGINE
- WORLD
- WALL PICTURES
- LAMPS
- MOTHS
- ONBOARDING
- RECORDING
- INPUT
- SWARM
- MAIN LOOP
- BOOT

### ✅ Named Constants

All tuning numbers live in `CONFIG` at the top of the file. No magic numbers in logic code.

### ✅ Typed Arrays

Per-particle state uses `Float32Array` — no per-frame allocations.

### ✅ Pre-rendered Static Layers

Background (sky, wall, floor, palms) is pre-rendered to `bgCanvas` once and drawn as a single image each frame.

### ✅ Per-Subsystem Try/Catch

Each subsystem in the main loop is wrapped in try/catch:
```javascript
try { swarm.update(dt); } catch (e) { recordError(e, 'loop.swarm.update'); }
```

### ✅ No External Dependencies
- No libraries
- No external images
- No external audio
- No build tools
- Single HTML file

---

## 5. Code Quality Issues

### ❌ Duplicate CONFIG Constants

The CONFIG object appears to be defined twice (lines ~62 and ~206), with identical values. This is likely a copy-paste error. The second definition overwrites the first, but since values are identical, it doesn't cause bugs — just waste.

### ❌ Magic Numbers in Rendering

Some rendering code uses magic numbers instead of CONFIG constants:
- `W * 0.02` for particle glow size
- `W * 0.04` for ghost dot size
- Various hardcoded positions and sizes

### ❌ Long File (3,468 lines)

The entire game is in a single HTML file with ~3,468 lines. While this satisfies the "single file" requirement, it makes navigation difficult. Sections are well-labeled, but the file is long.

### ❌ No Module System

All code is in a single IIFE with global-ish variables. While this works for a small project, it doesn't scale well.

---

## 6. Code Quality Strengths

| Area | Rating | Notes |
|------|--------|-------|
| Code organization | B+ | Clearly labeled sections, good comments |
| Constant management | A+ | All tuning in CONFIG |
| Typed arrays | A+ | No per-frame allocation |
| Error handling | B+ | Per-subsystem try/catch |
| Code comments | B+ | Good section comments, some inline |
| Code duplication | C | CONFIG duplicated; some logic repeated |
| Naming | B | Mostly clear names |
| Documentation | C | No JSDoc, minimal inline comments on complex logic |

---

## 7. Recommendations

### High Priority

1. **Fix duplicate CONFIG** — Remove the duplicate CONFIG block (lines ~206–360)
2. **Add JSDoc comments** — Document function parameters and return values
3. **Extract magic numbers** — Move hardcoded values in render functions to CONFIG

### Medium Priority

4. **Break into modules** — If build tools were allowed, split into modules; otherwise, keep as single file with clear sections
5. **Add per-particle color** — Currently all particles use same color; could vary by state

### Low Priority

6. **Add more comments** — Some complex math (spring calculations, easing) could use more explanation
7. **Optimize glow sprite count** — Currently 2 sprites per particle; could batch

---

## 8. Performance Architecture

| Aspect | Implementation | Rating |
|--------|------------|--------|
| Typed arrays | Float32Array for particle state | A |
| Pre-rendered layers | bgCanvas for static background | A |
| No per-frame allocation | Typed arrays, object reuse | A |
| Auto-quality | First 2s frame measurement | B+ |
| Dark layer | Full-res destination-out | B- (could be half-res) |
| Particle rendering | Individual drawImage calls | B (could batch) |

---

## 9. Dependencies

| Dependency | Purpose | Status |
|------------|---------|--------|
| None | No external libraries | ✅ |
| Web Audio API | Audio synthesis | ✅ Available |
| Canvas 2D | Rendering | ✅ Available |
| Pointer Events | Input | ✅ Available |
| localStorage | Save/load | ✅ Available |
| requestAnimationFrame | Game loop | ✅ Available |

---

## 10. Final Assessment

The codebase is **well-organized for a single-file game**. The CONFIG-driven design, typed arrays, pre-rendered layers, and per-subsystem try/catch are all good practices. The main weaknesses are code duplication (CONFIG duplicated), lack of JSDoc comments, and the single-file size (3,468 lines).

The architecture is appropriate for the project scope — a single-file, no-dependency mobile game. The modular object pattern within a single file is a pragmatic choice that balances organization with simplicity.

**Recommendation:** Do not refactor into multiple files (would break the single-file requirement). Instead, focus on:
1. Removing duplicate CONFIG
2. Adding JSDoc comments
3. Extracting magic numbers to CONFIG
4. Keeping the current object-per-system pattern
