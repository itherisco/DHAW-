# Android Runtime Validation Report

**Date (UTC):** 2026-12-08  
**Branch:** `next-version/living-medina-p0`  
**Commit under test:** `49bad50` (docs) on top of gameplay commits `ca560f4` / `d416a9b` (baseline `62ee8ee`)  
**Decision:** **PARTIALLY PASSED** (emulator runtime evidence obtained; physical-device/haptic feel and natural-touch usability remain unverified; emulator graphics performance is non-representative).

## 1) Environment verification (before boot)

| Item | Result |
|---|---|
| Host RAM (pre-boot) | `7.6Gi total, ~6.7Gi used, ~194Mi free, ~943Mi available, swap 4.2Gi used` (memory pressure present) |
| Active heavy processes | Codium/Kilo/Firefox present; **not terminated** (per instruction) |
| Gradle/qemu running | None before boot attempt |
| Android SDK | `/home/bss/android-sdk` (platform-tools/adb 1.0.41, emulator present, system image `android-29/default/x86_64`) |
| KVM | `emulator -accel-check`: `KVM (version 12) is installed and usable` |
| ADB | `adb start-server` OK; no devices initially |
| AVDs | `OPPO_A15S_ANDROID10` (1080x2220, 440dpi, 2G), `test_api29` (320x640, 160dpi, 2G), `zero_api29` (320x640, 160dpi, 2G) — all android-29/default/x86_64 |
| APK | `releases/next-version/dhaw-next-version-p1p2-debug.apk` (4,729,572 bytes) SHA-256 `56cdb67f48b02c934772addaca9841848f7dfadafbb16a750e43f224f7e43e6b` (matches expected) |

## 2) Emulator boot

**Selected AVD:** `test_api29` (smallest display; Android 10 / API 29) to reduce resource cost.  
**Boot strategy:** one emulator only, conservative flags, no concurrent Gradle/apps launched by this session.

Command used:
```sh
ANDROID_HOME=/home/bss/android-sdk ANDROID_SDK_ROOT=/home/bss/android-sdk \
  timeout 900 $ANDROID_HOME/emulator/emulator -avd test_api29 \
  -no-window -no-audio -no-boot-anim -gpu swiftshader_indirect \
  -memory 768 -no-snapshot -wipe-data -port 5554 \
  -netdelay none -netspeed full -accel on > /tmp/dhaw-emulator-final2.log 2>&1
```

Boot evidence:
- Emulator log: `Boot completed in 41301 ms`; `emulator-5554` appeared as `device`.
- `adb -s emulator-5554 shell getprop sys.boot_completed` => `1`.
- Device identity: `test_api29` / `Android SDK built for x86_64` / Android `10` (SDK 29) / `x86_64` / build `sdk_phone_x86_64-userdebug 10 QSR1.210820.001 7663313 test-keys` / `320x640` @ `160dpi`.

Boot issues encountered (captured): first background launch produced empty log and no adb device; foreground probe showed emulator process start/cleanup behavior tied to snapshot handling; wiped-data cold boot with explicit port produced stable adb device. No host processes were terminated.

## 3) APK install / launch

- SHA-256 re-verified before install: `56cdb67f48b02c934772addaca9841848f7dfadafbb16a750e43f224f7e43e6b`.
- Install: `adb -s emulator-5554 install -r releases/next-version/dhaw-next-version-p1p2-debug.apk` => `Success`.
- Package: `adb shell pm list packages -3` => `package:com.dhaw.game`; dumpsys: `versionName=1.0 versionCode=1 minSdk=26 targetSdk=36`.
- Launch: `adb shell am start -W -n com.dhaw.game/.MainActivity` => `Status: ok`, `LaunchState: COLD`, `TotalTime: 1373ms`.
- Resumed activity: `com.dhaw.game/.MainActivity` (confirmed via dumpsys activity).
- Initial screenshot: `docs/next-version/ANDROID_RUNTIME_SCREENSHOTS/01-launch.png` (320x640). Follow-up idle: `02-idle.png`.

## 4) Runtime observations (emulator)

