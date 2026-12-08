# Dhaw — CONFIG Configuration Guide

**File:** `index.html` — `CONFIG` object (lines ~62–360)

All tuning numbers live in the single `CONFIG` object at the top of `index.html`. This is the **single source of truth** for every tunable number in the game. No magic numbers should appear outside this block; every runtime value that can be tuned must originate from a `CONFIG` key.

---

## 1. How to Read This Guide

Each constant below lists:
- **Name** — the exact key used in code
- **Type** — expected JavaScript type
- **Default** — current value in `index.html`
- **Range** — recommended safe range
- **Purpose** — what it controls
- **Impact** — what changes when you tweak it

When tuning, change **one constant at a time**, rebuild (`npm run sync && npm run build` in `android/`), deploy to the emulator, and observe the effect before changing anything else.

---

## 2. Engine Core

| Key | Type | Default | Range | Purpose | Impact |
|-----|------|---------|-------|---------|--------|
| `TITLE` | string | `"Dhaw — The Sleeping City"` | any | Window title / app title | Browser tab text |
| `VERSION` | string | `"0.3.0-stage3"` | any | Build/version identifier | Displayed in debugging |
| `ENABLE_ENGINE` | boolean | `true` | true/false | Master kill-switch for engine | If false, engine does not run |
| `ENABLE_PARTICLES` | boolean | `true` | true/false | Toggles swarm particle system | If false, no swarm particles render |
| `ENABLE_MOTHS` | boolean | `true` | true/false | Toggles moth system | If false, no moths render |
| `ENABLE_NIGHT_BLOOMS` | boolean | `true` | true/false | Toggles night bloom system | If false, no blooms render |
| `ENABLE_WALL_PLANTS` | boolean | `true` | true/false | Toggles wall plant system | If false, no wall plants render |
| `ENABLE_DUST` | boolean | `true` | true/false | Toggles dust particle system | If false, no dust motes |
| `ENABLE_AUDIO` | boolean | `true` | true/false | Toggles audio system | If false, no sound plays |
| `ENABLE_DIAGNOSTICS` | boolean | `true` | true/false | Toggles debug overlay | If false, debug overlay disabled |
| `ENABLE_AUTO_QUALITY` | boolean | `true` | true/false | Enables auto-quality reduction | If false, quality never auto-reduces |
| `MAX_DT` | number | `1/30` (~0.033) | 0.016–0.1 | Maximum delta time per frame | Higher = slower but smoother on slow devices |
| `DPR_CAP` | number | `2` | 1–4 | Device pixel ratio cap | Higher = sharper but slower rendering |
| `TARGET_FPS` | number | `60` | 30–120 | Target frame rate | Affects animation timing |

---

## 3. Camera

| Key | Type | Default | Range | Purpose | Impact |
|-----|------|---------|-------|---------|--------|
| `CAMERA_FOV` | number | `60` | 30–120 | Field of view (degrees) | Higher = wider view, more distortion at edges |
| `CAMERA_NEAR` | number | `0.1` | 0.1–1 | Near clipping plane | Objects closer than this are not rendered |
| `CAMERA_FAR` | number | `200` | 50–500 | Far clipping plane | Objects farther than this are not rendered |
| `CAMERA_HEIGHT` | number | `2.5` | 1–10 | Camera height above ground | Higher = more top-down view |
| `CAMERA_DISTANCE` | number | `8` | 2–20 | Distance behind player | Higher = camera further back |
| `CAMERA_SMOOTH` | number | `8` | 1–30 | Camera follow smoothing | Higher = snappier camera follow |
| `CAMERA_LOOK_AHEAD` | number | `3` | 0–10 | Look-ahead distance | Higher = camera looks further ahead |

---

## 4. World Geometry

