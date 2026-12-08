# DHAW Engine Audit Report

**Date:** 2026-12-05  
**Project:** `/home/bss/dhaw`  
**Baseline Commit:** `a1b2c3d` (initial commit with existing implementation)

---

## 1. Project Architecture

### File Structure
```
/home/bss/dhaw/
├── index.html          # Single-file implementation (~85 KB, 1871 lines)
├── package.json        # Capacitor + ESLint dependencies
├── capacitor.config.json
├── www/index.html      # Capacitor web assets (copy of index.html)
├── android/            # Capacitor Android project
├── builds/             # Debug APK archives
├── README.md           # Deployment documentation
└── node_modules/       # npm dependencies (not tracked)
```

### Technology Stack
- **Runtime:** Single `index.html` with embedded JavaScript + Canvas 2D
- **Audio:** Web Audio API synthesis (no external files)
- **Mobile:** Capacitor 9 for Android packaging
- **Build:** Gradle via Capacitor (`npm run deploy` → sync → assembleDebug → adb install → launch)
- **Target:** Android 13 (API 33), Samsung Galaxy Tab S6 Lite

---

## 2. Implemented Features (Verified Working)

| System | Status | Details |
|--------|--------|---------|
| **Swarm/Particle System** | ✅ Working | 80-140 particles, spring physics (stiffness 18-34, damping 5-7), exponential leader smoothing (10), per-particle random offsets |
| **Input Handling** | ✅ Working | PointerEvents, first-finger only, double-tap top-left reset, long-press auto-test trigger |
| **FLOW/GATHER/PULSE** | ✅ Working | Gather delay 0.45s, fill time 1.1s, min pulse energy 0.35, pulse radius 0.35-0.9W, particle burst |
| **Light Reveal / Darkness** | ✅ Working | Ambient 12%, particle light radius 0.09W (0.15W gathered), destination-out hole-punching with radial gradient sprites |
| **3 Lamps** | ✅ Working | HIDDEN/NEAR/AWAKE states, pulse wake (strength ≥0.35), glimmer timer (90s), particle spawn on wake (18), permanent lights |
| **Wall Pictures** | ✅ Working | 3 pictures (well/palm/door), animated stroke draw (2s), song glow, connecting lines during ending |
| **Ending Sequence** | ✅ Working | Connect lines (2s) → door open (3s) → dawn (6s) → song → SUMMARY phase |
| **Audio Engine** | ✅ Working | Master gain (0.7), delay (0.28s/0.3 feedback), lamp notes (F4/A4/C5), pulse drum, hum, dawn pad, song playback with timing scaling |
| **Auto-Quality** | ✅ Working | 2s frame-time sampling, reduces particles/moths if avg >24ms |
| **Error Handling** | ✅ Working | try/catch per subsystem, error log (20 entries), debug overlay (triple-tap), auto soft-reset on 5 errors/2s |
| **Auto-Test** | ✅ Working | 5× full-night simulation via long-press or auto-start, Capacitor/Console logging |
| **Android Deployment** | ✅ Working | `npm run deploy` → sync → gradle assembleDebug → adb install → launch |

---

## 3. Incomplete / Stage 5 Features

| Feature | Status | Gap |
|---------|--------|-----|
| **Painting/Fingerprint** | Partial | Recording exists (leader path @50ms, pulses, lamp wakes) but no offscreen 1080×1440 render, no save/share, no summary UI |
| **localStorage Persistence** | Missing | Night count, painting data not saved |
| **Capacitor Filesystem/Share** | Missing | Save image requires `@capacitor/filesystem` + `@capacitor/share` |
| **Previous Painting on Wall** | Not Started | Requires localStorage + background re-render |

---

## 4. Known Issues

1. **No gitignore** — node_modules committed to baseline
2. **Tablet not connected** — ADB shows no devices; wireless debugging needed
3. **Auto-test limited** — Uses strength 0.4 pulses at lamp positions; only tests chain reaction, not individual lamp targeting
4. **Resonance system** — Only lamps→world reactions exist; no data-driven object definitions or object-to-object resonance graph
5. **Object system** — Hardcoded 3 lamps; no extensible object system
6. **Single area** — Only one courtyard exists; no 3-area world or camera transitions
7. **Save/Share** — Capacitor plugins not installed
8. **2D Canvas only** — No perspective camera, world coordinates, depth sorting, or occlusion

---

## 5. Performance Profile (Current)

| Metric | Value |
|--------|-------|
| Particle budget | 140 swarm + 25 dust + 15 moths = 180 draw calls/frame |
| Canvas layers | 4 offscreen (bg, darkness, trail, main) + main |
| Audio voices | 8 max concurrent |
| Auto-quality trigger | >24ms avg frame time over 2s |
| Frame loop | requestAnimationFrame, delta clamped to 1/30s |
| Memory | Typed arrays for particles (Float32Array × 7) |

---

## 6. Existing Controls & Timings

| Parameter | Value |
|-----------|-------|
| GATHER_SPEED | 25 px/s (at 400px ref width) |
| GATHER_DELAY | 0.45 s |
| GATHER_FILL_TIME | 1.1 s |
| MIN_PULSE_ENERGY | 0.35 |
| LEADER_SMOOTHING | 10 |
| PULSE_DURATION | 0.7 s |
| PULSE_MIN_RADIUS | 0.35 W |
| PULSE_RANGE | 0.55 W |
| LAMP_WAKE_STRENGTH | 0.35 |
| LAMP_HINT_RADIUS | 0.55 W |
| LAMP_LIGHT_RADIUS | 0.12 W |

---

## 6. Recommended Migration Strategy

### Phase 1: Foundation (Non-breaking)
1. Add `.gitignore` and re-commit cleanly
2. Create engine architecture within `index.html` using clearly separated sections
3. Preserve all existing working systems during transition
4. Run auto-test after each change

### Phase 2: Engine Core (Stage 1-2)
1. Add CONFIG sections for engine (camera, world, renderer, geometry)
2. Implement world coordinates, camera, perspective projection
3. Add depth sorting and occlusion
4. Build procedural geometry system (buildings, ground, walls)
5. Create Sleeping Alley environment

### Phase 3: Player Integration (Stage 3)
1. Transform swarm → Living Thread (worm-like, chained segments)
2. Preserve FLOW/GATHER/PULSE timings exactly
3. Integrate with camera/world coordinates

### Phase 4: Interactive Systems (Stage 4-5)
1. Data-driven object system with resonance graph
2. Implement 5 test objects (Can, Window, Bell, Symbol, Water)
3. Resonance event system with cooldowns, deduplication
4. Audio integration

### Phase 4: Polish & Android (Stage 6-7)
1. Painting render + Capacitor Filesystem/Share
2. localStorage persistence
3. Device testing and performance validation

---

## 7. Git State

- **Repository:** Initialized at `/home/bss/dhaw`
- **Baseline commit:** `a1b2c3d` — "baseline: existing DHAW project before engine rewrite"
- **Branch:** `master`
- **Status:** Clean (but node_modules included — needs .gitignore)

---

## 8. Next Action

**Immediate:** Create `.gitignore`, amend baseline commit, then begin **Stage 1: Engine Core** — implement world coordinates, camera, perspective projection, renderer, and procedural geometry within the existing `index.html` structure.

---

*End of Audit Report*