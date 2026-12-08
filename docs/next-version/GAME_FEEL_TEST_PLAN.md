# Dhaw — Physical-Device Game Feel & First-Player Experience Test Plan

**Date:** 2026-12-08  
**Branch:** `next-version/living-medina-p0`  
**Commit:** `bc5049cde2723406ef4dd5cdb28d4bf602bfbdaa`  
**APK under test:** `releases/next-version/dhaw-next-version-p1p2-debug.apk`  
**Package:** `com.dhaw.game`  
**Expected SHA-256:** `56cdb67f48b02c934772addaca9841848f7dfadafbb16a750e43f224f7e43e6b`

## 0. Gate rules (non-negotiable)

- No new gameplay features / no P3 / no gameplay-rendering-control-balance-visual changes during initial test.
- Verify APK SHA-256 before install. If mismatch: stop.
- Physical Android device required for this gate. Headless emulator and scripted ADB gestures are **not** substitutes for natural touch/usability/haptics/audio feel.
- Distinguish: automated instrumentation vs physical-device evidence vs human observation/subjective evaluation.
- Do not claim “feels enjoyable” from code/emulator/scripted taps.
- Fix only clearly demonstrated P0/P1 after report, minimally, and only with validation.

## 1. Preflight (blocker check)

```sh
export ANDROID_HOME=/home/bss/android-sdk
$ANDROID_HOME/platform-tools/adb version
$ANDROID_HOME/platform-tools/adb devices -l
$ANDROID_HOME/platform-tools/adb mdns services
lsusb
sha256sum releases/next-version/dhaw-next-version-p1p2-debug.apk
```

Acceptance: at least one physical device in `device` state; APK hash matches.

If no device: record blocker, prepare evidence, do **not** claim gate passed.

## 2. Device identity capture (physical device)

```sh
ADB="$ANDROID_HOME/platform-tools/adb -s <SERIAL>"
$ADB shell getprop ro.product.manufacturer
$ADB shell getprop ro.product.model
$ADB shell getprop ro.product.device
$ADB shell getprop ro.build.version.release
$ADB shell getprop ro.build.version.sdk
$ADB shell wm size
$ADB shell wm density
$ADB shell dumpsys display | grep -E "mBaseDisplayInfo|refreshRate|mRefreshRate" | head -20
$ADB shell cat /proc/cpuinfo | grep -E "Hardware|Processor|model name" | head -10
$ADB shell cat /proc/meminfo | grep -E "MemTotal|MemAvailable" | head -5
$ADB shell dumpsys batterymanager | grep -E "level|temperature|status|health"
$ADB shell df -h /data | tail -5
$ADB shell dumpsys gfxinfo com.dhaw.game 2>/dev/null | head -5
$ADB shell getprop ro.hardware.egl
$ADB shell dumpsys SurfaceFlinger | grep GLES | head -5
```

Record manufacturer/model/Android/API/resolution/density/CPU/RAM/GPU/battery/thermal/storage/refresh rate.

## 3. Install & launch

```sh
$ADB install -r releases/next-version/dhaw-next-version-p1p2-debug.apk
$ADB shell pm list packages | grep com.dhaw.game
$ADB shell dumpsys package com.dhaw.game | grep -E "versionName|versionCode|firstInstallTime|lastUpdateTime"
$ADB logcat -c
$ADB shell am start -W -n com.dhaw.game/.MainActivity
$ADB shell dumpsys activity activities | grep -E "mResumedActivity|topResumedActivity" | head -5
$ADB exec-out screencap -p > docs/next-version/GAME_FEEL_EVIDENCE/01-cold-launch.png
```

Monitor:
```sh
$ADB logcat -v time | tee docs/next-version/GAME_FEEL_EVIDENCE/logcat-session.txt | grep -iE "dhaw|Capacitor|Console|WebView|chromium|FATAL|AndroidRuntime|ANR|Exception"
```

Pass criteria: install success, package/version correct, cold launch, MainActivity resumed, no fatal JS/Android crash/ANR.

## 4. Evidence capture (non-intrusive)

- Screen recording (preferred): `scrcpy --record docs/next-version/GAME_FEEL_EVIDENCE/session.mp4 --no-audio` (or device-native recorder). Do not overlay touch indicators that alter gameplay unless separately noted.
- Screenshots at key moments via `adb exec-out screencap -p`.
- Logcat saved to evidence folder.
- Optional perfetto/gfxinfo snapshots before/after play windows.

Do not use ADB scripted touch during natural-play sessions.

## 5. Session A — First 5 minutes (unassisted, first-time player)

**Participant:** person unfamiliar with Dhaw. No mechanic explanation. No coaching.

**Facilitator script (read verbatim):** “Please try this game. I can’t explain how it works — just explore and tell me what you notice. You can stop any time.”