| Key | Type | Default | Range | Purpose | Impact |
|-----|------|---------|-------|---------|--------|
| `WORLD_SCALE` | number | `1` | 0.5–5 | World scale multiplier | Larger = bigger world |
| `GROUND_Y` | number | `0` | -5–5 | Ground Y level | Higher = ground higher up |
| `STREET_WIDTH` | number | `6` | 2–20 | Street width in world units | Wider = wider street |
| `BUILDING_DEPTH` | number | `12` | 4–40 | Building depth | Affects building depth |
| `BUILDING_MIN_HEIGHT` | number | `5` | 1–20 | Min building height | Lower = shorter buildings |
| `BUILDING_MAX_HEIGHT` | number | `12` | 3–30 | Max building height | Higher = taller buildings |
| `COURTYARD_DEPTH` | number | `8` | 2–40 | Courtyard depth | Affects courtyard size |
| `COURTYARD_WIDTH` | number | `20` | 4–40 | Courtyard width | Wider = wider courtyard |
| `COURTYARD_Z_START` | number | `25` | 0–100 | Courtyard start Z | Farther = courtyard starts further |
| `COURTYARD_Z_END` | number | `50` | 10–100 | Courtyard end Z | Further = larger courtyard |
| `PASSAGE_WIDTH` | number | `3` | 1–10 | Passage width | Narrower = tighter passage |
| `PASSAGE_Z_START` | number | `48` | 0–100 | Passage start Z | Further = passage starts further |
| `PASSAGE_Z_END` | number | `60` | 10–100 | Passage end Z | Further = longer passage |
| `HIDDEN_CHAMBER_Z` | number | `55` | 0–100 | Hidden chamber Z | Further = chamber further back |

---

## 5. Swarm / Worm (Player)

| Key | Type | Default | Range | Purpose | Impact |
|-----|------|---------|-------|---------|--------|
| `WORM_SEGMENTS` | number | `40` | 10–100 | Number of swarm particles | More = smoother swarm, slower perf |
| `WORM_SEGMENT_LENGTH` | number | `0.25` | 0.1–1 | Length between segments | Longer = more stretched swarm |
| `WORM_HEAD_RADIUS` | number | `0.18` | 0.05–0.5 | Leader particle radius | Larger = bigger head |
| `WORM_TAIL_RADIUS` | number | `0.06` | 0.02–0.2 | Tail particle radius | Smaller = thinner tail |
| `WORM_SMOOTH` | number | `12` | 1–50 | Leader follow smoothing | Higher = snappier follow |
| `WORM_GATHER_CONTRACT` | number | `0.6` | 0.1–1 | Gather contraction | Lower = tighter gather |

---

## 6. Stage 2 Objects — Courtyard Objects

### A. Metal Can
| Key | Type | Default | Range | Purpose | Impact |
|-----|------|---------|-------|---------|--------|
| `CAN_POS.x` | number | `-2.5` | -20–20 | X position | |
| `CAN_POS.z` | number | `-10` | -50–50 | Z position | |
| `CAN_RADIUS` | number | `0.3` | 0.1–2 | Can radius | Larger = bigger can |
| `CAN_HEIGHT` | number | `0.5` | 0.1–2 | Can height | Taller = taller can |
| `CAN_INTERACTION_RADIUS` | number | `2` | 0.5–10 | Interaction radius | Larger = easier to interact |
| `CAN_PULSE_FORCE` | number | `1.5` | 0.1–10 | Pulse force | Higher = stronger pulse reaction |

### B. Interactive Window
| Key | Type | Default | Range | Purpose | Impact |
|-----|------|---------|-------|---------|--------|
| `WINDOW_POS.x` | number | `3.5` | -20–20 | X position | |
| `WINDOW_POS.z` | number | `-8` | -50–50 | Z position | |
| `WINDOW_WIDTH` | number | `1.5` | 0.5–5 | Window width | Wider = wider window |
| `WINDOW_HEIGHT` | number | `1.2` | 0.5–3 | Window height | Taller = taller window |
| `WINDOW_BASE_Y` | number | `1.5` | 0–10 | Base Y position | Higher = higher up |
| `WINDOW_INTERACTION_RADIUS` | number | `2.5` | 0.5–10 | Interaction radius | Larger = easier to interact |

### C. Bell
| Key | Type | Default | Range | Purpose | Impact |
|-----|------|---------|-------|---------|--------|
| `BELL_POS.x` | number | `-1.5` | -20–20 | X position | |
| `BELL_POS.z` | number | `-5` | -50–50 | Z position | |
| `BELL_RADIUS` | number | `0.4` | 0.1–2 | Bell radius | Larger = bigger bell |
| `BELL_HEIGHT` | number | `0.6` | 0.1–2 | Bell height | Taller = taller bell |
| `BELL_INTERACTION_RADIUS` | number | `2.5` | 0.5–10 | Interaction radius | Larger = easier to interact |

