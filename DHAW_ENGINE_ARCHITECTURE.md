# DHAW Engine Architecture

**Version:** 0.4.0-stage4  
**Date:** 2026-12-06  
**Project:** DHAW — The Sleeping City  
**Runtime:** Single `index.html`, Vanilla JS + Canvas 2D + Web Audio API

---

## 1. High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      index.html (Single File)               │
├─────────────────────────────────────────────────────────────┤
│  CONFIG (Constants)                                         │
├─────────────────────────────────────────────────────────────┤
│  UTIL (Math, RNG, Safety)                                   │
├─────────────────────────────────────────────────────────────┤
│  ENGINE CORE                                                │
│  ├── Engine (Game loop, timing, quality, error isolation)  │
│  ├── Camera (Perspective projection, world↔screen)         │
│  ├── Renderer (Canvas 2D, depth sorting, lighting)         │
│  └── Input (PointerEvents, screen→world)                   │
├─────────────────────────────────────────────────────────────┤
│  WORLD / GEOMETRY                                           │
│  ├── World (Buildings, ground, water, lights)              │
│  └── Procedural Geometry (Buildings, courtyard, passage)   │
├─────────────────────────────────────────────────────────────┤
│  PLAYER (Living Worm)                                       │
│  ├── 40 segments, spring physics                           │
│  └── FLOW / GATHER / PULSE states                          │
├─────────────────────────────────────────────────────────────┤
│  OBJECT SYSTEM (Registry + Resonance)                       │
│  ├── Objects (Can, Window, Bell, Symbol, Water)            │
│  ├── Stage 3: Moths, Blooms, Plants, Memory, Glyphs        │
│  ├── Stage 4: DiscoveryManager, EndingManager, etc.        │
│  └── Resonance (Event propagation, cooldowns, depth limit) │
├─────────────────────────────────────────────────────────────┤
│  AUDIO (Web Audio Synthesis)                                │
├─────────────────────────────────────────────────────────────┤
│  STAGE 4 SYSTEMS                                            │
│  ├── DiscoveryManager (3 profiles, profile calc)           │
│  ├── EndingManager (3 endings, transition/presentation)    │
│  ├── NightArtwork (1080×1440 offscreen canvas)             │
│  ├── SaveManager (localStorage, schema versioning)         │
│  ├── ShareManager (Capacitor native + web fallback)        │
│  └── NewNightManager (replay with variation)               │
├─────────────────────────────────────────────────────────────┤
│  GAME STATE (Phase machine: PLAYING→ENDING→SUMMARY)        │
├─────────────────────────────────────────────────────────────┤
│  DIAGNOSTICS (Error log, debug overlay, auto-recovery)     │
└─────────────────────────────────────────────────────────────┘
```

---

## 2. Core Systems Detail

### 2.1 Engine Core (`Engine`)
- **Game Loop:** `requestAnimationFrame` with fixed timestep clamp (`MAX_DT = 1/30`)
- **Timing:** Delta-time accumulation, frame-time sampling for auto-quality
- **Error Isolation:** Each subsystem wrapped in try/catch, errors logged not thrown
- **Auto-Quality:** 2s sampling, reduces particles/moths if avg frame > 24ms
- **Pause/Resume:** Handles `visibilitychange`, audio context resume

### 2.2 Camera (`Camera`)
- **Projection:** Perspective (`FOV=60°`, near=0.1, far=200)
- **View:** `lookAt` with smoothing (`CAMERA_SMOOTH=8`)
- **Follow:** Tracks worm head with height offset (2.5) and distance (8), look-ahead (3)
- **Conversion:** `worldToScreen`, `screenToRay`, `screenToGround`

### 2.3 Renderer (`Renderer`)
- **Pipeline:** Background → World Geometry (depth-sorted) → Lighting → Entities → UI
- **Depth Sorting:** Painter's algorithm (avg depth per polygon)
- **Lighting:** Worm-centered radial gradient + lamp lights (additive compositing)
- **Offscreen Buffers:** Background, light canvas (for performance)
- **Diagnostics Overlay:** FPS, frame time, entity counts, discovery profile

### 2.4 Player Worm (`Worm`)
- **Segments:** 40, spring-following with contraction on gather
- **States:** FLOW (follow finger), GATHER (hold still 0.45s, fill 1.1s), PULSE (release)
- **Physics:** Head follows finger with exponential smoothing, segments follow with spring
- **Pulse:** Expanding ring (radius 0.35-0.9W), particle burst, resonance emission

### 2.5 Resonance System (`Resonance`)
- **Event Graph:** Explicit `register(source, targets, condition)`
- **Safety:** Max depth 4, max 8 simultaneous, 0.5s cooldown, deduplication (0.1s window)
- **Cycle Prevention:** Depth tracking, cooldown per connection
- **Propagation:** Events carry `data` payload, processed in queue

### 2.6 Objects (`Objects` Registry)
- **Registry:** `register(id, obj)` → `Objects.list[id]`, `window[id] = obj`
- **Lifecycle:** `init()`, `update(dt)`, `render(ctx, renderer)`, `onResonance(event)`
- **Categories:** Stage 2 (5), Stage 3 (5), Stage 4 (6 managers)

---

## 3. Coordinate System

| Axis | Meaning | Range |
|------|---------|-------|
| X | Horizontal (left/right) | -15 to +15 |
| Y | Vertical (height) | 0 to 12 |
| Z | Depth (forward/back) | -30 to +60 |

**Screen:** Portrait, `W × H` CSS pixels, DPR capped at 2

---

## 4. Data Flow

```
Input (PointerEvents)
    ↓
