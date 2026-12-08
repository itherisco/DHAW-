# 06 — Environment and Zone Redesign Specifications

## 1. Evidence (current zones)
- `World.generateSleepingAlley()`: alley base + street polys, courtyard stub area, 5+5 side buildings along street, two flanking entrance buildings toward courtyard, water channel, 4 static lights. [Evidence: `index.html`]
- `World.generateForgottenCourtyard()`: courtyard main poly, basin poly, 4 surrounding buildings, passage entrance marker poly, 3 passage buildings, 3 lights. [Evidence]
- `World.generateHiddenPassage()`: passage corridor poly, chamber poly, 4 passage walls, 2 chamber walls, 7 dormant `World.lights` entries for chamber glyph area (dormant flag) and `PassageGlyphs` objects registered separately. [Evidence]
- Collision: `World.resolveCollision` pushes out of building AABBs, special handling near `PassageGate` and hidden chamber open area. [Evidence]
- Decorative balconies added probabilistically in `addBuilding`. Murals, Lanterns, PassageGate, DawnAltar are separate registered objects/systems positioned in world space (referenced in code: `WallMurals` list/init mentions coordinates like `x:-3.44,...` in earlier reads) [Evidence].

## 2. Zone A — Sleeping Alley (redesign spec) [Proposed]
### Goals
- Teach **FLOW → GATHER → PULSE** safely (open sightlines, one clear “first whisper” object).
- Establish **Tunis Medina** silhouette: narrow street, tall side walls, occasional overhang suggestion.

### Spatial tweaks (parameters, not code now)
- Keep `STREET_WIDTH = 6` as baseline; consider **slight narrowing** near mid-alley for compression beats (test collision/worm feel).
- Add **2–3 authored “vignette” spots** (bench stone, broken pot, stray cat silhouette as decoration only) to reward slow looking — no gameplay required.
- Ensure at least one **Mural** is visible early and another teaches “hold gather near resonance” implicitly via placement.

### Lighting
- 4 lamps baseline — propose **warmer color temperature ramp** toward courtyard entrance (still within palette). Add **one flickering** lamp only (performance + mood), tied to a night mood variant later.

### Acceptance
- New player can identify worm, street, and first interactive object within 5 seconds in playtest (qualitative).
- No hard collision traps; camera never clips through walls in normal play (existing reports noted some collision gaps historically — verify) [Verified (report) context].

## 3. Zone B — Forgotten Courtyard (redesign spec) [Proposed]
### Goals
- **Emotional peak of mid-game:** open sky feeling, water basin as mirror and mechanic hub.
- Make **Dawn Altar** discovery feel voluntary and meaningful (not hidden behind invisible walls except narrative gates).

### Layout
- Emphasize basin center: widen visual rim, add **tile band** accent (section 04). Ensure `WaterChannel`/basin ripples are visible from approach paths.
- Place **Balcony Lanterns** so moth-herding path is readable (sightlines from street to balconies).
- Keep passage entrance legible: **architectural frame** (arch suggestion) not just ground color change.

### Lighting
- 3 courtyard lights baseline — propose **one pulsing gently** when certain blooms/lights are active (driven by game state, capped updates).
- Night moods: Misty Alley less common feel here? Or allow all — document per-mood intent (Firefly Tide could make basin special).

### Acceptance
- Player can articulate (informally) “the water responds” after first basin interaction.
- Dawn Altar unlock condition is discoverable via environmental cues (three wonders lit) before UI text appears (if any) — current has HUD/constellations in archive; in-world cues should lead [Evidence of systems].

## 4. Zone C — Hidden Passage + Chamber (redesign spec) [Proposed]
### Goals
- **Intimacy and revelation:** narrow, quieter, glyphs as the language.
- `PassageGate` remains a **soft narrative gate** (echo seal) — visual should read as “closed by resonance,” not “error wall.”

### Layout
- Corridor: tighter feel via darker side walls, fewer decorations. Add **recessed niches** (drawn quads) that could hint at lost objects (lore flavor, non-interactive initially).
- Chamber: 7 glyph positions fixed by `PassageGlyphs` init — propose **carved stone ring** artwork behind glyphs (static) to ground them.

### Lighting
- Dormant glyph lights in `World.lights` + `PassageGlyphs` rendering — unify: when dormant, very low warm; when activating, gold pulse matching glyph feedback.
- Reduce ambient fill in passage to increase worm glow contrast (respect quality tiers).

### Acceptance
- Passage entry feels like a threshold (audio sting optional in section 10, visual framing required).
- Glyph activation is unmistakably “the place is waking” within 2 activations.

## 5. Cross-zone transitions
- **Alley → Courtyard:** gradual widening, light temperature warms, water appears.
- **Courtyard → Passage:** narrowing, soundscape shift (section 10), color shifts to deeper indigo + gold accents only.

## 6. Non-goals for this redesign phase
- No new large zones beyond refining A/B/C.
- No procedural infinite generation; keep authored + seeded variation (`NewNightManager`) as now.

## 7. Risks
- Adding geometry increases draw calls and sort cost — profile after each addition.
- Over-detailing low-visibility areas wastes budget — detail budget higher near player path and interactables.
