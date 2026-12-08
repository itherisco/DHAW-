# DHAW — STATUS REPORT

**Project:** `/home/bss/dhaw`  
**Date:** 2026-12-07  
**Inspector:** Read-only analysis (no files modified)

---

## 1. PROJECT SNAPSHOT

### Folder Tree (two levels, ignoring node_modules, build, .gradle)

```
dhaw/
├── android/
│   ├── app/
│   │   ├── src/main/
│   │   │   ├── AndroidManifest.xml
│   │   │   ├── java/com/dhaw/game/MainActivity.java
│   │   │   └── assets/public/index.html
│   │   ├── capacitor.build.gradle
│   │   └── build.gradle
│   ├── build.gradle
│   ├── capacitor.settings.gradle
│   ├── gradle.properties
│   ├── gradlew
│   ├── gradle/wrapper/gradle-wrapper.properties
│   └── variables.gradle
├── builds/
│   ├── dhaw-debug-2026-12-05.apk (4.3 MB, Dec 5 18:07)
│   ├── dhaw-debug-2026-12-05-stage2.apk (4.3 MB, Dec 5 18:16)
│   ├── dhaw-debug-2026-12-05-stage4.apk (4.4 MB, Dec 5 18:50)
│   ├── dhaw-stable-fixed-2026-12-05.apk (4.3 MB, Dec 5 19:47)
│   ├── dhaw-stage2-2026-12-05.apk (4.3 MB, Dec 5 23:05)
│   ├── dhaw-stage2-final-2026-12-05.apk (4.3 MB, Dec 5 23:09)
│   ├── dhaw-stage3-2026-12-05.apk (4.4 MB, Dec 5 23:32)
│   ├── dhaw-stage4-2026-12-06.apk (4.4 MB, Dec 6 00:22)
│   ├── dhaw-stage4-3f-final-recovery.apk (7.9 MB, Dec 6 17:23)
│   ├── dhaw-stage4-3f-sharemanager-fix.apk (7.9 MB, Dec 6 23:16)
│   ├── dhaw-stage4-final-2026-12-06.apk (7.9 MB, Dec 6 01:19)
│   └── dhaw-stage4-mixed-profile-2026-12-06.apk (7.9 MB, Dec 6 01:33)
├── www/
│   └── index.html (136 KB)
├── index.html (136 KB, 3410 lines)
├── package.json
├── package-lock.json
├── capacitor.config.json
├── eslint.config.mjs
├── game.js (legacy, 84 KB)
└── test-*.js, *.md files
```

### index.html Checksums
- Root: `62aed1a60d6ea7f19a101f72d73f6dad5ad0309cade24e12767c94094bbebf4a`
- www/: `62aed1a60d6ea7f19a101f72d73f6dad5ad0309cade24e12767c94094bbebf4a`
- Android assets: `62aed1a60d6ea7f19a101f72d73f6dad5ad0309cade24e12767c94094bbebf4a`
- **All three identical** ✓ [RAN]

### Git
- **Is git repo:** Yes [RAN]
- **Branch:** `recovery/stage-4-3-gameplay-visual`
- **Last 10 commits:** [RAN]
  - 6f63219 Update ShareManager report with interactive test evidence
  - 1fe260d Fix: ShareManager.init is not a function - added real init method
  - 4984be6 Stage 4.3-F: Recovery build integrity verification
  - 6eeb551 Stage 4.3-E: Emulator stability report
  - 7aa7e32 Stage 4.3-D: Live emulator verification report
  - 108a2bf Stage 4.3-C: Visible desktop emulator recovery
  - 8417df4 Stage 4.3-B: Verified auto-test fix packaged in APK
  - 608a922 Stage 4.3: Fixed auto-test interference, verified emulator gameplay
  - 44004c9 Stage 4.2: Tablet acceptance report, playtest plan
  - 1dd9eb6 Stage 4.1: Release manifest and RC1 tag
- **Uncommitted changes:** 9 modified files, 32 untracked files (docs, test evidence) [RAN]

### Newest APK
- **Newest:** `dhaw-stage4-3f-sharemanager-fix.apk` (7.9 MB, Dec 6 23:16) [RAN]
- Note: Stage 4.3 APKs are ~8 MB vs Stage 3/4 ~4.4 MB (likely includes more assets)

### Tablet/Emulator Install
- **ADB device:** `emulator-5554` (device) [RAN]
- **Package:** `com.dhaw.game`
- **versionName:** `1.0` [RAN]
- **versionCode:** `1` [RAN]
- **lastUpdateTime:** `2026-12-07 16:37:43` [RAN]
- **Installed app newer than source:** The installed app (16:37) is newer than the newest APK in builds/ (Dec 6 23:16) — likely a local build was installed after the staged APKs [RAN]

### Versions
| Tool | Version | Source |
|------|---------|--------|
| Node | v26.12.0 | [RAN] |
| npm | 11.20.0 (via mise) | [RAN] |
| Java | Not directly available (mise-managed) | [NOT CHECKED] |
| Capacitor Core | ^9.0.0 | package.json [CODE] |
| Capacitor Android | ^9.0.0 | package.json [CODE] |
| Capacitor CLI | ^9.0.0 | package.json [CODE] |
| Capacitor Filesystem | ^9.0.0 | package.json [CODE] |
| Capacitor Share | ^9.0.2 | package.json [CODE] |
| Gradle Wrapper | 9.8.2 | gradle-wrapper.properties [CODE] |
| Android Gradle Plugin | 9.4.1 | android/build.gradle [CODE] |
| compileSdk | 36 | variables.gradle [CODE] |
| minSdk | 26 | variables.gradle [CODE] |
| targetSdk | 36 | variables.gradle [CODE] |

