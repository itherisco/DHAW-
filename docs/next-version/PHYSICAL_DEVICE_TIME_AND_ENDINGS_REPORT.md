# Physical-Device Time and Endings Report (M4)

**Date (UTC):** 2026-12-09  
**Branch:** `next-version/living-medina-p0`  
**HEAD:** `4e20fce732437b67074b0d2b1f56f744aba9fbfc`  
**Device:** Samsung SM-P610 (tablet), Android 13 / API 33, 1200x2000 @ 240dpi, 60Hz  
**APK SHA-256:** `56cdb67f48b02c934772addaca9841848f7dfadafbb16a750e43f224f7e43e6b`

## Test method / constraint
- Source inspection (authoritative for trigger conditions) + existing automated test results (93/93 pass) + physical-device observation limited to ADB screenshots/logcat/dumpsys.
- No human natural-touch play session completed. No JS injection/state manipulation/save editing/ending-function calls.
- No ADB scripted gestures used to simulate gameplay.

## Game-time / progression (code-level findings; physical verification blocked)

| Question | Code-level finding | Physical result |
|---|---|---|
| Time representation | Engine uses frame delta (`Engine.time`/dt-driven updates); no explicit real-time clock UI found in inspected sections. | NOT TESTED |
| Continuous vs event-driven | Systems update continuously (`Engine.update` drives worm/objects/state); ending presentation is phase/timer-driven (`EndingManager` transition/presentation durations). | NOT TESTED |
| Night-duration limit | No explicit night timer/end-of-night limit identified in inspected ending/progression code; Dawn Altar/ending can trigger by conditions. | NOT TESTED |
| Timers influencing gameplay | Object cooldowns/timers exist (pulse/gather/window timers etc.); ending has transition/presentation timers (`CONFIG.ENDING_TRANSITION_DURATION=8.0`, `ENDING_PRESENTATION_DURATION=12.0`). | NOT TESTED |
| Time affects object states | Object states update over dt; no day/night clock mechanic evidenced. | NOT TESTED |
| Player can remain indefinitely | Likely yes until ending trigger, based on code inspection; not physically confirmed. | NOT TESTED |
| Night ends automatically? | No automatic timeout found; ending triggered via Dawn Altar interaction/conditions (`triggerEnding` requires unlocked altar + PLAYING + no active ending). | NOT TESTED |
| Pause/resume/restart survival | SaveManager/NewNightManager/MetaProgress exist; physical pause/resume/restart persistence not exercised. | NOT TESTED |

## Ending inventory (source)

`DiscoveryManager.getEnding()` returns dominant profile among `awakening`, `unraveling`, `celebration` using normalized profile counts with minimum evidence thresholds (`MIN_AWAKENING_EVIDENCE`, unraveling/celebration thresholds) and deterministic tie-break: awakening > unraveling > celebration; fallback `awakening`.

`EndingManager` phases: `NONE -> TRANSITION -> PRESENTATION -> COMPLETE`; sets `GameState.phase = 'ENDING'`, plays ending music + dawn pad, renders ending-specific visuals.

Dawn Altar trigger (`DawnAltar.triggerEnding`): only when unlocked, no ending active, game playing; calls `EndingManager.startEnding(DiscoveryManager.getEnding())`. Altar unlock occurs when at least 3 city wonders are awake (MetalCan awakened, InteractiveWindow lit, Bell awakened/ringing, HiddenSymbol revealed) per `DiscoveryManager.update()`.

## Ending reachability matrix

| Ending | Exact prerequisite conditions (source) | Normal gameplay reachability | Steps attempted (physical) | Trigger activated (physical) | Visual/audio presentation (physical) | Persistence (physical) | Result |
|---|---|---|---|---|---|---|---|
| Awakening | Dominant awakening profile (or fallback/tie priority) at Dawn Altar trigger; Dawn Altar unlocked by >=3 awakened wonders; player triggers altar (hold near altar / resonance pulse per code). | NOT VERIFIED | None (no human play session). | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED |
| Unraveling | Dominant unraveling profile meets threshold at Dawn Altar trigger; altar unlocked; player triggers altar. | NOT VERIFIED | None. | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED |
| Celebration | Dominant celebration profile meets threshold at Dawn Altar trigger; altar unlocked; player triggers altar. | NOT VERIFIED | None. | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED |

## Code-level ending evidence (non-physical)

- Automated tests include ending selection cases: pure awakening/unraveling/celebration and tie-breaking (93/93 total pass). This is **CODE-LEVEL ONLY** for ending logic, not player reachability/presentation/persistence proof.
- No physical ending was reached or observed on SM-P610.

## Defects / gaps
- **M4-TIME-001 (BLOCKED/P1 process gap):** No physical evidence for night progression, save/resume persistence, Passage Gate/Dawn Altar reachability, or any ending trigger/presentation. Requires human natural-touch session.
