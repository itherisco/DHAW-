# 02 — Artistic Direction and Visual Identity

## 1. Evidence (current implementation)
- **Rendering:** Canvas 2D, offscreen buffers for background/light in `Renderer` (`bgCanvas`, `lightCanvas`), depth-sorted ground/building quads, additive lighting (`globalCompositeOperation 'lighter'`) [Evidence: `Renderer` in `index.html`].
- **Background:** linear gradient sky + radial horizon glow + seeded starfield in `renderBackground` [Evidence: `Renderer.renderBackground`].
- **World style cues in code comments/docs:** “Traditional Tunisian architectural details…” comments in building rendering path; `DHAW_MEDINA_VISUAL_DIRECTION.md` mandates aged white/lime plaster, sabats implied, horseshoe arches/studded doors and wrought-iron grille silhouettes in words, ceramic tile accents, matte plaster/water/iron material notes [Evidence].
- **Color usage:** heavy use of `CONFIG` hex values for sky, plaster, brick, amber/gold, turquoise accents, window lit/dark [Evidence: `CONFIG` block].
- **Worm visuals:** segment colors from palette (`pal.head/mid/tail`), glow and gather effects, pulse rings [Evidence: `Worm.render`].
- **Mood overlays:** `NewNightManager.nightMood` influences `Renderer.renderLighting` (Misty Alley, Crescent Eclipse, Firefly Tide branches observed in read) [Evidence: `renderLighting` snippet].

## 2. Art direction statement [Proposed]
**“Nocturne lithograph meets lantern light.”** The Medina is rendered as **layered planes and hand-tuned color fields**, not photographic realism. Shapes read as **carved stone and plaster massing**; light is the only “animation” that feels magical. Imperfection is **intentional noise in tone and edge**, not random texture spam.

### Keywords
- Quiet, warm-cool contrast, deep night, selective glow
- Recessed thresholds, vertical shade, narrow perspective
- Water as dark mirror with turquoise memory
- Metal/iron as silhouette and catchlight only

## 3. Visual storytelling principles [Proposed]
1. **Show history through wear:** darker grout-like lines between implied blocks, uneven plaster patches, soot near old lamps (achieved via layered rect/noise draws, cached).
2. **Guide without arrows:** brighter warm pools near points of interest; resonance events create temporary halos.
3. **Scale via repetition:** window rhythms and door sizes imply human/city scale even in low-poly quads.
4. **Endings as color stories:** each ending shifts palette emphasis (awakening = warm restoration, unraveling = cool geometric gold, celebration = bloom warmth) — align with `EndingManager.render` descriptions in code [Evidence of three branches] and refine with exact ramps in section 04/05.

## 4. Environmental personality by zone [Proposed]
- **Sleeping Alley:** compressed, slightly dusty cool indigo; lamps as lonely punctuation; water channel as a thin line of truth.
- **Forgotten Courtyard:** open breath, basin reflection focus, stronger ambient bounce (warmer midtones) when lights active.
- **Hidden Passage / Chamber:** deeper indigo, glyph gold becomes primary accent; reduced clutter, increased mystery lighting.

## 5. UI and typography (in-game canvas/UI overlays) [Proposed]
- **Evidence:** HUD/archive/summary/gallery rendered in canvas (`renderPlayingHUD`, `renderArchiveOverlay`, summary/gallery UI paths referenced earlier) [Evidence]. Font choices include Georgia/serif for titles and sans-serif for UI in some draws (seen in snippets) [Evidence].
- **Direction:** use **high-contrast warm off-white** (`#fff3d6` family appears) for essential text, **tabular numerals** where stats shown, avoid dense text panels during play (preserve meditative flow). Archive is the place for lists/checklists (already present conceptually).

## 6. Visual consistency rules [Proposed]
- Limit simultaneous “hero glows” to current focus + memory echoes (tied to quality tiers).
- Never introduce pure white bloom; cap highlights to pale gold/cream tints.
- Starfield and atmospheric bands are **background only** except Firefly Tide mood which may add foreground motes (already has DustMotes/firefly behavior noted in reports/code comments context) [Evidence: `DustMotes`, mood branches].

## 7. Anti-patterns (reject)
- Photoreal texture tiles slapped onto quads without color grading.
- Overly saturated “mobile game rainbow” gradients unrelated to night palette.
- Decorative motifs copied without understanding (no random arabesque spam) — prefer **suggested geometry** (arches, grille lines) consistent with Tunis vocabulary in section 03.

## 8. Deliverables checklist for art implementation
- [ ] Master swatch sheet (HEX) approved (section 04).
- [ ] Three zone mood boards (in-repo screenshots + annotated notes) — see section 13.
- [ ] “Do / Don’t” one-pager for procedural building decoration.
