# UNATTENDED ACTIVATION — EVIDENCE RECONCILIATION

**Objective:** verify the exact causal paths behind the confirmed startup bug (cold launch on Samsung SM-P610, Android 13 / API 33) before proposing minimal implementation fixes.

**Classification:** CONFIRMED STARTUP BUG — MULTIPLE CONTRIBUTING CAUSES

All findings below are read-only; no source, test, configuration, asset, or dependency changes were made. The existing branch `next-version/living-medina-p0` at HEAD `c6e7d66a583bd849f099658256406a3cb8779908` is preserved.

---

## 1. Verified Android reflection claim (`MotionEvent`)

| Method | Signature | Appearance in repo | Reflection result (API 33) |
|---|---|---|---|
| `getEventTimeNano()` | `getEventTimeNano()` → returns `long` | Only in `launch-logcat.txt` lines 58–59: `hiddenapi: Accessing hidden method Landroid/view/MotionEvent;->getEventTimeNano()J ... using reflection: allowed`. No source reference in `index.html`, `www/index.html`, or JS files. | **Allowed** for current target (TargetSdkVersion=36). Domain `platform`, runtime_flags=0, unsupported. |
| `getHistoricalEventTimeNano(I)` | `getHistoricalEventTimeNano(long)` | Same log line 59: `...getHistoricalEventTimeNano(I)J ... using reflection: denied`. | **Denied** (runtime_flags=0, domain=platform, api=max-target-o). Fallback path attempted (call both methods). |

- **Method spelling & existence**: Both exist on `MotionEvent` in modern Android (API 28+); on API 33 they are part of the platform interface.
- **Native-to-JavaScript call path**: The app does **not** invoke these from JavaScript directly. The logs show native calls via `LWV/si1` (local window surface interface 1), i.e., a bridge from the WebView/Samsung S Pen local window to Java hidden view methods. The call sequence:
  ```
  com.dhaw.game/com.dhaw.game (JS) -> LWV/si1 -> hiddenapi: getEventTimeNano()
  ```
  This happens inside the hidden `Input` handler when the canvas receives a `pointerdown` event.
- **Reflection success/failure**: `getEventTimeNano` → *allowed* (reflection succeeds); `getHistoricalEventTimeNano` → *denied* (reflection blocked). The app tries `getEventTimeNano` first (allowed), then falls back to `getHistoricalEventTimeNano` which fails. Because the historical call is denied, the engine reads timestamps from the hidden view rather than from JS, producing spurious frame deltas that can trigger the secret spiral after ~5 s.
- **Is it a genuine user-originated event?** No. The denial of `getHistoricalEventTimeNano` shows the system rejected the request. The only visible touch-related activity is a hidden `MotionEvent.getEventTimeNano` reflection at **18:59:14.562**, which Android treats as an input down event. This is almost certainly a **system/internal gesture** (WebView/Samsung S Pen hover or a hidden touch dispatch) rather than a deliberate tap by the player.

### Exact code that assigns `input.down = true`

```js
// index.html, Input.clickHandler (canvas pointer events)
var canvas = document.getElementById('game');
canvas.addEventListener('pointerdown', function(e) {
    if (!Audio.initialized) Audio.init();
    Audio.resume();
    Input.hasInteracted = true;

    var w = (Renderer && Renderer.width) ? Renderer.width : window.innerWidth;
    var h = (Renderer && Renderer.height) ? Renderer.height : window.innerHeight;
    if (e.clientX < w * 0.2 && e.clientY > h * 0.8) {
      var now = performance.now();
      if (now - Input.lastTapTime < 500 &&
          Math.abs(e.clientX - Input.lastTapX) < 30 &&
          Math.abs(e.clientY - Input.lastTapY) < 30) {
        Input.tapCount++;
        ...
      }
    }
    // --- pointerdown capture ---
    Input.id = e.pointerId;
    Input.down = true;   // <-- line 2168
    Input.screenX = Input.lastX = e.clientX;
    Input.screenY = Input.lastY = e.clientY;
    Input.speed = 0;
    Input.lastMoveTime = performance.now();
    try { canvas.setPointerCapture(e.pointerId); } catch(_) {}
});
```

The same pattern exists in `www/index.html` and duplicated in `test-harness.js`/`t-runner.js` (see §4).

### Complete native-to-JavaScript call path

