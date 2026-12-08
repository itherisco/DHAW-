# Physical-Device Gameplay Report

**Date (UTC):** 2026-12-08  
**Branch:** `next-version/living-medina-p0`  
**HEAD:** `bc5049cde2723406ef4dd5cdb28d4bf602bfbdaa`  
**APK:** `releases/next-version/dhaw-next-version-p1p2-debug.apk`  
**Package:** `com.dhaw.game`  
**Expected SHA-256:** `56cdb67f48b02c934772addaca9841848f7dfadafbb16a750e43f224f7e43e6b`  
**Verified SHA-256 (before test):** `56cdb67f48b02c934772addaca9841848f7dfadafbb16a750e43f224f7e43e6b` (MATCH)

## Status

**BLOCKED — physical-device runtime/game-feel test not executed.**

No physical Android device was connected/authorized via ADB. A physical device was discovered on the local network by mDNS but could not be connected. Per mandate, headless emulator and scripted ADB gestures were not used as substitutes for natural touchscreen/haptics/audio/feel validation.

## Environment / preflight evidence

Commands:
```sh
export ANDROID_HOME=/home/bss/android-sdk
$ANDROID_HOME/platform-tools/adb version
$ANDROID_HOME/platform-tools/adb devices -l
$ANDROID_HOME/platform-tools/adb mdns services
lsusb
sha256sum releases/next-version/dhaw-next-version-p1p2-debug.apk
avahi-browse -ptr _adb-tls-connect._tcp
$ANDROID_HOME/platform-tools/adb connect 192.168.100.12:38927
```

Results (2026-12-08T21:45:47Z–21:47:00Z):
- ADB: `Android Debug Bridge version 1.0.41 (37.0.3-16887417)`.
- `adb devices -l`: empty (no attached/authorized devices).
- USB: no Android device; only Linux root hubs, Intel rate-matching hubs, integrated camera, HP optical mouse.
- mDNS/avahi discovered: `adb-R52R207X6DN-zTuunc` `_adb-tls-connect._tcp` at `192.168.100.12:38927`, service txt includes `name=SM-P610` (Samsung tablet model identifier reported by mDNS). Host IP: `192.168.100.18` (same LAN). Ping to `192.168.100.12` succeeded (`1 received, 0% loss`).
- `adb connect 192.168.100.12:38927`: `failed to connect ... Connection refused`.
- `adb connect 192.168.100.12:5555`: `failed to connect ... Connection refused`.
- No `scrcpy` recording session possible without an authorized device (scrcpy installed on host but no target).

Evidence: `docs/next-version/GAME_FEEL_EVIDENCE/physical-device-probe.txt`.

## Device identity (discovered, NOT connected)

| Field | Value | Status |
|---|---|---|
| Model (mDNS) | `SM-P610` (Samsung Galaxy Tab S6 Lite family; model name as advertised) | Discovered only |
| Manufacturer | Samsung (inferred from SM- prefix; not confirmed via adb props) | Unconfirmed |
| Android/API | Unknown | Not available (no adb connection) |
| Resolution/density | Unknown | Not available |
| CPU/RAM/GPU | Unknown | Not available |
| Battery/thermal/storage/refresh rate | Unknown | Not available |

A tablet is not the preferred representative phone for this gate; it would still be useful for larger-screen behavior, but connection was not possible.

## Installation / launch / runtime

Not executed. No authorized physical device.

## Gameplay feel / first-five-minutes / audio / haptics / performance

Not executed on physical hardware. No natural-touch session performed. No participant session performed.

## Existing non-qualifying evidence (context only)

Previous emulator-only evidence exists (`docs/next-version/ANDROID_RUNTIME_VALIDATION_REPORT.md`, commit `bc5049c`) and was explicitly classified as PARTIALLY PASSED / non-representative for touch feel, haptics, audio, and real performance. That evidence does **not** satisfy this physical-device gate.

## Blocker

**Blocker:** No authorized physical Android device available over ADB/USB. LAN-discovered SM-P610 advertises ADB TLS service but refuses connection (pairing/authorization/port state requires physical access to device). 

**To unblock:** On the SM-P610 (or another physical Android phone), enable Wireless debugging / USB debugging, pair/authorize this host (`192.168.100.18`), confirm `adb devices -l` shows the device as `device`, then rerun this plan from Section 2 onward.

## Decision

**BLOCKED.** Physical-device gameplay, natural touch, real haptics/audio, and representative performance were not verified. No P0/P1 fixes applied (no reproducible physical-device defect observed).