### Positive evidence
- App installed, launched, and rendered without crash/ANR.
- WebView/Capacitor loaded local app (`https://localhost/`); plugins registered (SystemBars, Filesystem, Share).
- Core systems initialized (MetalCan, InteractiveWindow, Bell, HiddenSymbol, WaterChannel, Moths, NightBlooms, WallPlants, EnvironmentalMemory, PassageGlyphs, Sparks, DiscoveryManager, SaveManager, NewNightManager, Resonance graph).
- ADB scripted touch swipes produced `PULSE` emission and 7 `DiscoveryManager New discovery` console events during the test window (evidence of input->game logic response).
- Pause/resume: HOME backgrounded app (launcher resumed), `am start` brought Dhaw back (HOT relaunch `TotalTime 99ms`, `com.dhaw.game/.MainActivity` resumed).
- Android back key moved activity to background (launcher resumed) but process remained alive (`pidof com.dhaw.game` = 3462). This is consistent with activity no longer resumed; not a crash.
- Force-stop + cold restart succeeded (`COLD`, `TotalTime 1497ms`, resumed, screenshot `12-restart.png`).

### Defects / limitations observed
- **Emulator graphics performance is very poor / non-representative:** `dumpsys gfxinfo` reported ~99.9% janky frames and 50th/90th/95th/99th frame times ~81/200/250/500ms on this headless swiftshader x86_64 AVD. This is **not** reliable evidence of device gameplay performance.
- **Vibrator hardware unsupported on emulator:** haptic calls were issued by app logic (vibrator dumpsys shows previous vibration requests from `com.dhaw.game`, e.g. 10/15/18/20ms), but `VibratorService` logged `vibratorOn/vibratorOff command failed (1)`. Haptics **not physically confirmed**.
- **Touch usability not naturally validated:** only ADB `input swipe` scripted gestures were used; no physical touch.
- **No audio heard/verified:** emulator started with `-no-audio`; WebView audio path not audibly confirmed.
- Logcat contained expected emulator noise/harmless warnings (Crashpad dir missing, qemu.gles property, memtrack), no Dhaw FATAL/ANR/Unhandled exception.

## 5) Visual comparison (baseline vs Android emulator)

Compared:
- Baseline/headless: `docs/next-version/BASELINE_SCREENSHOTS/baseline-initial.png`, `current-p1p2-postbuild.png`
- Android emulator: `docs/next-version/ANDROID_RUNTIME_SCREENSHOTS/01-launch.png`, `02-idle.png`, `03-move.png`, `07-gather-hold.png`, `08-pulse-release.png`

Observations (limited by 320x640/headless swiftshader capture):
- Android WebView renders the night scene (not black screen) with visible worm/light and environment forms.
- Small emulator resolution and compression make material/door/ceramic/readability judgments inconclusive.
- No obvious catastrophic layout break or missing-canvas symptom in captured frames.
- Real-device visual acceptance (texture legibility, darkness/readability, zone consistency) remains required.

## 6) Performance / memory

Method: `adb shell dumpsys gfxinfo com.dhaw.game` and `adb shell dumpsys meminfo com.dhaw.game` on emulator-5554 (Android SDK x86_64 API 29, swiftshader_indirect, headless).

| Metric | Value | Note |
|---|---|---|
| gfxinfo Total frames | 3982 | session after interactions |
| Janky frames | 3980 (99.95%) | emulator/software-renderer artifact likely dominant |
| Frame time percentiles | 50th 81ms / 90th 200ms / 95th 250ms / 99th 500ms | non-representative for real device |
| Missed Vsync / High input latency | 3210 / 21 | emulator/headless |
| Memory (dumpsys meminfo) | TOTAL PSS ~100,245 KB; Native Heap ~30,488 KB; Dalvik ~2,608 KB; Activities 1; WebViews 1 | snapshot after restart/interactions |

**No physical-device FPS/memory claim is made.**

## 7) Evidence artifacts

- Screenshots: `docs/next-version/ANDROID_RUNTIME_SCREENSHOTS/` (`01-launch`..`12-restart`, 13 PNGs, 320x640).
- Logcat capture: `/tmp/dhaw-android-runtime-logcat.txt` (1409 lines; collected during session).
- Emulator log: `/tmp/dhaw-emulator-final2.log`.

## 8) Unverified / blocked

- Physical device install/launch/touch/haptics/audio/performance.
- Natural touch usability and camera-follow feel.
- Audible audio correctness/mix on real hardware.
- Real haptic feel (emulator reported command failures).
- Readability/material quality across all 3 zones on a real phone display.
- Sustained performance/memory on representative Android hardware.

## Decision gate

**PARTIALLY PASSED.** The APK installs, launches, renders, responds to scripted input, emits resonance/discovery events, survives background/foreground and restart, and shows no app crash/ANR in emulator logcat. Emulator evidence is sufficient to clear the previous “no runtime evidence” blocker but insufficient for physical touch/haptics/audio/performance sign-off.
