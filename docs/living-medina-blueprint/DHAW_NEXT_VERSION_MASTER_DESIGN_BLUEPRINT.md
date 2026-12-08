# DHAW NEXT-VERSION MASTER DESIGN BLUEPRINT
## “Dhaw — The Living Medina” (Planning / Design Phase)

**Document role:** Comprehensive creative, gameplay, and technical blueprint for the next evolution. This is a **design-definition phase** deliverable. **No repository source/assets were modified** to produce this document beyond adding files under `docs/living-medina-blueprint/`.

**Baseline (evidence):** Workspace `/home/bss/Work/DHAW-`, git `main`, HEAD `62ee8ee`, clean tree at inspection. Primary runtime: `index.html` (single-file). Capacitor `com.dhaw.game`, Android 26–36 per `android/variables.gradle`/build files. Node tests: `node test-runner.js` → **93/93 passed** [Verified (this pass)].

---

## 1) Creative vision and design pillars

### 1.1 Vision statement [Proposed, aligned to repo intent]
**Dhaw — The Living Medina** is a nocturnal, touch-native meditation on attention: the player becomes a small **living light** (the Worm) moving through a **Tunisian Medina reimagined as a responsive, poetic machine of memory and care**. The city is not a level to clear; it is a **neighboring world that notices**. Progress is measured in **what awakens, what reveals itself, what is remembered in the air**—and in the quiet satisfaction of discovering chains of cause that feel earned, not scripted.

### 1.2 Core emotional promises [Proposed]
- **Mysterious calm:** darkness is dense but not hostile; discovery is gentle.
- **Tactile curiosity:** every interaction should answer “what if I try this here?” with legible but not obvious feedback.
- **Place over quest:** the Medina’s architecture and materials carry meaning; you learn by looking and listening.
- **Personal artifact:** each night leaves a **Night Artwork** (and a saved trace) that feels like a small relic of that walk.

### 1.3 Design pillars [Proposed / grounded]
1. **Authentic place, distilled fiction** [Proposed]: Inspire the historic **Medina of Tunis** (UNESCO context referenced in `DHAW_MEDINA_VISUAL_DIRECTION.md`) while allowing mythic glow; **never** generic “Arabian Nights” clichés (no desert dunes as default, no cartoon domes pasted on) — enforced by an art/style gate.
2. **Light as language** [Proposed]: Illumination states communicate readiness, resonance, memory, and endings; the Worm is both agent and meter (`lightReserve`, gather/pulse economy implied by current mechanics).
3. **Causal, legible resonance** [Evidence]: `Resonance` graph with cooldowns/depth limits and explicit registrations (`index.html` around Resonance + object registrations) is the backbone; extend **discoverability** (audio/visual cues) before adding more nodes.
4. **One surface, many depths** [Evidence]: Single `index.html` architecture plus Capacitor Android is the delivery constraint; depth comes from **systemic interactions, variation (`NewNightManager`), and authored micro-places**, not from a new engine stack.
5. **Preserve and deepen** [Evidence]: Existing `FLOW/GATHER/PULSE`, three zones (Sleeping Alley → Forgotten Courtyard → Hidden Passage contextually present in `World.generate*`), objects (Can, Window, Bell, Symbol, WaterChannel, Moths, Blooms, WallPlants, Memory, PassageGlyphs, Sparks, DustMotes, Murals, Lanterns, PassageGate, DawnAltar per `index.html` search hits) are **foundations**. The next version **reframes and enriches** them, does not replace them wholesale without parity proof.

### 1.4 Anti-pillars (explicit non-goals) [Proposed]
- No XP bars, kill-count missions, timed failure loops, or intrusive quest popups as the core loop.
- No reliance on photoreal PBR pipelines; visual richness must come from **layered 2D/Canvas techniques**, palette discipline, and authored detail within Canvas 2D limits.
- No mandatory network services for core play (offline-first alignment with current APK posture noted in reports).

---

## 2) Complete artistic direction and visual identity (summary)

**Full detail:** `sections/02-artistic-direction-visual-identity.md`, `04-color-palettes-and-materials.md`, `05-texture-lighting-atmosphere.md`.