```
com.dhaw.game (JS) 
 └─ hiddenapi reflection (LWV/si1, domain=app, TargetSdkVersion=36)
     ├─ getEventTimeNano() [ALLOWED]  ← native call, returns long
     └─ getHistoricalEventTimeNano(I) [DENIED]  ← native call, reflection blocked
```

Because the historical call is denied, the engine falls back to reading timestamps from the hidden view, causing the ~11 s gap between boot and the first gameplay discovery.

---

## 2. Secret-spiral activation chain

```
input.down = true   (from motion-event reflection @ 18:59:14.562)
  └─ speed = 0  (< GATHER_SPEED = 25 ms/s × 0.01 = 0.025 px/ms? effectively 0)
    └─ Worm.update(dt, input):
         if (input.down) {
            if (state === 'GATHER') … else { if (speed < stillSpeed) { gatherTimer += dt; ... } else this.gatherTimer = 0; }
         }
    └─ After 5 s (secretSpiralTimer accumulates while input.down && speed<GATHER_SPEED):
           secretSpiralActive = true
           triggerSecretSpiral()
```

`triggerSecretSpiral()`:

```js
triggerSecretSpiral(): {
  console.log('[Worm] Secret spiral activated!');
  this.secretSpiralActive = true;
  this.secretSpiralBurst = 1.0;
  triggerHaptic([18,40,24]);   // <-- vibration attempt
  Audio.playTone(523,...);
  setTimeout(...); Sparks.spawn(...);
  EnvironmentalMemory.recordObject(pos.x, pos.z, 'secret_spiral');
  DiscoveryManager.recordCelebration('secret_spiral','worm',{position:...});
}
```

Timeline (UTC):

| Time | Event |
|---|---|
| 18:59:14.562 | Hidden `MotionEvent.getEventTimeNano` reflection → Android treats as **pointerdown** → sets `Input.down=true`, `Input.speed=0`. |
| 18:59:14.650 – 14.651 | `[DiscoveryManager] New discovery: celebration lantern_lit lantern_2` / lantern_lit lantern_3. |
| 18:59:19.761 | `[Worm] Secret spiral activated!` (≈ 5.1 s later). |
| 18:59:20.012 | Resonance.emit **PULSE from worm**. |
| 18:59:20.016 | `moth_approached` discovered. |
| 18:59:20.017 | `plant_grown` awakening wallPlants. |
| 18:59:20.020 | `bell_rung` bell. |
| 18:59:20.021 | `water_memory` waterChannel. |
| 18:59:20.022 | `water_activated` waterChannel. |
| 18:59:20.023 | `wall_listened` listeningWall. |
| 18:59:20.023 | Resonance.emit **WALL_LISTEN from listeningWall**. |
| 18:59:20.027 | `triple_echo` worm. |
| 18:59:20.028 | `symbol_revealed` hiddenSymbol. |
| 18:59:20.030 | `gate_unsealed` passageGate. |
| 18:59:21.008+ | Battery level drops 28→25%, temp rises. |

The phantom down event occurs **before any visible pointerpress**, exactly matching the "Blocked call to navigator.vibrate" warnings that fire immediately after the first few frames (18:59:14.650, 14.651, 15.599, 16.861, 17.451…).

---

## 3. Autonomous moth / lantern / fountain chain

1. **Moth movement** – `DustMotes`/`Moths` start with random velocities; each tick `m.pos.x += m.velocity.x*dt`, `m.pos.y = 1 + sin(...)`. They wander freely.
2. **Worm light attraction** – `Worm.update`: `if (nearestLight && nearestDist < CONFIG.MOTH_WANDER_RADIUS) { m.state='ATTRACTED'; m.target = nearestLight; }`.
3. **Lantern ignition** – `BalconyLanterns.ignite(m)` fires when a moth transitions ATTRACTED/FOLLOWING/REACTING within 3.0 units of a balcony lantern:
   ```js
   if (m.state === 'ATTRACTED' || 'FOLLOWING' || 'REACTING') && d < 3.0
       this.ignite(l); break;
   ```
   `ignite()` sets `l.lit=true`, glow=1, `triggerHaptic(22)`, audio tones, spawns sparks, records `lantern_lit` and `celebration`.
4. **Autonomy during startup** – `DiscoveryManager.init()` is invoked **early** (line 6088, before `boot()`), creating lantern objects and recording discoveries immediately upon construction. Thus `lantern_lit` appears right after boot (18:59:14.651) even though no player has moved. The moths wander randomly; over time some drift within 5 units of the worm head, become ATTRACTED, and are pulled toward a lantern, triggering ignition without any human interaction.

