# Physical-Device Object Interaction Matrix (Full Gameplay Audit)

**Date (UTC):** 2026-12-09  
**Branch:** `next-version/living-medina-p0`  
**HEAD:** `c6e7d66a583bd849f099658256406a3cb8779908`  
**Device:** Samsung Galaxy Tab S6 Lite SM-P610 (connected, authorized ADB) — Android 13 / API 33, `gta4xlwifi`, 1200x2000, 240dpi.  
**APK (verified+installed):** `android/app/build/outputs/apk/debug/app-debug.apk`  
**APK SHA-256:** `0af6f99e70754590132fa2049fc1361f5960fada241e311cfc55f12c7e77bfb2` (matches expected)  
**Install:** `adb install -r` Success (no data clear/uninstall). firstInstallTime preserved.  
**Method:** Real device connect/install/launch + logcat/screenshots/dumpsys. **No natural-touch gameplay performed** (agent cannot simulate touch; disallowed). No JS state mutation / no save manipulation / no emulator validation.

## Status legend
- **PASS** — directly verified on physical device by natural gameplay.
- **PARTIAL** — some behavior verified, remaining evidence missing.
- **FAIL** — reproducible defect.
- **BLOCKED** — environment/interaction unavailable.
- **NOT TESTED** — not attempted.
- **CODE-VERIFIED ONLY** — automated/code evidence exists; not physical proof.
- **OBSERVED ANOMALY** — observed without natural user interaction; not acceptance evidence.

## Object/system matrix

| Object/System | Exists in code | Reachable (physical) | Visible (physical) | Proximity response (physical) | GATHER/PULSE response (physical) | Visual understandable (physical) | State/persistence (physical) | Result | Evidence / note |
|---|---:|---|---|---|---|---|---|---|---|
| MetalCan (`metalCan`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Registered; no natural-touch interaction. |
| InteractiveWindow (`interactiveWindow`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Registered; no natural-touch interaction. |
| Bell (`bell`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | `bell_rung` seen in unattended logcat (anomaly) — not physical pass. |
| HiddenSymbol (`hiddenSymbol`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | `symbol_revealed` seen in unattended logcat (anomaly) — not physical pass. |
| WaterChannel (`waterChannel`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | Transient by design (NOT TESTED) | BLOCKED | `water_memory`/`water_activated` seen unattended (anomaly) — not physical pass. |
| CourtyardFountain (`courtyardFountain`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | Minimal persistent key by design (NOT TESTED) | BLOCKED | `PULSE from courtyardFountain` seen unattended (anomaly) — not physical pass. |
| ListeningWall (`listeningWall`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | Session/transient by design (NOT TESTED) | BLOCKED | `wall_listened`/`WALL_LISTEN` seen unattended (anomaly) — not physical pass. |
| Moths (`moths`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | `moth_approached` seen unattended (anomaly). |
| NightBlooms (`nightBlooms`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | No physical interaction. |
| WallPlants (`wallPlants`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | `plant_grown` seen unattended (anomaly). |
| PassageGlyphs (`passageGlyphs`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | No physical interaction. |
| EnvironmentalMemory (`environmentalMemory`) | Yes | N/A | NOT TESTED | N/A | N/A | NOT TESTED | NOT TESTED | BLOCKED | No physical persistence proof. |
| Sparks (`sparks`) | Yes | N/A | NOT TESTED | N/A | N/A | NOT TESTED | Transient | BLOCKED | `spark_collected` seen unattended (anomaly). |
| DustMotes (`dustMotes`) | Yes | N/A | NOT TESTED | N/A | N/A | NOT TESTED | Transient | BLOCKED | Ambient effect. |
| WallMurals (`wallMurals`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | No physical interaction. |
| BalconyLanterns (`balconyLanterns`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | `lantern_lit` seen unattended (anomaly). |
| PassageGate (`passageGate`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | `gate_unsealed` seen unattended (anomaly) — not physical pass. |
| DawnAltar (`dawnAltar`) | Yes | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | No physical interaction. |
| Doors / gate structures (architectural) | Present | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | No physical walkthrough. |
| Bricks / walls / architectural surfaces | Present | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | N/A | BLOCKED | No physical walkthrough. |
| Water/fountain visual chain (courtyard) | Present | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | BLOCKED | Unattended events observed; real touch/visual/audible verification still required. |

## Coverage summary
- Objects/systems inventoried: 21
- Physically verified PASS (natural touch): 0
- PARTIAL: 0
- FAIL: 0
- BLOCKED/NOT TESTED: 21
- Observed unattended anomaly (not acceptance): water/fountain/listening wall/hidden symbol/bell/moths/plants/sparks/lanterns/passageGate event cascade.

**Physical interaction coverage: 0/21 (0%).** Automated code coverage and unattended logcat events do not satisfy physical gameplay acceptance.
