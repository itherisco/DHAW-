# Physical-Device Gameplay Report (M4)

**Date (UTC):** 2026-12-09  
**Branch:** `next-version/living-medina-p0`  
**HEAD:** `4e20fce732437b67074b0d2b1f56f744aba9fbfc`  
**Test plan:** `docs/next-version/GAME_FEEL_TEST_PLAN.md` (M4 execution attempt)  
**Device (verified):** Samsung SM-P610 (tablet), Android 13, API 33, `gta4xlwifi`, fingerprint `samsung/gta4xlwifixx/gta4xlwifi:13/TP1A.220624.014/P610XXS7FYD1:user/release-keys`, 1200x2000, density 240, 60Hz, Exynos 9611, ~3.8GB RAM  
**APK:** `releases/next-version/dhaw-next-version-p1p2-debug.apk` (`com.dhaw.game`, v1.0 / versionCode 1)  
**Expected/verified SHA-256:** `56cdb67f48b02c934772addaca9841848f7dfadafbb16a750e43f224f7e43e6b` (MATCH)

## M4 Recommendation

**BLOCKED**

Reason: The SM-P610 was connected, identity-verified, and the exact hash-verified APK was already installed and running (`MainActivity` resumed). However, M4 requires a human tester physically interacting with the tablet touchscreen for natural FLOW/GATHER/PULSE feel, unassisted first-five-minute evaluation, audio audibility, and haptic perception. No human tester was available in this agent session. The agent did not use ADB scripted gestures, JS injection, state manipulation, or direct ending triggers to simulate gameplay. Physical interaction-dependent acceptance criteria therefore cannot be completed or claimed.

This is a **tablet test** context only (SM-P610). Results must not be classified as phone ergonomics/UX.

## 1. Baseline / constraints respected

- Inspected Git branch/HEAD/worktree before action. No source/config/gameplay/visual/control/balance/object behavior changes made.
- Did not rebuild/replace APK. Did not uninstall/clear app data. Did not reset tablet or alter display settings.
- Did not inject JS, manipulate game state, modify saves, or directly trigger endings.
- Did not use scripted ADB gestures for natural-touch testing. (One `adb shell monkey -p com.dhaw.game -c android.intent.category.LAUNCHER 1` command was used only to confirm launchability when process was not running; this is not gameplay interaction evidence.)
- Did not classify tablet results as phone UX.
- P3 remains frozen.

## 2. Device/install verification (completed)

Commands/evidence: `adb devices -l`, `adb mdns services`, `adb mdns track-services --proto-text`, `adb connect`, `adb get-state`, `getprop` (model/release/sdk/manufacturer/device/fingerprint), `wm size/density`, `dumpsys package`, `dumpsys activity`, `dumpsys display/meminfo/battery/thermalservice`.

Findings:
- ADB 1.0.41. mDNS showed SM-P610 connect endpoints `192.168.100.12:38927` and `192.168.100.12:38267`. `38927` connection refused at attempt time; `38267` connected/authorized (`device`).
- Device identity confirmed as SM-P610 Android 13 / API 33 (see header).
- Exact APK hash verified locally before testing. Installed package verified (`com.dhaw.game` v1.0/1, user 0 installed, lastUpdateTime 2026-12-09 00:50:30). Prior install report confirms pulled installed base APK SHA-256 exact match.
- App launchable/resumed: `MainActivity` topResumedActivity confirmed; process alive (pid 17600 observed).

Evidence: `PHYSICAL_GAMEPLAY_EVIDENCE/m4-baseline-2026-12-08.txt`, `00-device-baseline.txt`, `02-runtime-baseline.txt`, `04-package-runtime.txt`, `10-m4-blocker-note.md`.

## 3. Test-plan section status

| Plan section | Status | Notes |
|---|---|---|
| 0. Gate rules | PASS (process) | Constraints followed. |
| 1. Preflight | PASS | ADB/device/APK hash verified. |
| 2. Device identity capture | PASS (tablet) | Model/OS/API/size/density/SoC/memory/battery/thermal captured; GPU not directly measured. |
| 3. Install & launch | PASS (already satisfied) | Exact APK already installed/verified; launchability/resumed state confirmed. No reinstall/data clear. |
| 4. Evidence collection | PARTIAL | Screenshots/logcat/dumpsys/baseline captured. No human gameplay screen recording. |
| 5. Session A — first 5 minutes (unassisted) | BLOCKED | Requires human first-time player physical touch. |
| 6. Session B — targeted feel tests | BLOCKED | Requires human natural touch; no scripted gestures. |
| 7. Audio/haptics/atmosphere (physical) | BLOCKED | Requires human hearing/tactile perception. |
| 8. Performance & stability (physical interactive) | PARTIAL | Passive meminfo/gfxinfo/battery/thermal snapshots captured; no human interactive gameplay profiling. |
| 9. First-time player study | BLOCKED | No participant. |
| 10. Issue handling | PARTIAL | Blockers/risks documented; no gameplay fixes made. |
| 11. Deliverables | PASS | Reports/evidence created/updated. |
| 12. Final decision gate | BLOCKED (M4) | M5 not issued. |

## 4. Controls (FLOW / GATHER / PULSE)

