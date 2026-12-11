# V0 / G0 Integrity & Safety Repair Report

**Date:** 2026-12-10  
**Repository:** `/home/bss/Work/DHAW-`  
**Branch:** `fix/unattended-activation-guards`  
**HEAD (before this repair):** `57eb8a1393cd89c223a42aafd100078907d09e03` (`57eb8a1 gh`)  
**Scope:** V0 Baseline Integrity + G0 Control/Feedback Integrity only. No visual redesign, no gameplay expansion, no new mechanics, no V1+ work.

## Result labels

- **PASS:** directly verified.
- **FAIL:** tested and failed.
- **BLOCKED:** could not be performed.
- **NOT TESTED:** not attempted.

## Overall status

**V0/G0 COMPLETE (code + automated evidence).** Physical-device unattended-activation validation remains **BLOCKED/NOT TESTED** in this environment (no connected device, no emulator use). Android debug APK was built and asset parity was verified.

---

## 1. Initial Git state and repository identity

**PASS (inspected).**

- Branch: `fix/unattended-activation-guards...origin/fix/unattended-activation-guards`
- Status at start: clean except untracked audit folder `docs/next-version/comprehensive-audit-2026-12-10/` (left intact).
- Recent commits: `57eb8a1 gh`, `c6e7d66 docs: record blocked M4 physical gameplay validation attempt`, `4e20fce docs: record SM-P610 adb install verification`, `10936b0 kuy`, `8793271 docs: add physical-device game-feel test gate package`.
- No stash/reset/clean/branch switch/commit/push performed.
- Existing untracked evidence/docs directories were preserved.

**Discrepancy note:** The unattended-activation docs referenced branch `next-version/living-medina-p0` and an older APK hash; current repo was already on `fix/unattended-activation-guards` at `57eb8a1` with modified `index.html`/`www/index.html` content relative to each other. This was documented and treated as the live baseline.

---

## 2. Root boot failure and verified cause

**PASS (fixed and verified).**

### Symptom
`node test-runner.js` failed on root `index.html` before tests:

```
ReferenceError: resetInput is not defined
    at Object.init (... index.html:2165:53)
```

### Cause
Root `index.html` contained unattended-activation edits that referenced `resetInput()` / `resetInput` but never defined it:
- `endPointer()` called `resetInput();`
- `window.addEventListener('lostpointercapture', resetInput);`
- `window.addEventListener('blur', resetInput);`
- `document.addEventListener('screenchange', resetInput);`

`www/index.html` did not contain these calls (it still had the older inline pointer reset), which explains root/www divergence.

### Fix
- Replaced the broken `resetInput` concept with a scoped, explicit API on `Input`:
  - `Input.resetPointerState()` clears transient pointer state (`down`, `id`, `speed`, `lastMoveTime`, `lastX/Y`, `screenX/Y`).
  - `clearPointerState()` (local to `Input.init`) clears active gesture authorization and transient pointer state.
  - `endPointer()` clears active pointer only for the matching active pointer id, ends gesture authorization, sets a short release-authorization window (for legitimate same-gesture release feedback), resets pointer state, releases pointer capture.
- Added lifecycle handlers: `pointerup`, `pointercancel`, `lostpointercapture` (matching id), `window.blur`, `window.pagehide`, `document.visibilitychange` (hidden). Removed undefined `screenchange` handler.
- No empty no-op stub was used.

**Evidence:** `node test-runner.js` now boots and passes 140/140. Root/www VM boot smoke passes (`test-v0g0-runner.js`).

---

## 3. Initialization findings and changes

**PASS (reconciled; defensive wrappers restored).**

### Findings
- `index.html` (root) had removed `SaveManager.init()` from `GameState.init()` but kept it in `boot()`. `www/index.html` still had `SaveManager.init()` in `GameState.init()` and in `boot()` (duplicate load).
- Root `index.html` removed Stage 4 defensive `try/catch` init wrappers and removed `DiscoveryManager.init()` from the normal init path (it also removed a duplicate reset-path `DiscoveryManager.init()` but left the other Stage 4 inits in reset).
- `boot()` order was safe in root (`SaveManager.init()` before `GameState.init()`), but the missing defensive wrappers risked auxiliary failure blocking core boot.

### Changes
- Canonicalized `SaveManager.init()` to a single boot-time call in `boot()` (wrapped in `try/catch` with `recordError`) and **not** duplicated in `GameState.init()`.
- Restored defensive Stage 4 initialization in `GameState.init()`:
  - `DiscoveryManager.init()`, `EndingManager.init()`, `NightArtwork.init()`, `ShareManager.init()`, `NewNightManager.init()` each guarded by `try/catch` + `recordError`.