- **Mood:** “Midnight in stone and limewash”—deep indigo/charcoal night field, **warm amber/ochre** as human/warmth accents, **turquoise/teal** as water and certain glaze/ceramic notes, **pale gold** for sacred/threshold glow (`CONFIG` palettes and object colors in `index.html`). Current sky/background uses `NIGHT_SKY_TOP/BOTTOM` and starfield in `Renderer.renderBackground` [Evidence].
- **Visual grammar:** **Silhouette first**, then **recessed depth** (windows/doorways implied by quad placement and color shifts), then **micro-imperfections** suggested by noise/overdraw patterns (to be specified), never flat poster fills as the final goal.
- **Medina fidelity direction:** Ground in **Tunis Medina** cues (whitewashed/lime textures in words, narrow streets, sabat-like overhangs implied by building stacking/variation already partially present via `buildingTemplates`, balconies/decorations) while the game remains a **stylized night fable** [Evidence of intent in `DHAW_MEDINA_VISUAL_DIRECTION.md`; Evidence of partial implementation in `World` + Renderer building passes].

---

## 3) Tunisian architectural reference and design specification (summary)

**Full detail:** `sections/03-tunisian-medina-architecture-spec.md`.

Key anchors to encode into art rules and, where feasible, procedural params [Proposed + Evidence gaps noted]:
- **Masonry/skin:** Limewashed plaster (off-whites to warm stone), weathering bands, occasional **ceramic tile** accents (zellij-inspired **patterns** suggested conceptually, not literal museum replication required) — current code uses flat fills + `lerpColor` between brick/plaster families in places (`World.addBuilding`, `lerpColor`) [Evidence]. Target: **layered noise + edge darkening + irregular patch tones** in Canvas 2D.
- **Openings:** Horseshoe/arched door suggestions exist in comments/logic in places (search results mention “horseshoe-arched doorway”) [Evidence]. Windows are currently recessed quads with proximity warmth — expand vocabulary: **grilles (mashrabiya-adjacent silhouettes)** as shapes, not heavy 3D modeling.
- **Streets/courtyard/passage:** Three zones exist (`generateSleepingAlley`, `generateForgottenCourtyard`, `generateHiddenPassage`) with approximate dimensions in `CONFIG` (`STREET_WIDTH`, `COURTYARD_*`, `PASSAGE_*`, `HIDDEN_CHAMBER_Z`) [Evidence]. Need stronger **chokepoints, steps implied, drainage channels**, and **rooftop hints** in background/skyline treatment.

---

## 4) Exact color palettes and material specifications (summary)

**Full detail:** `sections/04-color-palettes-and-materials.md`. This section must ship with **HEX tables** (authoritative in the section file); below is the current baseline snapshot from code for traceability [Evidence].

### 4.1 Current runtime palette snapshot (`CONFIG` excerpts)
- Sky/background: `NIGHT_SKY_TOP #0b112e`, `NIGHT_SKY_BOTTOM #18224a` [Evidence].
- Neutrals/structure: `DEEP_INDIGO #0e1530`, `CHARCOAL #1e2538`, `MUTED_BLUE #2d3b5c`, `PLASTER_DARK #2a2520`, `PLASTER_LIGHT #4a4038`, `BRICK_DARK #3d2018`, `BRICK_MID #5d3020`, `BRICK_LIGHT #8a4a30` [Evidence].
- Warm accents: `WARM_AMBER #d4a848`, `PALE_GOLD #f0e0a0` [Evidence].
- Accents: `TURQUOISE_ACCENT #2fb8b0` [Evidence].
- Objects: `WINDOW_DARK #0a0806`, `WINDOW_LIT #ffd880`, `WATER_DARK #0a1520`, `WATER_REFLECT #1a3550`, metals/bronze/glyph/memory colors as listed in `CONFIG` [Evidence].

### 4.2 Player/worm palettes (`CONFIG.PALETTES`)
`gold`, `jade`, `ember`, `violet` with `head/mid/tail/glow` strings [Evidence]. `MetaProgress` unlocks/selects palettes [Evidence].

**Gap (to close in section 04):** Define **semantic roles** (e.g. “forbidden darkness”, “safe warm pool”, “threshold gold”, “water truth teal”) and **night-mood overlays** (Misty Alley / Firefly Tide / Crescent Eclipse already branch in `Renderer.renderLighting` conceptually per search — verify and document exact behavior) [Evidence of branches mentioned in earlier reads; confirm in full render paths].

