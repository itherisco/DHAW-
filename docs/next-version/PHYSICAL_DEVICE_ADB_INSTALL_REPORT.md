# Physical Device ADB Install Report

**Date (UTC):** 2026-12-08T23:52:42Z  
**Workspace:** `/home/bss/Work/DHAW-`  
**Branch:** `next-version/living-medina-p0`  
**Task:** Wireless ADB connection + identity verification + install of exact hash-verified APK (no source/config/doc changes; no app-data deletion)

## 1) Workstation baseline

Commands run:

```bash
export ANDROID_HOME=/home/bss/android-sdk
export PATH="$ANDROID_HOME/platform-tools:$PATH"
adb version
adb devices -l
adb mdns services
sha256sum releases/next-version/dhaw-next-version-p1p2-debug.apk
```

Observed:
- ADB version: `Android Debug Bridge version 1.0.41` / `Version 37.0.3-16887417` / `/home/bss/android-sdk/platform-tools/adb` / Linux x86_64.
- `adb devices -l` (at baseline): two mDNS TLS-connect device entries already authorized (`device`) for SM-P610 (`product:gta4xlwifixx model:SM_P610 device:gta4xlwifi`), transport IDs 1 and 2.
- `adb mdns services` (at baseline):  
  - `adb-R52R207X6DN-zTuunc (2)  _adb-tls-connect._tcp  192.168.100.12:38267`  
  - `adb-R52R207X6DN-zTuunc     _adb-tls-connect._tcp  192.168.100.12:38927`
- APK SHA-256 (local): `56cdb67f48b02c934772addaca9841848f7dfadafbb16a750e43f224f7e43e6b  releases/next-version/dhaw-next-version-p1p2-debug.apk` (**matches expected**).

Stop condition (hash mismatch/missing APK): **not triggered**.

## 2) Pairing / connection

- Physical tablet preparation (Wireless debugging / pairing dialog) was **not requested** because the SM-P610 was already visible and authorized as `device` via mDNS TLS-connect entries.
- No `adb pair` command was executed; no pairing code was requested or recorded.
- No ADB server restart was performed.
- Connection endpoint selected for commands: `adb-R52R207X6DN-zTuunc._adb-tls-connect._tcp` (mDNS `_adb-tls-connect._tcp`, 192.168.100.12:38927 at discovery time). A second endpoint also existed (`... (2)`, 192.168.100.12:38267); both reported `device`.
- `adb -s "adb-R52R207X6DN-zTuunc._adb-tls-connect._tcp" get-state` => `device`.
- `adb -s "adb-R52R207X6DN-zTuunc (2)._adb-tls-connect._tcp" get-state` => `device`.

## 3) Device identity verification (physical device)

Serial used:
```bash
SERIAL="adb-R52R207X6DN-zTuunc._adb-tls-connect._tcp"
```

Commands/results:

| Command | Result |
|---|---|
| `adb -s "$SERIAL" shell getprop ro.product.manufacturer` | `samsung` |
| `adb -s "$SERIAL" shell getprop ro.product.model` | `SM-P610` |
| `adb -s "$SERIAL" shell getprop ro.product.device` | `gta4xlwifi` |
| `adb -s "$SERIAL" shell getprop ro.build.version.release` | `13` |
| `adb -s "$SERIAL" shell getprop ro.build.version.sdk` | `33` |
| `adb -s "$SERIAL" shell getprop ro.build.fingerprint` | `samsung/gta4xlwifixx/gta4xlwifi:13/TP1A.220624.014/P610XXS7FYD1:user/release-keys` |
| `adb -s "$SERIAL" shell wm size` | `Physical size: 1200x2000` |
| `adb -s "$SERIAL" shell wm density` | `Physical density: 240` |

Identity conclusion: **SM-P610 confirmed** (Samsung, Android 13 / API 33). Device categorized as a **tablet test device** (not a phone).

## 4) Existing package state (before install)