Observe silently (notes + timestamps):
- First impression: atmosphere, worm visibility, where to begin, confusion/distraction.
- FLOW: time to understand movement, responsiveness, predictability, fluidity, direction intent, camera follow, control loss near buildings/narrow passages, collisions/boundaries feel.
- GATHER: discovered? contraction/energy/readiness/audio/haptic clarity; hesitation/confusion/failed attempts/premature releases.
- PULSE: first pulse response, ring visibility, environmental reaction, camera/audio/haptic impact, understands affected target, satisfaction/repeat desire.
- First discovery within 5 minutes: noticeable? cause understandable? curiosity/experimentation/further exploration?

Record: video/screen capture, facilitator notes, participant think-aloud (if consented), no intervention.

## 6. Session B — Targeted feel tests (facilitator, physical touch)

After Session A. Natural finger touch only.

### Movement
- Short directional moves, long moves, rapid direction changes, circles.
- Near architectural boundaries / narrow passages.
- Stop/start.
- Look for: accidental movement, unexpected stops, awkward turns, camera instability, boundary feel.

### GATHER
- Short hold, hold-to-ready, release immediately on ready, repeated cycles.
- Verify: contraction readable, energy accumulation visible, ready indication clear, no repeated/premature ready notification, audio/haptic timing (physical).

### PULSE
- Weak/strong pulses, repeated pulses, pulses near interactive objects, near multiple objects, near windows/awakening targets.
- Verify: ring visible, environmental response identifiable, camera controlled, audio/haptic present and proportional.

### Window awakening (isolate)
- Trigger by strong pulse (expected: `strength >= 0.75` path) — confirm state transition and one-time awakening.
- Trigger by repeated pulses within timer window (expected alternative path) — confirm.
- Confirm repeat guard (no incorrect re-awakening).
- Capture logcat lines around event; do **not** treat generic “New discovery” as proof without state/context evidence.

## 7. Audio / haptics / atmosphere (physical device)

- Volume audible, silent mode understood, haptics enabled.
- Verify actual audible: ambient, movement, gather buildup, pulse impact, object interaction, discovery sounds, mute behavior.
- Verify actual tactile: gather ready, pulse, window awaken; timing/intensity/annoyance.
- Audio interruption/recovery: incoming notification/call simulation or media focus change; background/foreground.
- Atmosphere (uninterrupted exploration): mystery, darkness vs readability, lantern/worm guidance, architectural detail visibility, coherence.

## 8. Performance & stability (physical device)

```sh
$ADB shell am start -W -n com.dhaw.game/.MainActivity   # cold start timing
$ADB shell dumpsys gfxinfo com.dhaw.game reset
# play 2-3 min representative session (movement + pulses + complex scene)
$ADB shell dumpsys gfxinfo com.dhaw.game framestats > docs/next-version/GAME_FEEL_EVIDENCE/gfxinfo.txt
$ADB shell dumpsys meminfo com.dhaw.game > docs/next-version/GAME_FEEL_EVIDENCE/meminfo.txt
$ADB shell dumpsys batterymanager > docs/next-version/GAME_FEEL_EVIDENCE/battery.txt
$ADB shell top -n 1 | grep dhaw
```

Measure/report: startup time, frame pacing during movement/pulse/complex scenes, CPU where available, memory/growth, thermal feel/state, battery delta (if measurable). Document method/limits. Do not apply emulator gfx numbers to device.

Stability: background/foreground, pause/resume, back, restart, audio interruption/recovery.

## 9. First-time player study (3–5 participants, where practical)

Repeat Session A for 3–5 unfamiliar participants (separately). No control explanation before first session.

Collect per participant (consented, anonymized IDs P1..P5):
- Time to understand movement / discover GATHER / discover PULSE / first meaningful discovery.
- Confusing/frustrating moments, positive reactions, voluntary continuation, remembered after play.
- Ratings 1–5: movement responsiveness, control clarity, GATHER/PULSE satisfaction, visual atmosphere, enjoyment, desire to continue exploring.
- Brief comments.

Label as qualitative early usability observations (not statistically representative). Do not fabricate participants/ratings. Mark developer-only observations explicitly.

## 10. Issue handling

For each issue: repro steps, expected, actual, device/Android, evidence, severity (P0 crash/data loss/broken controls; P1 major movement/camera/GATHER/PULSE/discovery; P2 noticeable atmosphere/audio/haptic/readability/responsiveness; P3 polish), likely cause, recommended correction, safe-within-current-architecture?
No gameplay changes during initial evaluation. After report: fix only demonstrated P0/P1 with minimal validated changes; record P2/P3.

## 11. Deliverables

- `docs/next-version/GAME_FEEL_TEST_PLAN.md` (this)
- `docs/next-version/PHYSICAL_DEVICE_GAMEPLAY_REPORT.md`
- `docs/next-version/FIRST_FIVE_MINUTES_EVALUATION.md`
- `docs/next-version/GAME_FEEL_ISSUES_AND_RECOMMENDATIONS.md`
- `docs/next-version/GAME_FEEL_EVIDENCE/` (screenshots, logcat, gfxinfo/meminfo, probe, notes)

## 12. Final decision gate

PASSED / PARTIALLY PASSED / FAILED — with explicit evidence basis. P3 remains blocked until core game experience is demonstrably understandable, responsive and enjoyable on physical hardware.