Camera.screenToGround() → world X,Z
    ↓
Worm.setTarget() → targetPos
    ↓
Worm.update() → segments[0].pos (head)
    ↓
Camera.follow() → Camera.eye, target
    ↓
Renderer.renderWorld() → depth-sorted polygons
    ↓
Worm.render() + Objects.renderAll() → screen-space particles/objects
    ↓
Lighting pass (additive) → final frame
```

---

## 4. Stage 4 Data Flow (Extended)

```
Resonance Events (PULSE, etc.)
    ↓
DiscoveryManager.record() → profile update
    ↓
3 lamps awake → DiscoveryManager.getEnding() → EndingManager.startEnding()
    ↓
EndingManager.phase = TRANSITION → PRESENTATION → COMPLETE
    ↓
GameState.phase = SUMMARY
    ↓
NightArtwork.generate() → aggregates path, pulses, blooms, glyphs, objects
    ↓
SaveManager.saveNight() → localStorage (JSON + base64 PNG)
    ↓
SUMMARY phase → NightArtwork.render() + Share/Replay buttons
    ↓
ShareManager.shareArtwork() → Capacitor Share / Web fallback
    ↓
Play Again → NewNightManager.startNewNight() → reset + variation
```

---

## 5. Configuration (CONFIG)

All tuning centralized in `CONFIG` object at top of file. Key sections:

- **Engine:** `MAX_DT`, `DPR_CAP`, `TARGET_FPS`
- **Camera:** `FOV`, `NEAR/FAR`, `HEIGHT`, `DISTANCE`, `SMOOTH`
- **World:** `STREET_WIDTH`, `COURTYARD_*`, `PASSAGE_*`, `HIDDEN_CHAMBER_Z`
- **Worm:** `SEGMENTS`, `SEGMENT_LENGTH`, `SMOOTH`, `GATHER_*`, `PULSE_*`
- **Resonance:** `MAX_DEPTH`, `MAX_SIMULTANEOUS`, `COOLDOWN`
- **Stage 3:** `MOTH_*`, `BLOOM_*`, `PLANT_*`, `MEMORY_*`, `CHAMBER_GLYPH_COUNT`
- **Stage 4:** `DISCOVERY_*`, `ENDING_*`, `ARTWORK_*`, `SAVE_*`, `SHARE_*`, `NEW_NIGHT_*`
- **Palette:** 25+ named colors

---

## 6. Android Integration (Capacitor)

| Component | Implementation |
|-----------|----------------|
| **WebView** | `BridgeActivity` with `WebView` debugging enabled |
| **Permissions** | `VIBRATE`, `WAKE_LOCK` (no INTERNET, CAMERA, LOCATION) |
| **Orientation** | Portrait locked (`android:screenOrientation="portrait"`) |
| **Fullscreen** | Immersive mode, transparent bars, `layoutInDisplayCutoutMode=shortEdges` |
| **Audio** | `setMediaPlaybackRequiresUserGesture(false)`, auto-resume on focus |
| **Build** | Gradle wrapper, Java 21, compileSdk 36, minSdk 26 |
| **Deploy** | `npm run deploy` → sync → assembleDebug → adb install → launch |

---

## 7. Error Handling & Diagnostics

| Mechanism | Purpose |
|-----------|---------|
| `recordError()` | Centralized logging, deduplication, auto-soft-reset (5 errors/2s) |
| `window.onerror` + `unhandledrejection` | Global catch |
| Subsystem try/catch | Every frame callback isolated |
| Debug Overlay | Triple-tap bottom-left → FPS, errors, profile, phase |
| Auto Quality | 2s sampling → reduce particles/moths if >24ms avg |

---

## 8. Performance Budgets

| System | Target | Current |
|--------|--------|---------|
| FPS | 60 | ~60 (device untested) |
| Frame Time | <16.67ms | ~14ms (desktop) |
| Particles | 140 max | 40-140 (auto-quality) |
| Moths | 6 | 6 |
| Blooms | 8 | 8 |
| Plants | 12 | 12 |
| Memory Entries | 200 max | ~50 typical |
| Resonance Events | 8 max | <4 typical |
| Audio Voices | 12 max | <4 typical |
| APK Size | <10 MB | 4.57 MB |

---

## 9. Security & Privacy

- **No Network:** No fetch, no WebSocket, no external requests
- **No Accounts:** No auth, no user tracking
- **Local Storage Only:** `localStorage` for saves, no cookies
- **No Analytics:** No telemetry, no crash reporting to external services
- **Permissions:** Minimal (`VIBRATE`, `WAKE_LOCK` only)

---

## 10. Extensibility Points

| Extension Point | How to Extend |
|-----------------|---------------|
| New Object | Implement `init/update/render/onResonance`, `Objects.register()` |
| New Resonance | `Resonance.register(source, targets, condition)` |
| New Discovery | `DiscoveryManager.record(category, type, id, metadata)` |
| New Ending | Add to `EndingManager.render*`, update `getEnding()` logic |
| New Artwork Style | Extend `NightArtwork.render()` with ending-specific branch |
| New Save Field | Update `SaveManager` schema version, add migration |

---

*Architecture Document — DHAW Engine v0.4.0*