- `adb -s "$SERIAL" shell pm list packages | grep com.dhaw.game` returned a `SecurityException` for `user 150` ("Shell does not have permission to access user 150") and `NOT_INSTALLED` in that listing path; however `dumpsys package` confirmed package presence.
- `adb -s "$SERIAL" shell dumpsys package com.dhaw.game` (before install): package present (`versionCode=1 minSdk=26 targetSdk=36 versionName=1.0`), `lastUpdateTime=2026-12-06 23:06:05`, `firstInstallTime=2026-12-05 18:03:54` (user 0), signing cert present (`signatures=[fa9fbb1f]`, v2), debug build flags. User 0 installed; user 150 not installed.
- Existing APK path: `/data/app/~~jbQFjdPj7fJ6ancePZ8M4Q==/com.dhaw.game-HtiXXzKeqF_RC1gHC9zCHA==/base.apk`.
- Existing base APK on-device SHA-256 could not be computed on-device (`sha256sum` not available/no readable match via shell path). Pre-install binary hash comparison not obtained (non-blocking).

## 5) APK install

Pre-install local hash recheck:
- `56cdb67f48b02c934772addaca9841848f7dfadafbb16a750e43f224f7e43e6b  releases/next-version/dhaw-next-version-p1p2-debug.apk` (matches expected).

Install command:
```bash
adb -s "$SERIAL" install -r releases/next-version/dhaw-next-version-p1p2-debug.apk
```

Result:
```text
Performing Streamed Install
Success
```

No uninstall, no `-d`/`-g` data-clearing flags, no `pm clear`, no app-data deletion.

## 6) Post-install verification

`dumpsys package com.dhaw.game` (after install):
- `versionCode=1 minSdk=26 targetSdk=36`
- `versionName=1.0`
- `firstInstallTime=2026-12-05 18:03:54` (user 0, unchanged)
- `lastUpdateTime=2026-12-09 00:50:30` (updated)
- `pkgFlags=[ DEBUGGABLE HAS_CODE ALLOW_CLEAR_USER_DATA ALLOW_BACKUP ]`
- User 0 installed=true
- Signature present: `signatures=[fa9fbb1f]` (v2)

Installed package path:
- `package:/data/app/~~NfGTdznle5v4RSnTAXPBuA==/com.dhaw.game-DR_4_cjqT1ncXOJ8k-37fQ==/base.apk`

Installed APK hash comparison (pulled base APK):
- Pulled to `/tmp/dhaw-apk-check/installed-base.apk` via `adb pull`.
- Installed base SHA-256: `56cdb67f48b02c934772addaca9841848f7dfadafbb16a750e43f224f7e43e6b`
- Local artifact SHA-256: `56cdb67f48b02c934772addaca9841848f7dfadafbb16a750e43f224f7e43e6b`
- **Exact match.**

## 7) Launch smoke test

Command:
```bash
adb -s "$SERIAL" shell monkey -p com.dhaw.game 1
```

Result: monkey event injected (`Events injected: 1`).

Runtime observation:
- `pidof com.dhaw.game` => `25661` (running).
- Resumed activity: `com.dhaw.game/.MainActivity` (topResumedActivity confirmed via `dumpsys activity activities`).
- Logcat showed normal Capacitor/WebView startup, engine boot (`[Dhaw Engine] Booting... Stage 3`), systems initialized (Moths/NightBlooms/WallPlants/EnvironmentalMemory/PassageGlyphs/Sparks/DiscoveryManager/SaveManager/ShareManager/NewNightManager/Resonance), audio/player objects created, quality tier adjusted (`medium` -> `low`). No FATAL/ANR/AndroidRuntime crash observed in captured launch window. Minor non-fatal system warnings present (e.g. Play Store lookup FileNotFound for package, unrelated SoundAssistant/SamsungAccount/service messages).

## 8) Issues / blockers

- No installation blocker. No signature mismatch. No identity mismatch. No data deletion required.
- `pm list packages` produced a SecurityException for secondary user 150; package state was verified via `dumpsys package` and install/pull/launch evidence.
- On-device SHA-256 tool unavailable for pre-install hash; resolved by pulling installed base APK after install and comparing hashes locally (exact match).
- Physical-device game-feel/haptics/audio/natural-touch/performance/first-player tests were **not** performed (out of scope for this task).

## 9) Final status

**ADB CONNECTED AND APK INSTALLED**

Exact next action: execute the physical-device game-feel test plan (`docs/next-version/GAME_FEEL_TEST_PLAN.md`) on the verified SM-P610 tablet (tablet test device, not phone ergonomics), capturing natural-touch, audio, haptics, performance, stability, and first-player evidence before any gate decision. Physical-device game-feel gate remains **BLOCKED** until those tests are completed; P3 remains **FROZEN**.
