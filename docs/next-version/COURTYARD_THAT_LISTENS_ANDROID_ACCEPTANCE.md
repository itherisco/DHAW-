# Courtyard That Listens — Android Acceptance

## Scope / constraints
- Validation-only. No source/config/asset/dependency changes.
- No debugging authorization reset, no app data wipe, no uninstall.
- Did not install/build APK because no authorized device connection was established.

## Connectivity checks
- `adb devices -l`: no attached devices.
- `adb mdns services` (current advertised endpoints observed):
  - `adb-R52R207X6DN-zTuunc` `_adb-tls-connect._tcp` `192.168.100.12:38927` (`name=SM-P610`, `v=1`)
  - `adb-R52R207X6DN-zTuunc (2)` `_adb-tls-connect._tcp` `192.168.100.12:39633` (`name=SM-P610`, `v=1`)
- Connection attempts (current endpoints only; no stale endpoint assumed):
  - `adb connect 192.168.100.12:38927` -> `failed to connect ... Connection refused`
  - `adb connect 192.168.100.12:39633` -> `failed to connect ...`
- Evidence: `docs/next-version/COURTYARD_THAT_LISTENS_EVIDENCE/adb-connect-attempt.txt`

## Intended target
- Samsung Galaxy Tab S6 Lite SM-P610, Android 13 (as identified in mDNS TXT name; not verified by connected `adb` session).

## Required physical validation status
| Step | Status | Note |
|---|---|---|
| Verify device model/Android version | BLOCKED | No authorized adb connection. |
| Verify existing installation/app identity | BLOCKED | No device connection. |
| Build updated APK from current synchronized project | NOT RUN | Blocked before install/launch; would not constitute gameplay acceptance alone. |
| Record APK SHA-256/package metadata | NOT RUN | No build/install performed. |
| In-place update preserving data | NOT RUN | No device connection. |
| Launch Dhaw | BLOCKED | No device connection. |
| Courtyard sequence via natural touch | BLOCKED | No device connection. |
| Rendering/responsiveness/audio/haptics/stability/memory/perf observation | BLOCKED | No device connection. |

## Android acceptance decision
**BLOCKED** — SM-P610 is advertised over wireless ADB mDNS but both currently advertised TLS connect endpoints refused connection; no authorized device session available.