### D. Hidden Symbol
| Key | Type | Default | Range | Purpose | Impact |
|-----|------|---------|-------|---------|--------|
| `SYMBOL_POS.x` | number | `0` | -20–20 | X position | |
| `SYMBOL_POS.z` | number | `15` | -50–50 | Z position | |
| `SYMBOL_RADIUS` | number | `0.8` | 0.2–2 | Symbol radius | Larger = bigger symbol |
| `SYMBOL_INTERACTION_RADIUS` | number | `3` | 0.5–10 | Interaction radius | Larger = easier to interact |

### E. Water Channel
| Key | Type | Default | Range | Purpose | Impact |
|-----|------|---------|-------|---------|--------|
| `WATER_CHANNEL_Z_START` | number | `-25` | -100–0 | Water start Z | Further = starts further back |
| `WATER_CHANNEL_Z_END` | number | `25` | 0–100 | Water end Z | Further = longer channel |
| `WATER_WIDTH` | number | `0.6` | 0.1–5 | Water width | Wider = wider channel |
| `WATER_DEPTH` | number | `0.1` | 0.01–2 | Water depth | Deeper = deeper water |
| `WATER_RIPPLE_SPEED` | number | `5` | 0.1–20 | Ripple speed | Higher = faster ripples |
| `WATER_RIPPLE_MAX_RADIUS` | number | `4` | 1–20 | Max ripple radius | Larger = bigger ripples |

---

## 7. Stage 3: Moths

| Key | Type | Default | Range | Purpose | Impact |
|-----|------|---------|-------|---------|--------|
| `MOTH_COUNT` | number | `6` | 1–50 | Number of moths | More = more moths on screen |
| `MOTH_SPEED` | number | `0.5` | 0.1–5 | Moth speed | Higher = faster moths |
| `MOTH_WANDER_RADIUS` | number | `8` | 1–50 | Wander radius | Larger = wander further |
| `MOTH_LIGHT_ATTRACTION` | number | `2` | 0–10 | Light attraction | Higher = more attracted to light |
| `MOTH_FLUTTER_SPEED` | number | `8` | 1–50 | Flutter speed | Higher = faster wing flap |
| `MOTH_SIZE` | number | `0.15` | 0.05–1 | Moth size | Larger = bigger moths |
| `MOTH_REACTION_DURATION` | number | `3` | 0.5–10 | Reaction duration (seconds) | Longer = react longer |

---

## 8. Stage 3: Night Blooms

| Key | Type | Default | Range | Purpose | Impact |
|-----|------|---------|-------|---------|--------|
| `BLOOM_COUNT` | number | `8` | 1–50 | Number of blooms | More = more blooms |
| `BLOOM_OPEN_SPEED` | number | `0.5` | 0.01–5 | Open speed | Higher = faster opening |
| `BLOOM_CLOSE_SPEED` | number | `0.1` | 0.001–2 | Close speed | Higher = faster closing |
| `BLOOM_LIGHT_THRESHOLD` | number | `0.3` | 0–1 | Light threshold | Higher = needs more light to open |
| `BLOOM_PULSE_BOOST` | number | `0.4` | 0–1 | Pulse boost | Higher = stronger pulse effect |
| `BLOOM_CHAIN_RADIUS` | number | `4` | 1–20 | Chain radius | Larger = chain triggers further |
| `BLOOM_CHAIN_DELAY` | number | `0.5` | 0–10 | Chain delay (seconds) | Higher = slower chain reaction |
| `BLOOM_GOLDEN_ANGLE` | number | `2.39996` | 0–6.28 | Golden angle (radians) | Controls petal arrangement |

---

## 9. Stage 3: Wall Plants

| Key | Type | Default | Range | Purpose | Impact |
|-----|------|---------|-------|---------|--------|
| `WALL_PLANT_COUNT` | number | `12` | 1–50 | Number of wall plants | More = more plants on walls |
| `WALL_PLANT_GROWTH_SPEED` | number | `0.2` | 0.01–1 | Growth speed | Higher = faster growth |
| `WALL_PLANT_SWAY_SPEED` | number | `1.5` | 0.1–10 | Sway speed | Higher = faster swaying |
| `WALL_PLANT_SWAY_AMOUNT` | number | `0.15` | 0–1 | Sway amount | Larger = bigger sway |
| `WALL_PLANT_LIGHT_RESPONSE` | number | `0.3` | 0–1 | Light response | Higher = more responsive to light |