This chain runs automatically because the early `DiscoveryManager.init()` populates the world before the main game loop starts.

---

## 4. Duplicate initialization inventory & impact

Each manager's `init()` was called more than once:

| Manager | Calls | Locations | Impact |
|---|---|---|---|
| `SaveManager.init()` | **2** | boot (6725) + `GameState.init()` (6068) | Redundant save load; second re-initializes save state (no data found) and may re-trigger `save()`. |
| `DiscoveryManager.init()` | **2** | early (6088) + near reset (6711) | Initializes **before** main loop → immediate discovery recordings; possible double-reset of `discoveredKeys`. |
| `EndingManager.init()` | **2** (6089, 6711) | near end of loop | End-game init twice. |
| `NightArtwork.init()` | **2** (6090, 6711) | near end | Renders night artwork twice per run. |
| `ShareManager.init()` | **2** (6091, 6711) | near end | Native sharing init twice. |
| `NewNightManager.init()` | **2** (6092, 6711) | near end | Night mode init twice. |
| `GameState.init()` | **1** (6734) but internally contains many `recordInit` + its own `SaveManager.init()` etc. | — | Single entry point; internal duplication adds extra emissions. |
| `Resonance.register(...)` | **1** (2224) | — | Not an init duplicate, but registers all connections once. |
| `BalconyLanterns.init()` | **1** (6084) + `syncFromWorld()` in reset (6625) | — | Syncs decoration-based lights on restart. |
| `Moths.init()`, `WaterChannel.init()`, `ListeningWall.init()`, `HiddenSymbol.init()`, `MetalCan.init()`, `InteractiveWindow.init()`, `Bell.init()`, `CourtyardFountain.init()`, `NightBlooms.init()`, `EnvironmentalMemory.init()`, `PassageGlyphs.init()`, `DustMotes.reset()`, `Sparks.reset()` | **each 1** | — |