| Control | Physical result | Method | Evidence |
|---|---|---|---|
| FLOW movement/responsiveness/camera/boundaries | NOT TESTED | Blocked: requires human natural touchscreen. | None (no fabricated observation). |
| GATHER hold/readiness feedback | NOT TESTED | Blocked. | None. |
| PULSE release/ring/impact/resonance feel | NOT TESTED | Blocked. | None. |

Automated/code-level context only (non-qualifying): prior Node harness 93/93 pass; prior emulator saw PULSE/discovery events from scripted input. Not physical feel proof.

## 5. Objects / zones / progression / endings

- Object inventory completed from source (22 registered systems/objects). Physical interaction coverage: **0/22 (0%)**. See `PHYSICAL_DEVICE_OBJECT_INTERACTION_MATRIX.md`.
- Zones (Sleeping Alley / Forgotten Courtyard / Hidden Passage): **0/3 physically visited/verified** by human walkthrough.
- Progression systems (Discoveries, Environmental Memory, Passage Gate, Dawn Altar, Save/NewNight/MetaProgress/Gallery): **NOT TESTED** physically.
- Endings (Awakening/Unraveling/Celebration): **0/3 reached** in physical gameplay. Code-level trigger logic exists and automated ending-selection tests pass; these are CODE-LEVEL ONLY.

See `PHYSICAL_DEVICE_TIME_AND_ENDINGS_REPORT.md`.

## 6. Audio / haptics

- Physical audibility (ambient/movement/gather/pulse/object/discovery/mute/interruption): **NOT TESTED** (human hearing required).
- Physical haptics (perceptible/timed/comfortable): **NOT TESTED** (human tactile confirmation required; SM-P610 hardware capability not confirmed by human feel).
- Logcat showed no Dhaw FATAL/ANR/AndroidRuntime crash in captured filtered tail.

## 7. Rendering / visual quality

- Static physical screenshots confirm app rendered on SM-P610 while resumed. No human visual walkthrough of zones/interactions/endings.
- Rendering acceptance: **BLOCKED**. See `PHYSICAL_DEVICE_RENDERING_REPORT.md`.

## 8. Performance / memory / thermal / stability (observed)

Passive physical measurements (no human gameplay):
- Memory: TOTAL PSS ~191MB (baseline) to ~205MB (final snapshot), WebView present, 1 activity.
- gfxinfo: severe jank/deadline-miss counters observed in resumed-state snapshots (100% janky, 50/90/95/99th ~73/89/97/105ms frame, high slow-draw/deadline-missed counts; gpu percentile reported 4950ms by dumpsys). **OBSERVED BUT NOT FULLY VERIFIED** as user-perceived gameplay defect (requires human-correlated interactive profiling).
- Thermal: status 0; AP temp samples 39.9C/50.6C/47.5C; battery 50-52% AC powered.
- Stability: process remained alive and `MainActivity` remained resumed across observation window; no app crash/ANR observed.

See `PHYSICAL_DEVICE_PERFORMANCE_REPORT.md`.

## 9. First-five-minute / participant observations

Not executed. No participants. No fabricated feedback/scores. See `PHYSICAL_DEVICE_FIRST_PLAYER_REPORT.md`.

## 10. Defects / limitations

| ID | Severity | Status | Summary | Evidence |
|---|---|---|---|---|
| M4-BLOCK-001 | P1 (process/gate) | BLOCKED | Human natural-touch tester unavailable; M4 physical game-feel/first-player/audio/haptic acceptance cannot be completed. | `10-m4-blocker-note.md` |
| M4-PERF-001 | P1 risk | OBSERVED BUT NOT FULLY VERIFIED | gfxinfo shows 100% janky / heavy frame deadline misses / slow draw commands on SM-P610 in passive observation; needs human-correlated interactive profiling. | `06-runtime-snapshot-after-idle.txt`, `09-runtime-final.txt` |
| M4-COVER-001 | P1 | NOT TESTED | 0/22 objects physically interacted; 0/3 zones physically verified; 0/3 endings reached. | Object/time/endings reports |

No gameplay fixes applied.

## 11. Coverage (explicit denominator)

- Test-plan sections (12): fully completed 4/12, partial 4/12, blocked 4/12. **Physical game-feel completion: 4/12 sections fully completed (33.3%)**; this excludes "feels good" proof.
- Core control families (FLOW, GATHER, PULSE): physically verified 0/3 (**0%**).
- Registered objects/systems: physically interacted 0/22 (**0%**).
- Zones: physically visited/verified 0/3 (**0%**).
- Endings: physically reached 0/3 (**0%**).
- First-player sessions: 0/1 minimum (**0%**).

Code inspection and automated tests were used as inventory/context only and are **not counted** as physical gameplay verification.

## 12. Final M4 outcome

- M4 recommendation: **BLOCKED**
- P3: **FROZEN**
- M5 final gate decision: **NOT ISSUED**

Next required action: run M4 with a human tester physically using the SM-P610 (natural touch, audible audio, haptics enabled), capture screen recording/logcat/gfxinfo/meminfo/thermal notes per plan, complete object/zone/ending traversal where reachable, then issue evidence-based M4 pass/fail.
