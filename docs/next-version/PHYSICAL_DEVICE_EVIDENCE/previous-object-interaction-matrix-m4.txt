# Physical-Device Object Interaction Matrix (M4)

**Date (UTC):** 2026-12-09  
**Branch:** `next-version/living-medina-p0`  
**HEAD:** `4e20fce732437b67074b0d2b1f56f744aba9fbfc`  
**Device:** Samsung SM-P610 (tablet), Android 13 / API 33, 1200x2000 @ 240dpi, 60Hz  
**APK:** `releases/next-version/dhaw-next-version-p1p2-debug.apk`  
**APK SHA-256:** `56cdb67f48b02c934772addaca9841848f7dfadafbb16a750e43f224f7e43e6b`  
**Test method:** Source inventory + existing automated/emulator evidence + physical-device ADB observation (screenshots/logcat/dumpsys). **No human natural-touch gameplay session completed this run** (blocker: human tester required; ADB scripted gestures forbidden for feel/interaction claims).

## Status legend
- **VERIFIED ON PHYSICAL TABLET** — observed on SM-P610 through normal user interaction with evidence.
- **OBSERVED BUT NOT FULLY VERIFIED** — partial physical evidence exists, but not full interaction proof.
- **CODE-LEVEL ONLY** — present/registered in source/tests; not physically interacted.
- **NOT TESTED** — no physical evidence.
- **BLOCKED** — cannot be completed under current constraints.
- **FAILED** — reproduced defect.

## Registered/runtime systems (source inventory)

Registered via `Objects.register` in `index.html`: `metalCan`, `interactiveWindow`, `bell`, `hiddenSymbol`, `waterChannel`, `moths`, `nightBlooms`, `wallPlants`, `environmentalMemory`, `passageGlyphs`, `sparks`, `dustMotes`, `wallMurals`, `balconyLanterns`, `passageGate`, `dawnAltar`, `discoveryManager`, `endingManager`, `nightArtwork`, `saveManager`, `shareManager`, `newNightManager`.  
Resonance graph registers worm + object chains (see `index.html` resonance registration block). 

## Object matrix

| Object/System | Spawned (code) | Reachable (physical) | Interaction (physical) | Visual response (physical) | Audio response (physical) | State/persistence (physical) | Result | Evidence / note |
|---|---|---|---|---|---|---|---|---|
| MetalCan (`metalCan`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Code-level present/registered; no human touch interaction on SM-P610. |
| InteractiveWindow (`interactiveWindow`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Code has strong-pulse/repeat-pulse awakening paths; physical activation/repeat-guard not observed. |
| Bell (`bell`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Code-level only this run. |
| HiddenSymbol (`hiddenSymbol`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Code-level only this run. |
| WaterChannel (`waterChannel`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Code-level only this run. |
| Moths (`moths`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Init confirmed in prior runtime logs; physical interaction not tested. |
| NightBlooms (`nightBlooms`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Init confirmed in prior runtime logs; physical interaction not tested. |
| WallPlants (`wallPlants`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Init confirmed in prior runtime logs; physical interaction not tested. |
| PassageGlyphs (`passageGlyphs`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Code-level only this run. |
| Sparks (`sparks`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Code-level only this run. |
| DustMotes (`dustMotes`) | Yes (runtime object) | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | N/A | BLOCKED | Ambient effect; no physical observation beyond app running. |
| WallMurals (`wallMurals`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Code-level only this run. |
| BalconyLanterns (`balconyLanterns`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Code-level only this run. |
| PassageGate (`passageGate`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Unlock conditions exist in code; physical reach/trigger not tested. |
| DawnAltar (`dawnAltar`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Ending trigger exists in code; physical normal-play trigger not tested. |
| EnvironmentalMemory (`environmentalMemory`) | Yes | N/A | N/A | NOT TESTED | N/A | NOT TESTED | BLOCKED | System object; persistence/visual memory not physically verified. |
| DiscoveryManager (`discoveryManager`) | Yes | N/A | N/A | NOT TESTED | N/A | NOT TESTED | BLOCKED | Initialized in logs; real discovery UX not physically validated. |
| SaveManager (`saveManager`) | Yes | N/A | N/A | NOT TESTED | N/A | NOT TESTED | BLOCKED | Log shows "No save data found" on launch; save/persist cycle not physically exercised. |
| NewNightManager (`newNightManager`) | Yes | N/A | N/A | NOT TESTED | N/A | NOT TESTED | BLOCKED | Initialized in logs; new-night flow not physically exercised. |
| NightArtwork (`nightArtwork`) | Yes | N/A | N/A | NOT TESTED | N/A | NOT TESTED | BLOCKED | Not reached/verified on device. |
| ShareManager (`shareManager`) | Yes | N/A | NOT TESTED | NOT TESTED | N/A | N/A | BLOCKED | Initialized (native sharing available) in log; share flow not physically tested. |
| EndingManager (`endingManager`) | Yes | N/A | N/A | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Code-level endings exist; no physical ending reached. |

## Coverage (object matrix)

- Objects/systems inventoried: **22**
- Physically interacted/verified: **0**
- Observed but not fully verified: **0**
- Code-level only / not tested / blocked: **22**
- Failed: **0**

**Physical object-interaction coverage: 0/22 (0%)**. Code inventory coverage: 22/22 (100%) but **does not count as gameplay verification**.