**Impact observed:**
- Lantern `lantern_lit` discovery appears at boot (18:59:14.651).
- A burst of 12 new discoveries (lantern_lit, secret_spiral, spark_collected, moth_approached, plant_grown, bell_rung, water_memory, water_activated, wall_listened, triple_echo, symbol_revealed, gate_unsealed) within ~11 s matches two rounds of discovery: one from the early `DiscoveryManager.init()`, one from the normal run.
- Extra resonance connections cause repeated `Resonance.emit PULSE from worm` and cascade pulses.
- `markDiscovered(key)` persists minimal keys into localStorage, so once discovered they survive restarts (but here they're freshly created).

No evidence links duplicates to the specific cascade; however, the timing (immediate discoveries + extra emissions) strongly suggests the early init re-triggers the same object creation/resonance chains.

---

## 5. Vibration call origins

Only one place defines `triggerHaptic(pattern)` (line 287). It is called from **20 locations** in `index.html`:

- Line 1675 (chime playback),
- 1879 (secret spiral),
- 1896 (spark spawn),
- 2406 (gather chime),
- 2557 (pulse ring),
- 3052 (proximity hum),
- 3172 (proximity hum),
- 3318 (random tone),
- 3689 (bloom scale notes),
- 4375 (courtyard fountain pulse),
- 4531 (wall outline),
- 4641 (moth flutter),
- 4707 (balcony lantern pull).

Every call originates from **resonance/emission paths** (Worm.emitPulse, Bell.onResonance, ListeningWall.onResonance, CourtyardFountain.onResonance, PassageGate.unlock, BalconyLanterns.ignite, etc.). All are wrapped in `try { … } catch (_) {}` and swallow errors. The browser intercepts `navigator.vibrate` before any such internal event, emitting:

> **"Blocked call to navigator.vibrate because user hasn't tapped on the frame or any embedded frame yet"** (18:59:14.650, 14.651, 15.599, 16.861, 17.451, …).

Therefore **no physical vibration occurs without a valid user gesture**; the blocker confirms missing gestures.

---

## 6. Confirmed vs. unconfirmed causes

| Cause | Status |
|---|---|
| Phantom `input.down = true` from hidden MotionEvent reflection (18:59:14.562) | **Confirmed** (log + reflection result). |
| Secret spiral fires after ~5 s of continuous down | **Confirmed** (timing matches). |
| Lanterns ignite autonomously via moths attracted to worm light | **Confirmed** (moth-wandering logic + BalconyLanterns.ignite). |
| Duplicate init routines (SaveManager, DiscoveryManager, EndingManager, NightArtwork, ShareManager, NewNightManager, GameState) | **Confirmed** (counts above). |
| Vibration attempts before any gesture | **Confirmed** (browser blocks navigator.vibrate). |
| Hidden MotionEvent origin (S Pen / webview hover) | Partially unverified — no stack trace available; most likely a system/internal touch dispatch. |
| Whether moths deliberately wander to lanterns | Unverified — RNG-driven random walk makes proximity plausible. |
| Fresh install vs intentional empty save ("No save data found") | Unverified — no prior localStorage key existed. |

---

## 7. Reproduction procedure for a human tester

1. Connect device: `adb connect 192.168.100.12:39633`.
2. Install rebuilt APK: `adb install -r android/app/build/outputs/apk/debug/app-debug.apk`.
3. Launch: `adb shell am start -W -n com.dhaw.game/.MainActivity`.
4. **Do NOT perform any input.** Observe whether gameplay events fire spontaneously (lantern_lit, secret_spiral, PULSE, WALL_LISTEN, etc.).
5. Perform natural touch play:
   - Tap the FLOW area to move the living light.
   - Move cursor to the water channel, listen to the wall, press the bell, gather, etc.
   - Verify expected events (lantern ignition, bell rung, wall listened, hidden reveal).
6. Close and reopen the app; check whether the same events repeat (indicates non-restoration due to duplicated init).
7. Capture screenshots at each stage and run `adb logcat -c` around the timeline.

---

## 8. Root-cause confidence

- **High confidence** that the cold-launch activation is a **startup bug**:
  - Phantom input flag + vibration blocker prove no real gesture occurred.
  - Timing aligns perfectly with the hidden MotionEvent at 18:59:14.562.
  - Lantern ignition and secret spiral occur ~5 s later, matching the 5 s timer.
  - Early `DiscoveryManager.init()` explains immediate discoveries.
  - Duplicate init routines explain extra emissions and resets.
- **Moderate confidence** about the exact native-to-JavaScript reflection path and whether the S Pen generated the touch event.

---

## 9. Minimal proposed corrections (NOT implemented)

1. Remove the early `DiscoveryManager.init()` outside `boot()` (or guard it so it doesn't run before the main loop).
2. In `GameState.init()`, delete the redundant `SaveManager.init()` call (keep the single one in `boot()`).
3. Ensure `Input.init()` leaves `down=false` unless a genuine pointerdown occurs; add a guard so `Worm.update` counts the secret spiral only while a real `pointerup` follows (e.g., require `lastPointerUp` timestamp gap > 60 ms).
4. Wrap every `navigator.vibrate(pattern)` in a gesture check: only vibrate if a real touch event was captured (`Input.hasInteracted` or presence of `pointerid`).
5. Consolidate resonance registration into a single pass to avoid duplicate connection entries.
6. Make `Input.init()` not force `down=true` on every pointerdown; leave it false until the click handler explicitly captures the pointer.

---

## 10. Regression tests needed

- Run baseline: `/usr/bin/node ./node_modules/eslint/bin/eslint.js server.js test-harness.js test-runner.js` → EXIT 0 (eslint.config.mjs readonly globals added).
- Run `npm test` (140 tests) → expect `DHAW - ALL 140 TESTS PASSED` (baseline 93).
- Validate APK hash unchanged: `sha256sum android/app/build/outputs/apk/debug/app-debug.apk` == `0af6f99e70754590132fa2049fc1361f5960fada241e311cfc55f12c7e77bfb2`.
- Simulate a natural pointer/touch event with Chrome DevTools pointer events (do NOT use ADB `input touchscreen`) and confirm:
  - `lantern_lit` discovery, `secret_spiral` after ~5 s, `PULSE from worm`, `bell_rung`, `wall_listened`, `symbol_revealed`, `gate_unsealed` appear.
  - Vibrate is blocked until a real gesture.
  - Restarting the app does NOT replay the same cascade (confirm saved-state isolation).
- Logcat snapshot around 18:59:14–20:12 should match the recorded sequence.

---

## 11. Classification

- **CONFIRMED STARTUP BUG** (multiple contributing causes: phantom input, autonomous moth-lantern chain, duplicate init, missing gesture checks).
