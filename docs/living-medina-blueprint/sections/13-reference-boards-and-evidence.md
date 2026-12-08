# 13 — Visual and Gameplay Reference Boards (Using Available Project Assets and Documented External References)

## 1. In-repo evidence (use as “as-built” board)
**Screenshots / images found in repo (non-exhaustive listing from workspace):**
- Root PNGs: `after_fix.png`, `after_pulse.png`, `after_swipe.png`, `complete_game.png`, `final_test.png`, `final_visual.png`, `test_game*.png`, `visual_fixed.png` [Evidence: filesystem listing].
- `test-evidence/` subfolders: `current-state.png`, `gameplay-test.png`, `stage-4-3d/*`, `stage-4-3-graphical/*`, `stage-4-final-acceptance/*`, `post-visual-recovery-stabilization/*`, `final-release-acceptance/*`, `visual-recovery-final/*`, etc., plus many timestamped captures referenced in reports [Evidence: directory listings].

**Recommended board curation (do this in an image editor or a markdown gallery later):**
1. **“Baseline night”** — cold launch, Alley wide shot, Courtyard, Passage (from `final-release-acceptance` / `visual-recovery-final` reports context).
2. **“Interaction beats”** — pre-gather, gather charged, pulse ring, object reaction (MetalCan roll, Bell ring visual if captured).
3. **“UI states”** — HUD, Archive, Summary, Gallery (from `DHAW_AUTONOMOUS_DEVELOPMENT_REPORT.md` mentions and screenshots).
4. **“Failure/legacy”** — any prior diagnostic screens documented (for “don’t regress to this”) from recovery reports.

## 2. Documented external references (categories to curate) [Proposed]
Do **not** hotlink copyrighted images in-repo without license review. Instead maintain a **reference log** (new doc or this section expanded) with:
- **Historic Medina of Tunis:** UNESCO-listed old city imagery (streets, alleys, sabats, doors) — for proportions and material mood.
- **Tunisian doors and hardware:** studded wood doors, horseshoe arches, iron knockers — for `buildBuildingPolys` door upgrades.
- **Wrought-iron grilles:** mashrabiya-adjacent patterns (stylized) — for window detail templates.
- **Limewashed plaster walls:** close-ups showing cracks, stains, color variation — for noise/overlay design.
- **Zellij/tile accents:** geometric tile bands — for turquoise frieze expansion (stylized, not copied tile-for-tile as trademarked designs inappropriately).
- **Night street photography (North Africa / Mediterranean analogs):** for lighting falloff, warm lamps vs cool shadows.

**License note [Proposed]:** Prefer CC0/CC-BY sources or personal photos; record URL, license, date accessed in the reference log.

## 3. Internal “design tokens” board
From this blueprint: section 04 HEX tables + section 02 keywords = the **authoritative palette board** until replaced by a Figma/image board. Export a PNG swatch sheet in a future design pass (optional).

## 4. Gameplay reference board (textual)
Map each major system to a **report file** as evidence anchor:
- Resonance chains: `DHAW_WORLD_AND_LIGHTING_DESIGN.md`, `DHAW_LIVING_WORLD_DESIGN.md`
- Endings/artwork/save/share: `DHAW_STAGE_4_REPORT.md`, `DHAW_STAGE_4_FINAL_EVIDENCE_VALIDATION.md` (if present), `DHAW_FINAL_RELEASE_ACCEPTANCE_REPORT.md`
- Visual recovery decisions: `DHAW_VISUAL_RECOVERY_FORENSIC_REPORT.md`, `DHAW_VISUAL_RENDER_RECOVERY_REPORT.md`

## 5. How to use this in implementation
- Before any “big” visual PR: attach 2–3 “before” screenshots from this board set and 2–3 “after” on the same device class.
- Before adding a new architectural motif: link the external reference category used.