- Restored defensive Stage 4 reset in `fullReset()` (includes `DiscoveryManager.init()` and others, guarded).
- Kept core init order intact: MetaProgress/Worm/Camera/Renderer/Input/World/Audio/Engine/objects/ambient systems/Stage 4/resonance registration.

**Rationale:** avoids duplicate save loads, preserves existing save/progression semantics, and prevents auxiliary subsystem failure from blocking core gameplay boot.

---

## 4. Save-loading compatibility findings

**PASS (code inspection + automated checks).**

- `SaveManager` schema/version/key unchanged: `schemaVersion: 1`, key `dhaw_night_save`.
- `load()` still accepts schema version 1, reads `nightCount`, `lastSave`, `discoveredKeys`; older/unknown schema logs and returns without throwing.
- `migrate()` remains a pass-through stub (no schema migration needed).
- Added automated check: legacy schema-v1 save object with `nightCount` and `discoveredKeys` loads correctly.
- No app data clearing/reinstall performed.

---

## 5. Pointer lifecycle and authorization findings

**PASS (fixed in code; VM-verified; device behavior still needs human validation).**

### Findings
- Root had broken `resetInput` references (boot blocker).
- Root `pointerdown` previously set `Input.hasInteracted = true` for any event and had incomplete arm/clear logic; it also lacked robust blur/visibility/pagehide/lostpointercapture clearing.
- A pointer id being present was not sufficient evidence of a genuine player interaction; `isTrusted` and active-pointer matching were needed.
- `Worm.update()`/state machine relies on `Input.down`/`speed`; phantom `down=true` is the dangerous condition.

### Fixes
- Pointer arming only on `e.isTrusted === true` and numeric `pointerId`.
- Ignore secondary pointer while one active pointer is captured (no multi-touch gesture support in current model).
- `pointermove` only for active pointer id.
- `pointerup`/`pointercancel` clear only matching active pointer; clear gesture and pointer state; set short release-authorization window (`gestureReleaseUntil`).
- `lostpointercapture` clears only matching pointer.
- `blur`, `pagehide`, and `visibilitychange(hidden)` clear gesture/pointer state.
- `Input.hasInteracted` remains a UI hint ("player has interacted") and is set only for trusted pointerdown; it is not used for haptics authorization.
- `Input.playerGestureActive` is set only during active trusted pointerdown and cleared on release/cancel/loss/blur/hide.

### Limits (explicit)
- JS cannot prove hardware-level human authenticity. The fix is the strongest practical app-level guard: trusted event + active pointer lifecycle + explicit state clearing. Synthetic/untrusted events and mismatched pointer IDs do not arm gameplay input.

---

## 6. Haptic authorization findings

**PASS (fixed in code; VM-verified).**

### Findings
- Root added `authorized` arg but authorized vibration when `Input.hasInteracted` OR `GameState.phase === 'PLAYING'`.
- `GameState.phase` starts as `PLAYING` during normal runtime, so phase alone would authorize autonomous haptics — unsafe.
- `hasInteracted` is sticky and not equivalent to an active gesture.

### Fixes
- `triggerHaptic(pattern, authorized)` now allows vibration only when:
  - `authorized === true` (explicit trusted action path), OR
  - `Input.isGestureAuthorized()` is true.
- `Input.isGestureAuthorized()` is true only for:
  - active trusted pointer gesture (`playerGestureActive === true`), OR
  - brief post-release window (`gestureReleaseUntil`) for same-gesture release feedback (e.g., GATHER→PULSE).
- It is **not** authorized by `GameState.phase === 'PLAYING'`, not by `hasInteracted`, not by autonomous timers/resonance/proximity/discovery.
- `navigator.vibrate` remains feature-detected and try/catch guarded.

### Call-site audit
All `triggerHaptic(...)` call sites were reviewed (12 calls). No call site was given blanket authorization; they rely on the guarded function. Player-driven gameplay actions can still emit haptics because they occur during/just after a trusted gesture (release window covers PULSE emission).

---

## 7. Autonomous progression protection findings

**PASS (targeted code fix + VM-verified for covered paths).**

### Findings
- Moths wander autonomously and are attracted to worm light (ambient behavior intended).
- Balcony lanterns could be ignited by `Moths` state `ATTRACTED/FOLLOWING/REACTING` when near a lantern (`BalconyLanterns.update()`), which is an autonomous ambient path (no direct player action required once moths/worm exist).
- `BalconyLanterns.onResonance()` could ignite on pulse resonance proximity/propagation.
- Lantern ignition records a permanent discovery (`lantern_lit`) and adds a world light.
- Courtyard fountain stillness also recorded a permanent celebration discovery; it required being near awakened fountain and still, but the stillness condition did not require an active trusted gesture.
- Dawn Altar could trigger ending from proximity/idle conditions (`!GameState.input.down`) once unlocked.