---

## 9. Stage 3: Environmental Memory

| Key | Type | Default | Range | Purpose | Impact |
|-----|------|---------|-------|---------|--------|
| `MEMORY_MAX_ENTRIES` | number | `200` | 10–1000 | Max memory entries | More = remember more events |
| `MEMORY_PULSE_FADE` | number | `0.02` | 0–1 | Pulse fade rate | Higher = fade faster |
| `MEMORY_DURATION` | number | `120` | 10–3600 | Memory duration (seconds) | Longer = remember longer |
| `MEMORY_VISIBILITY_THRESHOLD` | number | `0.15` | 0–1 | Visibility threshold | Higher = need stronger memory to see |

---

## 9. Stage 3: Hidden Passage

| Key | Type | Default | Range | Purpose | Impact |
|-----|------|---------|-------|---------|--------|
| `PASSAGE_LIGHT_RADIUS` | number | `2` | 0.5–10 | Passage light radius | Larger = brighter passage |
| `CHAMBER_GLYPH_COUNT` | number | `7` | 1–20 | Number of glyphs | More = more glyphs in chamber |

---

## 9. Stage 4: Discovery & Endings

| Key | Type | Default | Range | Purpose | Impact |
|-----|------|---------|-------|---------|--------|
| `DISCOVERY_MAX_EVENTS` | number | `100` | 10–1000 | Max discovery events | More = remember more discoveries |
| `DISCOVERY_SPAM_WINDOW` | number | `5` | 1–60 | Spam window (seconds) | Higher = longer spam window |
| `DISCOVERY_SPAM_THRESHOLD` | number | `3` | 1–10 | Max same-object events in window | Higher = more tolerant of repeats |
| `AWAKENING_WEIGHT` | number | `1` | 0–10 | Awakening weight | Higher = more awakening credit |
| `UNRAVELING_WEIGHT` | number | `1` | 0–10 | Unraveling weight | Higher = more unraveling credit |
| `CELEBRATION_WEIGHT` | number | `1` | 0–10 | Celebration weight | Higher = more celebration credit |
| `MIN_AWAKENING_EVIDENCE` | number | `2` | 0–20 | Minimum awakening evidence | Higher = need more evidence |
| `MIN_UNRAVELING_EVIDENCE` | number | `2` | 0–20 | Minimum unraveling evidence | Higher = need more evidence |
| `MIN_CELEBRATION_EVIDENCE` | number | `2` | 0–20 | Minimum celebration evidence | Higher = need more evidence |
| `ENDING_TRANSITION_DURATION` | number | `8` | 1–30 | Ending transition duration (seconds) | Higher = slower transition |
| `ENDING_PRESENTATION_DURATION` | number | `12` | 2–60 | Ending presentation duration | Higher = longer ending |

---

## 9. Stage 4: Night Artwork

| Key | Type | Default | Range | Purpose | Impact |
|-----|------|---------|-------|---------|--------|
| `ARTWORK_WIDTH` | number | `1080` | 500–3000 | Artwork canvas width | Larger = higher resolution |
| `ARTWORK_HEIGHT` | number | `1440` | 500–2000 | Artwork canvas height | Larger = higher resolution |
| `ARTWORK_PATH_SAMPLES` | number | `2000` | 100–10000 | Path samples | More = smoother path |
| `ARTWORK_PATH_STEP` | number | `0.05` | 0.01–1 | Path step interval | Larger = fewer path samples |
| `ARTWORK_GLOW_PASSES` | number | `4` | 1–10 | Glow passes | More = more glow layers |
| `ARTWORK_GLOW_BASE_WIDTH` | number | `4` | 1–20 | Glow base width | Larger = thicker base glow |
| `ARTWORK_GLOW_MAX_WIDTH` | number | `24` | 5–100 | Glow max width | Larger = wider glow at edges |

---

## 9. Stage 4: Save/Share

