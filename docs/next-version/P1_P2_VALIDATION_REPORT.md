# P1/P2 Validation Report

**Date (UTC):** 2026-12-08  
**Branch:** `next-version/living-medina-p0`  
**Validated commits:** `d416a9b` (harness fix), `ca560f4` (P1/P2 slice)  
**Current working tree:** contains this validation pass docs/artifacts after implementation commits (no gameplay code changes in this validation step beyond prior commits).

## Scope

Validation target was the already-implemented P1/P2 slice:
- P1: Medina material/texture pass, roofline/lighting accents, door/ceramic detailing.
- P2: clearer GATHER readiness, stronger PULSE feedback, strong-pulse window awakening.

## Automated/runtime checks (fresh)

| Check | Command | Result |
|---|---|---|
| Unit/harness tests | `mise x node@26.13.1 -- node test-runner.js` | PASS (93/93) |
| Lint | `mise x node@26.13.1 -- npm run lint` | PASS |
| Production web build | `mise x node@26.13.1 -- npm run build` | PASS (`index.html` -> `www/index.html`) |
| Capacitor sync | `ANDROID_HOME=/home/bss/android-sdk ANDROID_SDK_ROOT=/home/bss/android-sdk mise x node@26.13.1 -- npx cap sync android` | PASS (2 plugins: filesystem/share) |
| Android debug build | constrained no-daemon Gradle command (see build investigation) | PASS (APK produced) |
| Asset parity | `diff -q index.html www/index.html` and post-sync `diff -q index.html android/app/src/main/assets/public/index.html` | PASS (SAME) |

## Android build/runtime validation status

**Android build:** PASSED (fresh APK produced after fixing stale-asset packaging sequence).

**Android runtime on device/emulator:** **BLOCKED / NOT EXECUTED**.

Evidence:
- `adb devices -l` returned no attached devices.
- AVDs exist (`OPPO_A15S_ANDROID10`, `test_api29`, `zero_api29`) and emulator binary/KVM are present, but no emulator was booted in this pass because host memory was already constrained (7.6Gi total, ~6.5Gi used, ~0.56Gi free during validation) after Gradle/Kotlin build processes; booting an x86_64 AVD in that state risks another stalled/unreliable session.

Because no device/emulator run was executed, the following required runtime checks are **not device-verified**:
- Startup/render on Android WebView
- Touch movement/camera follow
- GATHER readiness haptic/audio on device
- PULSE ring/camera response/tone/haptics on device
- Strong-pulse window awakening repeatability on device
- Android back/pause/resume lifecycle
- Logcat/console errors on device
- Real performance/memory measurements

## Visual acceptance (static smoke only)

Compared baseline/current using headless Firefox screenshots (file URL, 412x915):
- Baseline: `docs/next-version/BASELINE_SCREENSHOTS/baseline-initial.png`
- Current: `docs/next-version/BASELINE_SCREENSHOTS/current-p1p2-postbuild.png`

Observed in static capture:
- Night scene renders (not black-screen).
- Worm/light presence and alley composition remain visible.
- Current capture is a static initial frame; it cannot validate animation, texture readability during movement, touch responsiveness, pulse effects, audio, haptics, or full three-zone traversal.

Not verified visually (needs interactive/device run): wall material readability during camera motion, door/ceramic legibility at gameplay angles, lighting consistency across all three zones, object illumination response to pulses, frame pacing under interaction.

## Gameplay acceptance (code-level + harness)

Code-level confirmations (inspected):
- GATHER readiness feedback added (`gatherReadyNotified` haptic + short tone when energy reaches `MIN_PULSE_ENERGY`) in `Worm.update()`.
- PULSE feedback includes patterned haptic, ring render, camera nudge, resonance emit, and audio path through existing resonance/object handlers.
- Interactive window can awaken by two pulses within timer window or one strong pulse (`strength >= 0.75`) and records awakening once; repeat-awaken guard exists via `state !== 'LIT'`.
- Existing automated gameplay/system tests still pass (93/93), including worm/camera/objects/memory/gallery/save/mood/endings coverage.

Not verified by playtest: first-five-minutes feel, control predictability on touch, whether feedback is cohesive vs excessive, discoverability without instruction, interaction repeatability under real timing.

## Performance/memory notes

- No Android runtime FPS/memory trace captured (blocked).
- Build-time resource evidence: constrained Gradle build completed with `-Xmx768m` and `--max-workers=1`; Kotlin compiler daemon observed ~488MB RSS during build; host remained memory tight.
- Rendering risk to monitor on device: added per-frame wall weathering overlays are quality-gated (`Engine.qualityTier > 1` skips; lower streak density at tier 1) and texture patterns are cached (`Renderer._patternCache`), but real device cost still unmeasured.

## Decision

**Android validation: PARTIALLY PASSED (build) / BLOCKED (runtime device evidence).**

- Build blocker from P0 is resolved with a reproducible constrained Gradle procedure and a fresh debug APK.
- Runtime acceptance gates are not satisfied because no emulator/device run was possible in this session.

**P1/P2 can continue only for low-risk, test-backed refinements that do not require device-only tuning claims.** Any claim of touch feel, haptics, audio mix, frame pacing, lifecycle, or “validated on Android” remains blocked until a real device/emulator run is captured.