---

## 5) Texture, lighting, shadow, and atmospheric design systems (summary)

**Full detail:** `sections/05-texture-lighting-atmosphere.md`.

- **Current techniques [Evidence]:** Layered gradients in background and lighting passes (`Renderer.renderBackground`, `renderLighting`), additive glow compositing (`globalCompositeOperation 'lighter'` in several places), ground/building quads filled with flat/lerped colors, starfield dots, mood overlays (mist bands, vignette-like fills in some moods) as seen in snippets. No image-texture atlas in the inspected `index.html`/`www` pipeline shown beyond code-generated drawing.
- **Target (Canvas 2D–realistic) [Proposed]:** 
  - **Procedural surface noise:** precomputed noise canvases tiled with low-frequency offsets per building/zone to suggest plaster grain and stone wear (avoid per-frame expensive math).
  - **Edge darkening:** subtle dark strokes/gradients along occluder edges in screen or in projected space approximations.
  - **Contact shadows:** soft ellipses under key props (already used for MetalCan) extended to doors, planters, can bases.
  - **Light layers:** (1) ambient sky gradient + moon/sky term (2) static warm/cool fixtures (`World.lights`) (3) dynamic worm + resonance ripples/glows (4) memory traces as faint decals — matches `DHAW_WORLD_AND_LIGHTING_DESIGN.md` intent [Evidence in doc]. Improve **specular hints** on “glazed ceramic” conceptually via small highlight strokes when lit (no true spec map) [Proposed].
- **Performance guardrails [Evidence]:** `DHAW_PERFORMANCE_REPORT.md`, auto-quality tiers in `Engine.applyQualityTier`, DPR cap `CONFIG.DPR_CAP` (seen in config context). Any new full-screen post passes must be budgeted; prefer **offscreen caches** and reduced frequency for heavy effects.

---

## 6) Environment and zone redesign specifications (summary)

**Full detail:** `sections/06-environment-zone-redesign.md`.

- **Zone A — Sleeping Alley [Evidence]:** `generateSleepingAlley` — street width `STREET_WIDTH` (6), left/right building rows, flanking courtyard entrance buildings, water channel along z range, fixed lamps. **Redesign goals [Proposed]:** stronger **vertical compression** feel (overhang illusions), more **door/window archetypes**, readable **flow paths**, Murals/Lanterns placement that teaches resonance without text.
- **Zone B — Forgotten Courtyard [Evidence]:** basin, surrounding buildings, passage entrance at `PASSAGE_Z_START` area. **Goals [Proposed]:** centerpiece basin as **audio-visual heart** (ripples + reflections approximation), clear “three wonders” clustering affordances that align with DawnAltar unlock narrative (`DiscoveryManager`/DawnAltar logic referenced in code reads).
- **Zone C — Hidden Passage + Chamber [Evidence]:** narrow passage, chamber at `HIDDEN_CHAMBER_Z`, dormant glyphs. **Goals [Proposed]:** tension via light falloff, glyph choreography tied to `PassageGate`/`PassageGlyphs`, reveal that feels architectural (carved niches) not floating HUD icons.
- **Inter-zone continuity [Proposed]:** consistent material language, gradual light temperature shift (alley cooler shadows, courtyard warmer pockets, passage deeper indigo + gold glyphs).

---

## 7) Worm, controls, interaction, and gameplay improvements (summary)

**Full detail:** `sections/07-worm-controls-interaction-gameplay.md`.

