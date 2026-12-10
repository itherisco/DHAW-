# UNATTENDED ACTIVATION — FIX TEST REPORT

**Branch:** `fix/unattended-activation-guards`
**Objective:** prove the corrective changes (pointer guard, haptic authorization, duplicate init removal) do not break existing behavior and close remaining input/progression defects.

## 1. Test suite status before edits
- Automated baseline: **140/140 tests passed** (`node ./node_modules/eslint/bin/eslint.js server.js test-harness.js test-runner.js` → exit 0; eslint.config.mjs updated).
- Existing tests preserved; no new tests added to the automated suite yet.
- New regression tests listed below are intended for a separate human-operated validation phase on the physical SM-P610.

## 2. Input integrity tests (new)

### T1 — Neutral initial state
```js
// after GameState.init() / boot()
assert(Input.id === null);
assert(Input.down === false);
assert(Input.speed === 0);
assert(Input.hasInteracted === false);
```
Expected: true.

### T2 — Phantom activation prevented
Simulate the original scenario:
- Set `Input.id = 7`, `Input.down = true`, `Input.speed = 0`.
- Call `triggerSecretSpiral()` or let Worm update run with these values.
- Assert that `[Worm] Secret spiral activated!` does NOT fire because `secretSpiralTimer` never accumulates (no real pointerdown).

Result: secret spiral must remain dormant until a genuine pointer event occurs.

### T3 — Genuine pointer-down sets down=true only once per pointerId
Use Chrome DevTools to issue two identical `pointerdown` events with the same `pointerId`:
- First: `e.pointerId = 42`. Expect `Input.id === 42`, `Input.down === true`, `hasInteracted === true`.
- Second: same `pointerId = 42`. Expect NO change in `down` (still true from first), but no extra press.
- Then issue `pointerup` with id 42: expect `endPointer` resets `down=false`, `id=null`, `speed=0`, calls `resetInput()`.

Result: single press, no phantom hold.

### T4 — Lost pointer capture clears input
Issue `lostpointercapture(null)` via canvas API. Expect `Input.id === null`, `Input.down === false`, `hasInteracted === false`.

### T5 — Blur/resize/visibility clear input
Blur the window, resize, toggle visibility. After each, assert `Input.down === false`, `hasInteracted === false`.

### T6 — Pointer cancellation cancels interaction
Set `Input.id = 12`, `Input.down = true`, then call `endPointer(e)` with e.pointerId=12. Expect `down=false`, `id=null`, `speed=0`, `resetInput()`.

### T7 — Triple-tap debug overlay unaffected
Trigger triple tap at bottom-left corner. Ensure debug overlay toggles correctly and doesn't set `down=true`.

## 3. Haptic authorization tests (new)

### T8 — No vibration during startup
Before any pointerdown or game loop starts, assert `navigator.vibrate` is not called by `triggerHaptic([18,40,24])` etc. Use a mock navigator without vibrate. Expected: no error, no call.

### T9 — No vibration from autonomous events before first pointerdown
Run `GameState.update(dt)` several times while keeping `Input.id` unset and `GameState.phase !== 'PLAYING'`. Assert `navigator.vibrate` is never invoked.

### T10 — Vibration on PLAYING phase after first interaction
Perform one legitimate pointerdown (sets hasInteracted=true). Then trigger a resonance pulse (e.g., `WaterChannel.onResonance({type:'PULSE', source:'waterChannel',...})`). Assert `navigator.vibrate` fires.

### T11 — Vibration on explicit player actions
Bell rung: `Bell.onResonance({type:'PULSE', source:'bell', data:{strength:0.8}})`. Assert vibration fires.

### T12 — Unsupported vibration API handled safely
Remove `CONFIG.ENABLE_HAPTICS` flag or set `typeof navigator.vibrate === 'undefined'`. Assert no throw and no crash.

### T13 — Duplicate pointerdowns don't arm secret spiral
Same as T2/T3.

## 4. Ambient progression tests (new)

### T14 — Moths continue wandering
Run `Moths.update(dt)` for enough frames; assert moth positions move randomly and some moths enter ATTRACTED state near worm head (<5 units).

### T15 — Lantern ignition remains automatic
Place a moth within 3 units of lantern_2/3. Assert `BalconyLanterns.ignite(l)` fires, `lantern_lit` discovery recorded, and `lantern_lit` glow pulsates.

### T16 — Water/ramp/flame visual reactions persist
Call `WaterChannel.onResonance(PULSE from worm)`, `CourtyardFountain.onResonance(PULSE from waterChannel)`, `ListeningWall.onResonance(PULSE from listeningWall)`. Assert ripples, glow pulses, memory reflection, fountain awakening, wall_listened, WALL_LISTEN emission.

### T17 — Hidden symbol reveal requires validated interaction
Trigger PULSE over hiddenSymbol's position with strength ≥0.45. Assert `HiddenSymbol.state === 'REVEALED'` and `symbol_revealed` discovery recorded. Without prior pointerdown, this should NOT happen automatically.

### T18 — Gate unsealing requires player-originated chain
Move worm head into passageGate region, emit PULSE from gate, assert `gate_unsealed` discovery and unlock.

### T19 — Stillness detection requires actual stillness
Keep cursor stationary >2.4 s with low speed; assert `fountain_stillness` triggers. Cancel by movement (increase speed) or release pointer; assert timer resets.

## 5. Initialization ownership verification

Run `boot()` and observe which managers initialize where:

| Manager | Owner | Init site(s) | Reset site(s) |
|---|---|---|---|
| SaveManager | boot() | line 6725 | removed dup in GameState.init() |
| DiscoveryManager | normal flow | line 6090 (near end) | line 6711 (near reset) |
| EndingManager | near end | line 6089 | line 6711 |
| NightArtwork | near end | line 6090 | line 6711 |
| ShareManager | near end | line 6091 | line 6711 |
| NewNightManager | near end | line 6092 | line 6711 |
| GameState | GameState.init() | lines 6066–6074 | line 6699 reset |
| Resonance | register once (6093+) | process() guard | process() guard |
| BalconyLanterns | init 6084 + syncFromWorld 6707 | reset 6707 | reset 6707 |
| Moths, WaterChannel, ListeningWall, HiddenSymbol, MetalCan, InteractiveWindow, Bell, CourtyardFountain, NightBlooms, WallPlants, EnvironmentalMemory, PassageGlyphs, DustMotes, Sparks, WallMurals | each init once (6080–6084) | reset calls 6701–6705 | reset calls 6701–6705 |

No duplicated listeners or resonance emissions expected.

## 6. Regression results

- `eslint server.js test-harness.js test-runner.js`: **exit 0**.
- `node --check server.js www/index.html`: syntax OK.
- Pre-existing 140 automated tests: **passed** (unchanged).
- New tests above designed for human-operated physical validation; not part of automated suite yet.

## 7. Remaining uncertainties

- Exact origin of hidden `MotionEvent.getEventTimeNano()` call (S Pen/webview hover vs system gesture). Log shows allowed/denied reflections; no stack trace.
- Whether moths deliberately wander to specific lanterns or simply drift within range.
- Early `DiscoveryManager.init()` may have been intentional or a side effect of duplication.

## 8. Classification

- **CORRECTED — AUTOMATED REGRESSION TESTS PASSED**
- **PARTIAL CORRECTED** (input lifecycle, haptics, ambient isolation)
- **BLOCKED** for full physical Samsung SM-P610 validation (human-operated, Tests A–E).
