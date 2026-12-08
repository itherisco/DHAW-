# 04 — Exact Color Palettes and Material Specifications

## 1. Evidence: current `CONFIG` colors (authoritative snapshot)
Source: `index.html` `CONFIG` object [Evidence].

### 1.1 Sky, base night
| Name | HEX | Role (current) |
|------|-----|----------------|
| NIGHT_SKY_TOP | `#0b112e` | Top gradient |
| NIGHT_SKY_BOTTOM | `#18224a` | Mid gradient |
| (background end) | `#121830` | Renderer gradient bottom stop (see `renderBackground`) |
| DEEP_INDIGO | `#0e1530` | Deep shadows / chamber accents |
| CHARCOAL | `#1e2538` | Street base in parts |
| MUTED_BLUE | `#2d3b5c` | Passage entrance tint example |

### 1.2 Plaster, brick, stone proxies
| Name | HEX | Role |
|------|-----|------|
| PLASTER_DARK | `#2a2520` | Dark plaster / worn |
| PLASTER_LIGHT | `#4a4038` | Light plaster |
| BRICK_DARK | `#3d2018` | Brick family dark |
| BRICK_MID | `#5d3020` | Brick family mid |
| BRICK_LIGHT | `#8a4a30` | Brick family light |

### 1.3 Warm / accent
| Name | HEX | Role |
|------|-----|------|
| WARM_AMBER | `#d4a848` | Lamps, accents |
| PALE_GOLD | `#f0e0a0` | Highlights, glyph-adjacent |
| TURQUOISE_ACCENT | `#2fb8b0` | Accent (frieze uses `#2fb8b0` string in code in some places; also CONFIG key) |

### 1.4 Water, windows, metals, flora, memory
| Name | HEX | Role |
|------|-----|------|
| WINDOW_DARK | `#0a0806` | Dark windows |
| WINDOW_LIT | `#ffd880` | Lit windows |
| WATER_DARK | `#0a1520` | Water surface base |
| WATER_REFLECT | `#1a3550` | Reflection tint |
| CAN_METAL | `#5a5a6a` | Metal can |
| CAN_METAL_LIGHT | `#7a7a8a` | Metal highlight |
| BELL_BRONZE | `#8a6a3a` | Bell |
| BELL_BRONZE_LIGHT | `#aa885a` | Bell highlight |
| SYMBOL_GLOW | `#fff3d6` | Symbol/memory warm glow |
| BLOOM_PETAL | `#ffd8a0` | Petals |
| BLOOM_CENTER | `#ffd880` | Bloom center |
| MOTH_WING | `#e8e0d0` | Moth wing |
| MOTH_BODY | `#c8c0b0` | Moth body |
| PLANT_LEAF | `#2d4a2d` | Leaves |
| PLANT_STEM | `#1a3a1a` | Stems |
| PLANT_VINE | `#3a5a3a` | Vines |
| MEMORY_TRACE | `#fff3d6` | Memory traces |
| PASSAGE_GLYPH | `#d4a848` | Glyphs |

### 1.5 Player palettes (`CONFIG.PALETTES`) [Evidence]
- `gold`: head `#f0e0a0`, mid `#d4a848`, tail `#2fb8b0`, glow `255,243,214`
- `jade`: head `#d8fff0`, mid `#2fb8b0`, tail `#3f76c8`, glow `185,255,232`
- `ember`: head `#ffe2c4`, mid `#e87f5a`, tail `#9c4b7e`, glow `255,198,160`
- `violet`: head `#f3e4ff`, mid `#9e7bff`, tail `#2fb8b0`, glow `220,196,255`

## 2. Semantic palette roles [Proposed]
Define usage rules so contributors don’t “eyeball” new colors:
- **Night base:** only from sky/indigo/charcoal/muted blue ramps for large fills.
- **Architecture mass:** plaster/brick families; **no pure black** for walls except deepest occlusion mixes.
- **Warm life:** amber/gold for firelight, awakened windows, glyph warmth (with alpha control).
- **Water truth:** dark teal/navy bases + turquoise only for ripples/highlights and select ceramic accents.
- **Threshold/sacred:** pale gold `#f0e0a0` and `SYMBOL_GLOW` family — reserve for reveal moments.
- **Worm identity:** palette system is the only place for player chroma shifts beyond white-warm glows.

## 3. Material specifications (how to paint each material in Canvas 2D) [Proposed]

### 3.1 Limewashed plaster
- Base: blend between `PLASTER_DARK`–`PLASTER_LIGHT` by patch (seeded RNG per wall segment in future refactor) or by vertical bands.
- Weathering: add horizontal/vertical translucent overlays using `rgba(0,0,0,0.08–0.18)` stains and `rgba(255,243,214,0.04–0.10)` sun-bleach patches (sparingly).
- Edge darkening: 1–2px darker stroke or polygon inset fill along ground contact and deep recesses.

### 3.2 Aged stone / brick accents
- Use `BRICK_*` only for **implied masonry** (lower courses, arches) not entire facades unless a specific zone calls for it.
- Mortar lines: not individually drawn at tiny scale; suggest via **slight value shifts** in bands every N pixels in a cached pattern.

### 3.3 Wrought iron
- Line color: `#1f1a18` to `#2a2520`; width 1–2 CSS px equivalent in screen space (scaled) — avoid hairlines that vanish on low DPI.
- Highlights: rare `rgba(255,216,128,0.35)` tick when near warm light.

### 3.4 Glazed ceramic (zellij-inspired accent)
- Primary accent: `TURQUOISE_ACCENT #2fb8b0` and `WATER_REFLECT #1a3550` mixes.
- Limit coverage: **< 15%** of any single facade visible area for “accent bands”; courtyards may have slightly more at basin rim.

### 3.5 Water
- Base: `WATER_DARK`.
- Movement: ripple strokes in `rgba(47,184,176,alpha)` and white-warm micro-highlights `rgba(255,243,214,alpha)` per existing ripple style [Evidence]. Strengthen **specular streaks** directionally toward dominant lamp/worm glow (approximate).

### 3.6 Wood (doors)
- Base: near `#163244` (current door) — propose range `#142a38`–`#1a3a4a` for variation; studs as `#6b5a3a`–`#8a6a3a` dots.

## 4. Night mood overlays (documented behavior) [Evidence + Proposed]
From `Renderer.renderLighting` and `NewNightManager.nightMood` usage noted in code reads:
- **Moonlit Clear:** baseline.
- **Misty Alley:** horizontal mist bands with bluish low alpha (observed in snippet). [Evidence]
- **Crescent Eclipse:** vignette/darkening bias toward indigo/teal tint region mentioned. [Evidence]
- **Firefly Tide:** warmer radial glow emphasis mentioned. [Evidence]

**Proposed formalization:** for each mood define (a) sky gradient multiplier, (b) fog alpha bands, (c) particle/emissive bias, (d) audio bed hook (section 10).

## 5. Accessibility and readability [Proposed]
- Maintain **minimum contrast** for interactive affordance glows vs background: worm/head glow should remain distinguishable from `NIGHT_SKY_BOTTOM` in all moods (test on device).
- Do not rely on color alone for critical state in HUD text where added later; pair with icons/shapes if any are introduced (currently minimal HUD text).

## 6. Implementation deliverables
- A single “palette constants” review table committed in docs (this file) and mirrored carefully if `CONFIG` is refactored (future work) — **no code change now**.
- For each new material pass, specify HEX + alpha + blend mode in the task ticket.