| Key | Type | Default | Range | Purpose | Impact |
|-----|------|---------|-------|---------|--------|
| `SAVE_SCHEMA_VERSION` | number | `1` | 1–100 | Save data version | Increment when save format changes |
| `SAVE_KEY` | string | `"dhaw_night_save"` | any | localStorage key | Change if you want separate saves |
| `SAVE_MAX_NIGHTS` | number | `10` | 1–100 | Max nights saved | More = remember more nights |
| `SHARE_PNG_QUALITY` | number | `0.92` | 0–1 | Share PNG quality | Lower = smaller file, lower quality |

---

## 9. Stage 4: New Night

| Key | Type | Default | Range | Purpose | Impact |
|-----|------|---------|-------|---------|--------|
| `NEW_NIGHT_SEED_OFFSET` | number | `0x10000` | any | Seed offset | Different offset = different variation |
| `NEW_NIGHT_MOTH_VARIATION` | number | `0.3` | 0–1 | Moth variation | Higher = more moth variation |
| `NEW_NIGHT_BLOOM_VARIATION` | number | `0.2` | 0–1 | Bloom variation | Higher = more bloom variation |
| `NEW_NIGHT_PLANT_VARIATION` | number | `0.2` | 0–1 | Plant variation | Higher = more plant variation |
| `NEW_NIGHT_DECORATION_VARIATION` | number | `0.15` | 0–1 | Decoration variation | Higher = more decoration variation |

---

## 9. Stage 4: Palette

| Key | Type | Default | Purpose |
|-----|------|---------|---------|
| `NIGHT_SKY_TOP` | color | `#060814` | Top of night sky gradient |
| `NIGHT_SKY_BOTTOM` | color | `#0d1020` | Bottom of night sky gradient |
| `DEEP_INDIGO` | color | `#0a0e20` | Deep indigo color |
| `CHARCOAL` | color | `#181c28` | Charcoal color |
| `MUTED_BLUE` | color | `#2a3550` | Muted blue color |
| `WARM_AMBER` | color | `#d4a848` | Warm amber |
| `PALE_GOLD` | color | `#f0e0a0` | Pale gold color |
| `TURQUOISE_ACCENT` | color | `#2fb8b0` | Turquoise accent color |
| `BRICK_DARK` | color | `#3d2018` | Dark brick color |
| `BRICK_MID` | color | `#5d3020` | Mid brick color |
| `BRICK_LIGHT` | color | `#8a4a30` | Light brick color |
| `PLASTER_DARK` | color | `#2a2520` | Dark plaster |
| `PLASTER_LIGHT` | color | `#4a4038` | Light plaster |
| `WINDOW_DARK` | color | `#0a0806` | Dark window |
| `WINDOW_LIT` | color | `#ffd880` | Lit window |
| `WATER_DARK` | color | `#0a1520` | Dark water |
| `WATER_REFLECT` | color | `#1a3550` | Water reflection |
| `CAN_METAL` | color | `#5a5a6a` | Metal can color |
| `CAN_METAL_LIGHT` | color | `#7a7a8a` | Light metal color |
| `BELL_BRONZE` | color | `#8a6a3a` | Bell bronze |
| `BELL_BRONZE_LIGHT` | color | `#aa885a` | Light bronze |
| `SYMBOL_GLOW` | color | `#fff3d6` | Symbol glow |
| `BLOOM_PETAL` | color | `#ffd8a0` | Bloom petal color |
| `BLOOM_CENTER` | color | `#ffd880` | Bloom center color |
| `MOTH_WING` | color | `#e8e0d0` | Moth wing color |
| `MOTH_BODY` | color | `#c8c0b0` | Moth body color |
| `PLANT_LEAF` | color | `#2d4a2d` | Plant leaf color |
| `PLANT_STEM` | color | `#1a3a1a` | Plant stem color |
| `PLANT_VINE` | color | `#3a5a3a` | Plant vine color |
| `MEMORY_TRACE` | color | `#fff3d6` | Memory trace color |
| `PASSAGE_GLYPH` | color | `#d4a848` | Passage glyph color |

---

## How to Use

1. Open `index.html`
2. Find the `CONFIG` object (around line 62)
3. Change any constant value
4. Save the file
5. Rebuild: `cd android && ./gradlew assembleDebug`
6. Deploy: `adb install -r android/app/build/outputs/apk/debug/app-debug.apk`
7. Launch: `adb shell am start -n com.dhaw.game/com.dhaw.game.MainActivity`
8. Observe the effect

**Tip:** Change only ONE constant at a time so you can observe its effect clearly.