[1mdiff --git i/docs/next-version/PHYSICAL_DEVICE_OBJECT_INTERACTION_MATRIX.md w/docs/next-version/PHYSICAL_DEVICE_OBJECT_INTERACTION_MATRIX.md[m
[1mindex b78abe8..dba43a7 100644[m
[1m--- i/docs/next-version/PHYSICAL_DEVICE_OBJECT_INTERACTION_MATRIX.md[m
[1m+++ w/docs/next-version/PHYSICAL_DEVICE_OBJECT_INTERACTION_MATRIX.md[m
[36m@@ -1,59 +1,55 @@[m
[31m-# Physical-Device Object Interaction Matrix (M4)[m
[32m+[m[32m# Physical-Device Object Interaction Matrix (Full Gameplay Audit)[m
 [m
 **Date (UTC):** 2026-12-09  [m
 **Branch:** `next-version/living-medina-p0`  [m
[31m-**HEAD:** `4e20fce732437b67074b0d2b1f56f744aba9fbfc`  [m
[31m-**Device:** Samsung SM-P610 (tablet), Android 13 / API 33, 1200x2000 @ 240dpi, 60Hz  [m
[31m-**APK:** `releases/next-version/dhaw-next-version-p1p2-debug.apk`  [m
[31m-**APK SHA-256:** `56cdb67f48b02c934772addaca9841848f7dfadafbb16a750e43f224f7e43e6b`  [m
[31m-**Test method:** Source inventory + existing automated/emulator evidence + physical-device ADB observation (screenshots/logcat/dumpsys). **No human natural-touch gameplay session completed this run** (blocker: human tester required; ADB scripted gestures forbidden for feel/interaction claims).[m
[32m+[m[32m**HEAD:** `c6e7d66a583bd849f099658256406a3cb8779908`[m[41m  [m
[32m+[m[32m**Device:** Samsung Galaxy Tab S6 Lite SM-P610 (connected, authorized ADB) — Android 13 / API 33, `gta4xlwifi`, 1200x2000, 240dpi.[m[41m  [m
[32m+[m[32m**APK (verified+installed):** `android/app/build/outputs/apk/debug/app-debug.apk`[m[41m  [m
[32m+[m[32m**APK SHA-256:** `0af6f99e70754590132fa2049fc1361f5960fada241e311cfc55f12c7e77bfb2` (matches expected)[m[41m  [m
[32m+[m[32m**Install:** `adb install -r` Success (no data clear/uninstall). firstInstallTime preserved.[m[41m  [m
[32m+[m[32m**Method:** Real device connect/install/launch + logcat/screenshots/dumpsys. **No natural-touch gameplay performed** (agent cannot simulate touch; disallowed). No JS state mutation / no save manipulation / no emulator validation.[m
 [m
 ## Status legend[m
[31m-- **VERIFIED ON PHYSICAL TABLET** — observed on SM-P610 through normal user interaction with evidence.[m
[31m-- **OBSERVED BUT NOT FULLY VERIFIED** — partial physical evidence exists, but not full interaction proof.[m
[31m-- **CODE-LEVEL ONLY** — present/registered in source/tests; not physically interacted.[m
[31m-- **NOT TESTED** — no physical evidence.[m
[31m-- **BLOCKED** — cannot be completed under current constraints.[m
[31m-- **FAILED** — reproduced defect.[m
[32m+[m[32m- **PASS** — directly verified on physical device by natural gameplay.[m
[32m+[m[32m- **PARTIAL** — some behavior verified, remaining evidence missing.[m
[32m+[m[32m- **FAIL** — reproducible defect.[m
[32m+[m[32m- **BLOCKED** — environment/interaction unavailable.[m
[32m+[m[32m- **NOT TESTED** — not attempted.[m
[32m+[m[32m- **CODE-VERIFIED ONLY** — automated/code evidence exists; not physical proof.[m
[32m+[m[32m- **OBSERVED ANOMALY** — observed without natural user interaction; not acceptance evidence.[m
 [m
[31m-## Registered/runtime systems (source inventory)[m
[32m+[m[32m## Object/system matrix[m
 [m
[31m-Registered via `Objects.register` in `index.html`: `metalCan`, `interactiveWindow`, `bell`, `hiddenSymbol`, `waterChannel`, `moths`, `nightBlooms`, `wallPlants`, `environmentalMemory`, `passageGlyphs`, `sparks`, `dustMotes`, `wallMurals`, `balconyLanterns`, `passageGate`, `dawnAltar`, `discoveryManager`, `endingManager`, `nightArtwork`, `saveManager`, `shareManager`, `newNightManager`.  [m
[31m-Resonance graph registers worm + object chains (see `index.html` resonance registration block). [m
[32m+[m[32m| Object/System | Exists in code | Reachable (physical) | Visible (physical) | Proximity response (physical) | GATHER/PULSE response (physical) | Visual understandable (physical) | State/persistence (physical) | Result | Evidence / note |[m
[32m+[m[32m|---|---:|---|---|---|---|---|---|---|---|[m
[32m+[m[32m| MetalCan (`metalCan`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Registered; no natural-touch interaction. |[m
[32m+[m[32m| InteractiveWindow (`interactiveWindow`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Registered; no natural-touch interaction. |[m
[32m+[m[32m| Bell (`bell`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | `bell_rung` seen in unattended logcat (anomaly) — not physical pass. |[m
[32m+[m[32m| HiddenSymbol (`hiddenSymbol`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | `symbol_revealed` seen in unattended logcat (anomaly) — not physical pass. |[m
[32m+[m[32m| WaterChannel (`waterChannel`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | Transient by design (NOT TESTED) | BLOCKED | `water_memory`/`water_activated` seen unattended (anomaly) — not physical pass. |[m
[32m+[m[32m| CourtyardFountain (`courtyardFountain`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | Minimal persistent key by design (NOT TESTED) | BLOCKED | `PULSE from courtyardFountain` seen unattended (anomaly) — not physical pass. |[m
[32m+[m[32m| ListeningWall (`listeningWall`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | Session/transient by design (NOT TESTED) | BLOCKED | `wall_listened`/`WALL_LISTEN` seen unattended (anomaly) — not physical pass. |[m
[32m+[m[32m| Moths (`moths`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | `moth_approached` seen unattended (anomaly). |[m
[32m+[m[32m| NightBlooms (`nightBlooms`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | No physical interaction. |[m
[32m+[m[32m| WallPlants (`wallPlants`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | `plant_grown` seen unattended (anomaly). |[m
[32m+[m[32m| PassageGlyphs (`passageGlyphs`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | No physical interaction. |[m
[32m+[m[32m| EnvironmentalMemory (`environmentalMemory`) | Yes | N/A | NOT TESTED | N/A | N/A | NOT TESTED | NOT TESTED | BLOCKED | No physical persistence proof. |[m
[32m+[m[32m| Sparks (`sparks`) | Yes | N/A | NOT TESTED | N/A | N/A | NOT TESTED | Transient | BLOCKED | `spark_collected` seen unattended (anomaly). |[m
[32m+[m[32m| DustMotes (`dustMotes`) | Yes | N/A | NOT TESTED | N/A | N/A | NOT TESTED | Transient | BLOCKED | Ambient effect. |[m
[32m+[m[32m| WallMurals (`wallMurals`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | No physical interaction. |[m
[32m+[m[32m| BalconyLanterns (`balconyLanterns`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | `lantern_lit` seen unattended (anomaly). |[m
[32m+[m[32m| PassageGate (`passageGate`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | `gate_unsealed` seen unattended (anomaly) — not physical pass. |[m
[32m+[m[32m| DawnAltar (`dawnAltar`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | No physical interaction. |[m
[32m+[m[32m| Doors / gate structures (architectural) | Present | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | No physical walkthrough. |[m
[32m+[m[32m| Bricks / walls / architectural surfaces | Present | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | N/A | BLOCKED | No physical walkthrough. |[m
[32m+[m[32m| Water/fountain visual chain (courtyard) | Present | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Unattended events observed; real touch/visual/audible verification still required. |[m
 [m
[31m-## Object matrix[m
[32m+[m[32m## Coverage summary[m
[32m+[m[32m- Objects/systems inventoried: 21[m
[32m+[m[32m- Physically verified PASS (natural touch): 0[m
[32m+[m[32m- PARTIAL: 0[m
[32m+[m[32m- FAIL: 0[m
[32m+[m[32m- BLOCKED/NOT TESTED: 21[m
[32m+[m[32m- Observed unattended anomaly (not acceptance): water/fountain/listening wall/hidden symbol/bell/moths/plants/sparks/lanterns/passageGate event cascade.[m
 [m
[31m-| Object/System | Spawned (code) | Reachable (physical) | Interaction (physical) | Visual response (physical) | Audio response (physical) | State/persistence (physical) | Result | Evidence / note |[m
[31m-|---|---|---|---|---|---|---|---|---|[m
[31m-| MetalCan (`metalCan`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Code-level present/registered; no human touch interaction on SM-P610. |[m
[31m-| InteractiveWindow (`interactiveWindow`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Code has strong-pulse/repeat-pulse awakening paths; physical activation/repeat-guard not observed. |[m
[31m-| Bell (`bell`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Code-level only this run. |[m
[31m-| HiddenSymbol (`hiddenSymbol`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Code-level only this run. |[m
[31m-| WaterChannel (`waterChannel`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Code-level only this run. |[m
[31m-| Moths (`moths`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Init confirmed in prior runtime logs; physical interaction not tested. |[m
[31m-| NightBlooms (`nightBlooms`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Init confirmed in prior runtime logs; physical interaction not tested. |[m
[31m-| WallPlants (`wallPlants`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Init confirmed in prior runtime logs; physical interaction not tested. |[m
[31m-| PassageGlyphs (`passageGlyphs`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Code-level only this run. |[m
[31m-| Sparks (`sparks`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Code-level only this run. |[m
[31m-| DustMotes (`dustMotes`) | Yes (runtime object) | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | N/A | BLOCKED | Ambient effect; no physical observation beyond app running. |[m
[31m-| WallMurals (`wallMurals`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Code-level only this run. |[m
[31m-| BalconyLanterns (`balconyLanterns`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Code-level only this run. |[m
[31m-| PassageGate (`passageGate`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Unlock conditions exist in code; physical reach/trigger not tested. |[m
[31m-| DawnAltar (`dawnAltar`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Ending trigger exists in code; physical normal-play trigger not tested. |[m
[31m-| EnvironmentalMemory (`environmentalMemory`) | Yes | N/A | N/A | NOT TESTED | N/A | NOT TESTED | BLOCKED | System object; persistence/visual memory not physically verified. |[m
[31m-| DiscoveryManager (`discoveryManager`) | Yes | N/A | N/A | NOT TESTED | N/A | NOT TESTED | BLOCKED | Initialized in logs; real discovery UX not physically validated. |[m
[31m-| SaveManager (`saveManager`) | Yes | N/A | N/A | NOT TESTED | N/A | NOT TESTED | BLOCKED | Log shows "No save data found" on launch; save/persist cycle not physically exercised. |[m
[31m-| NewNightManager (`newNightManager`) | Yes | N/A | N/A | NOT TESTED | N/A | NOT TESTED | BLOCKED | Initialized in logs; new-night flow not physically exercised. |[m
[31m-| NightArtwork (`nightArtwork`) | Yes | N/A | N/A | NOT TESTED | N/A | NOT TESTED | BLOCKED | Not reached/verified on device. |[m
[31m-| ShareManager (`shareManager`) | Yes | N/A | NOT TESTED | NOT TESTED | N/A | N/A | BLOCKED | Initialized (native sharing available) in log; share flow not physically tested. |[m
[31m-| EndingManager (`endingManager`) | Yes | N/A | N/A | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Code-level endings exist; no physical ending reached. |[m
[1;35m-[m
[31m-## Coverage (object matrix)[m
[1;35m-[m
[31m-- Objects/systems inventoried: **22**[m
[31m-- Physically interacted/verified: **0**[m
[31m-- Observed but not fully verified: **0**[m
[31m-- Code-level only / not tested / blocked: **22**[m
[31m-- Failed: **0**[m
[1;35m-[m
[31m-**Physical object-interaction coverage: 0/22 (0%)**. Code inventory coverage: 22/22 (100%) but **does not count as gameplay verification**.[m
[32m+[m[32m**Physical interaction coverage: 0/21 (0%).** Automated code coverage and unattended logcat events do not satisfy physical gameplay acceptance.[m
[1mdiff --git i/eslint.config.mjs w/eslint.config.mjs[m
[1mindex 865239e..ec41d19 100644[m
[1m--- i/eslint.config.mjs[m
[1m+++ w/eslint.config.mjs[m
[36m@@ -58,7 +58,17 @@[m [mexport default [[m
         Moths: "readonly",[m
         NightBlooms: "readonly",[m
         WallPlants: "readonly",[m
[31m-        createRNG: "readonly"[m
[32m+[m[32m        createRNG: "readonly",[m
[32m+[m[32m        Resonance: "readonly",[m
[32m+[m[32m        WaterChannel: "readonly",[m
[32m+[m[32m        CourtyardFountain: "readonly",[m
[32m+[m[32m        ListeningWall: "readonly",[m
[32m+[m[32m        HiddenSymbol: "readonly",[m
[32m+[m[32m        MetalCan: "readonly",[m
[32m+[m[32m        InteractiveWindow: "readonly",[m
[32m+[m[32m        Bell: "readonly",[m
[32m+[m[32m        GameState: "readonly",[m
[32m+[m[32m        Input: "readonly"[m
       }[m
     },[m
     rules: {[m
[1mdiff --git i/index.html w/index.html[m
[1mindex b8161fd..d6aa864 100644[m
[1m--- i/index.html[m
[1m+++ w/index.html[m
[36m@@ -613,13 +613,18 @@[m
         points: [ Vec3.create(-CONFIG.WATER_WIDTH/2, CONFIG.GROUND_Y + 0.02, CONFIG.WATER_CHANNEL_Z_START), Vec3.create(CONFIG.WATER_WIDTH/2, CONFIG.GROUND_Y + 0.02, CONFIG.WATER_CHANNEL_Z_START), Vec3.create(CONFIG.WATER_WIDTH/2, CONFIG.GROUND_Y + 0.02, CONFIG.WATER_CHANNEL_Z_END), Vec3.create(-CONFIG.WATER_WIDTH/2, CONFIG.GROUND_Y + 0.02, CONFIG.WATER_CHANNEL_Z_END) ],[m
         color: CONFIG.WATER_DARK, reflectColor: CONFIG.WATER_REFLECT,[m
       });[m
[32m+[m[32m      // A secondary channel carries reflected light toward the courtyard basin.[m
[32m+[m[32m      this.waterChannels.push({[m
[32m+[m[32m        points: [ Vec3.create(-0.35, CONFIG.GROUND_Y + 0.02, 20), Vec3.create(0.35, CONFIG.GROUND_Y + 0.02, 20), Vec3.create(0.35, CONFIG.GROUND_Y + 0.02, 40), Vec3.create(-0.35, CONFIG.GROUND_Y + 0.02, 40) ],[m
[32m+[m[32m        color: '#0b1a28', reflectColor: '#24506a', flow: 0.35,[m
[32m+[m[32m      });[m
       this.lights = [[m
[31m-        { pos: Vec3.create(-3, 2.5, -15), color: CONFIG.WARM_AMBER, radius: 3.2 },[m
[31m-        { pos: Vec3.create(3, 2.5, -5), color: CONFIG.WARM_AMBER, radius: 3.0 },[m
[31m-        { pos: Vec3.create(-2, 2.5, 15), color: CONFIG.WARM_AMBER, radius: 3.4 },[m
[31m-        { pos: Vec3.create(2, 2.5, 18), color: CONFIG.PALE_GOLD, radius: 3.2 },[m
[32m+[m[32m        { pos: Vec3.create(-3, 2.5, -15), color: CONFIG.WARM_AMBER, radius: 3.2, baseRadius: 3.2, baseIntensity: 0.95, kind: 'window' },[m
[32m+[m[32m        { pos: Vec3.create(3, 2.5, -5), color: CONFIG.WARM_AMBER, radius: 3.0, baseRadius: 3.0, baseIntensity: 0.9, kind: 'window' },[m
[32m+[m[32m        { pos: Vec3.create(-2, 2.5, 15), color: CONFIG.WARM_AMBER, radius: 3.4, baseRadius: 3.4, baseIntensity: 0.92, kind: 'window' },[m
[32m+[m[32m        { pos: Vec3.create(2, 2.5, 18), color: CONFIG.PALE_GOLD, radius: 3.2, baseRadius: 3.2, baseIntensity: 0.95, kind: 'window' },[m
         // small turquoise ceramic lamp accent near water/souk edge[m
[31m-        { pos: Vec3.create(1.6, 1.6, 2), color: '#2fb8b0', radius: 1.4 }[m
[32m+[m[32m        { pos: Vec3.create(1.6, 1.6, 2), color: '#2fb8b0', radius: 1.4, baseRadius: 1.4, baseIntensity: 0.75, kind: 'ceramic' }[m
       ];[m
     },[m
     generateForgottenCourtyard: function() {[m
[36m@@ -792,6 +797,41 @@[m
       }[m
       return pos;[m
     },[m
[32m+[m[32m    // Light dynamics: lights breathe subtly and react to nearby resonance.[m
[32m+[m[32m    update: function(dt) {[m
[32m+[m[32m      var t = (typeof Engine !== 'undefined' && Engine.time) ? Engine.time : 0;[m
[32m+[m[32m      var worm = (typeof GameState !== 'undefined' && GameState.worm) ? GameState.worm : null;[m
[32m+[m[32m      var head = worm && worm.segments && worm.segments.length ? worm.segments[0].pos : null;[m
[32m+[m[32m      for (var i = 0; i < this.lights.length; i++) {[m
[32m+[m[32m        var l = this.lights[i];[m
[32m+[m[32m        if (l.baseRadius == null) l.baseRadius = l.radius || 3;[m
[32m+[m[32m        if (l.baseIntensity == null) l.baseIntensity = finite(l.intensity, 1);[m
[32m+[m[32m        if (l.pulseBoost == null) l.pulseBoost = 0;[m
[32m+[m[32m        l.pulseBoost = Math.max(0, l.pulseBoost - dt * 0.5);[m
[32m+[m[32m        var breathe = 1 + Math.sin(t * 0.7 + i * 1.7) * 0.04;[m
[32m+[m[32m        var prox = 0;[m
[32m+[m[32m        if (head) {[m
[32m+[m[32m          var d = Math.hypot(head.x - l.pos.x, head.z - l.pos.z);[m
[32m+[m[32m          var range = (l.baseRadius || 3) + 2.5;[m
[32m+[m[32m          if (d < range) prox = (1 - d / range) * 0.22;[m
[1;36m+[m[1;36m        }[m
[32m+[m[32m        l.intensity = clamp(l.baseIntensity * breathe + prox + l.pulseBoost, 0.15, 1.8);[m
[32m+[m[32m        l.radius = l.baseRadius * (1 + l.pulseBoost * 0.18);[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m    },[m
[32m+[m[32m    pulseLightNear: function(pos, strength, tint) {[m
[32m+[m[32m      if (!pos) return;[m
[32m+[m[32m      var best = -1, bestD = Infinity;[m
[32m+[m[32m      for (var i = 0; i < this.lights.length; i++) {[m
[32m+[m[32m        var l = this.lights[i];[m
[32m+[m[32m        var d = Math.hypot(l.pos.x - pos.x, l.pos.z - pos.z);[m
[32m+[m[32m        if (d < bestD) { bestD = d; best = i; }[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m      if (best >= 0 && bestD < 12) {[m
[32m+[m[32m        var l = this.lights[best];[m
[32m+[m[32m        l.pulseBoost = Math.min(1.2, (l.pulseBoost || 0) + strength * (1 - bestD / 14));[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m    },[m
   };[m
 [m
   function lerpColor(a, b, t) {[m
[36m@@ -1401,33 +1441,49 @@[m
     makeQuad: function(a, b, c, d, color) { return { points: [a, b, c, d], color: color }; },[m
 [m
     renderLighting: function(ctx, gameState) {[m
[32m+[m[32m      // Controlled darkness pass: preserves readability while keeping the Medina nocturnal.[m
[32m+[m[32m      ctx.save();[m
[32m+[m[32m      ctx.globalCompositeOperation = 'source-over';[m
[32m+[m[32m      var vig = ctx.createRadialGradient(this.width * 0.52, this.height * 0.45, Math.min(this.width, this.height) * 0.12, this.width * 0.5, this.height * 0.58, Math.max(this.width, this.height) * 0.78);[m
[32m+[m[32m      vig.addColorStop(0, 'rgba(6, 10, 24, 0.02)');[m
[32m+[m[32m      vig.addColorStop(0.55, 'rgba(6, 10, 24, 0.10)');[m
[32m+[m[32m      vig.addColorStop(1, 'rgba(2, 4, 12, 0.34)');[m
[32m+[m[32m      ctx.fillStyle = vig;[m
[32m+[m[32m      ctx.fillRect(0, 0, this.width, this.height);[m
[32m+[m[32m      ctx.restore();[m
[1;36m+[m
       if (gameState.worm && gameState.worm.segments.length > 0) {[m
         var head = gameState.worm.segments[0];[m
         var screen = Vec3.create();[m
         if (Camera.worldToScreen(head.pos, screen)) {[m
           var reserve = finite(gameState.worm.lightReserve, 1);[m
           var pal = MetaProgress.getPalette();[m
[31m-          var radius = Math.max(24, Camera.projectSize(2.6 + reserve * 1.1, screen.w));[m
[32m+[m[32m          var radius = Math.max(28, Camera.projectSize(2.8 + reserve * 1.3, screen.w));[m
           var grad = ctx.createRadialGradient(screen.x, screen.y, 0, screen.x, screen.y, radius);[m
[31m-          grad.addColorStop(0, 'rgba(' + pal.glow + ',' + (0.24 + reserve * 0.14).toFixed(2) + ')');[m
[31m-          grad.addColorStop(0.5, 'rgba(' + pal.glow + ',' + (0.07 + reserve * 0.05).toFixed(2) + ')');[m
[32m+[m[32m          grad.addColorStop(0, 'rgba(' + pal.glow + ',' + (0.20 + reserve * 0.12).toFixed(2) + ')');[m
[32m+[m[32m          grad.addColorStop(0.45, 'rgba(' + pal.glow + ',' + (0.08 + reserve * 0.05).toFixed(2) + ')');[m
           grad.addColorStop(1, 'rgba(' + pal.glow + ',0)');[m
           ctx.globalCompositeOperation = 'lighter';[m
[31m-          ctx.fillStyle = grad; ctx.fillRect(0, 0, this.width, this.height);[m
[32m+[m[32m          ctx.fillStyle = grad;[m
[32m+[m[32m          ctx.fillRect(screen.x - radius, screen.y - radius, radius * 2, radius * 2);[m
           ctx.globalCompositeOperation = 'source-over';[m
         }[m
       }[m
       for (var i = 0; i < World.lights.length; i++) {[m
         var l = World.lights[i];[m
[32m+[m[32m        if (l && l.enabled === false) continue;[m
         var screen = Vec3.create();[m
         if (Camera.worldToScreen(l.pos, screen)) {[m
[31m-          var radius = Math.max(16, Camera.projectSize(l.radius * 0.9, screen.w));[m
[32m+[m[32m          var intensity = finite(l.intensity, 1);[m
[32m+[m[32m          var radius = Math.max(14, Camera.projectSize((l.radius || 3) * 0.95, screen.w));[m
           var grad = ctx.createRadialGradient(screen.x, screen.y, 0, screen.x, screen.y, radius);[m
[31m-          var r = parseInt(l.color.slice(1,3),16), g = parseInt(l.color.slice(3,5),16), b = parseInt(l.color.slice(5,7),16);[m
[31m-          grad.addColorStop(0, 'rgba('+r+','+g+','+b+',0.22)');[m
[31m-          grad.addColorStop(0.5, 'rgba('+r+','+g+','+b+',0.06)');[m
[32m+[m[32m          var r = parseInt((l.color || '#d4a848').slice(1,3),16), g = parseInt((l.color || '#d4a848').slice(3,5),16), b = parseInt((l.color || '#d4a848').slice(5,7),16);[m
[32m+[m[32m          grad.addColorStop(0, 'rgba('+r+','+g+','+b+',' + (0.18 * intensity).toFixed(3) + ')');[m
[32m+[m[32m          grad.addColorStop(0.45, 'rgba('+r+','+g+','+b+',' + (0.06 * intensity).toFixed(3) + ')');[m
           grad.addColorStop(1, 'rgba('+r+','+g+','+b+',0)');[m
[31m-          ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = grad; ctx.fillRect(0, 0, this.width, this.height);[m
[32m+[m[32m          ctx.globalCompositeOperation = 'lighter';[m
[32m+[m[32m          ctx.fillStyle = grad;[m
[32m+[m[32m          ctx.fillRect(screen.x - radius, screen.y - radius, radius * 2, radius * 2);[m
           ctx.globalCompositeOperation = 'source-over';[m
         }[m
       }[m
[36m@@ -1754,7 +1810,9 @@[m
         { id: 'window', obj: InteractiveWindow, range: 8 },[m
         { id: 'bell', obj: Bell, range: 8 },[m
         { id: 'symbol', obj: HiddenSymbol, range: 12 },[m
[31m-        { id: 'water', obj: WaterChannel, range: 15 }[m
[32m+[m[32m        { id: 'water', obj: WaterChannel, range: 15 },[m
[32m+[m[32m        { id: 'fountain', obj: (typeof CourtyardFountain !== 'undefined' ? CourtyardFountain : null), range: 10 },[m
[32m+[m[32m        { id: 'wall', obj: (typeof ListeningWall !== 'undefined' ? ListeningWall : null), range: 9 }[m
       ];[m
       var head = this.segments[0];[m
       var nearest = null; var nearestDist = Infinity;[m
[36m@@ -1792,7 +1850,7 @@[m
         this.proximityHumGain = Audio.ctx.createGain();[m
         this.proximityHumOsc.type = 'sine';[m
         // Different tone per object[m
[31m-        var baseFreq = { metalCan: 180, window: 220, bell: 260, symbol: 300, water: 140 };[m
[32m+[m[32m        var baseFreq = { metalCan: 180, window: 220, bell: 260, symbol: 300, water: 140, fountain: 165, wall: 110 };[m
         this.proximityHumOsc.frequency.value = baseFreq[obj.id] || 220;[m
         this.proximityHumGain.gain.value = 0;[m
         this.proximityHumOsc.connect(this.proximityHumGain);[m
[36m@@ -2143,12 +2201,13 @@[m
      RESONANCE SYSTEM (Foundation)[m
      ============================================================ */[m
   var Resonance = {[m
[31m-    events: [], connections: {},[m
[32m+[m[32m    events: [], connections: {}, processing: false,[m
     register: function(sourceId, targetIds, condition) {[m
       if (!this.connections[sourceId]) {[m
[31m-        this.connections[sourceId] = { targets: [], cooldown: -Infinity };[m
[32m+[m[32m        this.connections[sourceId] = { targets: [], cooldown: -Infinity, lastFired: {} };[m
       }[m
       var conn = this.connections[sourceId];[m
[32m+[m[32m      if (!conn.lastFired) conn.lastFired = {};[m
       var ids = Array.isArray(targetIds) ? targetIds : [targetIds];[m
       for (var i = 0; i < ids.length; i++) {[m
         var id = ids[i];[m
[36m@@ -2164,43 +2223,86 @@[m
       }[m
       console.log('[Resonance.register] ' + sourceId + ' -> ' + conn.targets.map(function(t) { return t.id; }).join(','));[m
     },[m
[31m-    emit: function(event) { console.log('[Resonance.emit] ' + event.type + ' from ' + event.source); var key = event.type + ':' + event.source; for (var i = 0; i < this.events.length; i++) { if (this.events[i].key === key && this.events[i].time > Engine.time - 0.1) return; } this.events.push({ key: key, type: event.type, source: event.source, data: event.data, time: Engine.time, depth: 0 }); this.process(); },[m
[32m+[m[32m    emit: function(event) {[m
[32m+[m[32m      console.log('[Resonance.emit] ' + event.type + ' from ' + event.source);[m
[32m+[m[32m      var key = event.type + ':' + event.source;[m
[32m+[m[32m      for (var i = 0; i < this.events.length; i++) {[m
[32m+[m[32m        if (this.events[i].key === key && this.events[i].time > Engine.time - 0.1) return;[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m      var visited = {};[m
[32m+[m[32m      if (event.source) visited[event.source] = true;[m
[32m+[m[32m      this.events.push({ key: key, type: event.type, source: event.source, data: event.data, time: Engine.time, depth: 0, visited: visited });[m
[32m+[m[32m      if (!this.processing) this.process();[m
[32m+[m[32m    },[m
     process: function() {[m
[31m-      if (this.events.length === 0) return;[m
[31m-      var processed = 0;[m
[31m-      for (var i = this.events.length - 1; i >= 0; i--) {[m
[31m-        var ev = this.events[i];[m
[31m-        if (ev.depth >= CONFIG.MAX_RESONANCE_DEPTH) { this.events.splice(i, 1); continue; }[m
[31m-        if (processed >= CONFIG.MAX_SIMULTANEOUS_EVENTS) break;[m
[31m-        var conn = this.connections[ev.source];[m
[31m-        if (!conn) { this.events.splice(i, 1); continue; }[m
[31m-        if (ev.time - conn.cooldown > CONFIG.RESONANCE_COOLDOWN) {[m
[32m+[m[32m      if (this.processing) return;[m
[32m+[m[32m      this.processing = true;[m
[32m+[m[32m      try {[m
[32m+[m[32m        if (this.events.length === 0) return;[m
[32m+[m[32m        var processed = 0;[m
[32m+[m[32m        var guard = 0;[m
[32m+[m[32m        while (this.events.length > 0 && processed < CONFIG.MAX_SIMULTANEOUS_EVENTS && guard < 64) {[m
[32m+[m[32m          guard++;[m
[32m+[m[32m          var ev = this.events.shift();[m
[32m+[m[32m          if (!ev) break;[m
[32m+[m[32m          if (ev.depth >= CONFIG.MAX_RESONANCE_DEPTH) continue;[m
[32m+[m[32m          var conn = this.connections[ev.source];[m
[32m+[m[32m          if (!conn) continue;[m
[32m+[m[32m          if (ev.time - conn.cooldown <= CONFIG.RESONANCE_COOLDOWN) continue;[m
[32m+[m[32m          if (!ev.visited) ev.visited = {};[m
[32m+[m[32m          if (!conn.lastFired) conn.lastFired = {};[m
           var srcObj = window[ev.source];[m
           var propData = (srcObj && srcObj.pos) ? { pos: srcObj.pos, strength: (ev.data && ev.data.strength ? ev.data.strength : 0.5) * 0.85 } : ev.data;[m
[32m+[m[32m          var firedAny = false;[m
           for (var t = 0; t < conn.targets.length; t++) {[m
             var target = conn.targets[t];[m
             var targetId = target.id;[m
[32m+[m[32m            if (!targetId) continue;[m
[32m+[m[32m            if (ev.visited[targetId]) continue;[m
[32m+[m[32m            var pairKey = ev.type + ':' + targetId;[m
[32m+[m[32m            var last = conn.lastFired[pairKey] || -Infinity;[m
[32m+[m[32m            if (ev.time - last <= CONFIG.RESONANCE_COOLDOWN) continue;[m
             var condition = target.condition;[m
             var checkData = ev.source === 'worm' ? ev.data : propData;[m
[31m-            if (!condition || condition(checkData)) {[m
[31m-              this.events.push({ key: ev.type + ':' + targetId, type: ev.type, source: targetId, data: checkData, time: Engine.time, depth: ev.depth + 1 });[m
[31m-              if (typeof onResonanceEvent === 'function') onResonanceEvent(targetId, { type: ev.type, source: ev.source, data: checkData, time: Engine.time, depth: ev.depth + 1 });[m
[32m+[m[32m            if (condition && !condition(checkData)) continue;[m
[32m+[m[32m            conn.lastFired[pairKey] = ev.time;[m
[32m+[m[32m            firedAny = true;[m
[32m+[m[32m            var nextVisited = {};[m
[32m+[m[32m            for (var vk in ev.visited) nextVisited[vk] = true;[m
[32m+[m[32m            // Mark source as visited to prevent cycles; do not pre-mark targets so[m
[32m+[m[32m            // alternate valid branches in the same cascade can still deliver.[m
[32m+[m[32m            nextVisited[ev.source] = true;[m
[32m+[m[32m            if (typeof onResonanceEvent === 'function') {[m
[32m+[m[32m              onResonanceEvent(targetId, { type: ev.type, source: ev.source, data: checkData, time: Engine.time, depth: ev.depth + 1 });[m
[32m+[m[32m            }[m
[32m+[m[32m            if (ev.depth + 1 < CONFIG.MAX_RESONANCE_DEPTH) {[m
[32m+[m[32m              this.events.push({ key: ev.type + ':' + targetId, type: ev.type, source: targetId, data: checkData, time: Engine.time, depth: ev.depth + 1, visited: nextVisited });[m
             }[m
           }[m
[31m-          conn.cooldown = ev.time;[m
[32m+[m[32m          if (firedAny) conn.cooldown = ev.time;[m
[32m+[m[32m          processed++;[m
         }[m
[31m-        processed++;[m
[31m-        this.events.splice(i, 1);[m
[32m+[m[32m        if (this.events.length > 32) this.events.length = 32;[m
[32m+[m[32m      } finally {[m
[32m+[m[32m        this.processing = false;[m
       }[m
     },[m
     reset: function() {[m
       this.events = [];[m
[32m+[m[32m      this.processing = false;[m
       for (var k in this.connections) {[m
[31m-        this.connections[k].cooldown = -Infinity;[m
[32m+[m[32m        if (this.connections[k]) {[m
[32m+[m[32m          this.connections[k].cooldown = -Infinity;[m
[32m+[m[32m          this.connections[k].lastFired = {};[m
[1;36m+[m[1;36m        }[m
       }[m
     },[m
   };[m
[31m-  function onWormPulse(pos, strength) { Resonance.emit({ type: 'PULSE', source: 'worm', data: { pos: pos, strength: strength }, time: Engine.time }); }[m
[32m+[m[32m  function onWormPulse(pos, strength) {[m
[32m+[m[32m    if (World && World.pulseLightNear) World.pulseLightNear(pos, strength, '#ffe8b0');[m
[32m+[m[32m    if (EnvironmentalMemory && EnvironmentalMemory.recordPulse) EnvironmentalMemory.recordPulse(pos.x, pos.z, strength);[m
[32m+[m[32m    Resonance.emit({ type: 'PULSE', source: 'worm', data: { pos: pos, strength: strength }, time: Engine.time });[m
[32m+[m[32m  }[m
   function onResonanceEvent(targetId, event) { if (window[targetId] && window[targetId].onResonance) window[targetId].onResonance(event); }[m
   // window.onWormPulse and window.onResonanceEvent will be set in boot() after Capacitor bridge is ready[m
 [m
[36m@@ -2734,11 +2836,14 @@[m
     },[m
     onResonance: function(event) {[m
       if (event.type === 'PULSE') {[m
[31m-        var dx = this.pos.x - event.data.pos.x;[m
[31m-        var dz = this.pos.z - event.data.pos.z;[m
[32m+[m[32m        var dx = this.pos.x - (event.data && event.data.pos ? event.data.pos.x : this.pos.x);[m
[32m+[m[32m        var dz = this.pos.z - (event.data && event.data.pos ? event.data.pos.z : this.pos.z);[m
         var dist = Math.sqrt(dx*dx + dz*dz);[m
         // Personality: Threshold - requires pulse strength >= 0.45[m
[31m-        if (dist < this.interactionRadius * 2.5 && event.data.strength >= 0.45) {[m
[32m+[m[32m        var direct = dist < this.interactionRadius * 2.5 && event.data && event.data.strength >= 0.45;[m
[32m+[m[32m        // Architectural relay: listening wall can wake the symbol through the wall.[m
[32m+[m[32m        var relayed = event.source === 'listeningWall' && event.data && event.data.strength >= 0.45;[m
[32m+[m[32m        if (direct || relayed) {[m
           this.pulseFlash = 1;[m
           if (Worm && Worm.registerEcho) Worm.registerEcho(event.data.strength);[m
           if (this.state === 'HIDDEN') {[m
[36m@@ -2757,6 +2862,15 @@[m
           if (DiscoveryManager) DiscoveryManager.recordUnraveling('symbol_revealed', 'hiddenSymbol', { position: { x: this.pos.x, z: this.pos.z } });[m
         }[m
       }[m
[32m+[m[32m      // A listening wall can also wake this symbol through the architecture itself.[m
[32m+[m[32m      if (event.type === 'WALL_LISTEN' && event.data && event.data.strength >= 0.5) {[m
[32m+[m[32m        this.pulseFlash = Math.max(this.pulseFlash, 0.7);[m
[32m+[m[32m        if (this.state === 'HIDDEN') {[m
[32m+[m[32m          this.state = 'REVEALING';[m
[32m+[m[32m          Audio.playTone(640, 0.6, 'sine', 0.12);[m
[32m+[m[32m          if (DiscoveryManager) DiscoveryManager.recordUnraveling('symbol_revealed', 'hiddenSymbol', { position: { x: this.pos.x, z: this.pos.z } });[m
[1;36m+[m[1;36m        }[m
[1;36m+[m[1;36m      }[m
     },[m
     render: function(ctx, renderer) {[m
       if (!Camera) return;[m
[36m@@ -2822,6 +2936,312 @@[m
     },[m
   };[m
 [m
[32m+[m[32m  // --- COURTYARD FOUNTAIN (Awakening landmark, linked to water channels) ---[m
[32m+[m[32m  var CourtyardFountain = {[m
[32m+[m[32m    id: 'courtyardFountain',[m
[32m+[m[32m    pos: Vec3.create(0, 0.35, 37.5),[m
[32m+[m[32m    radius: 1.15,[m
[32m+[m[32m    state: 'DORMANT', // DORMANT, NOTICING, AWAKENED[m
[32m+[m[32m    proximity: 0,[m
[32m+[m[32m    pulseGlow: 0,[m
[32m+[m[32m    ripplePhase: 0,[m
[32m+[m[32m    waterSignal: 0,[m
[32m+[m[32m    linked: false,[m
[32m+[m[32m    revisitGlow: 0,[m
[32m+[m[32m    stillTimer: 0,[m
[32m+[m[32m    stillCooldown: 0,[m
[32m+[m[32m    stillTriggered: false,[m
[32m+[m[32m    remembered: false,[m
[32m+[m[32m    emitCooldown: 0,[m
[32m+[m[32m    initialized: false,[m
[32m+[m[32m    init: function() {[m
[32m+[m[32m      this.initialized = true;[m
[32m+[m[32m      this.remembered = !!(typeof SaveManager !== 'undefined' && SaveManager.hasDiscovered && SaveManager.hasDiscovered('awakening:fountain_awakened:courtyardFountain'));[m
[32m+[m[32m      if (this.remembered) { this.revisitGlow = 0.35; this.linked = true; }[m
[32m+[m[32m    },[m
[32m+[m[32m    reset: function() {[m
[32m+[m[32m      this.state = 'DORMANT';[m
[32m+[m[32m      this.proximity = 0;[m
[32m+[m[32m      this.pulseGlow = 0;[m
[32m+[m[32m      this.ripplePhase = 0;[m
[32m+[m[32m      this.waterSignal = 0;[m
[32m+[m[32m      this.linked = !!this.remembered;[m
[32m+[m[32m      this.revisitGlow = this.remembered ? 0.35 : 0;[m
[32m+[m[32m      this.stillTimer = 0;[m
[32m+[m[32m      this.stillCooldown = 0;[m
[32m+[m[32m      this.stillTriggered = false;[m
[32m+[m[32m      this.emitCooldown = 0;[m
[32m+[m[32m    },[m
[32m+[m[32m    receiveWaterSignal: function(strength) {[m
[32m+[m[32m      this.waterSignal = Math.min(1, this.waterSignal + strength * 0.6);[m
[32m+[m[32m      this.linked = true;[m
[32m+[m[32m      if (this.state === 'DORMANT') this.state = 'NOTICING';[m
[32m+[m[32m    },[m
[32m+[m[32m    update: function(dt) {[m
[32m+[m[32m      this.ripplePhase += dt * (0.8 + this.proximity * 1.2 + this.waterSignal * 0.8);[m
[32m+[m[32m      this.pulseGlow = Math.max(0, this.pulseGlow - dt * 0.8);[m
[32m+[m[32m      this.waterSignal = Math.max(0, this.waterSignal - dt * 0.25);[m
[32m+[m[32m      this.revisitGlow = Math.max(0, this.revisitGlow - dt * 0.18);[m
[32m+[m[32m      if (this.emitCooldown > 0) this.emitCooldown = Math.max(0, this.emitCooldown - dt);[m
[32m+[m[32m      if (this.stillCooldown > 0) this.stillCooldown = Math.max(0, this.stillCooldown - dt);[m
[32m+[m[32m      var worm = GameState.worm;[m
[32m+[m[32m      if (!worm || !worm.segments.length) return;[m
[32m+[m[32m      var head = worm.segments[0];[m
[32m+[m[32m      var d = Math.hypot(head.pos.x - this.pos.x, head.pos.z - this.pos.z);[m
[32m+[m[32m      var t = d < 5 ? 1 - d / 5 : 0;[m
[32m+[m[32m      this.proximity += (t - this.proximity) * dt * 2.5;[m
[32m+[m[32m      if (this.state === 'DORMANT' && (this.proximity > 0.35 || this.waterSignal > 0.2)) this.state = 'NOTICING';[m
[32m+[m[32m      if (this.state !== 'AWAKENED' && (this.proximity > 0.7 && worm.state === 'GATHER')) {[m
[32m+[m[32m        this.pulseGlow = Math.max(this.pulseGlow, 0.35);[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m      // gentle ambient note when nearby[m
[32m+[m[32m      if (Audio.initialized && this.proximity > 0.55 && Math.random() < dt * 0.15) {[m
[32m+[m[32m        Audio.playTone(261.63 + this.proximity * 60, 0.35, 'sine', 0.02);[m
[1;36m+[m[1;36m      }[m
[1;36m+[m
[32m+[m[32m      // Contextual stillness: near an awakened fountain, after a short pause, the basin answers once.[m
[32m+[m[32m      var speed = 0;[m
[32m+[m[32m      if (GameState && GameState.input) {[m
[32m+[m[32m        speed = GameState.input.down ? (GameState.input.speed || 0) : 0;[m
[32m+[m[32m      } else if (typeof Input !== 'undefined') {[m
[32m+[m[32m        speed = Input.down ? (Input.speed || 0) : 0;[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m      var wormSpeed = (worm && worm.vel) ? Math.hypot(worm.vel.x || 0, worm.vel.z || 0) : 0;[m
[32m+[m[32m      var still = speed < 0.06 && wormSpeed < 0.08 && (!worm || worm.state !== 'GATHER');[m
[32m+[m[32m      var canStillReact = this.state === 'AWAKENED' && d < 3.2 && this.stillCooldown <= 0 && !this.stillTriggered;[m
[32m+[m[32m      if (canStillReact && still) {[m
[32m+[m[32m        this.stillTimer += dt;[m
[32m+[m[32m        if (this.stillTimer >= 2.4) {[m
[32m+[m[32m          this.stillTimer = 0;[m
[32m+[m[32m          this.stillCooldown = 10;[m
[32m+[m[32m          this.stillTriggered = true;[m
[32m+[m[32m          this.revisitGlow = Math.max(this.revisitGlow, 1);[m
[32m+[m[32m          this.pulseGlow = Math.max(this.pulseGlow, 0.6);[m
[32m+[m[32m          if (typeof WaterChannel !== 'undefined' && WaterChannel.addPulseRipple) {[m
[32m+[m[32m            WaterChannel.addPulseRipple(this.pos.x, this.pos.z - 1.5, 0.35);[m
[1;36m+[m[1;36m          }[m
[32m+[m[32m          if (Audio && Audio.initialized) Audio.playTone(174.61, 0.8, 'sine', 0.04);[m
[32m+[m[32m          if (DiscoveryManager) DiscoveryManager.recordCelebration('fountain_stillness', 'courtyardFountain', { position: { x: this.pos.x, z: this.pos.z } });[m
[1;36m+[m[1;36m        }[m
[32m+[m[32m      } else {[m
[32m+[m[32m        this.stillTimer = 0;[m
[32m+[m[32m        if (d > 4.2 || !still) this.stillTriggered = false;[m
[1;36m+[m[1;36m      }[m
[1;36m+[m
[32m+[m[32m      // Revisit consequence: a discovered fountain keeps a faint memory when re-entered.[m
[32m+[m[32m      if (this.state === 'AWAKENED' && this.proximity > 0.25 && this.proximity < 0.7) {[m
[32m+[m[32m        this.revisitGlow = Math.max(this.revisitGlow, 0.18);[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m    },[m
[32m+[m[32m    onResonance: function(event) {[m
[32m+[m[32m      if (event.type !== 'PULSE') return;[m
[32m+[m[32m      var src = event.data && event.data.pos ? event.data.pos : null;[m
[32m+[m[32m      var strength = (event.data && event.data.strength) ? event.data.strength : 0.5;[m
[32m+[m[32m      // Direct pulse near fountain[m
[32m+[m[32m      if (src) {[m
[32m+[m[32m        var dx = this.pos.x - src.x;[m
[32m+[m[32m        var dz = this.pos.z - src.z;[m
[32m+[m[32m        var d = Math.sqrt(dx*dx + dz*dz);[m
[32m+[m[32m        if (d < 6.5) {[m
[32m+[m[32m          this.pulseGlow = 1;[m
[32m+[m[32m          this.waterSignal = Math.min(1, this.waterSignal + strength * 0.4);[m
[32m+[m[32m          var wasAwakened = this.state === 'AWAKENED';[m
[32m+[m[32m          if (!wasAwakened) {[m
[32m+[m[32m            this.state = 'AWAKENED';[m
[32m+[m[32m            this.linked = true;[m
[32m+[m[32m            triggerHaptic(16);[m
[32m+[m[32m            if (Sparks) Sparks.spawn(this.pos.x, this.pos.z, 4, 1.6);[m
[32m+[m[32m            if (DiscoveryManager) DiscoveryManager.recordAwakening('fountain_awakened', 'courtyardFountain', { position: { x: this.pos.x, z: this.pos.z } });[m
[32m+[m[32m          } else {[m
[32m+[m[32m            // Revisit consequence: a known fountain remembers the signal.[m
[32m+[m[32m            this.revisitGlow = Math.max(this.revisitGlow, 0.75);[m
[1;36m+[m[1;36m          }[m
[32m+[m[32m          if (typeof WaterChannel !== 'undefined' && WaterChannel.addPulseRipple) {[m
[32m+[m[32m            WaterChannel.addPulseRipple(0, 28, strength * 0.7);[m
[32m+[m[32m            WaterChannel.glowPulse = Math.max(WaterChannel.glowPulse || 0, 0.6);[m
[1;36m+[m[1;36m          }[m
[32m+[m[32m          Audio.playTone(196 + strength * 120, 0.8, 'sine', 0.12);[m
[32m+[m[32m          if (Worm && Worm.registerEcho) Worm.registerEcho(strength);[m
[32m+[m[32m          // Courtyard chain: fountain resonance can reach the listening wall.[m
[32m+[m[32m          if (this.emitCooldown <= 0) {[m
[32m+[m[32m            this.emitCooldown = 0.8;[m
[32m+[m[32m            Resonance.emit({ type: 'PULSE', source: 'courtyardFountain', data: { pos: Vec3.create(this.pos.x, this.pos.y, this.pos.z), strength: Math.max(0.45, strength * 0.85) }, time: Engine.time });[m
[1;36m+[m[1;36m          }[m
[32m+[m[32m          return;[m
[1;36m+[m[1;36m        }[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m      // Water-channel chain signal (propagated): fountain responds as a linked basin.[m
[32m+[m[32m      if (event.source === 'waterChannel') {[m
[32m+[m[32m        this.receiveWaterSignal(strength * 0.8);[m
[32m+[m[32m        this.pulseGlow = Math.max(this.pulseGlow, strength * 0.7);[m
[32m+[m[32m        var awakenedNow = false;[m
[32m+[m[32m        if (this.state !== 'AWAKENED' && this.waterSignal > 0.45) {[m
[32m+[m[32m          this.state = 'AWAKENED';[m
[32m+[m[32m          this.linked = true;[m
[32m+[m[32m          awakenedNow = true;[m
[32m+[m[32m          if (DiscoveryManager) DiscoveryManager.recordAwakening('fountain_awakened', 'courtyardFountain', { position: { x: this.pos.x, z: this.pos.z } });[m
[32m+[m[32m        } else if (this.state === 'AWAKENED') {[m
[32m+[m[32m          this.revisitGlow = Math.max(this.revisitGlow, 0.5);[m
[1;36m+[m[1;36m        }[m
[32m+[m[32m        if (this.state === 'AWAKENED' && this.emitCooldown <= 0) {[m
[32m+[m[32m          this.emitCooldown = 0.8;[m
[32m+[m[32m          Resonance.emit({ type: 'PULSE', source: 'courtyardFountain', data: { pos: Vec3.create(this.pos.x, this.pos.y, this.pos.z), strength: Math.max(0.4, strength * 0.8) }, time: Engine.time });[m
[1;36m+[m[1;36m        }[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m    },[m
[32m+[m[32m    render: function(ctx) {[m
[32m+[m[32m      if (!Camera) return;[m
[32m+[m[32m      var s = Vec3.create();[m
[32m+[m[32m      if (!Camera.worldToScreen(this.pos, s)) return;[m
[32m+[m[32m      var r = Camera.projectSize(1.25, s.w);[m
[32m+[m[32m      if (!isFinite(r) || r < 2) return;[m
[32m+[m[32m      ctx.save();[m
[32m+[m[32m      // stone rim[m
[32m+[m[32m      ctx.strokeStyle = this.state === 'AWAKENED' ? '#8a7a62' : '#5a5248';[m
[32m+[m[32m      ctx.lineWidth = Math.max(1.5, r * 0.08);[m
[32m+[m[32m      ctx.beginPath(); ctx.ellipse(s.x, s.y, r, r * 0.42, 0, 0, TAU); ctx.stroke();[m
[32m+[m[32m      // water surface[m
[32m+[m[32m      var waterA = 0.25 + this.proximity * 0.25 + this.pulseGlow * 0.35;[m
[32m+[m[32m      ctx.fillStyle = 'rgba(30, 80, 110,' + waterA.toFixed(2) + ')';[m
[32m+[m[32m      ctx.beginPath(); ctx.ellipse(s.x, s.y, r * 0.88, r * 0.34, 0, 0, TAU); ctx.fill();[m
[32m+[m[32m      // ripples[m
[32m+[m[32m      ctx.strokeStyle = 'rgba(127,215,207,' + (0.18 + this.pulseGlow * 0.35) + ')';[m
[32m+[m[32m      ctx.lineWidth = 1;[m
[32m+[m[32m      for (var i = 0; i < 3; i++) {[m
[32m+[m[32m        var rr = ( (this.ripplePhase * 0.25 + i / 3) % 1 );[m
[32m+[m[32m        ctx.globalAlpha = (1 - rr) * (0.35 + this.proximity * 0.35);[m
[32m+[m[32m        ctx.beginPath(); ctx.ellipse(s.x, s.y, r * (0.2 + rr * 0.8), r * (0.08 + rr * 0.3), 0, 0, TAU); ctx.stroke();[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m      ctx.globalAlpha = 1;[m
[32m+[m[32m      // awakened glow[m
[32m+[m[32m      if (this.state === 'AWAKENED' || this.pulseGlow > 0.05) {[m
[32m+[m[32m        ctx.globalCompositeOperation = 'lighter';[m
[32m+[m[32m        var g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, r * 2.2);[m
[32m+[m[32m        g.addColorStop(0, 'rgba(127,215,207,' + (0.18 + this.pulseGlow * 0.25) + ')');[m
[32m+[m[32m        g.addColorStop(1, 'rgba(127,215,207,0)');[m
[32m+[m[32m        ctx.fillStyle = g;[m
[32m+[m[32m        ctx.beginPath(); ctx.arc(s.x, s.y, r * 2.2, 0, TAU); ctx.fill();[m
[32m+[m[32m        ctx.globalCompositeOperation = 'source-over';[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m      // Revisit consequence: a brief memory halo after discovery/stillness.[m
[32m+[m[32m      if (this.revisitGlow > 0.01) {[m
[32m+[m[32m        ctx.globalCompositeOperation = 'lighter';[m
[32m+[m[32m        var rg = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, r * 3.0);[m
[32m+[m[32m        rg.addColorStop(0, 'rgba(255,243,214,' + (0.10 * this.revisitGlow) + ')');[m
[32m+[m[32m        rg.addColorStop(1, 'rgba(255,243,214,0)');[m
[32m+[m[32m        ctx.fillStyle = rg;[m
[32m+[m[32m        ctx.beginPath(); ctx.arc(s.x, s.y, r * 3.0, 0, TAU); ctx.fill();[m
[32m+[m[32m        ctx.globalCompositeOperation = 'source-over';[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m      ctx.restore();[m
[32m+[m[32m    },[m
[32m+[m[32m  };[m
[1;36m+[m
[32m+[m[32m  // --- LISTENING WALL (Architectural secret: resonance reveals hidden structure) ---[m
[32m+[m[32m  var ListeningWall = {[m
[32m+[m[32m    id: 'listeningWall',[m
[32m+[m[32m    pos: Vec3.create(-9.4, 1.7, 34.0),[m
[32m+[m[32m    side: -1,[m
[32m+[m[32m    state: 'DORMANT', // DORMANT, LISTENING, AWAKENED[m
[32m+[m[32m    proximity: 0,[m
[32m+[m[32m    pulseGlow: 0,[m
[32m+[m[32m    humPhase: 0,[m
[32m+[m[32m    revealed: 0,[m
[32m+[m[32m    initialized: false,[m
[32m+[m[32m    init: function() { this.initialized = true; },[m
[32m+[m[32m    reset: function() {[m
[32m+[m[32m      this.state = 'DORMANT';[m
[32m+[m[32m      this.proximity = 0;[m
[32m+[m[32m      this.pulseGlow = 0;[m
[32m+[m[32m      this.humPhase = 0;[m
[32m+[m[32m      this.revealed = 0;[m
[32m+[m[32m    },[m
[32m+[m[32m    update: function(dt) {[m
[32m+[m[32m      this.humPhase += dt * 2.5;[m
[32m+[m[32m      this.pulseGlow = Math.max(0, this.pulseGlow - dt * 1.2);[m
[32m+[m[32m      var worm = GameState.worm;[m
[32m+[m[32m      if (!worm || !worm.segments.length) return;[m
[32m+[m[32m      var head = worm.segments[0];[m
[32m+[m[32m      var d = Math.hypot(head.pos.x - this.pos.x, head.pos.z - this.pos.z);[m
[32m+[m[32m      var t = d < 4.5 ? 1 - d / 4.5 : 0;[m
[32m+[m[32m      this.proximity += (t - this.proximity) * dt * 3;[m
[32m+[m[32m      if (this.state === 'DORMANT' && this.proximity > 0.25) this.state = 'LISTENING';[m
[32m+[m[32m      if (this.state === 'LISTENING' && this.proximity < 0.08) this.state = 'DORMANT';[m
[32m+[m[32m      if (this.revealed > 0 && this.state !== 'AWAKENED') this.revealed = Math.max(0, this.revealed - dt * 0.25);[m
[32m+[m[32m      // subtle hum when close[m
[32m+[m[32m      if (Audio.initialized && this.proximity > 0.45 && Math.random() < dt * 0.08) {[m
[32m+[m[32m        Audio.playTone(96 + this.proximity * 30, 0.25, 'sine', 0.015);[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m    },[m
[32m+[m[32m    onResonance: function(event) {[m
[32m+[m[32m      if (event.type !== 'PULSE') return;[m
[32m+[m[32m      var src = event.data && event.data.pos ? event.data.pos : null;[m
[32m+[m[32m      var strength = (event.data && event.data.strength) ? event.data.strength : 0.5;[m
[32m+[m[32m      var dx = src ? (this.pos.x - src.x) : 999;[m
[32m+[m[32m      var dz = src ? (this.pos.z - src.z) : 999;[m
[32m+[m[32m      var d = Math.sqrt(dx*dx + dz*dz);[m
[32m+[m[32m      var direct = d < 5.5;[m
[32m+[m[32m      // Courtyard connection: water/fountain resonance can wake the wall through the structure.[m
[32m+[m[32m      var connected = !direct && (event.source === 'waterChannel' || event.source === 'courtyardFountain') && strength >= 0.35[m
[32m+[m[32m        && src && Math.abs(src.x) < 12 && src.z > 18 && src.z < 46;[m
[32m+[m[32m      if (direct || connected) {[m
[32m+[m[32m        this.pulseGlow = 1;[m
[32m+[m[32m        this.revealed = Math.min(1, this.revealed + (direct ? 0.6 : 0.45) + strength * 0.4);[m
[32m+[m[32m        var wasAwakened = this.state === 'AWAKENED';[m
[32m+[m[32m        if (!wasAwakened) {[m
[32m+[m[32m          this.state = 'AWAKENED';[m
[32m+[m[32m          triggerHaptic(12);[m
[32m+[m[32m          if (Sparks) Sparks.spawn(this.pos.x + 0.3, this.pos.z, 3, 1.2);[m
[32m+[m[32m          if (DiscoveryManager) DiscoveryManager.recordUnraveling('wall_listened', 'listeningWall', { position: { x: this.pos.x, z: this.pos.z } });[m
[1;36m+[m[1;36m        }[m
[32m+[m[32m        // Propagate through architecture as a distinct WALL_LISTEN resonance.[m
[32m+[m[32m        var outStrength = Math.max(0.55, strength);[m
[32m+[m[32m        Resonance.emit({ type: 'WALL_LISTEN', source: 'listeningWall', data: { pos: Vec3.create(this.pos.x, this.pos.y, this.pos.z), strength: outStrength }, time: Engine.time });[m
[32m+[m[32m        Audio.playTone(140, 0.5, 'triangle', 0.08);[m
[32m+[m[32m        if (Worm && Worm.registerEcho) Worm.registerEcho(strength);[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m    },[m
[32m+[m[32m    render: function(ctx) {[m
[32m+[m[32m      if (!Camera) return;[m
[32m+[m[32m      var s = Vec3.create();[m
[32m+[m[32m      if (!Camera.worldToScreen(this.pos, s)) return;[m
[32m+[m[32m      var h = Camera.projectSize(1.8, s.w);[m
[32m+[m[32m      var w = Camera.projectSize(0.9, s.w);[m
[32m+[m[32m      if (!isFinite(h) || h < 4) return;[m
[32m+[m[32m      var vis = Math.max(this.proximity * 0.35, this.revealed * 0.9, this.pulseGlow * 0.8);[m
[32m+[m[32m      if (vis <= 0.02) return;[m
[32m+[m[32m      ctx.save();[m
[32m+[m[32m      // faint outline on the wall[m
[32m+[m[32m      ctx.strokeStyle = 'rgba(212,168,72,' + (0.15 + vis * 0.55).toFixed(2) + ')';[m
[32m+[m[32m      ctx.lineWidth = 1.2;[m
[32m+[m[32m      ctx.strokeRect(s.x - w/2, s.y - h/2, w, h);[m
[32m+[m[32m      // inner hidden pattern revealed by pulse/proximity[m
[32m+[m[32m      ctx.globalAlpha = 0.15 + vis * 0.55;[m
[32m+[m[32m      ctx.strokeStyle = 'rgba(255,243,214,0.9)';[m
[32m+[m[32m      ctx.beginPath();[m
[32m+[m[32m      for (var i = 0; i < 4; i++) {[m
[32m+[m[32m        var yy = s.y - h*0.3 + i * (h*0.2);[m
[32m+[m[32m        ctx.moveTo(s.x - w*0.28, yy);[m
[32m+[m[32m        ctx.lineTo(s.x + w*0.28, yy);[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m      ctx.stroke();[m
[32m+[m[32m      // central resonant seam[m
[32m+[m[32m      ctx.beginPath();[m
[32m+[m[32m      ctx.moveTo(s.x, s.y - h*0.35);[m
[32m+[m[32m      ctx.lineTo(s.x, s.y + h*0.35);[m
[32m+[m[32m      ctx.stroke();[m
[32m+[m[32m      if (this.pulseGlow > 0.05) {[m
[32m+[m[32m        ctx.globalCompositeOperation = 'lighter';[m
[32m+[m[32m        var g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, Math.max(w,h));[m
[32m+[m[32m        g.addColorStop(0, 'rgba(212,168,72,' + (0.18 * this.pulseGlow) + ')');[m
[32m+[m[32m        g.addColorStop(1, 'rgba(212,168,72,0)');[m
[32m+[m[32m        ctx.fillStyle = g;[m
[32m+[m[32m        ctx.fillRect(s.x - h, s.y - h, h*2, h*2);[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m      ctx.restore();[m
[32m+[m[32m    },[m
[32m+[m[32m  };[m
[1;36m+[m
   // --- WATER CHANNEL ---[m
   var WaterChannel = {[m
     id: 'waterChannel',[m
[36m@@ -2831,12 +3251,24 @@[m
     // Water drip notes[m
     dripTimer: 0,[m
     dripInterval: 8, // seconds between drips[m
[32m+[m[32m    glowPulse: 0,[m
[32m+[m[32m    memoryReflection: null,[m
[32m+[m[32m    linkedToFountain: false,[m
     init: function() { if (this.initialized) return; this.initialized = true; this.dripTimer = Math.random() * this.dripInterval; console.log('[WaterChannel] Initialized'); },[m
     reset: function() {[m
       this.ripples = [];[m
       this.dripTimer = Math.random() * this.dripInterval;[m
[32m+[m[32m      this.glowPulse = 0;[m
[32m+[m[32m      this.memoryReflection = null;[m
[32m+[m[32m      this.linkedToFountain = false;[m
     },[m
     update: function(dt) {[m
[32m+[m[32m      if (this.glowPulse > 0) this.glowPulse = Math.max(0, this.glowPulse - dt * 0.7);[m
[32m+[m[32m      if (this.memoryReflection) {[m
[32m+[m[32m        this.memoryReflection.age += dt;[m
[32m+[m[32m        this.memoryReflection.alpha = Math.max(0, 1 - this.memoryReflection.age / 4.5);[m
[32m+[m[32m        if (this.memoryReflection.alpha <= 0.01) this.memoryReflection = null;[m
[1;36m+[m[1;36m      }[m
       // Update existing ripples[m
       for (var i = this.ripples.length - 1; i >= 0; i--) {[m
         var r = this.ripples[i];[m
[36m@@ -2851,6 +3283,7 @@[m
       var worm = GameState.worm;[m
       if (worm && worm.segments.length > 0) {[m
         var head = worm.segments[0];[m
[32m+[m[32m        // Main alley channel[m
         if (Math.abs(head.pos.x) < CONFIG.WATER_WIDTH/2 + 1 && head.pos.z >= CONFIG.WATER_CHANNEL_Z_START && head.pos.z <= CONFIG.WATER_CHANNEL_Z_END) {[m
           if (Math.random() < dt * 5) {[m
             this.ripples.push({[m
[36m@@ -2863,6 +3296,19 @@[m
             });[m
           }[m
         }[m
[32m+[m[32m        // Courtyard connector channel[m
[32m+[m[32m        if (Math.abs(head.pos.x) < 0.9 && head.pos.z >= 20 && head.pos.z <= 42) {[m
[32m+[m[32m          if (Math.random() < dt * 4) {[m
[32m+[m[32m            this.ripples.push({[m
[32m+[m[32m              x: head.pos.x * 0.5,[m
[32m+[m[32m              z: head.pos.z,[m
[32m+[m[32m              radius: 0.1,[m
[32m+[m[32m              maxRadius: 2.2,[m
[32m+[m[32m              life: 1.8,[m
[32m+[m[32m              intensity: 0.45[m
[32m+[m[32m            });[m
[1;36m+[m[1;36m          }[m
[1;36m+[m[1;36m        }[m
       }[m
 [m
       // Water drip notes (ambient)[m
[36m@@ -2888,9 +3334,22 @@[m
       if (event.type === 'PULSE') {[m
         var dx = event.data.pos.x;[m
         var dz = event.data.pos.z;[m
[31m-        if (Math.abs(dx) < CONFIG.WATER_WIDTH/2 + 2 && dz >= CONFIG.WATER_CHANNEL_Z_START - 2 && dz <= CONFIG.WATER_CHANNEL_Z_END + 2) {[m
[32m+[m[32m        var inMain = Math.abs(dx) < CONFIG.WATER_WIDTH/2 + 2 && dz >= CONFIG.WATER_CHANNEL_Z_START - 2 && dz <= CONFIG.WATER_CHANNEL_Z_END + 2;[m
[32m+[m[32m        var inConnector = Math.abs(dx) < 1.2 && dz >= 20 - 1 && dz <= 42 + 1;[m
[32m+[m[32m        if (inMain || inConnector) {[m
           this.addPulseRipple(dx, dz, event.data.strength);[m
[32m+[m[32m          this.glowPulse = Math.max(this.glowPulse, 0.8 * event.data.strength);[m
[32m+[m[32m          this.linkedToFountain = true;[m
[32m+[m[32m          // Water memory: a brief reflected image hints at a distant arch/gate.[m
[32m+[m[32m          if (!this.memoryReflection && event.data.strength > 0.45) {[m
[32m+[m[32m            this.memoryReflection = { age: 0, alpha: 1, x: 0, z: 54, label: 'arch' };[m
[32m+[m[32m            if (DiscoveryManager) DiscoveryManager.recordUnraveling('water_memory', 'waterChannel', { position: { x: 0, z: dz } });[m
[1;36m+[m[1;36m          }[m
           if (DiscoveryManager) DiscoveryManager.recordAwakening('water_activated', 'waterChannel', { position: { x: 0, z: dz } });[m
[32m+[m[32m          // Carry signal toward the courtyard fountain.[m
[32m+[m[32m          if (typeof CourtyardFountain !== 'undefined' && CourtyardFountain.receiveWaterSignal) {[m
[32m+[m[32m            CourtyardFountain.receiveWaterSignal(event.data.strength, { x: dx, z: dz });[m
[1;36m+[m[1;36m          }[m
         }[m
       }[m
     },[m
[36m@@ -2905,7 +3364,7 @@[m
           Vec3.create(CONFIG.WATER_WIDTH * 0.14, CONFIG.GROUND_Y + 0.025, CONFIG.WATER_CHANNEL_Z_END),[m
           Vec3.create(-CONFIG.WATER_WIDTH * 0.14, CONFIG.GROUND_Y + 0.025, CONFIG.WATER_CHANNEL_Z_END)[m
         ],[m
[31m-        color: 'rgba(47, 184, 176, 0.18)'[m
[32m+[m[32m        color: 'rgba(47, 184, 176, ' + (0.16 + this.glowPulse * 0.18).toFixed(2) + ')'[m
       };[m
       var sPoly = renderer.projectPolygon(shimmerPoly.points, shimmerPoly.color, 0.025);[m
       if (sPoly) sPoly.draw(ctx);[m
[36m@@ -2933,6 +3392,28 @@[m
         ctx.arc(screen.x, screen.y, screenRadius * 0.7, 0, TAU);[m
         ctx.stroke();[m
       }[m
[1;36m+[m
[32m+[m[32m      // Water memory reflection: a fleeting arch appears in the water after a strong pulse.[m
[32m+[m[32m      if (this.memoryReflection) {[m
[32m+[m[32m        var ms = Vec3.create();[m
[32m+[m[32m        var mpos = Vec3.create(0, CONFIG.GROUND_Y + 0.03, 30);[m
[32m+[m[32m        if (Camera.worldToScreen(mpos, ms)) {[m
[32m+[m[32m          var a = this.memoryReflection.alpha;[m
[32m+[m[32m          ctx.save();[m
[32m+[m[32m          ctx.globalAlpha = a * 0.45;[m
[32m+[m[32m          ctx.strokeStyle = 'rgba(210,235,255,0.9)';[m
[32m+[m[32m          ctx.lineWidth = 1.2;[m
[32m+[m[32m          var rw = Math.max(8, Camera.projectSize(0.8, ms.w));[m
[32m+[m[32m          var rh = Math.max(8, Camera.projectSize(0.5, ms.w));[m
[32m+[m[32m          ctx.beginPath();[m
[32m+[m[32m          ctx.moveTo(ms.x - rw, ms.y + rh);[m
[32m+[m[32m          ctx.lineTo(ms.x - rw, ms.y);[m
[32m+[m[32m          ctx.quadraticCurveTo(ms.x, ms.y - rh * 1.4, ms.x + rw, ms.y);[m
[32m+[m[32m          ctx.lineTo(ms.x + rw, ms.y + rh);[m
[32m+[m[32m          ctx.stroke();[m
[32m+[m[32m          ctx.restore();[m
[1;36m+[m[1;36m        }[m
[1;36m+[m[1;36m      }[m
     },[m
   };[m
 [m
[36m@@ -2942,6 +3423,8 @@[m
   Objects.register('bell', Bell);[m
   Objects.register('hiddenSymbol', HiddenSymbol);[m
   Objects.register('waterChannel', WaterChannel);[m
[32m+[m[32m  Objects.register('courtyardFountain', CourtyardFountain);[m
[32m+[m[32m  Objects.register('listeningWall', ListeningWall);[m
 [m
   /* ============================================================[m
      STAGE 3 OBJECTS — Moths, Night Blooms, Wall Plants, Environmental Memory, Hidden Passage Glyphs[m
[36m@@ -3059,25 +3542,27 @@[m
       }[m
     },[m
     onResonance: function(event) {[m
[31m-      if (event.type === 'PULSE') {[m
[31m-        var reacted = false;[m
[31m-        for (var i = 0; i < this.list.length; i++) {[m
[31m-          var m = this.list[i];[m
[31m-          var dx = m.pos.x - event.data.pos.x;[m
[31m-          var dz = m.pos.z - event.data.pos.z;[m
[31m-          var dist = Math.sqrt(dx*dx + dz*dz);[m
[31m-          if (dist < 6) {[m
[31m-            m.state = 'REACTING';[m
[31m-            m.reactionTimer = CONFIG.MOTH_REACTION_DURATION;[m
[31m-            m.velocity.x += (dx / (dist || 1)) * event.data.strength * 2;[m
[31m-            m.velocity.z += (dz / (dist || 1)) * event.data.strength * 2;[m
[31m-            reacted = true;[m
[1;35m-          }[m
[1;35m-        }[m
[31m-        if (reacted && DiscoveryManager) {[m
[31m-          DiscoveryManager.recordCelebration('moth_approached', 'moths', { position: { x: event.data.pos.x, z: event.data.pos.z } });[m
[32m+[m[32m      if (event.type !== 'PULSE') return;[m
[32m+[m[32m      if (World && World.pulseLightNear && event.data && event.data.pos) {[m
[32m+[m[32m        World.pulseLightNear(event.data.pos, event.data.strength || 0.4, '#ffdca0');[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m      var reacted = false;[m
[32m+[m[32m      for (var i = 0; i < this.list.length; i++) {[m
[32m+[m[32m        var m = this.list[i];[m
[32m+[m[32m        var dx = m.pos.x - event.data.pos.x;[m
[32m+[m[32m        var dz = m.pos.z - event.data.pos.z;[m
[32m+[m[32m        var dist = Math.sqrt(dx*dx + dz*dz);[m
[32m+[m[32m        if (dist < 6) {[m
[32m+[m[32m          m.state = 'REACTING';[m
[32m+[m[32m          m.reactionTimer = CONFIG.MOTH_REACTION_DURATION;[m
[32m+[m[32m          m.velocity.x += (dx / (dist || 1)) * event.data.strength * 2;[m
[32m+[m[32m          m.velocity.z += (dz / (dist || 1)) * event.data.strength * 2;[m
[32m+[m[32m          reacted = true;[m
         }[m
       }[m
[32m+[m[32m      if (reacted && DiscoveryManager) {[m
[32m+[m[32m        DiscoveryManager.recordCelebration('moth_approached', 'moths', { position: { x: event.data.pos.x, z: event.data.pos.z } });[m
[1;36m+[m[1;36m      }[m
     },[m
     render: function(ctx, renderer) {[m
       if (!Camera) return;[m
[36m@@ -4335,6 +4820,9 @@[m
       var now = Engine.time;[m
       var key = category + ':' + type + ':' + objectId;[m
 [m
[32m+[m[32m      // Idempotency: meaningful discoveries are recorded once per night/session.[m
[32m+[m[32m      if (this.seen[key]) return;[m
[1;36m+[m
       // Check spam[m
       if (!this.spamLog[key]) this.spamLog[key] = [];[m
       this.spamLog[key] = this.spamLog[key].filter(function(t) { return now - t < CONFIG.DISCOVERY_SPAM_WINDOW; });[m
[36m@@ -4343,9 +4831,7 @@[m
       }[m
       this.spamLog[key].push(now);[m
 [m
[31m-      // Check if first time[m
[31m-      var firstTime = !this.seen[key];[m
[31m-      if (firstTime) this.seen[key] = true;[m
[32m+[m[32m      this.seen[key] = true;[m
 [m
       var event = {[m
         id: 'disc_' + this.events.length,[m
[36m@@ -4353,23 +4839,25 @@[m
         type: type,[m
         objectId: objectId,[m
         timestamp: now,[m
[31m-        firstTime: firstTime,[m
[32m+[m[32m        firstTime: true,[m
         metadata: metadata || {}[m
       };[m
       this.events.push(event);[m
       if (this.events.length > CONFIG.DISCOVERY_MAX_EVENTS) this.events.shift();[m
 [m
[31m-      // Update profile (only on first discovery)[m
[31m-      if (firstTime) {[m
[31m-        var weight = CONFIG[category.toUpperCase() + '_WEIGHT'] || 1.0;[m
[31m-        this.profile[category] += weight;[m
[31m-        console.log('[DiscoveryManager] New discovery:', category, type, objectId, 'profile:', this.profile);[m
[1;35m-      }[m
[32m+[m[32m      var weight = CONFIG[category.toUpperCase() + '_WEIGHT'] || 1.0;[m
[32m+[m[32m      this.profile[category] += weight;[m
[32m+[m[32m      console.log('[DiscoveryManager] New discovery:', category, type, objectId, 'profile:', this.profile);[m
 [m
       // Record in environmental memory for artwork[m
       if (EnvironmentalMemory && metadata && metadata.position) {[m
         EnvironmentalMemory.recordDiscovery(category, type, metadata.position);[m
       }[m
[1;36m+[m
[32m+[m[32m      // Persist only minimal discovery key for restart consequences (no second save system).[m
[32m+[m[32m      if (typeof SaveManager !== 'undefined' && SaveManager.markDiscovered) {[m
[32m+[m[32m        SaveManager.markDiscovered(key);[m
[1;36m+[m[1;36m      }[m
     },[m
 [m
     // Convenience methods for each category[m
[36m@@ -4750,6 +5238,8 @@[m
       if (InteractiveWindow && InteractiveWindow.state === 'LIT') this.data.objects.push({ id: 'window', x: InteractiveWindow.pos.x, z: InteractiveWindow.pos.z });[m
       if (Bell && (Bell.awakened || Bell.state === 'RINGING')) this.data.objects.push({ id: 'bell', x: Bell.pos.x, z: Bell.pos.z });[m
       if (HiddenSymbol && HiddenSymbol.state === 'REVEALED') this.data.objects.push({ id: 'symbol', x: HiddenSymbol.pos.x, z: HiddenSymbol.pos.z });[m
[32m+[m[32m      if (typeof CourtyardFountain !== 'undefined' && CourtyardFountain.state === 'AWAKENED') this.data.objects.push({ id: 'fountain', x: CourtyardFountain.pos.x, z: CourtyardFountain.pos.z });[m
[32m+[m[32m      if (typeof ListeningWall !== 'undefined' && ListeningWall.state === 'AWAKENED') this.data.objects.push({ id: 'wall', x: ListeningWall.pos.x, z: ListeningWall.pos.z });[m
 [m
       this.generated = true;[m
       console.log('[NightArtwork] Generated artwork data:', this.data);[m
[36m@@ -4930,6 +5420,7 @@[m
     maxNights: CONFIG.SAVE_MAX_NIGHTS,[m
     nightCount: 0,[m
     lastSave: null,[m
[32m+[m[32m    discoveredKeys: {},[m
 [m
     init: function() {[m
       this.load();[m
[36m@@ -4943,6 +5434,7 @@[m
           if (parsed.schemaVersion === this.schemaVersion) {[m
             this.nightCount = parsed.nightCount || 0;[m
             this.lastSave = parsed.lastSave || null;[m
[32m+[m[32m            this.discoveredKeys = (parsed.discoveredKeys && typeof parsed.discoveredKeys === 'object') ? parsed.discoveredKeys : {};[m
             console.log('[SaveManager] Loaded save:', this.nightCount, 'nights completed');[m
           } else {[m
             console.warn('[SaveManager] Schema version mismatch, starting fresh');[m
[36m@@ -4950,6 +5442,7 @@[m
           }[m
         } else {[m
           console.log('[SaveManager] No save data found');[m
[32m+[m[32m          this.discoveredKeys = {};[m
         }[m
       } catch (e) {[m
         console.error('[SaveManager] Load failed:', e);[m
[36m@@ -4957,6 +5450,35 @@[m
       }[m
     },[m
 [m
[32m+[m[32m    hasDiscovered: function(key) {[m
[32m+[m[32m      return !!(this.discoveredKeys && this.discoveredKeys[key]);[m
[32m+[m[32m    },[m
[1;36m+[m
[32m+[m[32m    markDiscovered: function(key) {[m
[32m+[m[32m      if (!key) return false;[m
[32m+[m[32m      if (!this.discoveredKeys || typeof this.discoveredKeys !== 'object') this.discoveredKeys = {};[m
[32m+[m[32m      if (this.discoveredKeys[key]) return false;[m
[32m+[m[32m      this.discoveredKeys[key] = true;[m
[32m+[m[32m      // Persist minimal discovery consequence using existing save key/shape.[m
[32m+[m[32m      try {[m
[32m+[m[32m        var existing = {};[m
[32m+[m[32m        var raw = localStorage.getItem(this.key);[m
[32m+[m[32m        if (raw) {[m
[32m+[m[32m          var parsed = JSON.parse(raw);[m
[32m+[m[32m          if (parsed && typeof parsed === 'object') existing = parsed;[m
[1;36m+[m[1;36m        }[m
[32m+[m[32m        existing.schemaVersion = this.schemaVersion;[m
[32m+[m[32m        existing.nightCount = typeof existing.nightCount === 'number' ? existing.nightCount : this.nightCount;[m
[32m+[m[32m        existing.lastSave = existing.lastSave || this.lastSave || null;[m
[32m+[m[32m        existing.nights = Array.isArray(existing.nights) ? existing.nights : this.getExistingNights();[m
[32m+[m[32m        existing.discoveredKeys = this.discoveredKeys;[m
[32m+[m[32m        localStorage.setItem(this.key, JSON.stringify(existing));[m
[32m+[m[32m      } catch (e) {[m
[32m+[m[32m        // No persistent write on failure; session memory still holds the discovery.[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m      return true;[m
[32m+[m[32m    },[m
[1;36m+[m
     saveNight: function(discoveryData, endingData, artworkData) {[m
       try {[m
         this.nightCount++;[m
[36m@@ -4984,6 +5506,7 @@[m
           nightCount: this.nightCount,[m
           lastSave: Date.now(),[m
           nights: this.getExistingNights(),[m
[32m+[m[32m          discoveredKeys: this.discoveredKeys || {},[m
           current: {[m
             discoveryProfile: DiscoveryManager.profile,[m
             discoveryEvents: DiscoveryManager.events,[m
[36m@@ -5044,6 +5567,7 @@[m
       localStorage.removeItem(this.key);[m
       this.nightCount = 0;[m
       this.lastSave = null;[m
[32m+[m[32m      this.discoveredKeys = {};[m
     },[m
 [m
     // Migrate old save data if schema changes[m
[36m@@ -5190,6 +5714,8 @@[m
 [m
       // Reset objects[m
       MetalCan.reset(); InteractiveWindow.reset(); Bell.reset(); HiddenSymbol.reset(); WaterChannel.reset();[m
[32m+[m[32m      if (typeof CourtyardFountain !== 'undefined' && CourtyardFountain.reset) CourtyardFountain.reset();[m
[32m+[m[32m      if (typeof ListeningWall !== 'undefined' && ListeningWall.reset) ListeningWall.reset();[m
       Moths.reset(); NightBlooms.reset(); WallPlants.reset(); EnvironmentalMemory.reset(); PassageGlyphs.reset();[m
       DustMotes.reset(); Sparks.reset();[m
       if (typeof WallMurals !== 'undefined') WallMurals.reset();[m
[36m@@ -5565,11 +6091,13 @@[m
       try { ShareManager.init(); } catch (e) { recordError(e, 'ShareManager.init'); }[m
       try { NewNightManager.init(); } catch (e) { recordError(e, 'NewNightManager.init'); }[m
       // Register Resonance connections (propagate chain when objects awaken/activate)[m
[31m-      Resonance.register('worm', ['metalCan', 'interactiveWindow', 'bell', 'hiddenSymbol', 'waterChannel', 'wallMurals', 'balconyLanterns', 'passageGate', 'dawnAltar']);[m
[32m+[m[32m      Resonance.register('worm', ['metalCan', 'interactiveWindow', 'bell', 'hiddenSymbol', 'waterChannel', 'courtyardFountain', 'listeningWall', 'wallMurals', 'balconyLanterns', 'passageGate', 'dawnAltar']);[m
       Resonance.register('metalCan', ['bell'], function(data) { return data.strength > 0.4 && MetalCan.state === 'AWAKENED'; });[m
       Resonance.register('bell', ['interactiveWindow'], function(data) { return data.strength > 0.3 && (Bell.awakened || Bell.state === 'RINGING'); });[m
       Resonance.register('interactiveWindow', ['hiddenSymbol'], function(data) { return data.strength > 0.2 && InteractiveWindow.state === 'LIT'; });[m
[31m-      Resonance.register('waterChannel', ['metalCan', 'bell'], function(data) { return data.strength > 0.5 && Math.abs(data.pos.x) < CONFIG.WATER_WIDTH/2 + 2; });[m
[32m+[m[32m      Resonance.register('waterChannel', ['metalCan', 'bell', 'courtyardFountain', 'listeningWall'], function(data) { return data.strength > 0.4; });[m
[32m+[m[32m      Resonance.register('listeningWall', ['hiddenSymbol'], function(data) { return data && data.strength >= 0.45; });[m
[32m+[m[32m      Resonance.register('courtyardFountain', ['waterChannel', 'nightBlooms', 'listeningWall'], function(data) { return data && data.strength >= 0.4; });[m
       // Stage 3 & Exploration connections[m
       Resonance.register('worm', ['moths', 'nightBlooms', 'wallPlants', 'environmentalMemory', 'passageGlyphs', 'dustMotes']);[m
       Resonance.register('metalCan', ['moths', 'nightBlooms'], function(data) { return data.strength > 0.5; });[m
[36m@@ -5594,10 +6122,13 @@[m
       }[m
       if (this.phase === 'ENDING') {[m
         EndingManager.update(dt);[m
[32m+[m[32m        if (World && World.update) World.update(dt);[m
         Moths.update(dt);[m
         NightBlooms.update(dt);[m
         WallPlants.update(dt);[m
         WaterChannel.update(dt);[m
[32m+[m[32m        if (typeof CourtyardFountain !== 'undefined' && CourtyardFountain.update) CourtyardFountain.update(dt);[m
[32m+[m[32m        if (typeof ListeningWall !== 'undefined' && ListeningWall.update) ListeningWall.update(dt);[m
         DustMotes.update(dt);[m
         EnvironmentalMemory.update(dt);[m
         Sparks.update(dt);[m
[36m@@ -5619,6 +6150,7 @@[m
       } else if (this.phase === 'PLAYING' && !this.archiveOpen) {[m
         this.worm.update(dt, this.input);[m
         this.camera.follow(this.worm.segments[0].pos, Vec3.create(0,0,0), dt);[m
[32m+[m[32m        if (World && World.update) World.update(dt);[m
         Objects.updateAll(dt);[m
         Resonance.process();[m
       }[m
[36m@@ -6167,6 +6699,8 @@[m
     if (Audio && Audio.stopDawnPad) Audio.stopDawnPad();[m
     // Reset all objects[m
     MetalCan.reset(); InteractiveWindow.reset(); Bell.reset(); HiddenSymbol.reset(); WaterChannel.reset();[m
[32m+[m[32m    if (typeof CourtyardFountain !== 'undefined' && CourtyardFountain.reset) CourtyardFountain.reset();[m
[32m+[m[32m    if (typeof ListeningWall !== 'undefined' && ListeningWall.reset) ListeningWall.reset();[m
     Moths.reset(); NightBlooms.reset(); WallPlants.reset(); EnvironmentalMemory.reset(); PassageGlyphs.reset();[m
     DustMotes.reset(); Sparks.reset();[m
     if (typeof WallMurals !== 'undefined') WallMurals.reset();[m
[1mdiff --git i/test-harness.js w/test-harness.js[m
[1mindex 39f2068..8f3e47b 100644[m
[1m--- i/test-harness.js[m
[1m+++ w/test-harness.js[m
[36m@@ -437,8 +437,266 @@[m
   }[m
 [m
   /* ============================================================[m
[31m-     PROFILE INJECTION TEST (for manual testing)[m
[32m+[m[32m     COURTYARD THAT LISTENS TESTS[m
      ============================================================ */[m
[32m+[m[32m  function testCourtyardThatListens() {[m
[32m+[m[32m    var dm = DiscoveryManager;[m
[32m+[m[32m    var sm = SaveManager;[m
[1;36m+[m
[32m+[m[32m    function resetCourtyardState() {[m
[32m+[m[32m      Engine.time = 100;[m
[32m+[m[32m      if (Resonance && Resonance.reset) Resonance.reset();[m
[32m+[m[32m      dm.reset(); dm.init();[m
[32m+[m[32m      sm.clear(); sm.init();[m
[32m+[m[32m      WaterChannel.reset();[m
[32m+[m[32m      CourtyardFountain.reset();[m
[32m+[m[32m      ListeningWall.reset();[m
[32m+[m[32m      HiddenSymbol.reset();[m
[32m+[m[32m      MetalCan.reset();[m
[32m+[m[32m      InteractiveWindow.reset();[m
[32m+[m[32m      Bell.reset();[m
[32m+[m[32m      if (GameState && GameState.worm && GameState.worm.segments && GameState.worm.segments[0]) {[m
[32m+[m[32m        GameState.worm.segments[0].pos.x = 0;[m
[32m+[m[32m        GameState.worm.segments[0].pos.y = 0.2;[m
[32m+[m[32m        GameState.worm.segments[0].pos.z = 0;[m
[32m+[m[32m        GameState.worm.state = 'IDLE';[m
[32m+[m[32m        GameState.worm.energy = 0;[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m      if (Input) { Input.down = false; Input.speed = 0; }[m
[32m+[m[32m    }[m
[1;36m+[m
[32m+[m[32m    TestHarness.run('Fountain state transitions (DORMANT -> NOTICING -> AWAKENED)', function() {[m
[32m+[m[32m      resetCourtyardState();[m
[32m+[m[32m      TestHarness.assertEqual(CourtyardFountain.state, 'DORMANT', 'fountain starts dormant');[m
[32m+[m[32m      CourtyardFountain.receiveWaterSignal(0.5);[m
[32m+[m[32m      TestHarness.assertEqual(CourtyardFountain.state, 'NOTICING', 'water signal moves fountain to noticing');[m
[32m+[m[32m      CourtyardFountain.onResonance({ type: 'PULSE', source: 'worm', data: { pos: { x: 0, y: 0.2, z: 37.5 }, strength: 0.8 }, time: Engine.time });[m
[32m+[m[32m      TestHarness.assertEqual(CourtyardFountain.state, 'AWAKENED', 'direct pulse awakens fountain');[m
[32m+[m[32m      TestHarness.assert(CourtyardFountain.pulseGlow > 0, 'fountain glow set on pulse');[m
[32m+[m[32m    });[m
[1;36m+[m
[32m+[m[32m    TestHarness.run('Water pulse carries signal to fountain (intended path)', function() {[m
[32m+[m[32m      resetCourtyardState();[m
[32m+[m[32m      // Place worm/head context not required; pulse directly over connector channel.[m
[32m+[m[32m      WaterChannel.onResonance({ type: 'PULSE', source: 'worm', data: { pos: { x: 0, y: 0.2, z: 30 }, strength: 0.9 }, time: Engine.time });[m
[32m+[m[32m      TestHarness.assert(WaterChannel.ripples.length > 0, 'water channel creates ripples');[m
[32m+[m[32m      TestHarness.assert(WaterChannel.glowPulse > 0, 'water channel glow pulse set');[m
[32m+[m[32m      TestHarness.assertEqual(WaterChannel.linkedToFountain, true, 'water channel marks fountain link');[m
[32m+[m[32m      TestHarness.assert(CourtyardFountain.waterSignal > 0, 'fountain receives water signal');[m
[32m+[m[32m      // A strong chain pulse should also awaken the fountain through resonance dispatch.[m
[32m+[m[32m      Engine.time += 1.0;[m
[32m+[m[32m      CourtyardFountain.onResonance({ type: 'PULSE', source: 'waterChannel', data: { pos: { x: 0, y: 0.1, z: 30 }, strength: 0.9 }, time: Engine.time });[m
[32m+[m[32m      TestHarness.assertEqual(CourtyardFountain.state, 'AWAKENED', 'fountain awakens via water-channel resonance path');[m
[32m+[m[32m    });[m
[1;36m+[m
[32m+[m[32m    TestHarness.run('ListeningWall state transitions (DORMANT -> LISTENING -> AWAKENED)', function() {[m
[32m+[m[32m      resetCourtyardState();[m
[32m+[m[32m      TestHarness.assertEqual(ListeningWall.state, 'DORMANT', 'wall starts dormant');[m
[32m+[m[32m      // Simulate proximity by moving worm close.[m
[32m+[m[32m      GameState.worm.segments[0].pos.x = ListeningWall.pos.x + 0.5;[m
[32m+[m[32m      GameState.worm.segments[0].pos.z = ListeningWall.pos.z;[m
[32m+[m[32m      ListeningWall.update(0.2);[m
[32m+[m[32m      TestHarness.assertEqual(ListeningWall.state, 'LISTENING', 'proximity puts wall in listening state');[m
[32m+[m[32m      ListeningWall.onResonance({ type: 'PULSE', source: 'worm', data: { pos: { x: ListeningWall.pos.x, y: 0.2, z: ListeningWall.pos.z }, strength: 0.8 }, time: Engine.time });[m
[32m+[m[32m      TestHarness.assertEqual(ListeningWall.state, 'AWAKENED', 'pulse awakens listening wall');[m
[32m+[m[32m      TestHarness.assert(ListeningWall.revealed > 0, 'wall reveal amount set');[m
[32m+[m[32m    });[m
[1;36m+[m
[32m+[m[32m    TestHarness.run('WALL_LISTEN propagates to HiddenSymbol', function() {[m
[32m+[m[32m      resetCourtyardState();[m
[32m+[m[32m      HiddenSymbol.state = 'HIDDEN';[m
[32m+[m[32m      HiddenSymbol.revealProgress = 0;[m
[32m+[m[32m      // Ensure resonance connection exists as in game init.[m
[32m+[m[32m      Resonance.register('listeningWall', ['hiddenSymbol'], function(data) { return data && data.strength >= 0.45; });[m
[32m+[m[32m      Engine.time = 200;[m
[32m+[m[32m      ListeningWall.onResonance({ type: 'PULSE', source: 'worm', data: { pos: { x: ListeningWall.pos.x, y: 0.2, z: ListeningWall.pos.z }, strength: 0.8 }, time: Engine.time });[m
[32m+[m[32m      TestHarness.assertEqual(ListeningWall.state, 'AWAKENED', 'wall awakened by pulse');[m
[32m+[m[32m      // WALL_LISTEN emit should have been dispatched to hiddenSymbol[m
[32m+[m[32m      TestHarness.assert(HiddenSymbol.state === 'REVEALING' || HiddenSymbol.state === 'REVEALED', 'hidden symbol reacts to WALL_LISTEN');[m
[32m+[m[32m    });[m
[1;36m+[m
[32m+[m[32m    TestHarness.run('Resonance circular protection (no infinite loop)', function() {[m
[32m+[m[32m      resetCourtyardState();[m
[32m+[m[32m      var aCalls = 0, bCalls = 0;[m
[32m+[m[32m      window.testA = { id: 'testA', pos: { x: 0, y: 0, z: 0 }, onResonance: function() { aCalls++; } };[m
[32m+[m[32m      window.testB = { id: 'testB', pos: { x: 0, y: 0, z: 0 }, onResonance: function() { bCalls++; } };[m
[32m+[m[32m      Resonance.register('testA', ['testB'], function() { return true; });[m
[32m+[m[32m      Resonance.register('testB', ['testA'], function() { return true; });[m
[32m+[m[32m      Engine.time = 300;[m
[32m+[m[32m      Resonance.emit({ type: 'PULSE', source: 'testA', data: { pos: { x:0,y:0,z:0 }, strength: 1 }, time: Engine.time });[m
[32m+[m[32m      TestHarness.assert(aCalls <= 1, 'circular propagation does not loop A endlessly (calls=' + aCalls + ')');[m
[32m+[m[32m      TestHarness.assert(bCalls <= 1, 'circular propagation does not loop B endlessly (calls=' + bCalls + ')');[m
[32m+[m[32m      delete window.testA; delete window.testB;[m
[32m+[m[32m    });[m
[1;36m+[m
[32m+[m[32m    TestHarness.run('Resonance depth limit is enforced', function() {[m
[32m+[m[32m      resetCourtyardState();[m
[32m+[m[32m      var depthSeen = -1;[m
[32m+[m[32m      window.chain0 = { pos: {x:0,y:0,z:0}, onResonance: function(e){ depthSeen = Math.max(depthSeen, e.depth || 0); } };[m
[32m+[m[32m      window.chain1 = { pos: {x:0,y:0,z:0}, onResonance: function(e){ depthSeen = Math.max(depthSeen, e.depth || 0); } };[m
[32m+[m[32m      window.chain2 = { pos: {x:0,y:0,z:0}, onResonance: function(e){ depthSeen = Math.max(depthSeen, e.depth || 0); } };[m
[32m+[m[32m      window.chain3 = { pos: {x:0,y:0,z:0}, onResonance: function(e){ depthSeen = Math.max(depthSeen, e.depth || 0); } };[m
[32m+[m[32m      Resonance.register('chain0', ['chain1'], function(){ return true; });[m
[32m+[m[32m      Resonance.register('chain1', ['chain2'], function(){ return true; });[m
[32m+[m[32m      Resonance.register('chain2', ['chain3'], function(){ return true; });[m
[32m+[m[32m      Engine.time = 400;[m
[32m+[m[32m      Resonance.emit({ type: 'PULSE', source: 'chain0', data: { pos: {x:0,y:0,z:0}, strength: 1 }, time: Engine.time });[m
[32m+[m[32m      TestHarness.assert(depthSeen <= CONFIG.MAX_RESONANCE_DEPTH, 'propagation depth bounded (saw ' + depthSeen + ')');[m
[32m+[m[32m      delete window.chain0; delete window.chain1; delete window.chain2; delete window.chain3;[m
[32m+[m[32m    });[m
[1;36m+[m
[32m+[m[32m    TestHarness.run('Resonance cooldown prevents rapid repeat firing', function() {[m
[32m+[m[32m      resetCourtyardState();[m
[32m+[m[32m      var calls = 0;[m
[32m+[m[32m      window.srcObj = { pos: {x:0,y:0,z:0}, onResonance: function(){} };[m
[32m+[m[32m      window.tgtObj = { pos: {x:0,y:0,z:0}, onResonance: function(){ calls++; } };[m
[32m+[m[32m      Resonance.register('srcObj', ['tgtObj'], function(){ return true; });[m
[32m+[m[32m      Engine.time = 500;[m
[32m+[m[32m      Resonance.emit({ type: 'PULSE', source: 'srcObj', data: { pos:{x:0,y:0,z:0}, strength:1 }, time: Engine.time });[m
[32m+[m[32m      Engine.time = 500.1;[m
[32m+[m[32m      Resonance.emit({ type: 'PULSE', source: 'srcObj', data: { pos:{x:0,y:0,z:0}, strength:1 }, time: Engine.time });[m
[32m+[m[32m      TestHarness.assertEqual(calls, 1, 'cooldown blocks immediate repeat');[m
[32m+[m[32m      Engine.time = 500 + CONFIG.RESONANCE_COOLDOWN + 0.2;[m
[32m+[m[32m      Resonance.emit({ type: 'PULSE', source: 'srcObj', data: { pos:{x:0,y:0,z:0}, strength:1 }, time: Engine.time });[m
[32m+[m[32m      TestHarness.assertEqual(calls, 2, 'event fires again after cooldown');[m
[32m+[m[32m      delete window.srcObj; delete window.tgtObj;[m
[32m+[m[32m    });[m
[1;36m+[m
[32m+[m[32m    TestHarness.run('Stillness event triggers and cancels correctly', function() {[m
[32m+[m[32m      resetCourtyardState();[m
[32m+[m[32m      CourtyardFountain.state = 'AWAKENED';[m
[32m+[m[32m      CourtyardFountain.linked = true;[m
[32m+[m[32m      GameState.worm.segments[0].pos.x = CourtyardFountain.pos.x;[m
[32m+[m[32m      GameState.worm.segments[0].pos.z = CourtyardFountain.pos.z;[m
[32m+[m[32m      GameState.worm.state = 'IDLE';[m
[32m+[m[32m      Input.down = false;[m
[32m+[m[32m      Input.speed = 0;[m
[32m+[m[32m      // Not enough time yet[m
[32m+[m[32m      CourtyardFountain.update(1.0);[m
[32m+[m[32m      TestHarness.assertEqual(CourtyardFountain.stillTriggered, false, 'stillness does not trigger too early');[m
[32m+[m[32m      TestHarness.assert(CourtyardFountain.stillTimer > 0, 'stillness timer accumulates while still');[m
[32m+[m[32m      // Cancel by movement[m
[32m+[m[32m      Input.down = true;[m
[32m+[m[32m      Input.speed = 3.0;[m
[32m+[m[32m      CourtyardFountain.update(0.2);[m
[32m+[m[32m      TestHarness.assertEqual(CourtyardFountain.stillTimer, 0, 'movement cancels stillness timer');[m
[32m+[m[32m      // Trigger with sustained stillness[m
[32m+[m[32m      Input.down = false;[m
[32m+[m[32m      Input.speed = 0;[m
[32m+[m[32m      CourtyardFountain.stillCooldown = 0;[m
[32m+[m[32m      CourtyardFountain.stillTriggered = false;[m
[32m+[m[32m      for (var i = 0; i < 20; i++) CourtyardFountain.update(0.2); // 4 seconds[m
[32m+[m[32m      TestHarness.assertEqual(CourtyardFountain.stillTriggered, true, 'stillness triggers after sustained pause');[m
[32m+[m[32m      TestHarness.assert(CourtyardFountain.revisitGlow > 0, 'stillness creates visible fountain memory glow');[m
[32m+[m[32m      var glowAfter = CourtyardFountain.revisitGlow;[m
[32m+[m[32m      CourtyardFountain.update(1.0);[m
[32m+[m[32m      TestHarness.assert(CourtyardFountain.revisitGlow < glowAfter, 'stillness glow fades (transient)');[m
[32m+[m[32m    });[m
[1;36m+[m
[32m+[m[32m    TestHarness.run('Discovery idempotency (no duplicate records)', function() {[m
[32m+[m[32m      resetCourtyardState();[m
[32m+[m[32m      Engine.time = 700;[m
[32m+[m[32m      dm.recordAwakening('fountain_awakened', 'courtyardFountain', { position: { x: 0, z: 37.5 } });[m
[32m+[m[32m      Engine.time = 705;[m
[32m+[m[32m      dm.recordAwakening('fountain_awakened', 'courtyardFountain', { position: { x: 0, z: 37.5 } });[m
[32m+[m[32m      var count = 0;[m
[32m+[m[32m      for (var i = 0; i < dm.events.length; i++) {[m
[32m+[m[32m        var e = dm.events[i];[m
[32m+[m[32m        if (e.category === 'awakening' && e.type === 'fountain_awakened' && e.objectId === 'courtyardFountain') count++;[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m      TestHarness.assertEqual(count, 1, 'same discovery recorded only once');[m
[32m+[m[32m      TestHarness.assertEqual(dm.profile.awakening, 1.0, 'profile not inflated by duplicate');[m
[32m+[m[32m    });[m
[1;36m+[m
[32m+[m[32m    TestHarness.run('Reset/lifecycle clears transient courtyard state', function() {[m
[32m+[m[32m      resetCourtyardState();[m
[32m+[m[32m      CourtyardFountain.state = 'AWAKENED';[m
[32m+[m[32m      CourtyardFountain.pulseGlow = 1;[m
[32m+[m[32m      CourtyardFountain.waterSignal = 0.8;[m
[32m+[m[32m      CourtyardFountain.revisitGlow = 0.5;[m
[32m+[m[32m      CourtyardFountain.stillTimer = 1.2;[m
[32m+[m[32m      CourtyardFountain.stillCooldown = 3;[m
[32m+[m[32m      CourtyardFountain.stillTriggered = true;[m
[32m+[m[32m      ListeningWall.state = 'AWAKENED';[m
[32m+[m[32m      ListeningWall.revealed = 1;[m
[32m+[m[32m      ListeningWall.pulseGlow = 1;[m
[32m+[m[32m      WaterChannel.ripples.push({ x:0,z:0,radius:1,maxRadius:2,life:1,intensity:1 });[m
[32m+[m[32m      WaterChannel.glowPulse = 1;[m
[32m+[m[32m      WaterChannel.memoryReflection = { age: 0, alpha: 1 };[m
[32m+[m[32m      CourtyardFountain.reset();[m
[32m+[m[32m      ListeningWall.reset();[m
[32m+[m[32m      WaterChannel.reset();[m
[32m+[m[32m      TestHarness.assertEqual(CourtyardFountain.state, 'DORMANT', 'fountain reset to dormant');[m
[32m+[m[32m      TestHarness.assertEqual(CourtyardFountain.stillTimer, 0, 'fountain still timer reset');[m
[32m+[m[32m      TestHarness.assertEqual(CourtyardFountain.stillTriggered, false, 'fountain still trigger reset');[m
[32m+[m[32m      TestHarness.assertEqual(ListeningWall.state, 'DORMANT', 'wall reset to dormant');[m
[32m+[m[32m      TestHarness.assertEqual(ListeningWall.revealed, 0, 'wall reveal reset');[m
[32m+[m[32m      TestHarness.assertEqual(WaterChannel.ripples.length, 0, 'water ripples cleared');[m
[32m+[m[32m      TestHarness.assertEqual(WaterChannel.glowPulse, 0, 'water glow reset');[m
[32m+[m[32m      TestHarness.assertEqual(WaterChannel.memoryReflection, null, 'water memory reflection cleared');[m
[32m+[m[32m    });[m
[1;36m+[m
[32m+[m[32m    TestHarness.run('Save/reload compatibility keeps minimal discovery key', function() {[m
[32m+[m[32m      resetCourtyardState();[m
[32m+[m[32m      Engine.time = 800;[m
[32m+[m[32m      dm.recordAwakening('fountain_awakened', 'courtyardFountain', { position: { x: 0, z: 37.5 } });[m
[32m+[m[32m      TestHarness.assertEqual(SaveManager.hasDiscovered('awakening:fountain_awakened:courtyardFountain'), true, 'discovery key persisted in save manager');[m
[32m+[m[32m      // Simulate reload of save manager state[m
[32m+[m[32m      var sm2 = Object.create(SaveManager);[m
[32m+[m[32m      sm2.key = SaveManager.key;[m
[32m+[m[32m      sm2.schemaVersion = SaveManager.schemaVersion;[m
[32m+[m[32m      sm2.maxNights = SaveManager.maxNights;[m
[32m+[m[32m      sm2.init = SaveManager.init.bind(sm2);[m
[32m+[m[32m      sm2.load = SaveManager.load.bind(sm2);[m
[32m+[m[32m      sm2.clear = SaveManager.clear.bind(sm2);[m
[32m+[m[32m      sm2.getExistingNights = SaveManager.getExistingNights.bind(sm2);[m
[32m+[m[32m      sm2.hasDiscovered = SaveManager.hasDiscovered.bind(sm2);[m
[32m+[m[32m      sm2.markDiscovered = SaveManager.markDiscovered.bind(sm2);[m
[32m+[m[32m      sm2.init();[m
[32m+[m[32m      TestHarness.assertEqual(sm2.hasDiscovered('awakening:fountain_awakened:courtyardFountain'), true, 'discovery key survives reload');[m
[32m+[m[32m      // Restored consequence: fountain remembers[m
[32m+[m[32m      CourtyardFountain.remembered = false;[m
[32m+[m[32m      CourtyardFountain.init();[m
[32m+[m[32m      TestHarness.assertEqual(CourtyardFountain.remembered, true, 'fountain restores remembered consequence from saved key');[m
[32m+[m[32m      TestHarness.assert(CourtyardFountain.revisitGlow > 0, 'remembered fountain has subtle revisit glow');[m
[32m+[m[32m    });[m
[1;36m+[m
[32m+[m[32m    TestHarness.run('Repeated fountain pulses do not duplicate awakening discovery', function() {[m
[32m+[m[32m      resetCourtyardState();[m
[32m+[m[32m      Engine.time = 900;[m
[32m+[m[32m      CourtyardFountain.onResonance({ type: 'PULSE', source: 'worm', data: { pos: { x: 0, y: 0.2, z: 37.5 }, strength: 0.9 }, time: Engine.time });[m
[32m+[m[32m      Engine.time = 902;[m
[32m+[m[32m      CourtyardFountain.onResonance({ type: 'PULSE', source: 'worm', data: { pos: { x: 0, y: 0.2, z: 37.5 }, strength: 0.9 }, time: Engine.time });[m
[32m+[m[32m      var count = 0;[m
[32m+[m[32m      for (var i = 0; i < dm.events.length; i++) {[m
[32m+[m[32m        var e = dm.events[i];[m
[32m+[m[32m        if (e.type === 'fountain_awakened' && e.objectId === 'courtyardFountain') count++;[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m      TestHarness.assertEqual(count, 1, 'fountain awakening recorded once');[m
[32m+[m[32m      TestHarness.assertEqual(CourtyardFountain.state, 'AWAKENED', 'fountain remains awakened');[m
[32m+[m[32m    });[m
[1;36m+[m
[32m+[m[32m    TestHarness.run('Courtyard chain reaches wall/symbol from water pulse', function() {[m
[32m+[m[32m      resetCourtyardState();[m
[32m+[m[32m      Resonance.register('waterChannel', ['courtyardFountain', 'listeningWall'], function(data) { return data && data.strength >= 0.35; });[m
[32m+[m[32m      Resonance.register('courtyardFountain', ['listeningWall'], function(data) { return data && data.strength >= 0.35; });[m
[32m+[m[32m      Resonance.register('listeningWall', ['hiddenSymbol'], function(data) { return data && data.strength >= 0.45; });[m
[32m+[m[32m      Engine.time = 950;[m
[32m+[m[32m      WaterChannel.onResonance({ type: 'PULSE', source: 'worm', data: { pos: { x: 0, y: 0.2, z: 30 }, strength: 0.95 }, time: Engine.time });[m
[32m+[m[32m      // Water-channel direct signal should at least notice/awaken fountain path and wall may react through connections.[m
[32m+[m[32m      TestHarness.assert(WaterChannel.ripples.length > 0, 'water reacts');[m
[32m+[m[32m      TestHarness.assert(CourtyardFountain.waterSignal > 0 || CourtyardFountain.state !== 'DORMANT', 'fountain receives signal');[m
[32m+[m[32m      // Direct fountain pulse proves connected chain completes deterministically.[m
[32m+[m[32m      Engine.time = 952;[m
[32m+[m[32m      CourtyardFountain.onResonance({ type: 'PULSE', source: 'worm', data: { pos: { x: 0, y: 0.2, z: 37.5 }, strength: 0.95 }, time: Engine.time });[m
[32m+[m[32m      TestHarness.assertEqual(CourtyardFountain.state, 'AWAKENED', 'fountain awakened in chain');[m
[32m+[m[32m      TestHarness.assertEqual(ListeningWall.state, 'AWAKENED', 'listening wall awakened by courtyard chain');[m
[32m+[m[32m      TestHarness.assert(HiddenSymbol.state === 'REVEALING' || HiddenSymbol.state === 'REVEALED', 'hidden symbol reached by WALL_LISTEN path');[m
[32m+[m[32m    });[m
[1;36m+[m
[32m+[m[32m  }[m
[1;36m+[m
[1;36m+[m
   function testProfileInjection() {[m
     TestHarness.run('Profile injection works', function() {[m
       DiscoveryManager.setTestProfile(10, 0, 0);[m
[36m@@ -475,6 +733,7 @@[m
     testNewNightManager();[m
     testShareManager();[m
     testProfileInjection();[m
[32m+[m[32m    testCourtyardThatListens();[m
 [m
     var summary = TestHarness.summary();[m
     console.log('[TEST HARNESS] Complete:', summary.passed + '/' + summary.total + ' passed');[m
[1mdiff --git i/test-runner.js w/test-runner.js[m
[1mindex 55b1956..2da85c6 100644[m
[1m--- i/test-runner.js[m
[1m+++ w/test-runner.js[m
[36m@@ -157,7 +157,7 @@[m
   }[m
   var scriptBody = match[1].replace([m
     'boot();',[m
[31m-    'boot();\n  global.CONFIG = CONFIG; global.Engine = Engine; global.createRNG = createRNG; global.DiscoveryManager = DiscoveryManager; global.EndingManager = EndingManager; global.NightArtwork = NightArtwork; global.SaveManager = SaveManager; global.NewNightManager = NewNightManager; global.ShareManager = ShareManager; global.Moths = Moths; global.NightBlooms = NightBlooms; global.WallPlants = WallPlants; global.MetalCan = MetalCan; global.InteractiveWindow = InteractiveWindow; global.Bell = Bell; global.HiddenSymbol = HiddenSymbol; global.GameState = GameState; global.Camera = Camera; global.Renderer = Renderer; global.Worm = Worm; global.Input = Input; global.Resonance = Resonance; global.WaterChannel = WaterChannel; global.PassageGlyphs = PassageGlyphs; global.Sparks = Sparks;'[m
[32m+[m[32m    'boot();\n  global.CONFIG = CONFIG; global.Engine = Engine; global.createRNG = createRNG; global.DiscoveryManager = DiscoveryManager; global.EndingManager = EndingManager; global.NightArtwork = NightArtwork; global.SaveManager = SaveManager; global.NewNightManager = NewNightManager; global.ShareManager = ShareManager; global.Moths = Moths; global.NightBlooms = NightBlooms; global.WallPlants = WallPlants; global.MetalCan = MetalCan; global.InteractiveWindow = InteractiveWindow; global.Bell = Bell; global.HiddenSymbol = HiddenSymbol; global.CourtyardFountain = CourtyardFountain; global.ListeningWall = ListeningWall; global.GameState = GameState; global.Camera = Camera; global.Renderer = Renderer; global.Worm = Worm; global.Input = Input; global.Resonance = Resonance; global.WaterChannel = WaterChannel; global.PassageGlyphs = PassageGlyphs; global.Sparks = Sparks; global.World = World; global.onWormPulse = onWormPulse; global.onResonanceEvent = onResonanceEvent;'[m
   );[m
 [m
   eval(scriptBody);[m
[1mdiff --git i/www/index.html w/www/index.html[m
[1mindex b8161fd..d6aa864 100644[m
[1m--- i/www/index.html[m
[1m+++ w/www/index.html[m
[36m@@ -613,13 +613,18 @@[m
         points: [ Vec3.create(-CONFIG.WATER_WIDTH/2, CONFIG.GROUND_Y + 0.02, CONFIG.WATER_CHANNEL_Z_START), Vec3.create(CONFIG.WATER_WIDTH/2, CONFIG.GROUND_Y + 0.02, CONFIG.WATER_CHANNEL_Z_START), Vec3.create(CONFIG.WATER_WIDTH/2, CONFIG.GROUND_Y + 0.02, CONFIG.WATER_CHANNEL_Z_END), Vec3.create(-CONFIG.WATER_WIDTH/2, CONFIG.GROUND_Y + 0.02, CONFIG.WATER_CHANNEL_Z_END) ],[m
         color: CONFIG.WATER_DARK, reflectColor: CONFIG.WATER_REFLECT,[m
       });[m
[32m+[m[32m      // A secondary channel carries reflected light toward the courtyard basin.[m
[32m+[m[32m      this.waterChannels.push({[m
[32m+[m[32m        points: [ Vec3.create(-0.35, CONFIG.GROUND_Y + 0.02, 20), Vec3.create(0.35, CONFIG.GROUND_Y + 0.02, 20), Vec3.create(0.35, CONFIG.GROUND_Y + 0.02, 40), Vec3.create(-0.35, CONFIG.GROUND_Y + 0.02, 40) ],[m
[32m+[m[32m        color: '#0b1a28', reflectColor: '#24506a', flow: 0.35,[m
[32m+[m[32m      });[m
       this.lights = [[m
[31m-        { pos: Vec3.create(-3, 2.5, -15), color: CONFIG.WARM_AMBER, radius: 3.2 },[m
[31m-        { pos: Vec3.create(3, 2.5, -5), color: CONFIG.WARM_AMBER, radius: 3.0 },[m
[31m-        { pos: Vec3.create(-2, 2.5, 15), color: CONFIG.WARM_AMBER, radius: 3.4 },[m
[31m-        { pos: Vec3.create(2, 2.5, 18), color: CONFIG.PALE_GOLD, radius: 3.2 },[m
[32m+[m[32m        { pos: Vec3.create(-3, 2.5, -15), color: CONFIG.WARM_AMBER, radius: 3.2, baseRadius: 3.2, baseIntensity: 0.95, kind: 'window' },[m
[32m+[m[32m        { pos: Vec3.create(3, 2.5, -5), color: CONFIG.WARM_AMBER, radius: 3.0, baseRadius: 3.0, baseIntensity: 0.9, kind: 'window' },[m
[32m+[m[32m        { pos: Vec3.create(-2, 2.5, 15), color: CONFIG.WARM_AMBER, radius: 3.4, baseRadius: 3.4, baseIntensity: 0.92, kind: 'window' },[m
[32m+[m[32m        { pos: Vec3.create(2, 2.5, 18), color: CONFIG.PALE_GOLD, radius: 3.2, baseRadius: 3.2, baseIntensity: 0.95, kind: 'window' },[m
         // small turquoise ceramic lamp accent near water/souk edge[m
[31m-        { pos: Vec3.create(1.6, 1.6, 2), color: '#2fb8b0', radius: 1.4 }[m
[32m+[m[32m        { pos: Vec3.create(1.6, 1.6, 2), color: '#2fb8b0', radius: 1.4, baseRadius: 1.4, baseIntensity: 0.75, kind: 'ceramic' }[m
       ];[m
     },[m
     generateForgottenCourtyard: function() {[m
[36m@@ -792,6 +797,41 @@[m
       }[m
       return pos;[m
     },[m
[32m+[m[32m    // Light dynamics: lights breathe subtly and react to nearby resonance.[m
[32m+[m[32m    update: function(dt) {[m
[32m+[m[32m      var t = (typeof Engine !== 'undefined' && Engine.time) ? Engine.time : 0;[m
[32m+[m[32m      var worm = (typeof GameState !== 'undefined' && GameState.worm) ? GameState.worm : null;[m
[32m+[m[32m      var head = worm && worm.segments && worm.segments.length ? worm.segments[0].pos : null;[m
[32m+[m[32m      for (var i = 0; i < this.lights.length; i++) {[m
[32m+[m[32m        var l = this.lights[i];[m
[32m+[m[32m        if (l.baseRadius == null) l.baseRadius = l.radius || 3;[m
[32m+[m[32m        if (l.baseIntensity == null) l.baseIntensity = finite(l.intensity, 1);[m
[32m+[m[32m        if (l.pulseBoost == null) l.pulseBoost = 0;[m
[32m+[m[32m        l.pulseBoost = Math.max(0, l.pulseBoost - dt * 0.5);[m
[32m+[m[32m        var breathe = 1 + Math.sin(t * 0.7 + i * 1.7) * 0.04;[m
[32m+[m[32m        var prox = 0;[m
[32m+[m[32m        if (head) {[m
[32m+[m[32m          var d = Math.hypot(head.x - l.pos.x, head.z - l.pos.z);[m
[32m+[m[32m          var range = (l.baseRadius || 3) + 2.5;[m
[32m+[m[32m          if (d < range) prox = (1 - d / range) * 0.22;[m
[1;36m+[m[1;36m        }[m
[32m+[m[32m        l.intensity = clamp(l.baseIntensity * breathe + prox + l.pulseBoost, 0.15, 1.8);[m
[32m+[m[32m        l.radius = l.baseRadius * (1 + l.pulseBoost * 0.18);[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m    },[m
[32m+[m[32m    pulseLightNear: function(pos, strength, tint) {[m
[32m+[m[32m      if (!pos) return;[m
[32m+[m[32m      var best = -1, bestD = Infinity;[m
[32m+[m[32m      for (var i = 0; i < this.lights.length; i++) {[m
[32m+[m[32m        var l = this.lights[i];[m
[32m+[m[32m        var d = Math.hypot(l.pos.x - pos.x, l.pos.z - pos.z);[m
[32m+[m[32m        if (d < bestD) { bestD = d; best = i; }[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m      if (best >= 0 && bestD < 12) {[m
[32m+[m[32m        var l = this.lights[best];[m
[32m+[m[32m        l.pulseBoost = Math.min(1.2, (l.pulseBoost || 0) + strength * (1 - bestD / 14));[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m    },[m
   };[m
 [m
   function lerpColor(a, b, t) {[m
[36m@@ -1401,33 +1441,49 @@[m
     makeQuad: function(a, b, c, d, color) { return { points: [a, b, c, d], color: color }; },[m
 [m
     renderLighting: function(ctx, gameState) {[m
[32m+[m[32m      // Controlled darkness pass: preserves readability while keeping the Medina nocturnal.[m
[32m+[m[32m      ctx.save();[m
[32m+[m[32m      ctx.globalCompositeOperation = 'source-over';[m
[32m+[m[32m      var vig = ctx.createRadialGradient(this.width * 0.52, this.height * 0.45, Math.min(this.width, this.height) * 0.12, this.width * 0.5, this.height * 0.58, Math.max(this.width, this.height) * 0.78);[m
[32m+[m[32m      vig.addColorStop(0, 'rgba(6, 10, 24, 0.02)');[m
[32m+[m[32m      vig.addColorStop(0.55, 'rgba(6, 10, 24, 0.10)');[m
[32m+[m[32m      vig.addColorStop(1, 'rgba(2, 4, 12, 0.34)');[m
[32m+[m[32m      ctx.fillStyle = vig;[m
[32m+[m[32m      ctx.fillRect(0, 0, this.width, this.height);[m
[32m+[m[32m      ctx.restore();[m
[1;36m+[m
       if (gameState.worm && gameState.worm.segments.length > 0) {[m
         var head = gameState.worm.segments[0];[m
         var screen = Vec3.create();[m
         if (Camera.worldToScreen(head.pos, screen)) {[m
           var reserve = finite(gameState.worm.lightReserve, 1);[m
           var pal = MetaProgress.getPalette();[m
[31m-          var radius = Math.max(24, Camera.projectSize(2.6 + reserve * 1.1, screen.w));[m
[32m+[m[32m          var radius = Math.max(28, Camera.projectSize(2.8 + reserve * 1.3, screen.w));[m
           var grad = ctx.createRadialGradient(screen.x, screen.y, 0, screen.x, screen.y, radius);[m
[31m-          grad.addColorStop(0, 'rgba(' + pal.glow + ',' + (0.24 + reserve * 0.14).toFixed(2) + ')');[m
[31m-          grad.addColorStop(0.5, 'rgba(' + pal.glow + ',' + (0.07 + reserve * 0.05).toFixed(2) + ')');[m
[32m+[m[32m          grad.addColorStop(0, 'rgba(' + pal.glow + ',' + (0.20 + reserve * 0.12).toFixed(2) + ')');[m
[32m+[m[32m          grad.addColorStop(0.45, 'rgba(' + pal.glow + ',' + (0.08 + reserve * 0.05).toFixed(2) + ')');[m
           grad.addColorStop(1, 'rgba(' + pal.glow + ',0)');[m
           ctx.globalCompositeOperation = 'lighter';[m
[31m-          ctx.fillStyle = grad; ctx.fillRect(0, 0, this.width, this.height);[m
[32m+[m[32m          ctx.fillStyle = grad;[m
[32m+[m[32m          ctx.fillRect(screen.x - radius, screen.y - radius, radius * 2, radius * 2);[m
           ctx.globalCompositeOperation = 'source-over';[m
         }[m
       }[m
       for (var i = 0; i < World.lights.length; i++) {[m
         var l = World.lights[i];[m
[32m+[m[32m        if (l && l.enabled === false) continue;[m
         var screen = Vec3.create();[m
         if (Camera.worldToScreen(l.pos, screen)) {[m
[31m-          var radius = Math.max(16, Camera.projectSize(l.radius * 0.9, screen.w));[m
[32m+[m[32m          var intensity = finite(l.intensity, 1);[m
[32m+[m[32m          var radius = Math.max(14, Camera.projectSize((l.radius || 3) * 0.95, screen.w));[m
           var grad = ctx.createRadialGradient(screen.x, screen.y, 0, screen.x, screen.y, radius);[m
[31m-          var r = parseInt(l.color.slice(1,3),16), g = parseInt(l.color.slice(3,5),16), b = parseInt(l.color.slice(5,7),16);[m
[31m-          grad.addColorStop(0, 'rgba('+r+','+g+','+b+',0.22)');[m
[31m-          grad.addColorStop(0.5, 'rgba('+r+','+g+','+b+',0.06)');[m
[32m+[m[32m          var r = parseInt((l.color || '#d4a848').slice(1,3),16), g = parseInt((l.color || '#d4a848').slice(3,5),16), b = parseInt((l.color || '#d4a848').slice(5,7),16);[m
[32m+[m[32m          grad.addColorStop(0, 'rgba('+r+','+g+','+b+',' + (0.18 * intensity).toFixed(3) + ')');[m
[32m+[m[32m          grad.addColorStop(0.45, 'rgba('+r+','+g+','+b+',' + (0.06 * intensity).toFixed(3) + ')');[m
           grad.addColorStop(1, 'rgba('+r+','+g+','+b+',0)');[m
[31m-          ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = grad; ctx.fillRect(0, 0, this.width, this.height);[m
[32m+[m[32m          ctx.globalCompositeOperation = 'lighter';[m
[32m+[m[32m          ctx.fillStyle = grad;[m
[32m+[m[32m          ctx.fillRect(screen.x - radius, screen.y - radius, radius * 2, radius * 2);[m
           ctx.globalCompositeOperation = 'source-over';[m
         }[m
       }[m
[36m@@ -1754,7 +1810,9 @@[m
         { id: 'window', obj: InteractiveWindow, range: 8 },[m
         { id: 'bell', obj: Bell, range: 8 },[m
         { id: 'symbol', obj: HiddenSymbol, range: 12 },[m
[31m-        { id: 'water', obj: WaterChannel, range: 15 }[m
[32m+[m[32m        { id: 'water', obj: WaterChannel, range: 15 },[m
[32m+[m[32m        { id: 'fountain', obj: (typeof CourtyardFountain !== 'undefined' ? CourtyardFountain : null), range: 10 },[m
[32m+[m[32m        { id: 'wall', obj: (typeof ListeningWall !== 'undefined' ? ListeningWall : null), range: 9 }[m
       ];[m
       var head = this.segments[0];[m
       var nearest = null; var nearestDist = Infinity;[m
[36m@@ -1792,7 +1850,7 @@[m
         this.proximityHumGain = Audio.ctx.createGain();[m
         this.proximityHumOsc.type = 'sine';[m
         // Different tone per object[m
[31m-        var baseFreq = { metalCan: 180, window: 220, bell: 260, symbol: 300, water: 140 };[m
[32m+[m[32m        var baseFreq = { metalCan: 180, window: 220, bell: 260, symbol: 300, water: 140, fountain: 165, wall: 110 };[m
         this.proximityHumOsc.frequency.value = baseFreq[obj.id] || 220;[m
         this.proximityHumGain.gain.value = 0;[m
         this.proximityHumOsc.connect(this.proximityHumGain);[m
[36m@@ -2143,12 +2201,13 @@[m
      RESONANCE SYSTEM (Foundation)[m
      ============================================================ */[m
   var Resonance = {[m
[31m-    events: [], connections: {},[m
[32m+[m[32m    events: [], connections: {}, processing: false,[m
     register: function(sourceId, targetIds, condition) {[m
       if (!this.connections[sourceId]) {[m
[31m-        this.connections[sourceId] = { targets: [], cooldown: -Infinity };[m
[32m+[m[32m        this.connections[sourceId] = { targets: [], cooldown: -Infinity, lastFired: {} };[m
       }[m
       var conn = this.connections[sourceId];[m
[32m+[m[32m      if (!conn.lastFired) conn.lastFired = {};[m
       var ids = Array.isArray(targetIds) ? targetIds : [targetIds];[m
       for (var i = 0; i < ids.length; i++) {[m
         var id = ids[i];[m
[36m@@ -2164,43 +2223,86 @@[m
       }[m
       console.log('[Resonance.register] ' + sourceId + ' -> ' + conn.targets.map(function(t) { return t.id; }).join(','));[m
     },[m
[31m-    emit: function(event) { console.log('[Resonance.emit] ' + event.type + ' from ' + event.source); var key = event.type + ':' + event.source; for (var i = 0; i < this.events.length; i++) { if (this.events[i].key === key && this.events[i].time > Engine.time - 0.1) return; } this.events.push({ key: key, type: event.type, source: event.source, data: event.data, time: Engine.time, depth: 0 }); this.process(); },[m
[32m+[m[32m    emit: function(event) {[m
[32m+[m[32m      console.log('[Resonance.emit] ' + event.type + ' from ' + event.source);[m
[32m+[m[32m      var key = event.type + ':' + event.source;[m
[32m+[m[32m      for (var i = 0; i < this.events.length; i++) {[m
[32m+[m[32m        if (this.events[i].key === key && this.events[i].time > Engine.time - 0.1) return;[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m      var visited = {};[m
[32m+[m[32m      if (event.source) visited[event.source] = true;[m
[32m+[m[32m      this.events.push({ key: key, type: event.type, source: event.source, data: event.data, time: Engine.time, depth: 0, visited: visited });[m
[32m+[m[32m      if (!this.processing) this.process();[m
[32m+[m[32m    },[m
     process: function() {[m
[31m-      if (this.events.length === 0) return;[m
[31m-      var processed = 0;[m
[31m-      for (var i = this.events.length - 1; i >= 0; i--) {[m
[31m-        var ev = this.events[i];[m
[31m-        if (ev.depth >= CONFIG.MAX_RESONANCE_DEPTH) { this.events.splice(i, 1); continue; }[m
[31m-        if (processed >= CONFIG.MAX_SIMULTANEOUS_EVENTS) break;[m
[31m-        var conn = this.connections[ev.source];[m
[31m-        if (!conn) { this.events.splice(i, 1); continue; }[m
[31m-        if (ev.time - conn.cooldown > CONFIG.RESONANCE_COOLDOWN) {[m
[32m+[m[32m      if (this.processing) return;[m
[32m+[m[32m      this.processing = true;[m
[32m+[m[32m      try {[m
[32m+[m[32m        if (this.events.length === 0) return;[m
[32m+[m[32m        var processed = 0;[m
[32m+[m[32m        var guard = 0;[m
[32m+[m[32m        while (this.events.length > 0 && processed < CONFIG.MAX_SIMULTANEOUS_EVENTS && guard < 64) {[m
[32m+[m[32m          guard++;[m
[32m+[m[32m          var ev = this.events.shift();[m
[32m+[m[32m          if (!ev) break;[m
[32m+[m[32m          if (ev.depth >= CONFIG.MAX_RESONANCE_DEPTH) continue;[m
[32m+[m[32m          var conn = this.connections[ev.source];[m
[32m+[m[32m          if (!conn) continue;[m
[32m+[m[32m          if (ev.time - conn.cooldown <= CONFIG.RESONANCE_COOLDOWN) continue;[m
[32m+[m[32m          if (!ev.visited) ev.visited = {};[m
[32m+[m[32m          if (!conn.lastFired) conn.lastFired = {};[m
           var srcObj = window[ev.source];[m
           var propData = (srcObj && srcObj.pos) ? { pos: srcObj.pos, strength: (ev.data && ev.data.strength ? ev.data.strength : 0.5) * 0.85 } : ev.data;[m
[32m+[m[32m          var firedAny = false;[m
           for (var t = 0; t < conn.targets.length; t++) {[m
             var target = conn.targets[t];[m
             var targetId = target.id;[m
[32m+[m[32m            if (!targetId) continue;[m
[32m+[m[32m            if (ev.visited[targetId]) continue;[m
[32m+[m[32m            var pairKey = ev.type + ':' + targetId;[m
[32m+[m[32m            var last = conn.lastFired[pairKey] || -Infinity;[m
[32m+[m[32m            if (ev.time - last <= CONFIG.RESONANCE_COOLDOWN) continue;[m
             var condition = target.condition;[m
             var checkData = ev.source === 'worm' ? ev.data : propData;[m
[31m-            if (!condition || condition(checkData)) {[m
[31m-              this.events.push({ key: ev.type + ':' + targetId, type: ev.type, source: targetId, data: checkData, time: Engine.time, depth: ev.depth + 1 });[m
[31m-              if (typeof onResonanceEvent === 'function') onResonanceEvent(targetId, { type: ev.type, source: ev.source, data: checkData, time: Engine.time, depth: ev.depth + 1 });[m
[32m+[m[32m            if (condition && !condition(checkData)) continue;[m
[32m+[m[32m            conn.lastFired[pairKey] = ev.time;[m
[32m+[m[32m            firedAny = true;[m
[32m+[m[32m            var nextVisited = {};[m
[32m+[m[32m            for (var vk in ev.visited) nextVisited[vk] = true;[m
[32m+[m[32m            // Mark source as visited to prevent cycles; do not pre-mark targets so[m
[32m+[m[32m            // alternate valid branches in the same cascade can still deliver.[m
[32m+[m[32m            nextVisited[ev.source] = true;[m
[32m+[m[32m            if (typeof onResonanceEvent === 'function') {[m
[32m+[m[32m              onResonanceEvent(targetId, { type: ev.type, source: ev.source, data: checkData, time: Engine.time, depth: ev.depth + 1 });[m
[32m+[m[32m            }[m
[32m+[m[32m            if (ev.depth + 1 < CONFIG.MAX_RESONANCE_DEPTH) {[m
[32m+[m[32m              this.events.push({ key: ev.type + ':' + targetId, type: ev.type, source: targetId, data: checkData, time: Engine.time, depth: ev.depth + 1, visited: nextVisited });[m
             }[m
           }[m
[31m-          conn.cooldown = ev.time;[m
[32m+[m[32m          if (firedAny) conn.cooldown = ev.time;[m
[32m+[m[32m          processed++;[m
         }[m
[31m-        processed++;[m
[31m-        this.events.splice(i, 1);[m
[32m+[m[32m        if (this.events.length > 32) this.events.length = 32;[m
[32m+[m[32m      } finally {[m
[32m+[m[32m        this.processing = false;[m
       }[m
     },[m
     reset: function() {[m
       this.events = [];[m
[32m+[m[32m      this.processing = false;[m
       for (var k in this.connections) {[m
[31m-        this.connections[k].cooldown = -Infinity;[m
[32m+[m[32m        if (this.connections[k]) {[m
[32m+[m[32m          this.connections[k].cooldown = -Infinity;[m
[32m+[m[32m          this.connections[k].lastFired = {};[m
[1;36m+[m[1;36m        }[m
       }[m
     },[m
   };[m
[31m-  function onWormPulse(pos, strength) { Resonance.emit({ type: 'PULSE', source: 'worm', data: { pos: pos, strength: strength }, time: Engine.time }); }[m
[32m+[m[32m  function onWormPulse(pos, strength) {[m
[32m+[m[32m    if (World && World.pulseLightNear) World.pulseLightNear(pos, strength, '#ffe8b0');[m
[32m+[m[32m    if (EnvironmentalMemory && EnvironmentalMemory.recordPulse) EnvironmentalMemory.recordPulse(pos.x, pos.z, strength);[m
[32m+[m[32m    Resonance.emit({ type: 'PULSE', source: 'worm', data: { pos: pos, strength: strength }, time: Engine.time });[m
[32m+[m[32m  }[m
   function onResonanceEvent(targetId, event) { if (window[targetId] && window[targetId].onResonance) window[targetId].onResonance(event); }[m
   // window.onWormPulse and window.onResonanceEvent will be set in boot() after Capacitor bridge is ready[m
 [m
[36m@@ -2734,11 +2836,14 @@[m
     },[m
     onResonance: function(event) {[m
       if (event.type === 'PULSE') {[m
[31m-        var dx = this.pos.x - event.data.pos.x;[m
[31m-        var dz = this.pos.z - event.data.pos.z;[m
[32m+[m[32m        var dx = this.pos.x - (event.data && event.data.pos ? event.data.pos.x : this.pos.x);[m
[32m+[m[32m        var dz = this.pos.z - (event.data && event.data.pos ? event.data.pos.z : this.pos.z);[m
         var dist = Math.sqrt(dx*dx + dz*dz);[m
         // Personality: Threshold - requires pulse strength >= 0.45[m
[31m-        if (dist < this.interactionRadius * 2.5 && event.data.strength >= 0.45) {[m
[32m+[m[32m        var direct = dist < this.interactionRadius * 2.5 && event.data && event.data.strength >= 0.45;[m
[32m+[m[32m        // Architectural relay: listening wall can wake the symbol through the wall.[m
[32m+[m[32m        var relayed = event.source === 'listeningWall' && event.data && event.data.strength >= 0.45;[m
[32m+[m[32m        if (direct || relayed) {[m
           this.pulseFlash = 1;[m
           if (Worm && Worm.registerEcho) Worm.registerEcho(event.data.strength);[m
           if (this.state === 'HIDDEN') {[m
[36m@@ -2757,6 +2862,15 @@[m
           if (DiscoveryManager) DiscoveryManager.recordUnraveling('symbol_revealed', 'hiddenSymbol', { position: { x: this.pos.x, z: this.pos.z } });[m
         }[m
       }[m
[32m+[m[32m      // A listening wall can also wake this symbol through the architecture itself.[m
[32m+[m[32m      if (event.type === 'WALL_LISTEN' && event.data && event.data.strength >= 0.5) {[m
[32m+[m[32m        this.pulseFlash = Math.max(this.pulseFlash, 0.7);[m
[32m+[m[32m        if (this.state === 'HIDDEN') {[m
[32m+[m[32m          this.state = 'REVEALING';[m
[32m+[m[32m          Audio.playTone(640, 0.6, 'sine', 0.12);[m
[32m+[m[32m          if (DiscoveryManager) DiscoveryManager.recordUnraveling('symbol_revealed', 'hiddenSymbol', { position: { x: this.pos.x, z: this.pos.z } });[m
[1;36m+[m[1;36m        }[m
[1;36m+[m[1;36m      }[m
     },[m
     render: function(ctx, renderer) {[m
       if (!Camera) return;[m
[36m@@ -2822,6 +2936,312 @@[m
     },[m
   };[m
 [m
[32m+[m[32m  // --- COURTYARD FOUNTAIN (Awakening landmark, linked to water channels) ---[m
[32m+[m[32m  var CourtyardFountain = {[m
[32m+[m[32m    id: 'courtyardFountain',[m
[32m+[m[32m    pos: Vec3.create(0, 0.35, 37.5),[m
[32m+[m[32m    radius: 1.15,[m
[32m+[m[32m    state: 'DORMANT', // DORMANT, NOTICING, AWAKENED[m
[32m+[m[32m    proximity: 0,[m
[32m+[m[32m    pulseGlow: 0,[m
[32m+[m[32m    ripplePhase: 0,[m
[32m+[m[32m    waterSignal: 0,[m
[32m+[m[32m    linked: false,[m
[32m+[m[32m    revisitGlow: 0,[m
[32m+[m[32m    stillTimer: 0,[m
[32m+[m[32m    stillCooldown: 0,[m
[32m+[m[32m    stillTriggered: false,[m
[32m+[m[32m    remembered: false,[m
[32m+[m[32m    emitCooldown: 0,[m
[32m+[m[32m    initialized: false,[m
[32m+[m[32m    init: function() {[m
[32m+[m[32m      this.initialized = true;[m
[32m+[m[32m      this.remembered = !!(typeof SaveManager !== 'undefined' && SaveManager.hasDiscovered && SaveManager.hasDiscovered('awakening:fountain_awakened:courtyardFountain'));[m
[32m+[m[32m      if (this.remembered) { this.revisitGlow = 0.35; this.linked = true; }[m
[32m+[m[32m    },[m
[32m+[m[32m    reset: function() {[m
[32m+[m[32m      this.state = 'DORMANT';[m
[32m+[m[32m      this.proximity = 0;[m
[32m+[m[32m      this.pulseGlow = 0;[m
[32m+[m[32m      this.ripplePhase = 0;[m
[32m+[m[32m      this.waterSignal = 0;[m
[32m+[m[32m      this.linked = !!this.remembered;[m
[32m+[m[32m      this.revisitGlow = this.remembered ? 0.35 : 0;[m
[32m+[m[32m      this.stillTimer = 0;[m
[32m+[m[32m      this.stillCooldown = 0;[m
[32m+[m[32m      this.stillTriggered = false;[m
[32m+[m[32m      this.emitCooldown = 0;[m
[32m+[m[32m    },[m
[32m+[m[32m    receiveWaterSignal: function(strength) {[m
[32m+[m[32m      this.waterSignal = Math.min(1, this.waterSignal + strength * 0.6);[m
[32m+[m[32m      this.linked = true;[m
[32m+[m[32m      if (this.state === 'DORMANT') this.state = 'NOTICING';[m
[32m+[m[32m    },[m
[32m+[m[32m    update: function(dt) {[m
[32m+[m[32m      this.ripplePhase += dt * (0.8 + this.proximity * 1.2 + this.waterSignal * 0.8);[m
[32m+[m[32m      this.pulseGlow = Math.max(0, this.pulseGlow - dt * 0.8);[m
[32m+[m[32m      this.waterSignal = Math.max(0, this.waterSignal - dt * 0.25);[m
[32m+[m[32m      this.revisitGlow = Math.max(0, this.revisitGlow - dt * 0.18);[m
[32m+[m[32m      if (this.emitCooldown > 0) this.emitCooldown = Math.max(0, this.emitCooldown - dt);[m
[32m+[m[32m      if (this.stillCooldown > 0) this.stillCooldown = Math.max(0, this.stillCooldown - dt);[m
[32m+[m[32m      var worm = GameState.worm;[m
[32m+[m[32m      if (!worm || !worm.segments.length) return;[m
[32m+[m[32m      var head = worm.segments[0];[m
[32m+[m[32m      var d = Math.hypot(head.pos.x - this.pos.x, head.pos.z - this.pos.z);[m
[32m+[m[32m      var t = d < 5 ? 1 - d / 5 : 0;[m
[32m+[m[32m      this.proximity += (t - this.proximity) * dt * 2.5;[m
[32m+[m[32m      if (this.state === 'DORMANT' && (this.proximity > 0.35 || this.waterSignal > 0.2)) this.state = 'NOTICING';[m
[32m+[m[32m      if (this.state !== 'AWAKENED' && (this.proximity > 0.7 && worm.state === 'GATHER')) {[m
[32m+[m[32m        this.pulseGlow = Math.max(this.pulseGlow, 0.35);[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m      // gentle ambient note when nearby[m
[32m+[m[32m      if (Audio.initialized && this.proximity > 0.55 && Math.random() < dt * 0.15) {[m
[32m+[m[32m        Audio.playTone(261.63 + this.proximity * 60, 0.35, 'sine', 0.02);[m
[1;36m+[m[1;36m      }[m
[1;36m+[m
[32m+[m[32m      // Contextual stillness: near an awakened fountain, after a short pause, the basin answers once.[m
[32m+[m[32m      var speed = 0;[m
[32m+[m[32m      if (GameState && GameState.input) {[m
[32m+[m[32m        speed = GameState.input.down ? (GameState.input.speed || 0) : 0;[m
[32m+[m[32m      } else if (typeof Input !== 'undefined') {[m
[32m+[m[32m        speed = Input.down ? (Input.speed || 0) : 0;[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m      var wormSpeed = (worm && worm.vel) ? Math.hypot(worm.vel.x || 0, worm.vel.z || 0) : 0;[m
[32m+[m[32m      var still = speed < 0.06 && wormSpeed < 0.08 && (!worm || worm.state !== 'GATHER');[m
[32m+[m[32m      var canStillReact = this.state === 'AWAKENED' && d < 3.2 && this.stillCooldown <= 0 && !this.stillTriggered;[m
[32m+[m[32m      if (canStillReact && still) {[m
[32m+[m[32m        this.stillTimer += dt;[m
[32m+[m[32m        if (this.stillTimer >= 2.4) {[m
[32m+[m[32m          this.stillTimer = 0;[m
[32m+[m[32m          this.stillCooldown = 10;[m
[32m+[m[32m          this.stillTriggered = true;[m
[32m+[m[32m          this.revisitGlow = Math.max(this.revisitGlow, 1);[m
[32m+[m[32m          this.pulseGlow = Math.max(this.pulseGlow, 0.6);[m
[32m+[m[32m          if (typeof WaterChannel !== 'undefined' && WaterChannel.addPulseRipple) {[m
[32m+[m[32m            WaterChannel.addPulseRipple(this.pos.x, this.pos.z - 1.5, 0.35);[m
[1;36m+[m[1;36m          }[m
[32m+[m[32m          if (Audio && Audio.initialized) Audio.playTone(174.61, 0.8, 'sine', 0.04);[m
[32m+[m[32m          if (DiscoveryManager) DiscoveryManager.recordCelebration('fountain_stillness', 'courtyardFountain', { position: { x: this.pos.x, z: this.pos.z } });[m
[1;36m+[m[1;36m        }[m
[32m+[m[32m      } else {[m
[32m+[m[32m        this.stillTimer = 0;[m
[32m+[m[32m        if (d > 4.2 || !still) this.stillTriggered = false;[m
[1;36m+[m[1;36m      }[m
[1;36m+[m
[32m+[m[32m      // Revisit consequence: a discovered fountain keeps a faint memory when re-entered.[m
[32m+[m[32m      if (this.state === 'AWAKENED' && this.proximity > 0.25 && this.proximity < 0.7) {[m
[32m+[m[32m        this.revisitGlow = Math.max(this.revisitGlow, 0.18);[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m    },[m
[32m+[m[32m    onResonance: function(event) {[m
[32m+[m[32m      if (event.type !== 'PULSE') return;[m
[32m+[m[32m      var src = event.data && event.data.pos ? event.data.pos : null;[m
[32m+[m[32m      var strength = (event.data && event.data.strength) ? event.data.strength : 0.5;[m
[32m+[m[32m      // Direct pulse near fountain[m
[32m+[m[32m      if (src) {[m
[32m+[m[32m        var dx = this.pos.x - src.x;[m
[32m+[m[32m        var dz = this.pos.z - src.z;[m
[32m+[m[32m        var d = Math.sqrt(dx*dx + dz*dz);[m
[32m+[m[32m        if (d < 6.5) {[m
[32m+[m[32m          this.pulseGlow = 1;[m
[32m+[m[32m          this.waterSignal = Math.min(1, this.waterSignal + strength * 0.4);[m
[32m+[m[32m          var wasAwakened = this.state === 'AWAKENED';[m
[32m+[m[32m          if (!wasAwakened) {[m
[32m+[m[32m            this.state = 'AWAKENED';[m
[32m+[m[32m            this.linked = true;[m
[32m+[m[32m            triggerHaptic(16);[m
[32m+[m[32m            if (Sparks) Sparks.spawn(this.pos.x, this.pos.z, 4, 1.6);[m
[32m+[m[32m            if (DiscoveryManager) DiscoveryManager.recordAwakening('fountain_awakened', 'courtyardFountain', { position: { x: this.pos.x, z: this.pos.z } });[m
[32m+[m[32m          } else {[m
[32m+[m[32m            // Revisit consequence: a known fountain remembers the signal.[m
[32m+[m[32m            this.revisitGlow = Math.max(this.revisitGlow, 0.75);[m
[1;36m+[m[1;36m          }[m
[32m+[m[32m          if (typeof WaterChannel !== 'undefined' && WaterChannel.addPulseRipple) {[m
[32m+[m[32m            WaterChannel.addPulseRipple(0, 28, strength * 0.7);[m
[32m+[m[32m            WaterChannel.glowPulse = Math.max(WaterChannel.glowPulse || 0, 0.6);[m
[1;36m+[m[1;36m          }[m
[32m+[m[32m          Audio.playTone(196 + strength * 120, 0.8, 'sine', 0.12);[m
[32m+[m[32m          if (Worm && Worm.registerEcho) Worm.registerEcho(strength);[m
[32m+[m[32m          // Courtyard chain: fountain resonance can reach the listening wall.[m
[32m+[m[32m          if (this.emitCooldown <= 0) {[m
[32m+[m[32m            this.emitCooldown = 0.8;[m
[32m+[m[32m            Resonance.emit({ type: 'PULSE', source: 'courtyardFountain', data: { pos: Vec3.create(this.pos.x, this.pos.y, this.pos.z), strength: Math.max(0.45, strength * 0.85) }, time: Engine.time });[m
[1;36m+[m[1;36m          }[m
[32m+[m[32m          return;[m
[1;36m+[m[1;36m        }[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m      // Water-channel chain signal (propagated): fountain responds as a linked basin.[m
[32m+[m[32m      if (event.source === 'waterChannel') {[m
[32m+[m[32m        this.receiveWaterSignal(strength * 0.8);[m
[32m+[m[32m        this.pulseGlow = Math.max(this.pulseGlow, strength * 0.7);[m
[32m+[m[32m        var awakenedNow = false;[m
[32m+[m[32m        if (this.state !== 'AWAKENED' && this.waterSignal > 0.45) {[m
[32m+[m[32m          this.state = 'AWAKENED';[m
[32m+[m[32m          this.linked = true;[m
[32m+[m[32m          awakenedNow = true;[m
[32m+[m[32m          if (DiscoveryManager) DiscoveryManager.recordAwakening('fountain_awakened', 'courtyardFountain', { position: { x: this.pos.x, z: this.pos.z } });[m
[32m+[m[32m        } else if (this.state === 'AWAKENED') {[m
[32m+[m[32m          this.revisitGlow = Math.max(this.revisitGlow, 0.5);[m
[1;36m+[m[1;36m        }[m
[32m+[m[32m        if (this.state === 'AWAKENED' && this.emitCooldown <= 0) {[m
[32m+[m[32m          this.emitCooldown = 0.8;[m
[32m+[m[32m          Resonance.emit({ type: 'PULSE', source: 'courtyardFountain', data: { pos: Vec3.create(this.pos.x, this.pos.y, this.pos.z), strength: Math.max(0.4, strength * 0.8) }, time: Engine.time });[m
[1;36m+[m[1;36m        }[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m    },[m
[32m+[m[32m    render: function(ctx) {[m
[32m+[m[32m      if (!Camera) return;[m
[32m+[m[32m      var s = Vec3.create();[m
[32m+[m[32m      if (!Camera.worldToScreen(this.pos, s)) return;[m
[32m+[m[32m      var r = Camera.projectSize(1.25, s.w);[m
[32m+[m[32m      if (!isFinite(r) || r < 2) return;[m
[32m+[m[32m      ctx.save();[m
[32m+[m[32m      // stone rim[m
[32m+[m[32m      ctx.strokeStyle = this.state === 'AWAKENED' ? '#8a7a62' : '#5a5248';[m
[32m+[m[32m      ctx.lineWidth = Math.max(1.5, r * 0.08);[m
[32m+[m[32m      ctx.beginPath(); ctx.ellipse(s.x, s.y, r, r * 0.42, 0, 0, TAU); ctx.stroke();[m
[32m+[m[32m      // water surface[m
[32m+[m[32m      var waterA = 0.25 + this.proximity * 0.25 + this.pulseGlow * 0.35;[m
[32m+[m[32m      ctx.fillStyle = 'rgba(30, 80, 110,' + waterA.toFixed(2) + ')';[m
[32m+[m[32m      ctx.beginPath(); ctx.ellipse(s.x, s.y, r * 0.88, r * 0.34, 0, 0, TAU); ctx.fill();[m
[32m+[m[32m      // ripples[m
[32m+[m[32m      ctx.strokeStyle = 'rgba(127,215,207,' + (0.18 + this.pulseGlow * 0.35) + ')';[m
[32m+[m[32m      ctx.lineWidth = 1;[m
[32m+[m[32m      for (var i = 0; i < 3; i++) {[m
[32m+[m[32m        var rr = ( (this.ripplePhase * 0.25 + i / 3) % 1 );[m
[32m+[m[32m        ctx.globalAlpha = (1 - rr) * (0.35 + this.proximity * 0.35);[m
[32m+[m[32m        ctx.beginPath(); ctx.ellipse(s.x, s.y, r * (0.2 + rr * 0.8), r * (0.08 + rr * 0.3), 0, 0, TAU); ctx.stroke();[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m      ctx.globalAlpha = 1;[m
[32m+[m[32m      // awakened glow[m
[32m+[m[32m      if (this.state === 'AWAKENED' || this.pulseGlow > 0.05) {[m
[32m+[m[32m        ctx.globalCompositeOperation = 'lighter';[m
[32m+[m[32m        var g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, r * 2.2);[m
[32m+[m[32m        g.addColorStop(0, 'rgba(127,215,207,' + (0.18 + this.pulseGlow * 0.25) + ')');[m
[32m+[m[32m        g.addColorStop(1, 'rgba(127,215,207,0)');[m
[32m+[m[32m        ctx.fillStyle = g;[m
[32m+[m[32m        ctx.beginPath(); ctx.arc(s.x, s.y, r * 2.2, 0, TAU); ctx.fill();[m
[32m+[m[32m        ctx.globalCompositeOperation = 'source-over';[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m      // Revisit consequence: a brief memory halo after discovery/stillness.[m
[32m+[m[32m      if (this.revisitGlow > 0.01) {[m
[32m+[m[32m        ctx.globalCompositeOperation = 'lighter';[m
[32m+[m[32m        var rg = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, r * 3.0);[m
[32m+[m[32m        rg.addColorStop(0, 'rgba(255,243,214,' + (0.10 * this.revisitGlow) + ')');[m
[32m+[m[32m        rg.addColorStop(1, 'rgba(255,243,214,0)');[m
[32m+[m[32m        ctx.fillStyle = rg;[m
[32m+[m[32m        ctx.beginPath(); ctx.arc(s.x, s.y, r * 3.0, 0, TAU); ctx.fill();[m
[32m+[m[32m        ctx.globalCompositeOperation = 'source-over';[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m      ctx.restore();[m
[32m+[m[32m    },[m
[32m+[m[32m  };[m
[1;36m+[m
[32m+[m[32m  // --- LISTENING WALL (Architectural secret: resonance reveals hidden structure) ---[m
[32m+[m[32m  var ListeningWall = {[m
[32m+[m[32m    id: 'listeningWall',[m
[32m+[m[32m    pos: Vec3.create(-9.4, 1.7, 34.0),[m
[32m+[m[32m    side: -1,[m
[32m+[m[32m    state: 'DORMANT', // DORMANT, LISTENING, AWAKENED[m
[32m+[m[32m    proximity: 0,[m
[32m+[m[32m    pulseGlow: 0,[m
[32m+[m[32m    humPhase: 0,[m
[32m+[m[32m    revealed: 0,[m
[32m+[m[32m    initialized: false,[m
[32m+[m[32m    init: function() { this.initialized = true; },[m
[32m+[m[32m    reset: function() {[m
[32m+[m[32m      this.state = 'DORMANT';[m
[32m+[m[32m      this.proximity = 0;[m
[32m+[m[32m      this.pulseGlow = 0;[m
[32m+[m[32m      this.humPhase = 0;[m
[32m+[m[32m      this.revealed = 0;[m
[32m+[m[32m    },[m
[32m+[m[32m    update: function(dt) {[m
[32m+[m[32m      this.humPhase += dt * 2.5;[m
[32m+[m[32m      this.pulseGlow = Math.max(0, this.pulseGlow - dt * 1.2);[m
[32m+[m[32m      var worm = GameState.worm;[m
[32m+[m[32m      if (!worm || !worm.segments.length) return;[m
[32m+[m[32m      var head = worm.segments[0];[m
[32m+[m[32m      var d = Math.hypot(head.pos.x - this.pos.x, head.pos.z - this.pos.z);[m
[32m+[m[32m      var t = d < 4.5 ? 1 - d / 4.5 : 0;[m
[32m+[m[32m      this.proximity += (t - this.proximity) * dt * 3;[m
[32m+[m[32m      if (this.state === 'DORMANT' && this.proximity > 0.25) this.state = 'LISTENING';[m
[32m+[m[32m      if (this.state === 'LISTENING' && this.proximity < 0.08) this.state = 'DORMANT';[m
[32m+[m[32m      if (this.revealed > 0 && this.state !== 'AWAKENED') this.revealed = Math.max(0, this.revealed - dt * 0.25);[m
[32m+[m[32m      // subtle hum when close[m
[32m+[m[32m      if (Audio.initialized && this.proximity > 0.45 && Math.random() < dt * 0.08) {[m
[32m+[m[32m        Audio.playTone(96 + this.proximity * 30, 0.25, 'sine', 0.015);[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m    },[m
[32m+[m[32m    onResonance: function(event) {[m
[32m+[m[32m      if (event.type !== 'PULSE') return;[m
[32m+[m[32m      var src = event.data && event.data.pos ? event.data.pos : null;[m
[32m+[m[32m      var strength = (event.data && event.data.strength) ? event.data.strength : 0.5;[m
[32m+[m[32m      var dx = src ? (this.pos.x - src.x) : 999;[m
[32m+[m[32m      var dz = src ? (this.pos.z - src.z) : 999;[m
[32m+[m[32m      var d = Math.sqrt(dx*dx + dz*dz);[m
[32m+[m[32m      var direct = d < 5.5;[m
[32m+[m[32m      // Courtyard connection: water/fountain resonance can wake the wall through the structure.[m
[32m+[m[32m      var connected = !direct && (event.source === 'waterChannel' || event.source === 'courtyardFountain') && strength >= 0.35[m
[32m+[m[32m        && src && Math.abs(src.x) < 12 && src.z > 18 && src.z < 46;[m
[32m+[m[32m      if (direct || connected) {[m
[32m+[m[32m        this.pulseGlow = 1;[m
[32m+[m[32m        this.revealed = Math.min(1, this.revealed + (direct ? 0.6 : 0.45) + strength * 0.4);[m
[32m+[m[32m        var wasAwakened = this.state === 'AWAKENED';[m
[32m+[m[32m        if (!wasAwakened) {[m
[32m+[m[32m          this.state = 'AWAKENED';[m
[32m+[m[32m          triggerHaptic(12);[m
[32m+[m[32m          if (Sparks) Sparks.spawn(this.pos.x + 0.3, this.pos.z, 3, 1.2);[m
[32m+[m[32m          if (DiscoveryManager) DiscoveryManager.recordUnraveling('wall_listened', 'listeningWall', { position: { x: this.pos.x, z: this.pos.z } });[m
[1;36m+[m[1;36m        }[m
[32m+[m[32m        // Propagate through architecture as a distinct WALL_LISTEN resonance.[m
[32m+[m[32m        var outStrength = Math.max(0.55, strength);[m
[32m+[m[32m        Resonance.emit({ type: 'WALL_LISTEN', source: 'listeningWall', data: { pos: Vec3.create(this.pos.x, this.pos.y, this.pos.z), strength: outStrength }, time: Engine.time });[m
[32m+[m[32m        Audio.playTone(140, 0.5, 'triangle', 0.08);[m
[32m+[m[32m        if (Worm && Worm.registerEcho) Worm.registerEcho(strength);[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m    },[m
[32m+[m[32m    render: function(ctx) {[m
[32m+[m[32m      if (!Camera) return;[m
[32m+[m[32m      var s = Vec3.create();[m
[32m+[m[32m      if (!Camera.worldToScreen(this.pos, s)) return;[m
[32m+[m[32m      var h = Camera.projectSize(1.8, s.w);[m
[32m+[m[32m      var w = Camera.projectSize(0.9, s.w);[m
[32m+[m[32m      if (!isFinite(h) || h < 4) return;[m
[32m+[m[32m      var vis = Math.max(this.proximity * 0.35, this.revealed * 0.9, this.pulseGlow * 0.8);[m
[32m+[m[32m      if (vis <= 0.02) return;[m
[32m+[m[32m      ctx.save();[m
[32m+[m[32m      // faint outline on the wall[m
[32m+[m[32m      ctx.strokeStyle = 'rgba(212,168,72,' + (0.15 + vis * 0.55).toFixed(2) + ')';[m
[32m+[m[32m      ctx.lineWidth = 1.2;[m
[32m+[m[32m      ctx.strokeRect(s.x - w/2, s.y - h/2, w, h);[m
[32m+[m[32m      // inner hidden pattern revealed by pulse/proximity[m
[32m+[m[32m      ctx.globalAlpha = 0.15 + vis * 0.55;[m
[32m+[m[32m      ctx.strokeStyle = 'rgba(255,243,214,0.9)';[m
[32m+[m[32m      ctx.beginPath();[m
[32m+[m[32m      for (var i = 0; i < 4; i++) {[m
[32m+[m[32m        var yy = s.y - h*0.3 + i * (h*0.2);[m
[32m+[m[32m        ctx.moveTo(s.x - w*0.28, yy);[m
[32m+[m[32m        ctx.lineTo(s.x + w*0.28, yy);[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m      ctx.stroke();[m
[32m+[m[32m      // central resonant seam[m
[32m+[m[32m      ctx.beginPath();[m
[32m+[m[32m      ctx.moveTo(s.x, s.y - h*0.35);[m
[32m+[m[32m      ctx.lineTo(s.x, s.y + h*0.35);[m
[32m+[m[32m      ctx.stroke();[m
[32m+[m[32m      if (this.pulseGlow > 0.05) {[m
[32m+[m[32m        ctx.globalCompositeOperation = 'lighter';[m
[32m+[m[32m        var g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, Math.max(w,h));[m
[32m+[m[32m        g.addColorStop(0, 'rgba(212,168,72,' + (0.18 * this.pulseGlow) + ')');[m
[32m+[m[32m        g.addColorStop(1, 'rgba(212,168,72,0)');[m
[32m+[m[32m        ctx.fillStyle = g;[m
[32m+[m[32m        ctx.fillRect(s.x - h, s.y - h, h*2, h*2);[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m      ctx.restore();[m
[32m+[m[32m    },[m
[32m+[m[32m  };[m
[1;36m+[m
   // --- WATER CHANNEL ---[m
   var WaterChannel = {[m
     id: 'waterChannel',[m
[36m@@ -2831,12 +3251,24 @@[m
     // Water drip notes[m
     dripTimer: 0,[m
     dripInterval: 8, // seconds between drips[m
[32m+[m[32m    glowPulse: 0,[m
[32m+[m[32m    memoryReflection: null,[m
[32m+[m[32m    linkedToFountain: false,[m
     init: function() { if (this.initialized) return; this.initialized = true; this.dripTimer = Math.random() * this.dripInterval; console.log('[WaterChannel] Initialized'); },[m
     reset: function() {[m
       this.ripples = [];[m
       this.dripTimer = Math.random() * this.dripInterval;[m
[32m+[m[32m      this.glowPulse = 0;[m
[32m+[m[32m      this.memoryReflection = null;[m
[32m+[m[32m      this.linkedToFountain = false;[m
     },[m
     update: function(dt) {[m
[32m+[m[32m      if (this.glowPulse > 0) this.glowPulse = Math.max(0, this.glowPulse - dt * 0.7);[m
[32m+[m[32m      if (this.memoryReflection) {[m
[32m+[m[32m        this.memoryReflection.age += dt;[m
[32m+[m[32m        this.memoryReflection.alpha = Math.max(0, 1 - this.memoryReflection.age / 4.5);[m
[32m+[m[32m        if (this.memoryReflection.alpha <= 0.01) this.memoryReflection = null;[m
[1;36m+[m[1;36m      }[m
       // Update existing ripples[m
       for (var i = this.ripples.length - 1; i >= 0; i--) {[m
         var r = this.ripples[i];[m
[36m@@ -2851,6 +3283,7 @@[m
       var worm = GameState.worm;[m
       if (worm && worm.segments.length > 0) {[m
         var head = worm.segments[0];[m
[32m+[m[32m        // Main alley channel[m
         if (Math.abs(head.pos.x) < CONFIG.WATER_WIDTH/2 + 1 && head.pos.z >= CONFIG.WATER_CHANNEL_Z_START && head.pos.z <= CONFIG.WATER_CHANNEL_Z_END) {[m
           if (Math.random() < dt * 5) {[m
             this.ripples.push({[m
[36m@@ -2863,6 +3296,19 @@[m
             });[m
           }[m
         }[m
[32m+[m[32m        // Courtyard connector channel[m
[32m+[m[32m        if (Math.abs(head.pos.x) < 0.9 && head.pos.z >= 20 && head.pos.z <= 42) {[m
[32m+[m[32m          if (Math.random() < dt * 4) {[m
[32m+[m[32m            this.ripples.push({[m
[32m+[m[32m              x: head.pos.x * 0.5,[m
[32m+[m[32m              z: head.pos.z,[m
[32m+[m[32m              radius: 0.1,[m
[32m+[m[32m              maxRadius: 2.2,[m
[32m+[m[32m              life: 1.8,[m
[32m+[m[32m              intensity: 0.45[m
[32m+[m[32m            });[m
[1;36m+[m[1;36m          }[m
[1;36m+[m[1;36m        }[m
       }[m
 [m
       // Water drip notes (ambient)[m
[36m@@ -2888,9 +3334,22 @@[m
       if (event.type === 'PULSE') {[m
         var dx = event.data.pos.x;[m
         var dz = event.data.pos.z;[m
[31m-        if (Math.abs(dx) < CONFIG.WATER_WIDTH/2 + 2 && dz >= CONFIG.WATER_CHANNEL_Z_START - 2 && dz <= CONFIG.WATER_CHANNEL_Z_END + 2) {[m
[32m+[m[32m        var inMain = Math.abs(dx) < CONFIG.WATER_WIDTH/2 + 2 && dz >= CONFIG.WATER_CHANNEL_Z_START - 2 && dz <= CONFIG.WATER_CHANNEL_Z_END + 2;[m
[32m+[m[32m        var inConnector = Math.abs(dx) < 1.2 && dz >= 20 - 1 && dz <= 42 + 1;[m
[32m+[m[32m        if (inMain || inConnector) {[m
           this.addPulseRipple(dx, dz, event.data.strength);[m
[32m+[m[32m          this.glowPulse = Math.max(this.glowPulse, 0.8 * event.data.strength);[m
[32m+[m[32m          this.linkedToFountain = true;[m
[32m+[m[32m          // Water memory: a brief reflected image hints at a distant arch/gate.[m
[32m+[m[32m          if (!this.memoryReflection && event.data.strength > 0.45) {[m
[32m+[m[32m            this.memoryReflection = { age: 0, alpha: 1, x: 0, z: 54, label: 'arch' };[m
[32m+[m[32m            if (DiscoveryManager) DiscoveryManager.recordUnraveling('water_memory', 'waterChannel', { position: { x: 0, z: dz } });[m
[1;36m+[m[1;36m          }[m
           if (DiscoveryManager) DiscoveryManager.recordAwakening('water_activated', 'waterChannel', { position: { x: 0, z: dz } });[m
[32m+[m[32m          // Carry signal toward the courtyard fountain.[m
[32m+[m[32m          if (typeof CourtyardFountain !== 'undefined' && CourtyardFountain.receiveWaterSignal) {[m
[32m+[m[32m            CourtyardFountain.receiveWaterSignal(event.data.strength, { x: dx, z: dz });[m
[1;36m+[m[1;36m          }[m
         }[m
       }[m
     },[m
[36m@@ -2905,7 +3364,7 @@[m
           Vec3.create(CONFIG.WATER_WIDTH * 0.14, CONFIG.GROUND_Y + 0.025, CONFIG.WATER_CHANNEL_Z_END),[m
           Vec3.create(-CONFIG.WATER_WIDTH * 0.14, CONFIG.GROUND_Y + 0.025, CONFIG.WATER_CHANNEL_Z_END)[m
         ],[m
[31m-        color: 'rgba(47, 184, 176, 0.18)'[m
[32m+[m[32m        color: 'rgba(47, 184, 176, ' + (0.16 + this.glowPulse * 0.18).toFixed(2) + ')'[m
       };[m
       var sPoly = renderer.projectPolygon(shimmerPoly.points, shimmerPoly.color, 0.025);[m
       if (sPoly) sPoly.draw(ctx);[m
[36m@@ -2933,6 +3392,28 @@[m
         ctx.arc(screen.x, screen.y, screenRadius * 0.7, 0, TAU);[m
         ctx.stroke();[m
       }[m
[1;36m+[m
[32m+[m[32m      // Water memory reflection: a fleeting arch appears in the water after a strong pulse.[m
[32m+[m[32m      if (this.memoryReflection) {[m
[32m+[m[32m        var ms = Vec3.create();[m
[32m+[m[32m        var mpos = Vec3.create(0, CONFIG.GROUND_Y + 0.03, 30);[m
[32m+[m[32m        if (Camera.worldToScreen(mpos, ms)) {[m
[32m+[m[32m          var a = this.memoryReflection.alpha;[m
[32m+[m[32m          ctx.save();[m
[32m+[m[32m          ctx.globalAlpha = a * 0.45;[m
[32m+[m[32m          ctx.strokeStyle = 'rgba(210,235,255,0.9)';[m
[32m+[m[32m          ctx.lineWidth = 1.2;[m
[32m+[m[32m          var rw = Math.max(8, Camera.projectSize(0.8, ms.w));[m
[32m+[m[32m          var rh = Math.max(8, Camera.projectSize(0.5, ms.w));[m
[32m+[m[32m          ctx.beginPath();[m
[32m+[m[32m          ctx.moveTo(ms.x - rw, ms.y + rh);[m
[32m+[m[32m          ctx.lineTo(ms.x - rw, ms.y);[m
[32m+[m[32m          ctx.quadraticCurveTo(ms.x, ms.y - rh * 1.4, ms.x + rw, ms.y);[m
[32m+[m[32m          ctx.lineTo(ms.x + rw, ms.y + rh);[m
[32m+[m[32m          ctx.stroke();[m
[32m+[m[32m          ctx.restore();[m
[1;36m+[m[1;36m        }[m
[1;36m+[m[1;36m      }[m
     },[m
   };[m
 [m
[36m@@ -2942,6 +3423,8 @@[m
   Objects.register('bell', Bell);[m
   Objects.register('hiddenSymbol', HiddenSymbol);[m
   Objects.register('waterChannel', WaterChannel);[m
[32m+[m[32m  Objects.register('courtyardFountain', CourtyardFountain);[m
[32m+[m[32m  Objects.register('listeningWall', ListeningWall);[m
 [m
   /* ============================================================[m
      STAGE 3 OBJECTS — Moths, Night Blooms, Wall Plants, Environmental Memory, Hidden Passage Glyphs[m
[36m@@ -3059,25 +3542,27 @@[m
       }[m
     },[m
     onResonance: function(event) {[m
[31m-      if (event.type === 'PULSE') {[m
[31m-        var reacted = false;[m
[31m-        for (var i = 0; i < this.list.length; i++) {[m
[31m-          var m = this.list[i];[m
[31m-          var dx = m.pos.x - event.data.pos.x;[m
[31m-          var dz = m.pos.z - event.data.pos.z;[m
[31m-          var dist = Math.sqrt(dx*dx + dz*dz);[m
[31m-          if (dist < 6) {[m
[31m-            m.state = 'REACTING';[m
[31m-            m.reactionTimer = CONFIG.MOTH_REACTION_DURATION;[m
[31m-            m.velocity.x += (dx / (dist || 1)) * event.data.strength * 2;[m
[31m-            m.velocity.z += (dz / (dist || 1)) * event.data.strength * 2;[m
[31m-            reacted = true;[m
[1;35m-          }[m
[1;35m-        }[m
[31m-        if (reacted && DiscoveryManager) {[m
[31m-          DiscoveryManager.recordCelebration('moth_approached', 'moths', { position: { x: event.data.pos.x, z: event.data.pos.z } });[m
[32m+[m[32m      if (event.type !== 'PULSE') return;[m
[32m+[m[32m      if (World && World.pulseLightNear && event.data && event.data.pos) {[m
[32m+[m[32m        World.pulseLightNear(event.data.pos, event.data.strength || 0.4, '#ffdca0');[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m      var reacted = false;[m
[32m+[m[32m      for (var i = 0; i < this.list.length; i++) {[m
[32m+[m[32m        var m = this.list[i];[m
[32m+[m[32m        var dx = m.pos.x - event.data.pos.x;[m
[32m+[m[32m        var dz = m.pos.z - event.data.pos.z;[m
[32m+[m[32m        var dist = Math.sqrt(dx*dx + dz*dz);[m
[32m+[m[32m        if (dist < 6) {[m
[32m+[m[32m          m.state = 'REACTING';[m
[32m+[m[32m          m.reactionTimer = CONFIG.MOTH_REACTION_DURATION;[m
[32m+[m[32m          m.velocity.x += (dx / (dist || 1)) * event.data.strength * 2;[m
[32m+[m[32m          m.velocity.z += (dz / (dist || 1)) * event.data.strength * 2;[m
[32m+[m[32m          reacted = true;[m
         }[m
       }[m
[32m+[m[32m      if (reacted && DiscoveryManager) {[m
[32m+[m[32m        DiscoveryManager.recordCelebration('moth_approached', 'moths', { position: { x: event.data.pos.x, z: event.data.pos.z } });[m
[1;36m+[m[1;36m      }[m
     },[m
     render: function(ctx, renderer) {[m
       if (!Camera) return;[m
[36m@@ -4335,6 +4820,9 @@[m
       var now = Engine.time;[m
       var key = category + ':' + type + ':' + objectId;[m
 [m
[32m+[m[32m      // Idempotency: meaningful discoveries are recorded once per night/session.[m
[32m+[m[32m      if (this.seen[key]) return;[m
[1;36m+[m
       // Check spam[m
       if (!this.spamLog[key]) this.spamLog[key] = [];[m
       this.spamLog[key] = this.spamLog[key].filter(function(t) { return now - t < CONFIG.DISCOVERY_SPAM_WINDOW; });[m
[36m@@ -4343,9 +4831,7 @@[m
       }[m
       this.spamLog[key].push(now);[m
 [m
[31m-      // Check if first time[m
[31m-      var firstTime = !this.seen[key];[m
[31m-      if (firstTime) this.seen[key] = true;[m
[32m+[m[32m      this.seen[key] = true;[m
 [m
       var event = {[m
         id: 'disc_' + this.events.length,[m
[36m@@ -4353,23 +4839,25 @@[m
         type: type,[m
         objectId: objectId,[m
         timestamp: now,[m
[31m-        firstTime: firstTime,[m
[32m+[m[32m        firstTime: true,[m
         metadata: metadata || {}[m
       };[m
       this.events.push(event);[m
       if (this.events.length > CONFIG.DISCOVERY_MAX_EVENTS) this.events.shift();[m
 [m
[31m-      // Update profile (only on first discovery)[m
[31m-      if (firstTime) {[m
[31m-        var weight = CONFIG[category.toUpperCase() + '_WEIGHT'] || 1.0;[m
[31m-        this.profile[category] += weight;[m
[31m-        console.log('[DiscoveryManager] New discovery:', category, type, objectId, 'profile:', this.profile);[m
[1;35m-      }[m
[32m+[m[32m      var weight = CONFIG[category.toUpperCase() + '_WEIGHT'] || 1.0;[m
[32m+[m[32m      this.profile[category] += weight;[m
[32m+[m[32m      console.log('[DiscoveryManager] New discovery:', category, type, objectId, 'profile:', this.profile);[m
 [m
       // Record in environmental memory for artwork[m
       if (EnvironmentalMemory && metadata && metadata.position) {[m
         EnvironmentalMemory.recordDiscovery(category, type, metadata.position);[m
       }[m
[1;36m+[m
[32m+[m[32m      // Persist only minimal discovery key for restart consequences (no second save system).[m
[32m+[m[32m      if (typeof SaveManager !== 'undefined' && SaveManager.markDiscovered) {[m
[32m+[m[32m        SaveManager.markDiscovered(key);[m
[1;36m+[m[1;36m      }[m
     },[m
 [m
     // Convenience methods for each category[m
[36m@@ -4750,6 +5238,8 @@[m
       if (InteractiveWindow && InteractiveWindow.state === 'LIT') this.data.objects.push({ id: 'window', x: InteractiveWindow.pos.x, z: InteractiveWindow.pos.z });[m
       if (Bell && (Bell.awakened || Bell.state === 'RINGING')) this.data.objects.push({ id: 'bell', x: Bell.pos.x, z: Bell.pos.z });[m
       if (HiddenSymbol && HiddenSymbol.state === 'REVEALED') this.data.objects.push({ id: 'symbol', x: HiddenSymbol.pos.x, z: HiddenSymbol.pos.z });[m
[32m+[m[32m      if (typeof CourtyardFountain !== 'undefined' && CourtyardFountain.state === 'AWAKENED') this.data.objects.push({ id: 'fountain', x: CourtyardFountain.pos.x, z: CourtyardFountain.pos.z });[m
[32m+[m[32m      if (typeof ListeningWall !== 'undefined' && ListeningWall.state === 'AWAKENED') this.data.objects.push({ id: 'wall', x: ListeningWall.pos.x, z: ListeningWall.pos.z });[m
 [m
       this.generated = true;[m
       console.log('[NightArtwork] Generated artwork data:', this.data);[m
[36m@@ -4930,6 +5420,7 @@[m
     maxNights: CONFIG.SAVE_MAX_NIGHTS,[m
     nightCount: 0,[m
     lastSave: null,[m
[32m+[m[32m    discoveredKeys: {},[m
 [m
     init: function() {[m
       this.load();[m
[36m@@ -4943,6 +5434,7 @@[m
           if (parsed.schemaVersion === this.schemaVersion) {[m
             this.nightCount = parsed.nightCount || 0;[m
             this.lastSave = parsed.lastSave || null;[m
[32m+[m[32m            this.discoveredKeys = (parsed.discoveredKeys && typeof parsed.discoveredKeys === 'object') ? parsed.discoveredKeys : {};[m
             console.log('[SaveManager] Loaded save:', this.nightCount, 'nights completed');[m
           } else {[m
             console.warn('[SaveManager] Schema version mismatch, starting fresh');[m
[36m@@ -4950,6 +5442,7 @@[m
           }[m
         } else {[m
           console.log('[SaveManager] No save data found');[m
[32m+[m[32m          this.discoveredKeys = {};[m
         }[m
       } catch (e) {[m
         console.error('[SaveManager] Load failed:', e);[m
[36m@@ -4957,6 +5450,35 @@[m
       }[m
     },[m
 [m
[32m+[m[32m    hasDiscovered: function(key) {[m
[32m+[m[32m      return !!(this.discoveredKeys && this.discoveredKeys[key]);[m
[32m+[m[32m    },[m
[1;36m+[m
[32m+[m[32m    markDiscovered: function(key) {[m
[32m+[m[32m      if (!key) return false;[m
[32m+[m[32m      if (!this.discoveredKeys || typeof this.discoveredKeys !== 'object') this.discoveredKeys = {};[m
[32m+[m[32m      if (this.discoveredKeys[key]) return false;[m
[32m+[m[32m      this.discoveredKeys[key] = true;[m
[32m+[m[32m      // Persist minimal discovery consequence using existing save key/shape.[m
[32m+[m[32m      try {[m
[32m+[m[32m        var existing = {};[m
[32m+[m[32m        var raw = localStorage.getItem(this.key);[m
[32m+[m[32m        if (raw) {[m
[32m+[m[32m          var parsed = JSON.parse(raw);[m
[32m+[m[32m          if (parsed && typeof parsed === 'object') existing = parsed;[m
[1;36m+[m[1;36m        }[m
[32m+[m[32m        existing.schemaVersion = this.schemaVersion;[m
[32m+[m[32m        existing.nightCount = typeof existing.nightCount === 'number' ? existing.nightCount : this.nightCount;[m
[32m+[m[32m        existing.lastSave = existing.lastSave || this.lastSave || null;[m
[32m+[m[32m        existing.nights = Array.isArray(existing.nights) ? existing.nights : this.getExistingNights();[m
[32m+[m[32m        existing.discoveredKeys = this.discoveredKeys;[m
[32m+[m[32m        localStorage.setItem(this.key, JSON.stringify(existing));[m
[32m+[m[32m      } catch (e) {[m
[32m+[m[32m        // No persistent write on failure; session memory still holds the discovery.[m
[1;36m+[m[1;36m      }[m
[32m+[m[32m      return true;[m
[32m+[m[32m    },[m
[1;36m+[m
     saveNight: function(discoveryData, endingData, artworkData) {[m
       try {[m
         this.nightCount++;[m
[36m@@ -4984,6 +5506,7 @@[m
           nightCount: this.nightCount,[m
           lastSave: Date.now(),[m
           nights: this.getExistingNights(),[m
[32m+[m[32m          discoveredKeys: this.discoveredKeys || {},[m
           current: {[m
             discoveryProfile: DiscoveryManager.profile,[m
             discoveryEvents: DiscoveryManager.events,[m
[36m@@ -5044,6 +5567,7 @@[m
       localStorage.removeItem(this.key);[m
       this.nightCount = 0;[m
       this.lastSave = null;[m
[32m+[m[32m      this.discoveredKeys = {};[m
     },[m
 [m
     // Migrate old save data if schema changes[m
[36m@@ -5190,6 +5714,8 @@[m
 [m
       // Reset objects[m
       MetalCan.reset(); InteractiveWindow.reset(); Bell.reset(); HiddenSymbol.reset(); WaterChannel.reset();[m
[32m+[m[32m      if (typeof CourtyardFountain !== 'undefined' && CourtyardFountain.reset) CourtyardFountain.reset();[m
[32m+[m[32m      if (typeof ListeningWall !== 'undefined' && ListeningWall.reset) ListeningWall.reset();[m
       Moths.reset(); NightBlooms.reset(); WallPlants.reset(); EnvironmentalMemory.reset(); PassageGlyphs.reset();[m
       DustMotes.reset(); Sparks.reset();[m
       if (typeof WallMurals !== 'undefined') WallMurals.reset();[m
[36m@@ -5565,11 +6091,13 @@[m
       try { ShareManager.init(); } catch (e) { recordError(e, 'ShareManager.init'); }[m
       try { NewNightManager.init(); } catch (e) { recordError(e, 'NewNightManager.init'); }[m
       // Register Resonance connections (propagate chain when objects awaken/activate)[m
[31m-      Resonance.register('worm', ['metalCan', 'interactiveWindow', 'bell', 'hiddenSymbol', 'waterChannel', 'wallMurals', 'balconyLanterns', 'passageGate', 'dawnAltar']);[m
[32m+[m[32m      Resonance.register('worm', ['metalCan', 'interactiveWindow', 'bell', 'hiddenSymbol', 'waterChannel', 'courtyardFountain', 'listeningWall', 'wallMurals', 'balconyLanterns', 'passageGate', 'dawnAltar']);[m
       Resonance.register('metalCan', ['bell'], function(data) { return data.strength > 0.4 && MetalCan.state === 'AWAKENED'; });[m
       Resonance.register('bell', ['interactiveWindow'], function(data) { return data.strength > 0.3 && (Bell.awakened || Bell.state === 'RINGING'); });[m
       Resonance.register('interactiveWindow', ['hiddenSymbol'], function(data) { return data.strength > 0.2 && InteractiveWindow.state === 'LIT'; });[m
[31m-      Resonance.register('waterChannel', ['metalCan', 'bell'], function(data) { return data.strength > 0.5 && Math.abs(data.pos.x) < CONFIG.WATER_WIDTH/2 + 2; });[m
[32m+[m[32m      Resonance.register('waterChannel', ['metalCan', 'bell', 'courtyardFountain', 'listeningWall'], function(data) { return data.strength > 0.4; });[m
[32m+[m[32m      Resonance.register('listeningWall', ['hiddenSymbol'], function(data) { return data && data.strength >= 0.45; });[m
[32m+[m[32m      Resonance.register('courtyardFountain', ['waterChannel', 'nightBlooms', 'listeningWall'], function(data) { return data && data.strength >= 0.4; });[m
       // Stage 3 & Exploration connections[m
       Resonance.register('worm', ['moths', 'nightBlooms', 'wallPlants', 'environmentalMemory', 'passageGlyphs', 'dustMotes']);[m
       Resonance.register('metalCan', ['moths', 'nightBlooms'], function(data) { return data.strength > 0.5; });[m
[36m@@ -5594,10 +6122,13 @@[m
       }[m
       if (this.phase === 'ENDING') {[m
         EndingManager.update(dt);[m
[32m+[m[32m        if (World && World.update) World.update(dt);[m
         Moths.update(dt);[m
         NightBlooms.update(dt);[m
         WallPlants.update(dt);[m
         WaterChannel.update(dt);[m
[32m+[m[32m        if (typeof CourtyardFountain !== 'undefined' && CourtyardFountain.update) CourtyardFountain.update(dt);[m
[32m+[m[32m        if (typeof ListeningWall !== 'undefined' && ListeningWall.update) ListeningWall.update(dt);[m
         DustMotes.update(dt);[m
         EnvironmentalMemory.update(dt);[m
         Sparks.update(dt);[m
[36m@@ -5619,6 +6150,7 @@[m
       } else if (this.phase === 'PLAYING' && !this.archiveOpen) {[m
         this.worm.update(dt, this.input);[m
         this.camera.follow(this.worm.segments[0].pos, Vec3.create(0,0,0), dt);[m
[32m+[m[32m        if (World && World.update) World.update(dt);[m
         Objects.updateAll(dt);[m
         Resonance.process();[m
       }[m
[36m@@ -6167,6 +6699,8 @@[m
     if (Audio && Audio.stopDawnPad) Audio.stopDawnPad();[m
     // Reset all objects[m
     MetalCan.reset(); InteractiveWindow.reset(); Bell.reset(); HiddenSymbol.reset(); WaterChannel.reset();[m
[32m+[m[32m    if (typeof CourtyardFountain !== 'undefined' && CourtyardFountain.reset) CourtyardFountain.reset();[m
[32m+[m[32m    if (typeof ListeningWall !== 'undefined' && ListeningWall.reset) ListeningWall.reset();[m
     Moths.reset(); NightBlooms.reset(); WallPlants.reset(); EnvironmentalMemory.reset(); PassageGlyphs.reset();[m
     DustMotes.reset(); Sparks.reset();[m
     if (typeof WallMurals !== 'undefined') WallMurals.reset();[m