- **Current model [Evidence]:** `Worm` states FLOW/GATHER/PULSE, `GATHER_SPEED`, `GATHER_DELAY`, `GATHER_FILL_TIME`, `MIN_PULSE_ENERGY`, `PULSE_RADIUS/DURATION`, `lightReserve`, combo/echo hooks, path history sampling for `NightArtwork`, proximity hum/gather audio cues, secret spiral timing (5s hold) — see `Worm` object in `index.html`. Input via pointer events with world mapping through `Camera.screenToGround` in `Input` flow context.
- **Feel risks [Inferred from docs/reports]:** “shallow” gameplay cited in master prompt context and in design docs like `DHAW_LIVING_WORLD_GAME_LOOP.md` / `DHAW_LIVING_WORLD_DESIGN.md` (present in repo) — **must be read alongside code**; improvements should target **decision moments** (when to gather, where to aim pulse, how to chain) not button count.
- **Proposed directions [Proposed]:**
  - Make **reserve** meaningful: visual + audio telegraph risk/reward (already partially there) with clearer failure-soft states (dim but recoverable).
  - **Pulse “shape” literacy:** stronger ring readability, optional subtle afterglow that hints at resonance radius bands.
  - **Object personalities** as taught micro-lessons (Metal Can = patience/strength hints, Window = shy rhythm, Bell = immediate, Symbol = threshold) — align with existing behaviors in code; document and tune, don’t silently change numbers without playtest notes.
  - **Avoid** virtual joystick clutter; preserve one-finger flow. Consider optional **assistive aim preview** only if playtests show ambiguity (feature-flagged mentally; implement later).

---

## 8) Living-world simulation and environmental interaction architecture (summary)

**Full detail:** `sections/08-living-world-and-resonance-architecture.md`.

- **Current [Evidence]:** `Resonance` graph (register/emit/process, cooldowns, max depth/simultaneous as in CONFIG/constants around Resonance), `Objects` registry, `EnvironmentalMemory` entries/decay/queries, `DiscoveryManager` categorizes events into awakening/unraveling/celebration with spam windows and thresholds, `EndingManager` phases, `NewNightManager` seed/variation hooks, Dawn/PassageGate/Murals/Lanterns systems present. `DHAW_LIVING_WORLD_DESIGN.md` and `DHAW_WORLD_AND_LIGHTING_DESIGN.md` describe intended causal flow (examples: Worm pulse → murals/lanterns → can → bell → window → symbol/passage → altar) [Evidence in docs].
- **Target model [Proposed]:** a **stated, documented propagation model** (sources, carriers, sinks) with **per-object “mood”/readiness meters** exposed indirectly (light, sound, motion). Add **environmental memory visualization** sparingly (faint traces) so players infer persistence.
- **Risks [Evidence]:** Known limitations note missing building collision in some contexts historically; resonance complexity can feel opaque — prioritize **feedback clarity** over new edges.

---

## 9) Exploration, discovery, progression, and replayability (summary)

**Full detail:** `sections/09-exploration-progression-replayability.md`.

- **Current [Evidence]:** Three spatial zones in world gen; `PassageGate` gating logic tied to resonant objects count/progress in code paths mentioned earlier; `DawnAltar` voluntary ending trigger; `DiscoveryManager` profile + endings; `SaveManager`/`ShareManager`/`NightArtwork`; `NewNightManager` variation (moths/blooms/plants/decorations per `CONFIG.NEW_NIGHT_*`); `MetaProgress` palettes/secrets and bonus segments/pulse scale noted in `index.html` tail reads earlier. `DHAW_STAGE_4_*` and `DHAW_AUTONOMOUS_DEVELOPMENT_REPORT.md` describe feature set claims [Verified (report) context — treat numbers as historical unless re-tested].
- **Proposed [Proposed]:** Make **zone-to-zone affordances** clearer (light breadcrumbs that are ambient, not arrows). Expand **“small mysteries”** (discoverable vignettes) before expanding map size. Ensure **New Night** variation is perceptible but not disorienting (document seed → effect mapping).
- **Replayability lever [Proposed]:** Curate **night moods** + palette/unlock reveals as gentle long-tail goals, not grind.

---

## 10) Audio and emotional experience specification (summary)

**Full detail:** `sections/10-audio-and-emotional-experience.md`.

- **Current [Evidence]:** Web Audio API usage (`AudioContext`/`webkitAudioContext` mocks in tests, `Audio` object init/resume/mute, harmonic chords, ending music, dawn pad referenced in code snippets earlier). `DHAW_LIVING_WORLD_DESIGN.md` mentions audio direction in parts of repo docs [Evidence].
- **Proposed [Proposed]:** **Layered ambience beds** per zone/mood (procedural or short synthesized layers) with **ducking** under UI silence goals; **resonance sonification** (pitch families per object class) so chains are audible; **strict mute** and battery-conscious scheduling; all sounds must remain coherent on low-end WebView (avoid excessive simultaneous nodes — relate to `MAX_AUDIO_VOICES` in CONFIG if present).

