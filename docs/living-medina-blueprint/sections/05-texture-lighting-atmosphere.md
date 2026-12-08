# 05 — Texture, Lighting, Shadow, and Atmospheric Design Systems

## 1. Evidence (current systems)
- **Background:** gradient sky, radial horizon glow, seeded star dots (`renderBackground`). [Evidence]
- **World lighting pass:** worm-centered radial glow (uses `MetaProgress.getPalette().glow` RGB string), static `World.lights` radial gradients (additive `lighter`), plus night-mood overlays (mist bands, eclipse vignette, firefly tide radial). [Evidence: `Renderer.renderLighting`]
- **Object lighting cues:** MetalCan glow on proximity/pulse, windows lit color blend toward `WINDOW_LIT`, bell/symbol glow effects in their render paths (seen in earlier file reads). [Evidence]
- **Quality tiers:** `Engine.applyQualityTier` toggles moths/blooms/wall plants/dust by tier; performance report documents auto-quality sampling. [Evidence: `Engine`, `DHAW_PERFORMANCE_REPORT.md`]
- **Diagnostics:** optional overlay shows FPS, entities, profile [Evidence: `renderDiagnostics` gated by `CONFIG.ENABLE_DIAGNOSTICS` in practice].

## 2. Target layered lighting model [Proposed] (aligned with `DHAW_WORLD_AND_LIGHTING_DESIGN.md`)
1. **Ambient celestial + sky:** night gradient + very subtle moon direction implied by a single cool highlight band (not a drawn moon sprite required) — reinforces “sleeping city.”
2. **Architectural static lights:** `World.lights` entries as **warm pools** with falloff; intensity tied to zone (alley sparse, courtyard richer). Consider **flicker** only on select lamps (low frequency, seeded) with performance cap.
3. **Dynamic player light:** Worm glow radius/alpha modulated by `lightReserve` (exists) — make **reserve states** visually distinct: full = confident gold, mid = stable, low = cooler edge and reduced radius (teaches risk without text).
4. **Resonance transients:** short-lived rings/halos from pulses and object awakenings (extend existing pulse ring language) — **one primary ring + optional echo** to control overdraw.
5. **Memory/trace layer:** `EnvironmentalMemory`/memory trace visuals — keep faint (`MEMORY_TRACE` warm) so they read as “afterimage,” not new geometry.

## 3. Texture strategies (Canvas 2D, feasible)
### 3.1 Noise as data, not per-frame math
- Generate **offscreen tile canvases** (e.g. 128×128 or 256×256) once: Perlin/simplex approximation via summed sine patterns is cheap at init or use a small precomputed noise array baked in build step is **not** current repo practice — **propose runtime generation once** stored in memory.
- Use tiles for: plaster grain, pavement speckle, water micro-distortion hints (drawn as alpha overlays).

### 3.2 Plaster/weathering passes
- Apply tile at low alpha with `source-over`, sometimes `multiply` on a mid layer (test performance). Cache **composited wall textures** per building variant if buildings are static per night seed? `NewNightManager` applies variation — so either cache per-seed or use cheap overlays.

### 3.3 Shadow approximations
- **Contact shadows:** ellipses under props (MetalCan already does) — standardize helper.
- **Ambient occlusion hint:** darken bottom edges of wall quads and corners with semi-transparent polygons (baked into wall draw order).
- **Casted shadows:** **not recommended** as dynamic full shadows in Canvas 2D for many objects; use **fake local darkening** under overhangs/balconies as static painted shapes where authored.

### 3.4 Water surface
- Keep ripple system (exists). Add **horizontal specular bands** (thin rects with gradient alpha) that slowly drift, synced loosely to `Engine.time`, very low alpha — **optional quality tier gate** (disable on tier 2).

## 4. Atmospheric effects
- **Mist (Misty Alley):** already has horizontal bands — refine with **variable width and slower drift**; ensure it does not hide gameplay-critical silhouettes (test contrast).
- **Eclipse:** vignette + slight cool shift — propose a **center lift** (player area slightly brighter) to preserve playability.
- **Firefly Tide:** increase `DustMotes` visibility only in that mood (if not already) — tie to `ENABLE_DUST` and tier rules.
- **Dust motes (global optional):** keep sparse; never compete with worm glow.

## 5. Material-specific illumination rules [Proposed]
| Material | Under warm lamp | Under worm glow | Under turquoise water glow |
|---------|-----------------|-----------------|----------------------------|
| Plaster | Warm bounce, reduce blue cast | Cream-gold edge lift | Subtle teal rim only in reflections context |
| Ceramic accent | Stronger saturation of `#2fb8b0` | Mild mix | Harmonize (avoid neon) |
| Wrought iron | Spec tick optional | Silhouette emphasis | Rare teal catch |
| Water | Warm spec streaks rare | Gold ripple highlights | Turquoise dominant in ripples |

## 6. Performance budgeting [Proposed]
- **Target:** preserve 60 FPS feel on mid Android WebView (per `DHAW_PERFORMANCE_REPORT.md` goals). Any new full-canvas blur-like effect is forbidden; use **pre-blurred sprites** or low-res offscreen passes updated at 10–15 Hz max if needed.
- **Cap** simultaneous dynamic glow sources drawn with `lighter`: worm + up to N active object glows + pulse ring (tune N, e.g. 6).
- **Tier 1:** reduce noise overlay passes from 3 to 1 on walls; disable drifting water spec bands.
- **Tier 2:** disable atmospheric mist bands animation detail, keep static tint only.

## 7. Open technical spikes [Speculative]
- Evaluate **OffscreenCanvas** availability in target WebViews for noise baking off main thread (feature-detect; fallback to main-thread init once).
- Test whether **`ctx.filter`** (blur) is performant enough for a single soft shadow pass — likely poor on some Android WebViews; prefer pre-rendered blurred ellipses.

## 8. Acceptance criteria
- Screenshots (diagnostics off) show **clear depth layering**: sky → far buildings → mid → near props → worm → UI.
- In Misty Alley mood, worm and active interactables remain identifiable within 1 second by a new player (playtest heuristic).
- No sustained frame-time regression >20% on reference device vs baseline capture (document method).
