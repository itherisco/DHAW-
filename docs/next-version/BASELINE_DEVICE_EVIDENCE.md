# P0 Baseline Device/Runtime Evidence

**Date (UTC):** 2026-12-08  
**Branch:** `next-version/living-medina-p0`  
**Commit:** `62ee8ee`

## Device availability

- `adb devices -l`: **no devices attached**.
- Android emulator binary present: `/home/bss/android-sdk/emulator/emulator`.
- KVM acceleration: `emulator -accel-check` reports KVM installed and usable.
- Available AVDs: `OPPO_A15S_ANDROID10`, `test_api29`, `zero_api29` (android-29/default/x86_64, 2GB RAM configured).

## Fresh runtime evidence captured this session

| Evidence | Status | Notes |
|---|---|---|
| Headless browser render (Firefox) | Captured | `docs/next-version/BASELINE_SCREENSHOTS/baseline-firefox-headless.png` (148,513 bytes) and `baseline-initial.png` (153,390 bytes). File URL loaded with `--window-size=412,915`. Confirms page renders; not a touch/audio/WebView test. |
| Android emulator boot | Not run | AVDs exist but not booted in-session due to host memory pressure and unfinished Gradle build attempts. |
| Android install/launch | Not run | No device/emulator attached. |
| Android lifecycle (background/foreground/back) | Not run | No device/emulator attached. |
| Touch FLOW/GATHER/PULSE on device | Not run | No device/emulator attached. |
| Save/load on device | Not run | No device/emulator attached. |
| Share sheet on device | Not run | No device/emulator attached. |
| Performance/frame pacing on device | Not run | No device/emulator attached. |

## Historical evidence (not freshly revalidated)

The repository contains extensive prior reports and screenshots under `test-evidence/` and root `*.png`/`DHAW_STAGE_4_*` documents (including emulator/stability/graphical acceptance reports). These are treated as historical artifacts only; they were not re-executed in this P0 pass except file presence/hash inspection of packaged APKs.

## Blocker impact

Release/device acceptance cannot be claimed from this session. The next safe opportunity for fresh device evidence is after freeing host resources and either booting an AVD or connecting a physical device; Android debug build completion is also required for validating the *current* working tree on Android.
