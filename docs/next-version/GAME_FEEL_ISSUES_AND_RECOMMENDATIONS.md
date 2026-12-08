# Game Feel Issues and Recommendations

**Date (UTC):** 2026-12-08  
**Branch:** `next-version/living-medina-p0`  
**APK:** `releases/next-version/dhaw-next-version-p1p2-debug.apk`  
**SHA-256:** `56cdb67f48b02c934772addaca9841848f7dfadafbb16a750e43f224f7e43e6b` (verified)  
**Evidence basis:** physical-device probe + prior emulator/runtime report (`bc5049c`) + code inspection context. **No natural-touch physical gameplay session completed.**

## Evaluation status

Physical-device game-feel gate **not passed (BLOCKED)**. No new gameplay changes made during this evaluation.

## Blocker (P0 process blocker, not a game crash)

| ID | Severity | Issue | Evidence | Impact | Unblock |
|---|---|---|---|---|---|
| B-001 | Gate blocker | No authorized physical Android device connected via ADB | `adb devices -l` empty; USB scan no Android device; mDNS discovered `SM-P610` at `192.168.100.12:38927` but `adb connect` refused (connection refused); ping reachable | Cannot verify natural touch, real haptics, audible audio, real frame pacing/memory/thermal, first-five-minute usability | Authorize host on SM-P610 (or connect representative phone via USB/Wireless debugging), confirm `adb devices -l` shows `device`, rerun `GAME_FEEL_TEST_PLAN.md` |

## Observations from prior emulator evidence (non-qualifying for physical feel)

These are context only; they do **not** satisfy physical-device acceptance.

| ID | Severity | Observation | Evidence | Physical confirmation needed |
|---|---|---|---|---|
| E-001 | P1 (unverified) | Real touch responsiveness/camera follow feel unknown | Emulator used scripted ADB swipes only | Natural finger movement on phone |
| E-002 | P1 (unverified) | GATHER readiness clarity/haptic timing unknown on hardware | Vibrator requests recorded (`10/15/18/20ms`) but emulator returned `vibratorOn/Off command failed (1)` | Physical haptic feel + visual/audio readiness |
| E-003 | P1 (unverified) | PULSE satisfaction (ring/camera/audio/haptic balance) unknown | `Resonance.emit PULSE from worm` logged; no audible/haptic confirmation | Physical play session |
| E-004 | P1 (unverified) | Strong-pulse window awakening / repeat guard not isolated | Generic `DiscoveryManager New discovery` logs only | Instrumented on-device reproduction with state evidence |
| E-005 | P2 (unverified) | Audio mix/intelligibility unknown | Emulator launched `-no-audio` | Audible device test (ambient/gather/pulse/object/discovery/mute/interruption) |
| E-006 | P2 (unverified) | Real performance unknown | Emulator gfxinfo 99.95% janky, 50/90/95/99th = 81/200/250/500ms (swiftshader/headless) | Physical `gfxinfo framestats`/Perfetto during representative play |
| E-007 | P2 (unverified) | Visual readability on real phone unknown | 320x640 emulator screenshots inconclusive for material/ceramic darkness/readability | Phone/tablet screenshots + human observation |
| E-008 | P2 (unverified) | First-five-minute discoverability unknown | No unassisted human session run | 3–5 first-time participants |

## Issues found in this pass

No reproducible P0/P1 gameplay defect observed on physical device because physical-device testing was blocked. No code changes made.

## Recommendations (prioritized, after physical gate unblocks)

### Before any new feature work (required)
1. **Unblock physical-device gate** (B-001). Use representative Android phone first; optionally test SM-P610 tablet separately for large-screen behavior.
2. **Run Session A (unassisted 5-minute first play)** before any tuning. Capture screen recording + observer notes.
3. **Run Session B targeted feel tests** with natural touch; isolate window-awakening state evidence (not generic discovery log).

### Instrumentation improvements (safe, test-backed, no gameplay change)
4. Add explicit console/log markers for: `gather_ready`, `pulse_emit(strength)`, `window_awakening(strong|repeat|rejected_repeat)`, `discovery:<id>` payload fields. This makes physical logcat evidence attributable.
5. Add a debug-only on-screen FPS/memory overlay behind a hidden gesture/build flag (not default player UI) for field testing.

### Candidate P2/P3 tuning (only after physical evidence)
6. If touch feels laggy: inspect input-to-movement latency, camera smoothing, and frame budget on real device before changing constants.
7. If GATHER/PULSE unclear: adjust feedback layering (visual/audio/haptic) one channel at a time with A/B observation.
8. If window awakening ambiguous: add clearer local-state feedback (already partially present) but only after confirming actual confusion on device.

## Safe-to-fix-now assessment

None. No demonstrated physical-device P0/P1 defect. Any tuning now would be speculative and risks regressions without the required feel evidence.

## Final decision

**PARTIALLY PASSED (physical-device gate BLOCKED / not passed).** Automated/emulator checks show the build installs/launches/runs without crash and responds to scripted input, but the required physical-device natural-touch, haptics, audible audio, first-five-minute usability, and representative performance checks were not completed. P3 remains blocked.