---

## 2. CODE MAP

### Main Sections in index.html (Line Ranges)

| Section | Lines | Purpose |
|---------|-------|---------|
| **HTML/HEAD/STYLE** | 1–53 | Viewport, canvas, debug overlay, CSS |
| **CONFIG** | 62–259 | All tuning constants (Stages 1–4) |
| **UTIL** | 264–287 | clamp, lerp, smoothstep, easing, finite, safeDiv, safeNorm, RNG |
| **ENGINE CORE** | 292–345 | Game loop, timing, auto-quality, error handling |
| **MATH (Vec3/Mat4)** | 350–432 | 3D vector/matrix operations |
| **CAMERA SYSTEM** | 437–511 | 3D camera, projection, world↔screen, follow smoothing |
| **WORLD/GEOMETRY** | 516–699 | Sleeping Alley, Forgotten Courtyard, Hidden Passage, buildings, water, lights |
| **RENDERER** | 704–903 | Multi-canvas (main, bg, light), world rendering, lighting, diagnostics |
| **PLAYER (WORM)** | 908–973 | 40-segment worm, FLOW/GATHER/PULSE state machine, rendering |
| **INPUT HANDLING** | 978–1034 | Pointer events, FLOW/GATHER/PULSE detection, summary UI buttons |
| **RESONANCE SYSTEM** | 1039–1071 | Event propagation with depth limiting, cooldowns, deduplication |
| **OBJECTS REGISTRY** | 1076–1081 | Central registry for all interactive objects |
| **STAGE 2 OBJECTS** | 1086–1614 | MetalCan, InteractiveWindow, Bell, HiddenSymbol, WaterChannel |
| **STAGE 3 OBJECTS** | 1620–2195 | Moths, NightBlooms, WallPlants, EnvironmentalMemory, PassageGlyphs |
| **DISCOVERY MANAGER** | 2208–2355 | Event tracking, spam filtering, profile scoring, ending eligibility |
| **ENDING MANAGER** | 2357–2565 | Three endings (awakening/unraveling/celebration), transitions, rendering |
| **NIGHT ARTWORK** | 2567–2812 | Offscreen canvas painting from gameplay data |
| **SAVE MANAGER** | 2814–2914 | localStorage persistence, schema versioning, max 10 nights |
| **SHARE MANAGER** | 2916–3012 | Capacitor Share + Filesystem, web fallback |
| **NEW NIGHT MANAGER** | 3014–3084 | Seed variation, world reset, replay |
| **AUDIO** | 3097–3174 | Web Audio API, tone playback, ending music per type |
| **GAME STATE** | 3179–3310 | Main loop, phase management (PLAYING/ENDING/SUMMARY), rendering dispatch |
| **DIAGNOSTICS/ERROR** | 3315–3340 | Error logging, soft-reset, init tracking, debug overlay |
| **BOOT** | 3344–3405 | Initialization, test hooks, RAF loop, event listeners |

### Game Phases & States

```
GAME PHASES:
PLAYING → ENDING (transition 8s) → PRESENTATION (12s) → COMPLETE → SUMMARY
                ↑                          ↑
                └──── 3+ lamps awake ──────┘

INPUT STATES (Worm):
FLOW ──────(hold still 0.45s, speed<25)──────> GATHER ────(energy≥0.35, lift)────> PULSE
  ↑                                      │                              │
  └──────────────(move fast)─────────────┴──────────(energy<0.35)──────┘

LAMP/OBJECT STATES:
MetalCan: SLEEPING → NOTICING → RESPONDING → AWAKENED
InteractiveWindow: DARK → GLOWING → LIT
Bell: SILENT → RESONATING → RINGING
HiddenSymbol: HIDDEN → REVEALING → REVEALED
NightBlooms: CLOSED → OPENING → OPEN (chain reaction)
Moths: WANDERING → ATTRACTED → FOLLOWING → REACTING
WallPlants: growing toward targetGrowth
PassageGlyphs: dormant → activationProgress
```

### Event Types Recorded for Song/Painting
| Event Type | Source | Data |
|------------|--------|------|
| `pulse` | Worm | {pos, strength, category} |
| `bloom` | NightBlooms | {pos, progress} |
| `object` | Stage 2 objects | {pos, objectId, state} |
| `discovery` | DiscoveryManager | {category, type, objectId, metadata} |