### Fixes (minimal, V0/G0 scope)
- **Moth→lantern ignition guard:** lanterns now ignite from moth proximity only when a moth is `REACTING` **and** `moth.playerCausedReact === true`. Passive `ATTRACTED`/`FOLLOWING` no longer ignite lanterns or award permanent discovery.
- **Pulse provenance propagation:** `onWormPulse()` marks emitted worm pulse data with `playerCaused` based on `Input.isGestureAuthorized()`. `Resonance.process()` propagates `playerCaused` through derived `propData` so downstream resonance handlers can distinguish player-caused pulses. `Moths.onResonance()` records `playerCausedReact` on reacting moths.
- **Fountain stillness:** requires active trusted gesture stillness (`Input.isGestureAuthorized()` + pointer-held/still conditions), not mere idle/no-input.
- **Dawn altar ending trigger:** requires deliberate trusted gather near altar (`worm.state === 'GATHER'` and active trusted gesture / pointer down) rather than idle proximity.
- Ambient visuals/motion remain: moths still wander/attract/follow/react visually; water/fountain/wall/light responses remain.

### Not changed (intentionally)
- No new progression systems, no removal of ambient systems, no redesign of discovery logic.
- Resonance graph and object reactions remain intact except the minimal provenance/guard additions above.

---

## 8. Exact files modified

Code/runtime:
- `index.html` (canonical source; V0/G0 fixes)
- `www/index.html` (synchronized copy of canonical source)
- `android/app/src/main/assets/public/index.html` (synchronized by Capacitor copy/sync)
- `android/app/src/main/assets/capacitor.config.json` (Capacitor sync output)
- `android/app/src/main/assets/capacitor.plugins.json` (Capacitor sync output)
- `android/capacitor-cordova-android-plugins/cordova.variables.gradle` (Capacitor sync output; minor newline normalization)

Tests:
- `test-harness.js` (updated stillness test to model intentional trusted gesture hold; required by new safety rule)
- `test-v0g0.js` (new targeted V0/G0 regression tests)
- `test-v0g0-runner.js` (new Node VM runner for V0/G0 tests, runs root and www)

Docs:
- `docs/next-version/V0_G0_INTEGRITY_SAFETY_REPAIR_REPORT.md` (this report)

Not modified/reverted: existing evidence/report files outside scope (except this new report). Untracked audit folder from prior step left in place.

---

## 9. Regression tests added and their results

**PASS (new targeted suite).**

### New: `test-v0g0.js` / `test-v0g0-runner.js` (68 assertions per target; run against `index.html` and `www/index.html`)
Covers:
- Boot completion / no `resetInput` ReferenceError.
- `Input.resetPointerState()` exists; no global `resetInput`.
- Neutral initial input state.
- Trusted pointerdown arms movement input.
- Pointerup clears transient state and leaves only brief release-auth window.
- Pointercancel clears state.
- Lostpointercapture clears state (matching pointer).
- Blur clears state.
- Hidden visibilitychange clears state.
- Untrusted pointerdown does not arm movement/gather/gesture.
- Null pointerId does not arm input.
- Second pointer cannot hijack active pointer; mismatched pointerup does not clear active pointer.
- No haptic without gesture.
- `GameState.phase === 'PLAYING'` alone does not authorize haptics.
- Active gesture authorizes haptic.
- Brief release window authorizes haptic (pulse release feedback).
- Explicit `authorized=false` does not vibrate.
- Explicit `authorized=true` vibrates.
- Initialization does not authorize interaction.
- Autonomous worm pulse is not marked `playerCaused`.
- Gesture-authorized worm pulse is marked `playerCaused`.
- Passive `ATTRACTED` moth does not ignite lantern.
- Passive `FOLLOWING` moth does not ignite lantern.
- Player-caused `REACTING` moth can ignite lantern.
- Non-player-caused `REACTING` moth does not ignite lantern.
- Moths still move autonomously (ambient preserved).
- SaveManager key/schema preserved.
- Legacy save (schema v1) readable.
- Phantom/stuck-down state cleared by reset; no trusted-down path.
- FLOW/GATHER smoke: worm can enter GATHER on sustained press.
- GATHER release emits PULSE when energy sufficient.
- Phase remains PLAYING and EndingManager NONE after fresh init.

**Result:** `index.html` 68/68 PASS, `www/index.html` 68/68 PASS.

---

## 10. Existing test suite results

**PASS.**

