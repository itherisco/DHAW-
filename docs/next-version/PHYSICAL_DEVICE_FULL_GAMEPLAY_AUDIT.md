# DHAW — Physical Device Full Gameplay Audit

## Final decision
**BLOCKED**

Samsung SM-P610 connected and app installed/launched. Natural-touch gameplay could not be completed by agent (touch injection/state manipulation disallowed). Cold launch also produced unattended auto-triggered gameplay events, contaminating clean validation.

## Scope / constraints honored
- No gameplay redesign/source modification. No dependency changes. No uninstall/clear/downgrade/wipe. No commit.
- Existing dirty worktree preserved.
- Minimal non-gameplay change remains only: `eslint.config.mjs` validation-only globals fix (pre-existing from earlier validation; documented).

## Device / install verification (PASS)

| Check | Result | Evidence |
|---|---|---|
| ADB device connected (physical) | PASS | `adb-resume-connect.txt`; `adb-devices-final.txt` (`SM-P610` at `192.168.100.12:39633`) |
| Device identity | PASS | SM-P610, Samsung, gta4xlwifi, Android 13 / API 33, 1200x2000, 240dpi (`device-identity.txt`) |
| APK hash matches expected | PASS | `0af6f99e70754590132fa2049fc1361f5960fada241e311cfc55f12c7e77bfb2` (`apk-and-install-verification.txt`) |
| Package/version/signing verified | PASS | `com.dhaw.game` v1 (1.0), min/target 26/36, debug cert SHA-256 recorded |
| Installed with `adb install -r` (no data clear) | PASS | `Success` (`install-r.txt`), firstInstallTime preserved 2026-12-05 18:03:54 |
| Installed APK matches built APK | PASS | Pulled base.apk byte-identical SHA-256; embedded index.html hash matches |
| Launch | PASS | COLD launch, Status ok, TotalTime 2131ms, MainActivity resumed (`launch.txt`) |

## Gameplay audit (physical touch required)

| Area | Status | Evidence / note |
|---|---|---|
| Startup/loading | PASS (technical) | App boots, engine initialized, no Dhaw crash. |
| Lifecycle/background/resume | PARTIAL | HOME then resume brought task to front; MainActivity resumed; no crash. Full lifecycle/rotation/back not completed. |
| FLOW movement/camera | BLOCKED | No natural touch input. |
| GATHER charging/feedback | BLOCKED | No natural touch input. |
| PULSE/resonance reactions | BLOCKED | No natural touch input. Logcat shows unattended PULSE events (anomaly, not validation). |
| WaterChannel→Fountain→ListeningWall→WALL_LISTEN→HiddenSymbol | BLOCKED/ANOMALY | Unattended logcat shows related events without touch; cannot be accepted as real gameplay. |
| Stillness interaction (timing/cancel/feedback) | BLOCKED | No natural touch input. |
| Discovery persistence after leaving/restarting | BLOCKED | No clean natural-touch discovery cycle. SaveManager reported "No save data found" on cold launch. |
| All three zones/transitions | BLOCKED | No natural traversal. |
| Existing objects/interactions | BLOCKED | No natural interaction. |
| Progression/gallery/save behavior | BLOCKED | No natural interaction. |
| Three existing endings reachable naturally | NOT TESTED | No progression playthrough. |
| Rendering/readability/lighting/clipping/artifacts | PARTIAL | Screenshots show app rendering; no gameplay readability/occlusion validation. |
| Audio/haptics | BLOCKED | Haptics not physically felt; vibration blocked before user tap per logcat. Audio not evaluated. |
| Frame stability/responsiveness/memory/thermal | PARTIAL | No crash/ANR. Unattended perf snapshot only: 84.76% janky, 50/90/95/99th 36/69/73/85ms, GPU 99th 4950ms; PSS ~208-251MB, RSS ~257-273MB; battery 25-23%, 27.5-27.7C. Not a real-play benchmark. |

## Defects

### D-PHYS-001 (P1 candidate, needs human reproduction)
**Unattended auto-triggered gameplay events on cold launch (no user touch).**
- Procedure: install APK, clear logcat, launch app, do not touch screen.
- Expected: no player-driven movement/pulse/discovery cascade before user input.
- Actual: logcat records `Secret spiral activated` (18:59:19.761), `PULSE from worm`, resonance emissions, and discovery cascade (`lantern_lit`, `secret_spiral`, `spark_collected`, `moth_approached`, `plant_grown`, `bell_rung`, `water_memory`, `water_activated`, `wall_listened`, `WALL_LISTEN`, `triple_echo`, `symbol_revealed`, `gate_unsealed`) within seconds; later unattended `PULSE from courtyardFountain`/`worm`. Vibration blocked before tap.
- Evidence: `launch-logcat.txt`, `logcat-full-session.txt`, `touch-validation-blocker.md`, screenshots.
- Impact: contaminates clean validation; may represent unintended auto-input or logic trigger.
- Status: **OBSERVED, NOT FIXED** (validation-only pass).

### D-VAL-001 (P2, tooling) — previously recorded
`eslint.config.mjs` missing courtyard test globals caused lint failure on dirty tree; minimal validation-only config fix applied.

## Final gate
**BLOCKED** — install/launch verified on real SM-P610, but required natural-touch gameplay validation incomplete and launch auto-event anomaly observed.