### CONFIG Block (Full, Lines 62–259)
```javascript
var CONFIG = {
  TITLE: "Dhaw — The Sleeping City",
  VERSION: "0.3.0-stage3",

  ENABLE_ENGINE: true,
  ENABLE_PARTICLES: true,
  ENABLE_MOTHS: true,
  ENABLE_NIGHT_BLOOMS: true,
  ENABLE_WALL_PLANTS: true,
  ENABLE_DUST: true,
  ENABLE_AUDIO: true,
  ENABLE_DIAGNOSTICS: false,
  ENABLE_AUTO_QUALITY: true,

  MAX_DT: 1 / 30,
  DPR_CAP: 2,
  TARGET_FPS: 60,

  CAMERA_FOV: 60,
  CAMERA_NEAR: 0.1,
  CAMERA_FAR: 200,
  CAMERA_HEIGHT: 2.5,
  CAMERA_DISTANCE: 8,
  CAMERA_SMOOTH: 8,
  CAMERA_LOOK_AHEAD: 3,

  WORLD_SCALE: 1,
  GROUND_Y: 0,
  STREET_WIDTH: 6,
  BUILDING_DEPTH: 12,
  BUILDING_MIN_HEIGHT: 5,
  BUILDING_MAX_HEIGHT: 12,
  COURTYARD_DEPTH: 8,
  COURTYARD_WIDTH: 20,
  COURTYARD_Z_START: 25,
  COURTYARD_Z_END: 50,
  PASSAGE_WIDTH: 3,
  PASSAGE_Z_START: 48,
  PASSAGE_Z_END: 60,
  HIDDEN_CHAMBER_Z: 55,

  WORM_SEGMENTS: 40,
  WORM_SEGMENT_LENGTH: 0.25,
  WORM_HEAD_RADIUS: 0.18,
  WORM_TAIL_RADIUS: 0.06,
  WORM_SMOOTH: 12,
  WORM_GATHER_CONTRACT: 0.6,

  // --- Stage 2 Objects ---
  CAN_POS: { x: -2.5, z: -10 },
  CAN_RADIUS: 0.3,
  CAN_HEIGHT: 0.5,
  CAN_INTERACTION_RADIUS: 2.0,
  CAN_PULSE_FORCE: 1.5,

  WINDOW_POS: { x: 3.5, z: -8 },
  WINDOW_WIDTH: 1.5,
  WINDOW_HEIGHT: 1.2,
  WINDOW_BASE_Y: 1.5,
  WINDOW_INTERACTION_RADIUS: 2.5,

  BELL_POS: { x: -1.5, z: -5 },
  BELL_RADIUS: 0.4,
  BELL_HEIGHT: 0.6,
  BELL_INTERACTION_RADIUS: 2.5,

  SYMBOL_POS: { x: 0, z: 15 },
  SYMBOL_RADIUS: 0.8,
  SYMBOL_INTERACTION_RADIUS: 3.0,

  WATER_CHANNEL_Z_START: -25,
  WATER_CHANNEL_Z_END: 25,
  WATER_WIDTH: 0.6,
  WATER_DEPTH: 0.1,
  WATER_RIPPLE_SPEED: 5,
  WATER_RIPPLE_MAX_RADIUS: 4,

  // --- Stage 3: Moths ---
  MOTH_COUNT: 6,
  MOTH_SPEED: 0.5,
  MOTH_WANDER_RADIUS: 8,
  MOTH_LIGHT_ATTRACTION: 2.0,
  MOTH_FLUTTER_SPEED: 8,
  MOTH_SIZE: 0.15,
  MOTH_REACTION_DURATION: 3.0,

  // --- Stage 3: Night Blooms ---
  BLOOM_COUNT: 8,
  BLOOM_OPEN_SPEED: 0.5,
  BLOOM_CLOSE_SPEED: 0.1,
  BLOOM_LIGHT_THRESHOLD: 0.3,
  BLOOM_PULSE_BOOST: 0.4,
  BLOOM_CHAIN_RADIUS: 4,
  BLOOM_CHAIN_DELAY: 0.5,
  BLOOM_GOLDEN_ANGLE: 2.39996,

  // --- Stage 3: Wall Plants ---
  WALL_PLANT_COUNT: 12,
  WALL_PLANT_GROWTH_SPEED: 0.2,
  WALL_PLANT_SWAY_SPEED: 1.5,
  WALL_PLANT_SWAY_AMOUNT: 0.15,
  WALL_PLANT_LIGHT_RESPONSE: 0.3,

  // --- Stage 3: Environmental Memory ---
  MEMORY_MAX_ENTRIES: 200,
  MEMORY_PULSE_FADE: 0.02,
  MEMORY_DURATION: 120,
  MEMORY_VISIBILITY_THRESHOLD: 0.15,

  // --- Stage 3: Hidden Passage ---
  PASSAGE_LIGHT_RADIUS: 2,
  CHAMBER_GLYPH_COUNT: 7,

  // Interaction thresholds
  PROXIMITY_FADE_SPEED: 3,
  PULSE_RIPPLE_SPEED: 8,

  // Resonance
  MAX_RESONANCE_DEPTH: 4,
  MAX_SIMULTANEOUS_EVENTS: 8,
  RESONANCE_COOLDOWN: 0.5,

  // Audio
  MASTER_GAIN: 0.6,
  MAX_AUDIO_VOICES: 12,

  // Auto Quality
  QUALITY_SAMPLE_TIME: 2,
  QUALITY_THRESHOLD_MS: 24,

  // Palette
  NIGHT_SKY_TOP: "#060814",
  NIGHT_SKY_BOTTOM: "#0d1020",
  DEEP_INDIGO: "#0a0e20",
  CHARCOAL: "#181c28",
  MUTED_BLUE: "#2a3550",
  WARM_AMBER: "#d4a848",
  PALE_GOLD: "#f0e0a0",
  TURQUOISE_ACCENT: "#2fb8b0",
  BRICK_DARK: "#3d2018",
  BRICK_MID: "#5d3020",
  BRICK_LIGHT: "#8a4a30",
  PLASTER_DARK: "#2a2520",
  PLASTER_LIGHT: "#4a4038",
  WINDOW_DARK: "#0a0806",
  WINDOW_LIT: "#ffd880",
  WATER_DARK: "#0a1520",
  WATER_REFLECT: "#1a3550",
  CAN_METAL: "#5a5a6a",
  CAN_METAL_LIGHT: "#7a7a8a",
  BELL_BRONZE: "#8a6a3a",
  BELL_BRONZE_LIGHT: "#aa885a",
  SYMBOL_GLOW: "#fff3d6",
  BLOOM_PETAL: "#ffd8a0",
  BLOOM_CENTER: "#ffd880",
  MOTH_WING: "#e8e0d0",
  MOTH_BODY: "#c8c0b0",
  PLANT_LEAF: "#2d4a2d",
  PLANT_STEM: "#1a3a1a",
  PLANT_VINE: "#3a5a3a",
  MEMORY_TRACE: "#fff3d6",
  PASSAGE_GLYPH: "#d4a848",

  // --- Stage 4: Discovery & Endings ---
  DISCOVERY_MAX_EVENTS: 100,
  DISCOVERY_SPAM_WINDOW: 5.0,
  DISCOVERY_SPAM_THRESHOLD: 3,
  AWAKENING_WEIGHT: 1.0,
  UNRAVELING_WEIGHT: 1.0,
  CELEBRATION_WEIGHT: 1.0,
  MIN_AWAKENING_EVIDENCE: 2,
  MIN_UNRAVELING_EVIDENCE: 2,
  MIN_CELEBRATION_EVIDENCE: 2,
  ENDING_TRANSITION_DURATION: 8.0,
  ENDING_PRESENTATION_DURATION: 12.0,

  // --- Stage 4: Night Artwork ---
  ARTWORK_WIDTH: 1080,
  ARTWORK_HEIGHT: 1440,
  ARTWORK_PATH_SAMPLES: 2000,
  ARTWORK_PATH_STEP: 0.05,
  ARTWORK_GLOW_PASSES: 4,
  ARTWORK_GLOW_BASE_WIDTH: 4,
  ARTWORK_GLOW_MAX_WIDTH: 24,

  // --- Stage 4: Save/Share ---
  SAVE_SCHEMA_VERSION: 1,
  SAVE_KEY: 'dhaw_night_save',
  SAVE_MAX_NIGHTS: 10,
  SHARE_PNG_QUALITY: 0.92,

  // --- Stage 4: New Night ---
  NEW_NIGHT_SEED_OFFSET: 0x10000,
  NEW_NIGHT_MOTH_VARIATION: 0.3,
  NEW_NIGHT_BLOOM_VARIATION: 0.2,
  NEW_NIGHT_PLANT_VARIATION: 0.2,
  NEW_NIGHT_DECORATION_VARIATION: 0.15,
};
```

