# 03 — Tunisian Medina (Historic Medina of Tunis–inspired) Architectural Reference and Design Specification

## 1. Evidence and intent
- `DHAW_MEDINA_VISUAL_DIRECTION.md` (repo): vision to move away from generic “Arabian Nights”; targets historic **Medina of Tunis** (UNESCO World Heritage context stated in that doc); lists aesthetic: aged white/lime plaster, weathering/stucco gradients, sabats/overhanging upper floors implying narrow alleys, horseshoe arches + iron-studded doors, recessed windows with wrought-iron grilles (mashrabiya-influenced silhouettes), courtyards with water basins reflecting light, materials: matte plaster diffusing light, glazed ceramic tiles catching highlights, wrought iron crisp silhouettes, water reflections [Evidence].
- **Current implementation hints [Evidence]:** `World.buildingTemplates` vary width/depth/height/stories/windows grid; `addBuilding` sets `color`/`plasterColor` via `lerpColor` from brick/plaster CONFIG families and sometimes adds balcony decorations (`type 'balcony'`); `buildBuildingPolys` draws street-facing wall, end walls/roof visibility rules, recessed window quads with proximity-based warmth toward `#ffd880`, a ground-level door quad colored `#163244` (comment “traditional studded blue wood”), and a turquoise frieze strip `#2fb8b0` above ground band in that wall pass (see `buildBuildingPolys` in `index.html`). Water basins/channels appear in `generateForgottenCourtyard` / water channel polys [Evidence].
- **Gaps vs intent [Evidence/Proposed]:** No texture maps; forms are extruded quads in a faux-3D projected style (Canvas 2D painter’s algorithm) — authenticity must be **communicated through proportions, color, silhouette, and placed details**, not stone masonry simulation at pixel level.

## 2. Design principles (non-negotiable) [Proposed]
1. **No generic tropes:** avoid desert oases backdrops as primary identity, avoid onion domes as default, avoid “genie lamp” kitsch. Use **dense urban alley** language.
2. **Weathering tells time:** every major wall needs at least one of: tone patch, dark stain line, chipped edge suggestion, subtle vertical runoff hint (all via draw operations, cached where possible).
3. **Function implies form:** doors/windows/balconies/lanterns relate to gameplay affordances (Murals, Lanterns, objects) — see section 06.
4. **Scale hierarchy:** alley compresses vertically; courtyard opens; passage narrows again into chamber mystery.

## 3. Building vocabulary (specify for implementation)

### 3.1 Massing
- **Base heights:** align with `BUILDING_MIN_HEIGHT`/`MAX_HEIGHT` (5–12 in CONFIG) but **vary story breaks visually** (horizontal band lines suggested). [Evidence of params]
- **Sabats/overhangs [Proposed]:** suggest by extending an upper slab quad slightly over street in select buildings (authentic in some medinas) — new geometry, must be depth-sorted correctly. Start with 1–2 per alley block as accents.
- **Depth/width variation:** keep `buildingTemplates` but bias toward **narrow footprints** in alleys; courtyards allow slightly wider volumes.

### 3.2 Openings
- **Doors:** Prefer **segmental/pointed or horseshoe-inspired** arch silhouettes drawn as stroke arcs over a dark panel (current is a flat colored quad labeled studded blue — upgrade visually while keeping color family near `#163244`/indigo-blue woods) [Evidence of current color; Proposed upgrade].
- **Windows:** recessed; add **wrought-iron grille** as a thin line grid or curved motif overlay (Canvas strokes) for key windows; keep most as simple dark/lit panes for performance, **hero windows** near interactables get grille detail.
- **Balconies:** existing `decoration type 'balcony'` renders slab + rail quads [Evidence]. Enrich with **bracket hints** (short vertical strokes) and occasional **hanging lantern hook** silhouette.

### 3.3 Materials (visual)
| Material | Role | Current proxy | Target treatment [Proposed] |
|---------|------|---------------|-----------------------------|
| Limewashed plaster | Dominant walls | `PLASTER_DARK/LIGHT`, `lerpColor` blends | Base fill + 2–3 low-opacity noise passes (cached offscreen tile) + edge grime at ground band |
| Aged limestone | Accent bases, steps | Often same as plaster tones | Slightly cooler/warm shifts, harder edges |
| Painted/studded wood (doors) | Entry points | `#163244` door quad | Add vertical “plank” lines + metal stud dots (small circles) |
| Wrought iron | Grilles, brackets, lamp arms | Implied | Thin dark strokes `#2a2520`–`#1a1a1a` with occasional spec tick in warm light |
| Glazed ceramic (zellij-inspired) | Friezes, fountain trim | Turquoise frieze `#2fb8b0` exists [Evidence] | Expand to small tile bands: repeat simple geometric motifs (stars/crosses) as drawn patterns, not photos |
| Water | Channels, basin | `WATER_DARK`, `WATER_REFLECT` | Dark base + animated ripple strokes (exists) + faint specular streaks aligned to light sources |

### 3.4 Courtyards and water
- Central basin in `generateForgottenCourtyard` uses polygon fill [Evidence]. **Propose:** add a **rim** (lighter edge quad), subtle **tile border band**, and ensure reflections are implied by low-opacity lighter shapes near `WATER_REFLECT` during calm frames (performance-aware).
- Add **drain/runoff** visual hints near channel entries (cracks/edge darkening) [Proposed].

### 3.5 Rooftops and skyline [Proposed]
- Current roof quads exist when camera above height in some cases? Check `buildBuildingPolys`: roof drawn if `Camera.eye.y > CONFIG.GROUND_Y + h` (true branch adds roof quad) [Evidence]. Enhance with **parapet lines** and **chimney/antenna silhouettes** (very sparse) in the distant sky silhouette pass (background) to sell density without 3D roofs.

## 4. Color tie-in (reference)
Use section 04 HEX tables. **Rule:** plaster is never pure white; always tinted toward `PLASTER_LIGHT`/warm gray under night lighting with warm lamp interaction.

## 5. What to avoid (hard)
- Symmetrical “movie set” facades repeated without variation seed influence beyond current RNG.
- Bright saturated tourist-poster blues on large wall areas (turquoise only as accent: frieze, water glow, select tiles).
- Neon outlines or sci-fi glow on architecture except through gameplay light (worm/lights) — architecture itself should feel materially lit.

## 6. Implementation notes (Canvas 2D)
- Prefer **baking** complex repeated patterns (tile bands, grille templates) into offscreen canvases generated once per session/seed variant.
- Draw order: keep existing painter’s algorithm; add detail passes in the same depth bucket carefully (test z-fighting).
- For “grilles,” use `ctx.strokeStyle` with low alpha and avoid thousands of paths per frame — use prebuilt sprites/paths cached.

## 7. Acceptance cues (for zone redesign reviews) [Proposed]
- A screenshot with diagnostics off reads as “North African old city at night” in mood, not “low-poly game level.”
- At least three distinct door/window treatments visible across the three zones.
- Water areas show material difference from stone (darker, reflective hints) without heavy shaders.
