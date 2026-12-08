# Android Gameplay Test Results (Emulator)

**Date (UTC):** 2026-12-08  
**Branch:** `next-version/living-medina-p0`  
**APK:** `releases/next-version/dhaw-next-version-p1p2-debug.apk`  
**APK SHA-256:** `56cdb67f48b02c934772addaca9841848f7dfadafbb16a750e43f224f7e43e6b`  
**Device:** Android emulator (AVD `test_api29`) — `Android SDK built for x86_64`, Android 10 (SDK 29), `x86_64`, `320x640@160dpi`, headless `swiftshader_indirect`, 768MB RAM, no-audio, no-window.  
**Method:** ADB install/launch/input/keyevents + screenshots + logcat + dumpsys gfxinfo/meminfo. **Not physical-device touch.**

## Environment / setup

| Step | Command (summary) | Result |
|---|---|---|
| APK hash | `sha256sum releases/next-version/dhaw-next-version-p1p2-debug.apk` | matches expected |
| ADB | `adb start-server`; `adb devices -l` | server started, no device before boot |
| Boot | `emulator -avd test_api29 -no-window -no-audio -no-boot-anim -gpu swiftshader_indirect -memory 768 -no-snapshot -wipe-data -port 5554 ...` | boot completed (41.3s) |
| Install | `adb -s emulator-5554 install -r ...apk` | `Success` |
| Launch | `adb -s emulator-5554 shell am start -W -n com.dhaw.game/.MainActivity` | COLD, `TotalTime 1373ms` |

## Test matrix

| Area | Result | Evidence | Notes |
|---|---|---|---|
| App install/package identity | PASS | `pm list packages`/dumpsys package | `com.dhaw.game` v1.0 (1), minSdk 26 targetSdk 36 |
| Cold startup + render | PASS | `01-launch.png`, `02-idle.png`, logcat | Activity resumed; canvas/WebView rendered (not black screen) |
| Core systems initialize | PASS | logcat | World/objects/audio/share/save/new-night/resonance/discovery initialized; no FATAL/ANR |
| Touch input recognized (scripted) | PASS (scripted) | `input swipe` commands + console events | `PULSE` emitted and discoveries recorded after swipes; **not natural touch** |
| Worm movement / camera follow | PARTIAL | `03-move.png`, `06-move-sequence.png` | Visual state changed between frames; natural feel/camera smoothness not assessable from static screenshots + scripted swipes |
| GATHER readiness visible/triggered | PARTIAL | `04-hold-gather.png`, `07-gather-hold.png`, vibrator dumpsys | Hold swipes issued; haptic requests recorded (10/18ms etc.) but vibrator hardware failed on emulator; visual readiness ring not objectively measurable from stills |
| PULSE ring/camera/audio/haptic | PARTIAL | `05-after-release.png`, `08-pulse-release.png`, logcat | `Resonance.emit PULSE from worm` logged; discovery events fired; emulator no-audio; vibrator command failed (1); camera response not measurable by script |
| Strong-pulse window awakening / repeat guard | NOT VERIFIED | logcat lacks explicit `window_lit` label | Scripted swipes produced discoveries but window-awakening-specific evidence not isolated; needs instrumented/device playtest |
| Environmental interactions respond | PARTIAL | 7x `DiscoveryManager New discovery` | Confirms interaction/discovery pipeline active; specific object-by-object responses not fully attributable from generic logs |
| Pause/resume (HOME) | PASS | `09-background-home.png`, `10b-foreground-resume.png`, dumpsys | Launcher resumed on HOME; HOT return to Dhaw (`TotalTime 99ms`) resumed `MainActivity` |
| Android back navigation | PASS (observed) | `11-back-key.png`, pidof | Back moved task to launcher; app process remained alive (no crash) |
| Restart after force-stop | PASS | `12-restart.png`, logcat | COLD restart succeeded; systems reinitialized |
| Console/logcat errors | PASS (no app crash) | `/tmp/dhaw-android-runtime-logcat.txt` | No Dhaw FATAL/ANR/Unhandled JS exception; emulator vibrator/audio-hw/qemu noise present |
| Frame pacing / memory | MEASURED (non-representative) | gfxinfo/meminfo | 99.95% janky, 50th 81ms / 90th 200ms / 95th 250ms / 99th 500ms, 3982 frames; TOTAL PSS ~100MB. Headless swiftshader emulator — not device performance evidence |

## Haptics / audio specifics

- `dumpsys vibrator` recorded requests from `com.dhaw.game` (`10,15,18,20ms` OneShot). 
- `VibratorService` errors: `vibratorOn/vibratorOff command failed (1)` (emulator lacks working vibrator).
- Emulator launched with `-no-audio`; audio not audible. Audio initialization path did not throw fatal errors in logcat.

## Screenshots

`docs/next-version/ANDROID_RUNTIME_SCREENSHOTS/`
- `01-launch.png` — cold launch
- `02-idle.png` — idle after startup
- `03-move.png` — after move swipe
- `04-hold-gather.png` — during hold
- `05-after-release.png` — after release/pulse
- `06-move-sequence.png` — movement sequence
- `07-gather-hold.png` — second hold
- `08-pulse-release.png` — release
- `09-background-home.png` — HOME/background
- `10-foreground-resume.png` — resume attempt (launcher still shown)
- `10b-foreground-resume.png` — successful HOT resume
- `11-back-key.png` — after BACK
- `12-restart.png` — cold restart

## Known defects / unverified

- No physical-device confirmation (touch feel, haptics, audio, real FPS/memory).
- Emulator gfx metrics are not actionable for gameplay performance.
- Window-awakening repeat-guard not explicitly isolated in logs/screenshots.
- Logcat line text was truncated in some captures (`New discovery:` detail omitted), limiting object-specific attribution.