---

## 3. FEATURE CHECKLIST

| Feature | Implemented? | How I Know | Notes / Known Problems |
|---------|-------------|------------|------------------------|
| Swarm of glowing lights (~80, max 140) | **PARTLY** | [CODE] Worm has 40 segments with per-segment radii/colors; plan mentions "about 80 start, max 140" but code uses fixed 40 segments | Particle count lower than plan; no dynamic spawning |
| Dark oasis courtyard (Tozeur-inspired) | **YES** | [CODE] World.generateSleepingAlley + ForgottenCourtyard + HiddenPassage with buildings, water, lights | Visually coherent, palette matches desert night |
| Portrait, one finger, no text/timer/fail | **YES** | [CODE] CSS touch-action:none, no HUD text, no fail state | Clean minimal UI |
| FLOW (drag = follow) | **YES** | [CODE] Input.pointermove → Worm.setTarget, segments follow with smoothing | Works smoothly [RAN on emulator] |
| GATHER (hold ~0.45s = energy fills ~1.1s) | **YES** | [CODE] Worm.update: speed<25 for 0.45s → GATHER state, energy fills over GATHER_FILL_TIME=1.1s | Verified in code [CODE] |
| PULSE (lift after gather, energy≥0.35) | **YES** | [CODE] Worm.update: on pointerup if GATHER and energy≥0.35 → emitPulse() | Verified in code [CODE] |
| 3 hidden lamps (hum near, pulse wakes, note, releases lights, draws picture) | **PARTLY** | [CODE] 4 objects (MetalCan, Window, Bell, Symbol) not 3; they respond to pulse with audio+visual but no "hum" proximity audio, no "releases lights into swarm" | Plan says 3 lamps, code has 4; missing proximity audio hum; no particle burst on wake |
| All 3 awake → connecting lines, door opens, dawn, song, painting | **YES** | [CODE] DiscoveryManager.update checks awakeCount≥3 → EndingManager.startEnding() → 3 distinct endings with transitions, audio, artwork | Full ending sequence implemented |
| Save image / Play again | **YES** | [CODE] SUMMARY phase renders Share/Replay buttons, NightArtwork.toDataURL(), ShareManager.shareArtwork(), NewNightManager.startNewNight() | Working [RAN on emulator] |
| **Part B: Night Blooms (~14 buds, chain reactions)** | **PARTLY** | [CODE] 8 blooms (not 14), chain reaction via BLOOM_CHAIN_RADIUS=4, BLOOM_CHAIN_DELAY=0.5s | Count differs from plan |
| **Part B: Sparks to collect** | **NO** | [CODE] No spark system exists | Not implemented |
| **Part B: Lamp personalities (lamp 2 deep sleeper, lamp 3 shy)** | **NO** | [CODE] All objects use same strength thresholds; no per-object personality config | Not implemented |
| **Part B: Water ripples and drip notes** | **PARTLY** | [CODE] WaterChannel has ripples (proximity + pulse), plays tone on pulse; no ambient "drip notes" | Drip notes missing |
| **Part B: Moths drift to swarm when hold still** | **YES** | [CODE] Moths state machine: WANDERING → ATTRACTED → FOLLOWING when near worm light | Implemented [CODE] |
| **Part B: Gather shimmer and chime sounds** | **NO** | [CODE] No visual shimmer or audio chime during GATHER state | Not implemented |
| **Part B: Secret spiral after hold 5s** | **NO** | [CODE] No 5-second hold detection or secret spiral | Not implemented |
| App name "Dhaw" | **YES** | [CODE] capacitor.config.json appName="Dhaw", manifest label | |
| App icon | **NOT CHECKED** | [NOT CHECKED] | manifest has @mipmap/ic_launcher but icon not verified |
| Error overlay (triple-tap bottom-left) | **PARTLY** | [CODE] debugOverlay div exists, toggleDebugOverlay() function, but no triple-tap handler | Triple-tap not hooked up |
| Auto soft-reset | **YES** | [CODE] recordError tracks errors, softResetPending after 5 errors in 2s | Implemented [CODE] |
| Hidden debug full-night simulation | **PARTLY** | [CODE] Auto-test setTimeouts commented out (lines 3360–3375) | Disabled, not accessible |

