# 08 — Living World Simulation and Environmental Interaction Architecture

## 1. Evidence (current architecture)
- **Resonance:** `Resonance.register(sourceId, targets[], condition?)`, `emit`, queue processing with `depth`, `cooldown`, `MAX_RESONANCE_DEPTH`, `MAX_SIMULTANEOUS_EVENTS`, `RESONANCE_COOLDOWN` in CONFIG/constants area (values referenced in engine docs) [Evidence: `Resonance`, `DHAW_ENGINE_ARCHITECTURE.md` summary in repo].
- **Objects:** `Objects.register` builds `list` and sets `window[id] = obj`; lifecycle `init/update/render/onResonance` patterns [Evidence].
- **Environmental Memory:** `EnvironmentalMemory` records pulses/blooms/objects/discoveries, decays over time (`MEMORY_DURATION`, fade rules), queried via `getLightAt` in some systems [Evidence: `EnvironmentalMemory` implementation].
- **Discovery:** `DiscoveryManager` records awakening/unraveling/celebration with spam windows, weights, min evidence, ending selection rules [Evidence].
- **World actors:** Moths state machine (wandering/attracted/following/reacting), Night Blooms chain reactions, Wall Plants growth/sway/light response, WaterChannel ripples/drips, PassageGlyphs dormant/active, Murals/Lanterns/Gate/Altar logic as described in prior reports and code reads [Evidence: `index.html`, `DHAW_LIVING_WORLD_DESIGN.md`, `DHAW_AUTONOMOUS_DEVELOPMENT_REPORT.md`].
- **Variation:** `NewNightManager` seeds and varies moth/bloom/plant/decoration positions/growth within CONFIG ranges [Evidence].

## 2. Conceptual model [Proposed]
Model the city as three layers:
1. **Perceptual layer:** what emits signals (Worm pulses, object states, time/mood).
2. **Propagation layer:** `Resonance` graph + proximity checks (some objects also poll in `update`).
3. **Memory layer:** `EnvironmentalMemory` + persistent-ish night state (awakened flags on objects) + `DiscoveryManager` events feeding endings/artwork.

**Principle:** Prefer **explicit edges** in `Resonance.register` for causal chains; use **polling in update** for ambient fields (light at position) to avoid graph explosion. Document which is which per link.

## 3. Causal chains (current, to preserve/document) [Evidence-based summary]
From `DHAW_WORLD_AND_LIGHTING_DESIGN.md` and code registrations seen in earlier reads (non-exhaustive — verify full register list in `index.html`):
- Worm pulse → influences Can, Water, Moths, Blooms, Plants, Memory, Murals/Lanterns/Gate/Altar in various forms [Evidence in doc + registrations].
- MetalCan (awakened/strength conditions) → Bell etc., Bell → Window, Window → Symbol/PassageGlyphs paths implied [Evidence].
- Water ripples affect Can/Bell/Moths/Plants in described chains [Evidence].
- Blooms/Moths/Plants feed Celebration/Awakening discoveries via `DiscoveryManager` hooks in object code paths [Evidence from test harness expectations and reports].

**Action [Proposed]:** Generate a machine-readable or clearly tabular “resonance registry export” in docs by parsing `Resonance.register` calls during implementation review (documentation task).

## 4. Proposed enhancements (careful)
### 4.1 Readability first
- For each major link, add a **signature cue**: e.g. Bell ring = low chime + screen shake haptic already? check; add a **shared color flash** language (gold for awakening-adjacent, teal for water/memory) consistently.

### 4.2 Environmental Memory as storyteller
- Currently feeds artwork and `getLightAt` [Evidence]. **Propose:** very subtle “ghost” particles along high-memory paths (quality-gated) to reward exploration curiosity — **Speculative** until perf tested.

### 4.3 Adaptation (lightweight)
- **Propose:** within a single night, objects remember “how strongly” they were engaged (already some internal state) and `NewNightManager` varies starting conditions — make variation **legible** in first 30 seconds (e.g. one bloom already half-open) as a “different night” cue.

### 4.4 Surprise without chaos
- Allow **one** optional emergent chain per zone discovery (e.g. Moths + certain Bloom timing unlocks a hidden Spark cluster) — must be **deterministic given seed?** or guided; document randomness sources (`createRNG`, seeds) [Evidence: `createRNG`, `NewNightManager.seed`].

## 5. Data model recommendations [Proposed]
- Introduce a single `LIVING_WORLD_SPEC`-style table in code comments/docs mapping: `entityId → senses (proximity/pulse/memory) → emits (events) → visual/audio tokens`. This is documentation now; code refactor later.

## 6. Risks
- Adding more resonance edges increases debugging difficulty — require every new edge to have a log tag in dev mode and a test note.
- Polling-heavy `update` loops hurt perf — batch spatial queries.

## 7. Acceptance criteria
- A designer can trace any discovery event in `DiscoveryManager.events` back to a concrete game action within two hops using this document + code comments.
- No resonance chain exceeds configured depth/cooldown limits in normal play (observable via debug overlay when enabled).