---

## 11) Technical feasibility and performance assessment (summary)

**Full detail:** `sections/11-technical-feasibility-and-performance.md`.

- **Hard constraints [Evidence]:** Single HTML file growth risk, Canvas 2D only (no WebGL requirement stated), DPR cap, auto-quality tiers, mobile performance targets in `DHAW_PERFORMANCE_REPORT.md`, known limits in `DHAW_ENGINE_KNOWN_LIMITATIONS.md` (collision gaps historically noted, emulator fragility noted in reports).
- **Feasible now (Canvas 2D) [Proposed]:** Offscreen noise/texture caches, batched draw ordering improvements, more sophisticated gradients and alpha compositing for “materials,” sprite-like pre-rendered accents, enhanced lighting passes with controlled frequency.
- **Risky / defer [Proposed]:** Real dynamic soft shadows at scale, complex path-based vector art baked every frame, large uncompressed image atlases without a build step strategy (repo currently copies `index.html` to `www` via Node script).
- **Must-do before big art passes:** profiling on target Android WebView, document frame-time budgets per feature.

---

## 12) Existing-system strengths, weaknesses, and improvement opportunities (summary)

**Full detail:** `sections/12-existing-strengths-weaknesses-opportunities.md`.

- **Strengths [Evidence]:** Cohesive core loop scaffold (worm + gather + pulse), resonance graph architecture, multi-zone world data model, rich feature surface (endings, artwork, save/share, new night, meta) backed by passing Node harness tests (93/93) in this pass. Strong documentation corpus in repo.
- **Weaknesses [Evidence/Report]:** Visual “flat/artificial” feel called out in master prompt and echoed in some docs; collision/interaction polish gaps noted historically; monolithic file hurts maintainability; emulator/device verification burden noted in reports.
- **Opportunities [Proposed]:** Treat `DHAW_MEDINA_VISUAL_DIRECTION.md` as a **living spec** and enforce it in reviews; introduce a **visual QA checklist** tied to screenshots on reference devices; prioritize **feedback legibility** in resonance before adding new mechanics.

---

## 13) Visual and gameplay reference boards using available project assets and documented external references (summary)

**Full detail:** `sections/13-reference-boards-and-evidence.md`.

- **In-repo assets/evidence [Evidence]:** PNGs at repo root and `test-evidence/*` (e.g. `after_pulse.png`, `complete_game.png`, stage folders), markdown reports with described screenshots. Use these as **“as-built” references**.
- **External references (to be curated by team) [Proposed]:** Historic **Medina of Tunis** photography (UNESCO context), Tunisian plaster/door/window/grille details, zellij tile motifs (stylized), nighttime alley photography for light falloff — **document sources and licenses** before shipping derived art guidelines publicly; this blueprint lists **categories**, not a downloaded image dump.

---

## 14) Prioritized development roadmap with implementation phases and acceptance criteria (summary)

**Full detail:** `sections/14-roadmap-and-acceptance-criteria.md`.

Phases (high level, all **post-design**, gated):
- **P0 — Lock baseline & measurement:** tag bundle already conceptually noted in prior investigation; establish perf + screenshot baseline on target device.
- **P1 — Visual language implementation:** palette/material system codified, procedural surface passes, lighting layer refinement (Canvas 2D).
- **P2 — Gameplay clarity & living-world feedback:** resonance readability, object teach moments, memory visualization.
- **P3 — Zone depth & replay:** Murals/Lanterns/Gate/Altar narrative clarity, New Night perceptual tuning, Night Artwork polish.
- **P4 — Audio cohesion & polish:** ambient beds, sonification, mix.
- **P5 — Release hardening:** device matrix, save/share/native checks, regression on `test-runner` + manual suites.

Each phase must include **acceptance criteria** (visual, interaction, performance, stability) in section 14.

---

## Cross-cutting constraints (restated)

- **Do not modify** `index.html`, `www/`, `android/` runtime code, or existing shipped assets as part of this design deliverable except through future approved implementation workstreams.
- **Distinguish** [Evidence] / [Verified] / [Proposed] / [Speculative] in all detailed sections (applied throughout this blueprint and its children).