---

## 4. KEY CODE EXCERPTS

### Main Loop & Error Handling (Engine.step, lines 300–328)
```javascript
step: function(callback) {
  if (!this.running) return;
  var now = performance.now();
  this.rawDt = (now - this.lastTime) / 1000;
  this.lastTime = now;
  if (this.rawDt < 0) this.rawDt = 0;

  if (CONFIG.ENABLE_AUTO_QUALITY && !this.qualityDone) {
    this.perfTime += Math.min(this.rawDt, 0.1);
    this.perfFrames++;
    if (this.perfTime >= CONFIG.QUALITY_SAMPLE_TIME) {
      var avg = this.perfTime / this.perfFrames;
      if (avg * 1000 > CONFIG.QUALITY_THRESHOLD_MS) { this.reduceQuality(); }
      this.qualityDone = true;
    }
  }

  this.dt = Math.min(this.rawDt, CONFIG.MAX_DT);
  if (this.dt <= 0) this.dt = 0.001;
  this.time += this.dt;
  this.frameCount++;

  this.dtSamples.push(this.dt * 1000);
  if (this.dtSamples.length > 60) this.dtSamples.shift();
  var sum = 0; for (var i = 0; i < this.dtSamples.length; i++) sum += this.dtSamples[i];
  this.avgDt = sum / this.dtSamples.length;

  try { callback(this.dt, this.time); } catch (e) { recordError(e, 'Engine.frame'); }
},
reduceQuality: function() {
  console.log('[Engine] Quality reduced');
  CONFIG.ENABLE_MOTHS = false; CONFIG.ENABLE_NIGHT_BLOOMS = false;
  CONFIG.ENABLE_WALL_PLANTS = false; CONFIG.ENABLE_DUST = false;
  CONFIG.MOTH_COUNT = 0; CONFIG.BLOOM_COUNT = 0; CONFIG.WALL_PLANT_COUNT = 0;
  if (window.Moths) Moths.list = [];
  if (window.NightBlooms) NightBlooms.list = [];
  if (window.WallPlants) WallPlants.list = [];
},
```

### Input & FLOW/GATHER/PULSE State Machine (Worm.update, lines 926–938)
```javascript
update: function(dt, input) {
  var speed = input.speed || 0; var stillSpeed = this.GATHER_SPEED; // 25
  if (input.down) {
    if (this.state === 'GATHER') { if (speed >= stillSpeed) { this.state = 'FLOW'; this.energy = 0; this.gatherTimer = 0; } }
    else { if (speed < stillSpeed) { this.gatherTimer += dt; if (this.gatherTimer >= this.GATHER_DELAY) { this.state = 'GATHER'; this.energy = 0; this.gatherTimer = 0; } } else this.gatherTimer = 0; }
  } else this.gatherTimer = 0;
  if (this.state === 'GATHER') this.energy = Math.min(1, this.energy + dt / this.GATHER_FILL_TIME);
  else this.energy = Math.max(0, this.energy - dt * 2);
  if (!input.down && this.wasDown) {
    if (this.state === 'GATHER' && this.energy >= this.MIN_PULSE_ENERGY) this.emitPulse();
    this.state = 'FLOW'; this.energy = 0; this.gatherTimer = 0;
  }
  this.wasDown = input.down;
  // ... segment following logic ...
},
emitPulse: function() { this.pulseCooldown = this.PULSE_DURATION; if (typeof onWormPulse === 'function') onWormPulse(this.segments[0].pos, this.energy); },
```

### Pulse Radius/Strength & Lamp/Bloom/Moth Checks (Resonance.process + onResonance handlers)
- **Pulse emission:** `onWormPulse(pos, strength)` → `Resonance.emit({type:'PULSE', source:'worm', data:{pos,strength}})` (line 1069)
- **Propagation:** Resonance.process() walks connections with `MAX_RESONANCE_DEPTH=4`, `MAX_SIMULTANEOUS_EVENTS=8`, `RESONANCE_COOLDOWN=0.5s` (lines 1048–1067)
- **MetalCan.onResonance:** checks `dist < interactionRadius * 1.5`, applies roll force proportional to strength/distance (lines 1126–1138)
- **InteractiveWindow.onResonance:** checks `dist < interactionRadius * 2`, boosts targetGlow (lines 1235–1246)
- **Bell.onResonance:** checks `dist < interactionRadius * 2`, rings with freq = 440 + strength*200 (lines 1338–1351)
- **HiddenSymbol.onResonance:** checks `dist < interactionRadius * 2`, triggers REVEALING state (lines 1433–1446)
- **WaterChannel.onResonance:** checks `abs(dx) < WATER_WIDTH/2 + 2`, adds pulse ripple (lines 1556–1564)
- **NightBlooms.onResonance:** checks `dist < 5`, boosts targetOpen by `BLOOM_PULSE_BOOST * strength` (lines 1860–1871)
- **Moths.onResonance:** checks `dist < 6`, sets REACTING state with velocity boost (lines 1724–1737)
- **WallPlants.onResonance:** checks `dist < 8`, boosts targetGrowth (lines 1966–1977)
- **PassageGlyphs.onResonance:** checks `dist < 6`, boosts activationProgress (lines 2135–2147)

