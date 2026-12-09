# Physical-Device Rendering Report (M4)

**Date (UTC):** 2026-12-09  
**Branch:** `next-version/living-medina-p0`  
**HEAD:** `4e20fce732437b67074b0d2b1f56f744aba9fbfc`  
**Device:** Samsung SM-P610 (tablet), Android 13 / API 33, 1200x2000 @ 240dpi, 60Hz  
**APK SHA-256:** `56cdb67f48b02c934772addaca9841848f7dfadafbb16a750e43f224f7e43e6b`

## Method / limitation
- Physical-device screenshots captured via `adb exec-out screencap -p` while app was resumed on SM-P610.
- No human visual walkthrough performed (no natural touch exploration of zones/objects/endings). No screen recording of human play session.
- This is a **tablet test** only; not representative of phone ergonomics/readability.

## Evidence
- `PHYSICAL_GAMEPLAY_EVIDENCE/01-current-screen.png` (MainActivity resumed)
- `PHYSICAL_GAMEPLAY_EVIDENCE/05-current-screen-later.png`
- `PHYSICAL_GAMEPLAY_EVIDENCE/07-current-screen-idle.png`
- `PHYSICAL_GAMEPLAY_EVIDENCE/08-current-screen-final.png`
- Prior emulator screenshots exist but are non-physical and lower resolution.

## Observations (limited)

| Area | Observation | Status |
|---|---|---|
| Initial launch / idle | App rendered on real SM-P610 display (screenshot captured); MainActivity resumed. Detailed aesthetic judgment requires human eyes. | OBSERVED BUT NOT FULLY VERIFIED |
| Medina architecture/depth/materials | Not evaluated by human on-device walkthrough across zones. | NOT TESTED |
| Doors/ceramics/pavement/water | Not evaluated in-context during gameplay. | NOT TESTED |
| Lighting/shadows/glow readability | Not evaluated during movement/gather/pulse/object reactions. | NOT TESTED |
| Worm visibility/animation quality | Not evaluated during natural touch control. | NOT TESTED |
| Object readability (all objects) | Not evaluated. | NOT TESTED |
| UI/HUD/text clipping/scaling | Static screenshot exists; no comprehensive UI walkthrough. | OBSERVED BUT NOT FULLY VERIFIED |
| Zone-specific rendering (Sleeping Alley/Forgotten Courtyard/Hidden Passage) | No human navigation to all zones. | NOT TESTED |
| Endings/gallery/summary rendering | No ending reached. | NOT TESTED |
| Visual artifacts/flicker during interaction | No human interaction session; static captures only. | NOT TESTED |

## Rendering defects
- No confirmed physical rendering defect recorded (no human inspection). 
- **M4-RENDER-001 (BLOCKED):** Real-display visual acceptance incomplete; requires human on-device walkthrough.

## Decision
**BLOCKED** for rendering acceptance. Static physical screenshots confirm the app renders on SM-P610, but do not satisfy the required visual/game-feel rendering review.