- `node test-runner.js`: **140/140 PASS** (`[TEST HARNESS] Complete: 140/140 passed`).
- `test-harness.js` adjustment: stillness test updated to reflect the new safety contract (stillness requires intentional trusted gesture/hold). This is a safety-aligned expectation update, not a weakened assertion.

---

## 11. Root/www/Android asset parity results

**PASS.**

- `index.html` and `www/index.html`: identical after sync (`diff -q` same).
- Capacitor sync copied web assets to `android/app/src/main/assets/public`.
- `android/app/src/main/assets/public/index.html` identical to root/www (`diff -q` same).
- Command: `npx cap sync android` (via `mise x node@26.13.1 -- npx cap sync android`) completed successfully.

---

## 12. Android build result and APK SHA-256

**PASS (build).**

- Command: `cd android && ./gradlew assembleDebug --console=plain`
- Result: `BUILD SUCCESSFUL in 1m 1s` (119 tasks: 3 executed, 116 up-to-date)
- APK: `android/app/build/outputs/apk/debug/app-debug.apk`
- Size/time: `4811502` bytes, `2026-12-10 13:57` local
- SHA-256: `fc9ac12514b2ed1f9574575f2aff14524f1e41556da34b706c5d1d3e904b04e8`
- Package identity (expected from manifest): `com.dhaw.game` (not reinstalled/launched on device in this run)

**Note:** prior APK in repo was older (`4809896` bytes, 2026-12-09, different hash). New APK was built from repaired/synced assets.

---

## 13. Outstanding manual / physical-device verification

**BLOCKED / NOT TESTED.**

Required but not performed here (no physical device interaction performed; no emulator used):
- Real SM-P610 cold-launch unattended-idle observation (no touch) to confirm no phantom pointer/gather/pulse/secret-spiral/lantern ignition/haptics.
- Real-device touch controls (FLOW/GATHER/PULSE), pointercancel/lost capture/blur behavior under WebView.
- Real-device vibration behavior confirmation (authorized gesture only; no startup vibration).
- Confirm autonomous ambient systems still feel alive but do not award unintended permanent discoveries.
- Confirm share sheet / Capacitor plugin behavior on device.
- Confirm no Android WebView gesture/hover generates trusted pointerdown causing movement (needs human-observed device test).

Manual browser smoke (desktop/mobile emulation) was **NOT TESTED** in this environment (no GUI browser automation run). VM-level boot/input/haptics/progression logic was verified.

---

## 14. Final Git status and remaining risks

### Final git status (after repair/build/sync)
- Modified: `index.html`, `www/index.html`, `test-harness.js`, Android capacitor asset/sync files listed above.
- Untracked: `docs/next-version/comprehensive-audit-2026-12-10/` (pre-existing), `docs/next-version/V0_G0_INTEGRITY_SAFETY_REPAIR_REPORT.md` (this report), `test-v0g0.js`, `test-v0g0-runner.js`.
- No commits/pushes/stash/clean performed.

### Remaining risks
- **Device-only risk:** Actual Android WebView/S Pen/hover behavior may emit events with platform-specific `isTrusted`/pointer semantics; physical validation is still required.
- **Haptics on device:** Browser/WebView vibration policies differ; code now guards authorization, but device confirmation is needed.
- **Lantern discovery design impact:** player-caused reaction requirement prevents autonomous permanent lantern ignition, which closes the reported unattended-discovery path but also means passive moth attraction alone will not light lanterns. This is a safety-preserving constraint within V0/G0 (no redesign).
- **Fountain stillness/dawn altar now require deliberate gesture:** reduces accidental/ambient completion; should be sanity-checked on device for feel (but no gameplay redesign performed).
- **Single-file complexity remains:** future edits still carry regression risk; V0/G0 added targeted tests but not full device automation.

---

## Acceptance gate summary

- Canonical root source boots without reported exception: **PASS**.
- Root/www/Android web assets synchronized and verified: **PASS**.
- Initialization/save behavior consistent: **PASS** (code + VM checks).
- Pointer lifecycle safeguards work: **PASS (VM)** / device **BLOCKED**.
- Unintended interaction authorization prevented (app-level): **PASS (VM/code)**.
- Haptics cannot be triggered merely by autonomous activity or PLAYING state: **PASS (VM/code)**.
- Autonomous behavior cannot improperly advance covered permanent progression paths: **PASS (VM/code)**.
- Existing core mechanics remain functional: **PASS (automated smoke/regression)**.
- Existing tests and targeted regression tests pass: **PASS** (140/140 + 68/68 root + 68/68 www).
- Remaining device-only checks clearly identified: **PASS**.

**V0/G0 = COMPLETE (pending physical-device validation).**