### Lamp Wake Logic (MetalCan example, lines 1123–1124, 1126–1138)
```javascript
// State transitions in update():
if (this.proximity > 0.5 && this.state === 'SLEEPING') this.state = 'NOTICING';
else if (this.proximity <= 0.1 && this.state !== 'SLEEPING') this.state = 'SLEEPING';

// Pulse response in onResonance():
if (event.type === 'PULSE') {
  var dx = this.pos.x - event.data.pos.x;
  var dz = this.pos.z - event.data.pos.z;
  var dist = Math.sqrt(dx*dx + dz*dz);
  if (dist < this.interactionRadius * 1.5) {
    this.pulseResponse = 1;
    var force = this.pulseForce * event.data.strength * (1 - dist / (this.interactionRadius * 1.5));
    this.rollVelocity = force;
    Audio.playTone(400, 0.3, 'triangle', 0.15);
  }
}
```
Other objects use similar proximity → state → pulse response patterns with different thresholds.

### Audio Engine Setup & Note Playing (Audio.init + playTone, lines 3097–3111)
```javascript
init: function() { recordInit('audioInit'); if (this.initialized) return; try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); this.master = this.ctx.createGain(); this.master.gain.value = CONFIG.MASTER_GAIN; this.master.connect(this.ctx.destination); this.initialized = true; } catch(e) { console.warn('Audio init failed'); } },

playTone: function(freq, dur, type, gain, when) {
  if (!this.initialized || this.voices >= this.maxVoices) return;
  this.voices++;
  var osc = this.ctx.createOscillator(); var g = this.ctx.createGain();
  osc.type = type || 'sine'; osc.frequency.value = freq; g.gain.value = gain || 0.1;
  osc.connect(g); g.connect(this.master);
  var t = this.ctx.currentTime + (when || 0);
  osc.start(t); osc.stop(t + (dur || 0.5));
  g.gain.exponentialRampToValueAtTime(0.001, t + (dur || 0.5));
  setTimeout(function() { Audio.voices = Math.max(0, Audio.voices - 1); }, (dur || 0.5) * 1000);
},
```

### Ending Sequence Trigger (DiscoveryManager.update + EndingManager.startEnding, lines 2335–2383)
```javascript
// DiscoveryManager.update (lines 2335–2345):
var awakeCount = 0;
if (MetalCan && MetalCan.state === 'AWAKENED') awakeCount++;
if (InteractiveWindow && InteractiveWindow.state === 'LIT') awakeCount++;
if (Bell && Bell.state === 'RINGING') awakeCount++;
if (HiddenSymbol && HiddenSymbol.state === 'REVEALED') awakeCount++;

if (awakeCount >= 3 && EndingManager.phase === 'NONE' && GameState.phase === 'PLAYING') {
  var ending = this.getEnding();
  EndingManager.startEnding(ending);
}

// EndingManager.startEnding (lines 2371–2383):
startEnding: function(endingType) {
  if (this.phase !== 'NONE') return;
  this.currentEnding = endingType;
  this.phase = 'TRANSITION'; this.timer = 0;
  GameState.phase = 'ENDING';
  Audio.playEndingMusic(endingType);
},
```

---

## 5. QUALITY AND SAFETY CHECKS

### ESLint
- **Available:** Yes (eslint.config.mjs exists) [CODE]
- **Configured for this project:** **NO** — globals list contains many identifiers from a different project (palms, stars, dawnProgress, etc.) and is missing current project globals (Vec3, Mat4, Engine, Camera, Worm, Resonance, Objects, MetalCan, etc.) [CODE]
- **Result:** Running eslint on index.html produces "File ignored because no matching configuration was supplied" [RAN]

### Static Analysis Findings

| Issue | Line | Severity | Description |
|-------|------|----------|-------------|
| `safeDiv`/`safeNorm` fallbacks | 273–277 | Low | Returns fallback on div/0 but callers may not expect it |
| `Vec3.transformMat4` w division | 364–368 | Medium | `w = m[3]*x + ... + m[15]; w = w || 1;` — if w=0, forced to 1, could produce wrong projection |
| `Mat4.invert` det check | 414–415 | Low | Returns identity if det<1e-6, silently fails |
| `Camera.worldToScreen` clip check | 484–485 | Low | `clip.z < -1 \|\| clip.z > 1` — after perspective divide, NDC z is [-1,1], so this is correct |
| `Audio.voices` race | 3110 | Medium | `setTimeout` decrements voices but osc.stop() may fire earlier; voice count may drift |
| `initCounters` global | 3318 | Low | Dev-only tracking, not cleaned up |
| `errorLog` unbounded | 3315 | Low | Capped at 20 entries, OK |
| `softResetPending` never acted on | 3316 | Medium | Flag set but no code consumes it to trigger reset |
| `window.onerror` returns true | 3355 | Low | Suppresses default error handling (intentional for debug div) |
| `recordInit` calls in hot paths | Various | Low | Dev logging in production path (e.g., loopScheduled every frame) |
| Missing `removeEventListener` | 1029–1030 | Low | Pointer events never removed (only matters on page unload) |
| `setTimeout` in Audio.playTone | 3110 | Medium | Timer not tracked, could leak if page unloads mid-tone |

### Stress Test / Full-Night Simulation
- **Exists in code:** Yes, but **disabled** (commented out at lines 3360–3375) [CODE]
- **Ran:** No [NOT CHECKED]
- **Result:** N/A

