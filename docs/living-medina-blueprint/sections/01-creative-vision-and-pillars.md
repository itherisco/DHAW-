# 01 — Creative Vision and Design Pillars

## 1. Evidence summary (what exists today)
- **Title/identity in code:** `CONFIG.TITLE = "Dhaw — The Sleeping City"`, `VERSION` strings appear in UI/diagnostics (e.g. `0.4.1-complete` in `index.html` head config area) [Evidence: `index.html` CONFIG].
- **Core loop present:** `Worm` implements `FLOW`, `GATHER`, `PULSE` with tunables (`GATHER_DELAY`, `GATHER_FILL_TIME`, `MIN_PULSE_ENERGY`, `PULSE_RADIUS/DURATION`) and path history sampling for artwork [Evidence: `Worm` in `index.html`].
- **World framing:** three zones generated in `World.init()` → `generateSleepingAlley`, `generateForgottenCourtyard`, `generateHiddenPassage` with coordinates in `CONFIG` (`STREET_WIDTH`, `COURTYARD_*`, `PASSAGE_*`, `HIDDEN_CHAMBER_Z`) [Evidence: `World` in `index.html`].
- **Living systems present:** Moths, Night Blooms, Wall Plants, Environmental Memory, Passage Glyphs, Sparks, Dust Motes, Murals, Balcony Lanterns, Passage Gate, Dawn Altar, plus Stage 4 Discovery/Ending/NightArtwork/Save/Share/NewNight/MetaProgress [Evidence: object registrations and managers in `index.html`].
- **Tone hints in docs:** `DHAW_MEDINA_VISUAL_DIRECTION.md` states intent to move away from generic “Arabian Nights” tropes toward an evocative interpretation of the historic Medina of Tunis (UNESCO context mentioned) and describes plaster, sabats/alleys mood, doors/windows/grilles, courtyards/basins [Evidence: `DHAW_MEDINA_VISUAL_DIRECTION.md`].
- **Gameplay critique context:** `DHAW_LIVING_WORLD_GAME_LOOP.md` / `DHAW_LIVING_WORLD_DESIGN.md` exist in repo (referenced by project direction) and master prompt states current gameplay may feel shallow — this section treats that as a **design risk to address**, not as a measured user study in this pass [Proposed framing].

## 2. Vision: “Dhaw — The Living Medina” [Proposed]
The player guides a **Luminous Thread** (Worm) through a night Medina that behaves like a **patient organism**: walls remember light, water carries ripples, plants and creatures respond to attention, and thresholds open only when the city has been “listened to” through correct sequences of care. The experience is **exploration as reading traces**—not a checklist. Endings are **interpretations of how you moved through the night**, not rewards for grinding.

### Emotional targets
- **Wonder without spectacle overload:** restraint in VFX density; clarity in cause→effect.
- **Belonging in stone:** spaces feel handmade and lived-in, not procedural wallpaper.
- **Gentle mystery:** unanswered questions persist; the game should not over-explain via UI.

## 3. Design pillars (detailed)

### P1 — Place-first authenticity (stylized)
- **Do:** Use Tunis Medina–informed proportions, materials language, and spatial rhythms (narrow entries, layered facades, courtyard hush, water presence).
- **Do not:** Use camels-in-desert stock imagery logic, neon fantasy domes, or repeated “asset stamps” with no wear logic.
- **Gate [Proposed]:** Any new zone art pass must answer: “Could a traveler recognize this as inspired by a North African medina at night?” in mood review (subjective but documented).

### P2 — Light is mechanics and metaphor
- **Evidence:** Worm has `lightReserve`, gather builds energy, pulse emits resonance (`Worm`, `Resonance` usage). Night moods alter lighting overlays in `Renderer.renderLighting` (mist/vignette/firefly passes mentioned in code read) [Evidence].
- **Proposed:** Standardize a **“light grammar”** table (dim = unknown, warm pool = safe/interactive hint, gold threshold = revelation, turquoise water = memory/ripple truth).

### P3 — Resonance as legible causality
- **Evidence:** `Resonance.register` chains (worm→objects, object→object conditions by strength/state) and `DiscoveryManager` records categories [Evidence].
- **Proposed:** Every new resonant link ships with **at least one non-text feedback channel**: distinct sound motif + visual pulse language + optional particle accent (budgeted).

### P4 — Single-file reality, systemic depth
- **Evidence:** Entire game in `index.html`; Android wraps via Capacitor; tests mock DOM in Node for logic [Evidence].
- **Proposed:** Prefer **data-driven tables** inside the same file (structured objects) over new build tooling in next version unless a clear payoff is demonstrated.

### P5 — Preserve foundations
- **Evidence:** `CURRENT_TASKS.md` shows P1–P7 style completion markers in repo history context [Evidence: `CURRENT_TASKS.md`]. Stage reports describe incremental delivery [Evidence: `DHAW_STAGE_*` docs].
- **Proposed:** Any redesign of a zone must keep **interaction IDs and resonance semantics** stable unless a migration plan is written (affects saves/discovery history concepts).

## 4. Experience principles (player-facing)
- **Touch as invitation:** gestures map to “move attention / gather calm / release insight” (metaphor), implemented as FLOW/GATHER/PULSE [Evidence].
- **Silence is content:** ambient beds should breathe; avoid constant SFX spam (ties to `MAX_AUDIO_VOICES` concern in performance docs) [Evidence: `DHAW_PERFORMANCE_REPORT.md` mentions audio voices].
- **No punitive failure:** soft recovery via lightReserve/recharge zones implied by code behavior descriptions in reports — confirm in playtests [Verified (report) partial; needs device recheck].

## 5. Open questions (to resolve in design sprints) [Speculative]
- Should the Worm gain **subtle directional intent** visuals (not a UI arrow) to reduce “where do I go?” without breaking mystery?
- Should **Endings** be reframed as “chapters of the same city” across nights rather than terminal states? (Impacts `EndingManager`/`NewNightManager` flow — current flow described in Stage 4 reports [Evidence].)

## 6. Definition of done (for this pillar set)
- A team member can explain the vision in one paragraph without mentioning “levels” or “missions”.
- Every proposed feature in later sections traces to at least one pillar.