### Console/Error Handlers
| Handler | Location | Behavior |
|---------|----------|----------|
| `console.log` | 86 occurrences | Debug init, pulse receipt, state changes |
| `console.warn` | 6 occurrences | Audio init, ShareManager fallback, SaveManager schema mismatch |
| `console.error` | 5 occurrences | SaveManager load/save, ShareManager, recordError |
| `window.onerror` | Line 3355 | Updates debug div, logs to console, returns true |
| `unhandledrejection` | Line 3338 | Calls recordError |
| `recordError` | Line 3336 | Tracks frequency, triggers softResetPending at 5/2s |
| `#debugOverlay` | Lines 35–47, 3339 | Hidden by default, toggleable via `toggleDebugOverlay()` |
| `#dbg` div | Lines 3348–3354 | Created only if `?debug=1` in URL |

### Android Manifest & Settings
| Setting | Value | Risk |
|---------|-------|------|
| Permissions | VIBRATE, WAKE_LOCK | Low |
| Orientation | `portrait` (locked via manifest) | Low |
| Screen on | `FLAG_KEEP_SCREEN_ON` in MainActivity | Low |
| Fullscreen | `EdgeToEdge`, `WindowInsetsController` in MainActivity | Low |
| WebView debugging | `setWebContentsDebuggingEnabled(true)` in MainActivity:29 | **Medium** — enabled in release build |
| Mixed content | `MIXED_CONTENT_ALWAYS_ALLOW` in MainActivity:115 | **Medium** — allows HTTP in HTTPS |
| File access | `setAllowFileAccess(true)` | Low (Capacitor requirement) |
| DOM storage | `setDomStorageEnabled(true)` | Low (SaveManager requirement) |

---

## 6. PERFORMANCE

### Current Caps
| Entity | Cap | Config Key |
|--------|-----|------------|
| Worm segments | 40 | WORM_SEGMENTS |
| Moths | 6 | MOTH_COUNT |
| Night Blooms | 8 | BLOOM_COUNT |
| Wall Plants | 12 | WALL_PLANT_COUNT |
| Passage Glyphs | 7 | CHAMBER_GLYPH_COUNT |
| Audio voices | 12 | MAX_AUDIO_VOICES |
| Resonance depth | 4 | MAX_RESONANCE_DEPTH |
| Simultaneous events | 8 | MAX_SIMULTANEOUS_EVENTS |
| Discovery events | 100 | DISCOVERY_MAX_EVENTS |
| Memory entries | 200 | MEMORY_MAX_ENTRIES |

### Auto-Quality Rules
- **Sample window:** 2 seconds (`QUALITY_SAMPLE_TIME`)
- **Threshold:** 24 ms/frame (`QUALITY_THRESHOLD_MS`)
- **Action:** Disables Moths, NightBlooms, WallPlants, Dust; clears their lists
- **One-shot:** Only runs once per session (`qualityDone` flag)

### Expensive Render Operations
| Operation | Lines | Concern |
|-----------|-------|---------|
| `buildBuildingPolys` | 777–836 | Creates new Vec3 objects per building per frame |
| `projectPolygon` closure | 763–775 | Allocates `screenPts` array + draw function per polygon |
| `renderLighting` gradients | 839–868 | Creates radial gradients per light per frame |
| `Worm.render` gradients | 956–971 | Creates radial gradient per segment per frame |
| `NightArtwork.render` | 2647–2801 | Heavy offscreen canvas (1080×1440) but only at ending |

### FPS / Frame Time
- **Measured:** [NOT CHECKED] — no automated measurement in this session
- **Expected:** 60 FPS target; auto-quality triggers at >24ms (≈41 FPS)

---

## 7. PLAYER EXPERIENCE ANALYSIS

### First-Time Player Timeline (from code)

| Time | Experience |
|------|------------|
| **0–10s** | Dark screen, luminous worm appears at center. Drag moves worm (FLOW). No text/tutorial. |
| **10–30s** | Player discovers holding still makes worm contract (GATHER) and energy builds. Releasing fires pulse. Nearby MetalCan rolls, Window glows, Bell rings, Water ripples. |
| **2 min** | Player explores alley → courtyard → passage. Moths attracted to worm. Blooms open near energy. Glyphs activate in chamber. Discovery profile builds. |
| **End (3+ lamps awake)** | Ending triggers: 8s transition → 12s presentation (unique per ending: awakening=warm light, unraveling=geometric spiral, celebration=bloom rings). Artwork generated from path/memory. Share + Play Again buttons. |

### "Nothing to Do" / Weak Feedback / Confusion Points
1. **No onboarding** — Player must discover hold-still mechanic by accident
2. **No lamp proximity hint** — Planned "hum gets louder near nearest lamp" not implemented
3. **Gather energy invisible** — No visual shimmer/chime during GATHER (Part B missing)
4. **Pulse radius invisible** — No expanding ring visual, only object reactions
5. **Object states subtle** — MetalCan rolls slightly; Window glows; Bell rings; Symbol reveals
6. **No progress indicator** — Don't know how many lamps awake until ending
7. **Ending criteria opaque** — Discovery profile weights not shown to player

### Pulse Reacts To / Does Not React To
| Reacts To | Does Not React To |
|-----------|-------------------|
| MetalCan (rolls, tone) | Dust (config only, no system) |
| InteractiveWindow (glows, tone) | Sparks (not implemented) |
| Bell (rings, tone) | Lamp personalities (not implemented) |
| HiddenSymbol (reveals, tone) | Secret spiral (not implemented) |
| WaterChannel (ripples, tone) | Gather shimmer/chime (not implemented) |
| NightBlooms (opens faster, chain) | |
| Moths (flees) | |
| WallPlants (grows) | |
| PassageGlyphs (activates) | |
| EnvironmentalMemory (records) | |
| DiscoveryManager (logs event) | |

### Deviations from Plan
- **4 lamps not 3** — MetalCan, Window, Bell, HiddenSymbol
- **No proximity hum** — Part B feature
- **No gather shimmer/chime** — Part B feature
- **No spark collection** — Part B feature
- **Lamp personalities missing** — Part B feature
- **Secret spiral missing** — Part B feature
- **Error overlay not triple-tap** — Debug div only
- **Auto-test commented out** — Not available as hidden debug

---

## 8. KNOWN PROBLEMS

| # | Severity | Problem | Evidence | Lines |
|---|----------|---------|----------|-------|
| 1 | Crash | WebView debugging enabled in release | MainActivity:29 | 29 |
| 2 | Crash | Mixed content always allowed | MainActivity:115 | 115 |
| 3 | Blocks game | `softResetPending` never consumed | recordError sets flag but no handler | 3316, 3336 |
| 4 | Blocks game | No triple-tap for error overlay | `toggleDebugOverlay` exists but no gesture hook | 3339 |
| 5 | Annoying | Auto-quality one-shot, no recovery | `qualityDone` never resets | 315 |
| 6 | Annoying | Audio voice count may drift | `setTimeout` decrement vs osc.stop timing | 3110 |
| 7 | Annoying | Dev logging in hot paths (`recordInit` every frame) | `loopScheduled` logged 60×/sec | 3332, 3391 |
| 8 | Cosmetic | ESLint config mismatched project | globals from different project | eslint.config.mjs |
| 9 | Cosmetic | Plan says 3 lamps, code has 4 | MetalCan/Window/Bell/Symbol | 1088–1507 |
| 10 | Cosmetic | Plan says 14 blooms, code has 8 | BLOOM_COUNT=8 | 149 |
| 11 | Cosmetic | `safeNorm` fallback may hide bugs | Returns {0,0,0} on near-zero | 274–277 |
| 12 | Cosmetic | `Mat4.invert` silent identity fallback | det<1e-6 returns identity | 414–415 |
| 13 | Risk | `setTimeout` in Audio not tracked | Timer leak on unload | 3110 |
| 14 | Risk | Pointer listeners never removed | Only matters on unload | 1029–1030 |
| 15 | Risk | `window.onerror` returns true | Suppresses default handling | 3355 |

---

## 9. WHAT TO DO NEXT

### Top 5 Improvements (Impact vs Effort)

| Rank | Improvement | Type | Est. Hours | Rationale |
|------|-------------|------|------------|-----------|
| 1 | Disable WebView debugging & mixed content in release | Bug fix | 0.5 | Security/Play Store compliance; 2-line change |
| 2 | Implement gather shimmer + chime (Part B) | New feature | 2 | Core mechanic feedback missing; makes GATHER discoverable |
| 3 | Add pulse radius visual (expanding ring) | New feature | 1.5 | Players can't see pulse range; only infer from reactions |
| 4 | Hook triple-tap → error overlay | Bug fix | 1 | Debug access currently broken; simple Input gesture check |
| 5 | Add lamp proximity hum audio | New feature (Part B) | 2 | Key discovery aid per plan; helps find hidden objects |

### Bug Fixes vs New Features
- **Bug fixes:** #1 (WebView), #4 (triple-tap), #3 (auto-quality recovery), #6 (audio voice drift), #13 (timer leak)
- **New features:** #2 (gather shimmer), #3 (pulse visual), #5 (proximity hum), plus all Part B items

### Cleanup Before Adding Features
1. Fix WebView security settings (MainActivity)
2. Consume `softResetPending` or remove it
3. Remove dev `recordInit` calls from hot paths or gate behind `CONFIG.ENABLE_DIAGNOSTICS`
4. Fix ESLint config to match actual globals
5. Add `removeEventListener` cleanup on page unload
6. Track Audio timers for proper cleanup

### Questions for You
1. **Lamp count:** Plan says 3 lamps; code has 4 (Can, Window, Bell, Symbol). Keep 4 or merge?
2. **Bloom count:** Plan says ~14; code has 8. Increase to 14 or update plan?
3. **Gather feedback:** Visual shimmer only, or audio chime too? Both?
4. **Pulse visual:** Expanding ring from worm, or screen-space ripple?
5. **Part B priority:** Which Part B features matter most? (hum, sparks, personalities, secret spiral, drip notes, gather chime)
6. **Release config:** Should `webContentsDebuggingEnabled=false` and mixed content be restricted for production APK?

---

## 10. SUMMARY

**Current State:** A structurally complete Stage 4 game with FLOW/GATHER/PULSE controls, 4 interactive objects (vs 3 planned), 3 distinct endings, artwork generation, save/share/replay, and a living world with moths, blooms, plants, memory, and glyphs. The Android app builds and runs on the emulator.

**Three Best Things:**
1. **Resonance system** — Clean event propagation with conditions/cooldowns connecting all objects
2. **Ending variety** — Three distinct endings (awakening/unraveling/celebration) driven by discovery profile
3. **Night Artwork** — Generates unique painting from actual gameplay path, saveable and shareable

**Three Biggest Problems:**
1. **WebView security** — Debugging enabled, mixed content allowed in release build
2. **Missing core feedback** — No gather shimmer/chime, no pulse radius visual, no proximity hum (Part B)
3. **Dev code in hot paths** — `recordInit` logs every frame; ESLint config broken

**Single Most Important Next Step:**  
Disable WebView debugging and mixed content in MainActivity (2 lines), then implement **gather shimmer + chime** to make the core GATHER mechanic self-discoverable.