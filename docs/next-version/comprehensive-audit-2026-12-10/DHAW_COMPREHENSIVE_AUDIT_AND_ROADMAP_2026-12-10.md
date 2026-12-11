# DHAW — Comprehensive Audit, Visual/Gameplay Assessment, and Prioritized Roadmap

**Date:** 2026-12-10  
**Status:** Audit/planning only (no gameplay code changes made)  
**Scope:** Existing local repository `/home/bss/Work/DHAW-`  
**Requested by:** Project owner (Kilo Code task brief)  
**Constraint honored:** No implementation started; this report is for review/approval before any game modification.

---

## 0. Executive Summary

Dhaw already has a real, coherent playable foundation: a single-file Vanilla JS + Canvas 2D + Web Audio night-Medina prototype with a luminous worm player, FLOW/GATHER/PULSE mechanics, 3 zones, resonance-driven object interactions, environmental memory, discoveries, 3 endings, artwork/save/share/replay/meta progression, and Capacitor Android packaging.

The main opportunity is not to add more systems indiscriminately. It is to make the existing world feel more **alive, legible, tactile, and authentically Medina** by improving visual materiality, lighting depth, feedback clarity, and causal relationships between systems that already exist.

### Highest-value direction
1. **Restore source-of-truth integrity first** (root `index.html` / `www/index.html` divergence and a committed boot-breaking `resetInput` reference in root `index.html`).
2. **Visual transformation pass** focused on Medina architecture/materials/lighting/water/worm presence (high impact, low gameplay risk).
3. **Gameplay legibility pass** focused on feedback, causality, and discovery readability (high impact, uses existing systems).
4. **Deepening pass** for environmental memory and authored micro-mysteries (medium impact/risk).

### Critical blocker discovered during audit
- `index.html` and `www/index.html` are **different at HEAD** (no local uncommitted diff). Root `index.html` contains unattended-activation guard edits but also introduces a boot-time `ReferenceError: resetInput is not defined` and removes several Stage 4 init safety wrappers / init calls. `www/index.html` boots cleanly in a mocked Node VM harness; root `index.html` fails before tests. This must be resolved before feature work.

---

## 1. Audit Scope and Evidence

### 1.1 Repository / runtime evidence inspected
- Git: `git status --short --branch`, `git log --oneline -5`, `git show --name-only HEAD`, diffs between `index.html` and `www/index.html`.
- Project config/runtime: `package.json`, `server.js`, `capacitor.config.json`, `android/app/src/main/AndroidManifest.xml`, `android/app/src/main/java/com/dhaw/game/MainActivity.java`, `android/app/build.gradle`.
- Core source: `index.html` (6776 lines, primary gameplay/runtime source), `www/index.html` (6755 lines, Capacitor web copy; currently divergent from root).
- Tests/harness: `test-runner.js`, `test-harness.js` (Node VM harness; reads `index.html`).
- Existing docs/reports: `CURRENT_TASKS.md`, `DHAW_*` reports, `docs/living-medina-blueprint/*`, `docs/next-version/*`, evidence folders.
- Runtime smoke check (read-only, in-memory VM): booted `www/index.html` successfully (`WWW_BOOT_OK true`); booting `index.html` via existing test runner failed with `ReferenceError: resetInput is not defined`.

### 1.2 Baseline state (observed)
- Branch: `fix/unattended-activation-guards...origin/fix/unattended-activation-guards`
- HEAD: `57eb8a1 gh` (2026-12-10)
- Working tree: clean (no staged/unstaged/untracked modifications observed at audit start).
- Notable existing state: `index.html` != `www/index.html` (both tracked, both match HEAD as tracked blobs; divergence is committed state).

### 1.3 Constraints carried into all recommendations
- Keep game always at night; one continuous Medina; one luminous player entity.
- Keep FLOW, GATHER, PULSE as fundamental mechanics.
- Preserve existing camera, rendering engine (Canvas 2D), world architecture, and 3-zone structure.
- Preserve quiet, mysterious, intimate, playful atmosphere.
- Authentic Tunisian Medina architecture (no generic fantasy/Arabian Nights clichés).
- No human characters, monsters, combat, weapons, alternative protagonist.
- No conventional quest markers / unnecessary UI.
- No ending changes without separate review/approval.
- No system replacement just for convenience.
- No engine migration, no new deps without demonstrated need + explicit approval.
- Android/Capacitor/offline/low-end performance preserved.
- No save/progression compatibility break.
- No destructive git/file cleanup.

---

## 2. Project / Architecture Audit

### 2.1 Runtime model (confirmed)
- **Engine/runtime:** Vanilla JavaScript, single `<script>` inside `index.html`; HTML5 Canvas 2D rendering; Web Audio API (`Audio` object). No framework/build pipeline/bundler.
- **Platform:** browser-first local static app (`node server.js`) + Capacitor Android shell (`capacitor.config.json`, `android/`). Android activity is plain `BridgeActivity` (no native plugin customizations).
- **Boot path:** `boot()` -> `SaveManager.init()` (root only; see drift) -> `MetaProgress.init()` -> `NewNightManager.init()` -> `GameState.init()` -> render loop via `Engine.step()` / `requestAnimationFrame` (see code) + `GameState.update/frame()`.
- **Main modules/objects (single file):** `CONFIG`, utility math/RNG/helpers, `Engine`, `Camera`, `World`, `Renderer` (+ `TextureCache`), `Worm`, `Input`, `Resonance`, `Objects` registry, interactive objects (`MetalCan`, `InteractiveWindow`, `Bell`, `HiddenSymbol`, `CourtyardFountain`, `ListeningWall`, `WaterChannel`), ambient systems (`Moths`, `NightBlooms`, `WallPlants`, `EnvironmentalMemory`, `PassageGlyphs`, `DustMotes`, `Sparks`), exploration systems (`WallMurals`, `BalconyLanterns`, `PassageGate`, `DawnAltar`), meta/progression (`DiscoveryManager`, `EndingManager`, `NightArtwork`, `SaveManager`, `ShareManager`, `NewNightManager`, `MetaProgress`), `Audio`, `GameState`, diagnostics/boot.

### 2.2 Project structure (relevant)
- `index.html` — primary source/runtime (6776 lines).
- `www/index.html` — Capacitor web copy (6755 lines) **divergent from root**.
- `server.js` — static server for local web testing.
- `test-runner.js` — Node VM harness loading `index.html` and asserting boot/stage systems.
- `test-harness.js` — browser/VM assertion script.
- `android/` — Capacitor Android project.
- `docs/` — blueprint + next-version plans/reports/evidence.
- Root reports (`DHAW_*.md`) — prior audit/fix/test summaries (useful context, not source of truth).

### 2.3 Build / run / test commands (confirmed)
- Local server: `node server.js` (`http://localhost:3000`).
- Build web copy: `npm run build` (`node -e "const fs=require('fs'); fs.mkdirSync('www',{recursive:true}); fs.copyFileSync('index.html','www/index.html');"`).
- Sync to Android: `npm run sync` (`cp index.html www/ && npx cap sync android`).
- Build/install Android debug: `npm run deploy` (sync + `./gradlew assembleDebug` + `adb install -r ...`).
- Node test harness: `node test-runner.js` (currently fails on root `index.html`).
- No lint/typecheck script configured in `package.json`.

### 2.4 Source-of-truth / packaging risk (HIGH)
| Item | Observed | Risk |
|---|---|---|
| Root vs www | `index.html` and `www/index.html` differ at HEAD | Web/Capacitor/test targets may run different behavior |
| Build script | `npm run build` copies root -> `www` | Can overwrite `www` behavior; currently would propagate root boot bug |
| Sync script | `npm run sync` copies root -> `www` then syncs Android | Same propagation risk |
| Test runner | loads `index.html` only | Green/red does not represent `www/index.html` |
| Android assets | `android/app/src/main/assets/public` exists (Capacitor) | Must be resynced after source decision |

**Evidence:**
- `diff -u www/index.html index.html` shows root-only changes: `triggerHaptic(pattern, authorized=false)` gate, `Input.hasInteracted`/`lastMoveTime`, `resetInput()` extraction + extra `screenchange` binding, pointer ID checks, removed `SaveManager.init()` in `GameState.init()`, removed try/catch wrappers around Stage 4 inits.
- `node test-runner.js` (root): `ReferenceError: resetInput is not defined` at `<anonymous>:2165:53`.
- VM smoke boot (mocked): `www/index.html` boots (`WWW_BOOT_OK true`); root fails before full boot.

### 2.5 Critical integrity issue (MUST FIX BEFORE FEATURE WORK)
- **Bug:** root `index.html` registers/calls `resetInput` but does not define it in scope.
  - `window.addEventListener('lostpointercapture', resetInput);` (index.html:2218)
  - `window.addEventListener('blur', resetInput);` (index.html:2219)
  - `document.addEventListener('screenchange', resetInput);` (index.html:2220)
  - `resetInput();` called from `endPointer()` (index.html:2212)
- **Also missing in root compared to www:** `SaveManager.init()` call was removed from `GameState.init()` (www had it), while `SaveManager.load()` exists and meta/progress systems are used. Needs careful reconciliation.
- **Also degraded:** root removed defensive `try/catch` around Stage 4 init blocks that previously prevented auxiliary system failure from killing core boot.

## 3. Feature Inventory and Implementation Status

Status legend: **Working** = code path present and coherent; **Partial/Risky** = implemented but has integrity/UX/consistency risk; **Broken** = confirmed failing now; **Needs verification** = likely present but requires device/manual playtest.

| Area | Feature | Status | Evidence / Notes |
|---|---|---|---|
| Core loop | FLOW movement / follow / idle behavior | Working (code) | `Worm.update/setTarget`, `Input` pointer mapping, camera follow |
| Core loop | GATHER hold / energy charge / visual glow | Working (code) | `Worm.state==='GATHER'`, energy fill, gather aura/audio cues |
| Core loop | PULSE release / ring / cooldown | Working (code) | `emitPulse()`, `pulseRing`, `PULSE_RADIUS/COOLDOWN`, resonance emit |
| World | 3 zones: Sleeping Alley, Forgotten Courtyard, Hidden Passage/chamber | Working (code) | `World.generateSleepingAlley/ForgottenCourtyard/HiddenPassage`; zone bounds implied by geometry + passage gate |
| World | Continuous world / camera follow / collision bounds | Working (code) | `World.resolveCollision`, `Camera.follow`, no scene loading |
| Player | Luminous worm body, segments, comet-like movement | Working (code) | `Worm.segments`, render in worm renderer section |
| Interactables | Metal Can (awakening) | Working (code) | `MetalCan` object, resonance, discovery/save key usage |
| Interactables | Interactive Window (awakening) | Working (code) | `InteractiveWindow` object |
| Interactables | Bell (awakening/celebration chain) | Working (code) | `Bell` object |
| Interactables | Hidden Symbol / chamber glyphs | Working (code) | `HiddenSymbol`, `PassageGlyphs` |
| Interactables | Courtyard Fountain (awakening landmark) | Working (code) | `CourtyardFountain` with remembered state via SaveManager discovery key |
| Interactables | Listening Wall (reflection/echo) | Working (code) | `ListeningWall` object + resonance links |
| Interactables | Water Channel propagation | Working (code) | `WaterChannel` object and resonance graph |
| Interactables | Wall Murals / Balcony Lanterns / Passage Gate / Dawn Altar | Working (code) | init + updates + resonance/ending hooks present |
| Ambient | Moths, dust/sparks, night blooms, wall plants | Working (code) | Stage 3 systems initialized and updated |
| Memory | Environmental memory traces/echoes | Working (code) | `EnvironmentalMemory` records path/pulses/discoveries |
| Progression | DiscoveryManager profile (awakening/unraveling/celebration) | Working (code) | category weights, min evidence, spam window, tie-breaking |
| Endings | EndingManager + 3 endings + transition/presentation | Working (code, content locked) | `startEnding/getEnding/renderAwakening/Unraveling/Celebration` |
| Artwork | Night artwork generation/render/export data | Working (code) | `NightArtwork.generate/render/toDataURL` |
| Save | Local save schema/version/night count/discoveries | Partial/Risky | present, but root init drift (`SaveManager.init` removed in root) |
| Share | Share sheet / PNG/share fallback | Needs verification | `ShareManager` + Capacitor plugins referenced; no device run in audit |
| Replay/meta | New Night + mood/variation + meta progression/palette/archive | Working (code) | `NewNightManager`, `MetaProgress`, archive UI in GameState |
| Audio | Web Audio tones/chord/ending/dawn pad | Partial/Risky | present; browser gesture policies require manual verification |
| Haptics | Vibration + Android bridge guard | Partial/Risky | root added `authorized`/gesture gate but Android bridge path still generic; needs device test |
| Android packaging | Capacitor config + Android project | Needs verification | config present; no Gradle build run in audit |
| Test baseline | Node VM test runner | Broken on root | `resetInput` ReferenceError blocks execution |

## 4. Visual Reference Analysis (Phase 2)

### 4.1 Provided reference images
- **None provided in this conversation.** User stated "I will provide visual reference images in this task," but no image attachments were included.
- Existing repository images/screenshots were observed (not treated as owner-provided direction references): `after_fix.png`, `complete_game.png`, `docs/next-version/ANDROID_RUNTIME_SCREENSHOTS/*.png`, `test-evidence/*.png`, etc.

### 4.2 Required analysis status
Cannot honestly complete "Analyze every visual reference image I provide" without the images. No invented reference analysis is included.

### 4.3 What is needed from the user to complete Phase 2
For each reference image, provide (or confirm) the image and answer:
1. Is this reference for **mood**, **architecture**, **lighting**, **materials**, **UI feel**, or **composition**?
2. What elements should Dhaw adopt?
3. What must NOT be adopted (to protect Dhaw identity/constraints)?
4. Priority (must-have / nice-to-have / inspiration only).

### 4.4 Provisional visual direction anchors (from existing project docs/code, not user image refs)
- Tunisian Medina at night (blue hour / indigo-lapis / warm window light / turquoise ceramic accents).
- Narrow alleys, irregular masonry/plaster, arches, balconies/mashrabiya silhouettes, courtyard, fountain/water, hidden passage/chamber.
- Glow-led readability; no flat debug look; no generic fantasy-city visuals.

## 5. Visual Quality Assessment (evidence-based)

### 5.1 Strengths already present
- **Strong identity primitives exist:** dark blue palette, warm window light, turquoise accent, one luminous worm, Medina object vocabulary (can, window, bell, symbol, fountain, basin, passage, chamber).
- **Layered renderer architecture exists:** static background cache, light buffer (`lighter`), world/entity/UI passes, texture cache (noise/stone/tile), quality tiers.
- **Night mood system exists:** `Night Moods` (`Moonlit Clear`, `Misty Alley`, `Firefly Tide`, `Crescent Eclipse`) with visual/background variation.
- **Ambient life systems exist:** moths, blooms, wall plants, dust motes, sparks, memory traces, murals, lanterns.

### 5.2 Gaps / risks (where it can feel less alive than intended)
| Category | Assessment | Evidence | Impact |
|---|---|---|---|
| Material authenticity | Partial | `World` buildings use procedural boxes/templates + flat color lerp; textures exist but limited (`stone`/`tile`/`noise`) | Medina can read as generic blocks at gameplay zoom |
| Architectural silhouette | Partial | balconies/decorations exist but simple; no clear arches/mashrabiya/door niches/irregular roofline language in draw data | misses Tunisian Medina specificity |
| Light/material interaction | Partial | lights breathe/react and light buffer exists; but surfaces lack strong warm/cool response variation | glow can look pasted on, not illuminating space |
| Depth/parallax | Medium-Low | mostly 2D projected geometry with vertical walls; no layered skyline/parallax silhouettes | world may feel flatter than it should |
| Worm presence | Good base / improvable | worm has glow/ring/combo cues; can gain better trail/material bloom/readability by state | player identity is core and worth polishing first |
| Water identity | Partial | water channels/basin/fountain exist; visuals need richer reflections/ripples/caustic hints (cheap) | courtyard payoff may under-read |
| Discovery readability | Partial | many systems emit events/audio/glow but cues are subtle/technical in places | players may miss cause/effect |
| UI/HUD | Mixed | archive/summary/gallery are functional; debug/init counters and console logs remain in code | risk of non-diegetic clutter / dev-noise |
| Mobile readability | Needs verification | no runtime capture in this audit; dense scene + small touch targets possible on low-end devices | visual richness must not reduce clarity |

### 5.3 "Reference vs current implementation" (provisional)
| Reference direction (from project docs) | Current implementation | Gap |
|---|---|---|
| Tunisian Medina at night, authentic materials | Procedural buildings + basic stone/plaster colors | Needs stronger material cues (limewash, blue doors, ceramic, tile accents) |
| Luminous worm as living light | Implemented and central | Needs richer state readability and emotional presence |
| Glow reveals architecture/water/plants | Light buffer + reactive systems exist | Needs clearer local light falloff and surface response |
| Calm, mysterious, playful, no UI clutter | Mostly aligned | HUD/archive/debug paths should remain minimal and optional |
| Layered depth and silhouettes | Basic 3D-projected walls/decor | Needs cheap silhouette layers and foreground occlusion cues |

## 6. Gameplay / Interaction Assessment

### 6.1 What is already strong
- **Core interaction is simple and aligned:** move (FLOW), hold/stillness (GATHER), release (PULSE).
- **World response graph exists:** Resonance connections map worm/actions to objects and ambient systems (can/bell/window/symbol/fountain/wall/water/murals/lanterns/moths/blooms/plants/memory/glyphs).
- **Discovery philosophy is present:** hidden symbol, chamber glyphs, passage gate, memory traces, dawn altar, endings based on behavior profile.
- **Replayability hooks exist:** night moods, New Night variation, artwork, archive, meta progression.

### 6.2 Gameplay gaps (prioritized by player value)
| Gap | Why it matters | Current evidence | Recommendation |
|---|---|---|---|
| Feedback legibility | Players may not understand "I caused that" | many events are subtle; only some have strong visual/audio signatures | strengthen cause->effect cues using existing systems (light ripple, moth turn, bloom pulse, water shimmer) |
| Onboarding without UI text | first 30s can be confusing on mobile | no explicit tutorial by design; movement exists but affordance may be weak | add diegetic intro cues (worm breathing, nearby reactive dust/light) not markers |
| Puzzle readability | gate/chamber progression can feel opaque | `PassageGate`/`DawnAltar`/symbol/glyph logic exists but player-facing causality is subtle | add environmental hinting through sound/light/path traces |
| Pacing across 3 zones | alley can absorb attention; courtyard/chamber payoff may arrive late | geometry exists but no guided curiosity except player wandering | place stronger visual anchors (fountain glow, gate silhouette, water light path) |
| Touch confidence | mobile controls need to feel forgiving | pointer handling exists; root has partial fixes but currently broken | fix input regression, keep large invisible input surface, add low-cost feedback |
| Ending clarity | endings should feel earned, not arbitrary | profile logic exists and deterministic | expose ending causality in artwork/summary cues (already partially present) |

### 6.3 "Alive world" opportunities using existing systems
- Make **water channels** visibly carry pulse/light toward fountain/listening wall (already logically connected).
- Make **moths** bias toward recent pulse/bloom/fountain events (already has systems/hooks).
- Make **wall plants/blooms** react in local chains (window -> plant -> bloom -> moth).
- Make **memory traces** subtly guide back to meaningful locations (not quest markers).
- Make **gate/chamber** respond to symbol/glyph state with clearer audio/light language.

## 7. Technical / Performance Risk Assessment

### 7.1 High-risk issues
1. **Root boot regression (`resetInput` undefined)** — blocks root runtime/tests and can propagate to Android via sync/build.
2. **`index.html` / `www/index.html` divergence** — ambiguous source of truth; high release risk.
3. **Test harness coverage gap** — `test-runner.js` validates only root `index.html`; no equivalent check for `www/index.html` / Android asset copy.
4. **Root removed defensive Stage 4 init wrappers** — auxiliary failure can now block whole game.

### 7.2 Medium-risk issues
- **Single-file complexity (6776 lines):** high merge/regression risk; small edits can break distant systems.
- **No lint/typecheck/automated smoke CI:** regressions are easy (as seen now).
- **Haptics/audio gesture policy differences:** Android WebView/Chrome behavior can differ; needs device verification.
- **Canvas effects cost:** light buffer, particles, glow passes, procedural draw loops can spike on low-end Android.
- **Save compatibility:** `SaveManager` exists but root init path currently inconsistent; changes must preserve schema/key.

### 7.3 Low-risk / maintenance issues
- Console logging and debug counters in production path.
- Reports/docs contain historical claims that may not match current HEAD state.
- Existing screenshots/evidence folders are stale relative to current code state.

### 7.4 Performance guardrails for all future changes
- No per-frame object allocation in hot loops where avoidable.
- Reuse offscreen canvases/buffers; keep static geometry cached.
- Cap particle/glow counts by quality tier (`Engine.qualityTier`).
- Prefer simple gradients/shapes over expensive pixel effects.
- Keep touch input latency minimal; avoid blocking main thread during share/artwork generation.
- Test on low-end Android WebView/device conditions before accepting visual upgrades.

## 8. Prioritized Visual Transformation Roadmap

### Phase V0 — Baseline Integrity (prerequisite, no visual redesign)
**Goal:** make the codebase safe to improve.
- Reconcile `index.html` vs `www/index.html` (decide source of truth; restore boot).
- Fix `resetInput` scope/handler consistency.
- Restore `SaveManager.init()` / defensive init strategy as appropriate.
- Add/perform parity check for root/www/android asset copy.
**Impact:** very high. **Risk:** low-medium. **Dependency:** approval.

### Phase V1 — Worm Presence & Readability (quick win)
**Goal:** make the player feel alive and legible immediately.
- Improve head/halo/trail contrast by state (FLOW/GATHER/PULSE).
- Add subtle squash/stretch/coil response at speed/turn changes (cheap).
- Strengthen pulse ring readability and energy-state feedback.
- Keep palette/meta skins compatible.
**Impact:** high. **Risk:** low. **No gameplay rule changes.**

### Phase V2 — Medina Material Pass (high value)
**Goal:** make walls/floors/doors feel Tunisian Medina, not generic blocks.
- Introduce material palette roles: limewash plaster, stone, brick, blue door/trim accents, turquoise ceramic.
- Add cheap surface variation: edge darkening, plaster patches, tile trims near fountain/water.
- Improve alley/courtyard floor readability with subtle stone/tile patterns (cached).
**Impact:** high. **Risk:** low-medium (visual only).

### Phase V3 — Light & Atmosphere Pass
**Goal:** make night glow carry mood and depth.
- Tune warm/cool balance per zone (alley cooler, courtyard warmer, chamber mystical).
- Add soft window spill, doorway glow, fountain/water reflection accents.
- Improve sky/ambient gradient and moon/mist layers by night mood.
- Preserve darkness; avoid over-brightening.
**Impact:** very high. **Risk:** medium (must protect mobile perf/readability).

### Phase V4 — Architecture/Silhouette Pass
**Goal:** increase Medina identity and depth.
- Add arches, varied door/window shapes, mashrabiya-like balcony silhouettes, hanging lamp motifs.
- Break repetitive rooflines/wall heights; add small foreground occluders for depth.
- Emphasize courtyard landmark and passage/chamber threshold silhouettes.
**Impact:** high. **Risk:** medium (geometry/render complexity).

### Phase V5 — Living Ambient Detail Pass
**Goal:** richer life without noise.
- Water ripple/reflect pulses near fountain/channel.
- Moths cluster around lit/reactive points.
- Plant/bloom reactions tied to pulse/water/window states.
- Dust/spark density by quality tier.
**Impact:** medium-high. **Risk:** medium (perf).

## 9. Prioritized Gameplay Enhancement Roadmap

### Phase G0 — Control/Feedback Integrity (prerequisite)
- Fix pointer/input reset regression and verify touch/mouse parity.
- Ensure no unintended haptics before user gesture (preserve Android fix intent).
- Verify AudioContext resume behavior on first interaction.
**Impact:** very high. **Risk:** low.

### Phase G1 — Causality & Legibility (best next)
- Make each major interactable give a 3-layer response: visual + audio + world-state cue.
- Strengthen propagation readability (water -> fountain -> plants/blooms -> moths).
- Improve gate/chamber affordance through environmental cues only.
**Impact:** high. **Risk:** low.

### Phase G2 — Discovery & Micro-Puzzles
- Add 1-2 small authored cause/effect chains using existing objects only (no new mechanics).
- Make hidden symbol/glyph/wall listening moments easier to notice after correct actions.
- Keep no quest markers; use light/sound/motion.
**Impact:** medium-high. **Risk:** medium.

### Phase G3 — Emotional Pacing & Endings Polish (no ending-logic changes without approval)
- Improve transition/presentation audiovisual clarity for existing endings.
- Make dawn altar/greet-dawn moment feel intentional and calm.
- Better summary/gallery emotional payoff (artwork framing/caption clarity).
**Impact:** medium. **Risk:** low-medium.

### Phase G4 — Replayability/Meta Polish
- Surface night mood/palette/archive more clearly but quietly.
- Ensure New Night variations are perceptible (lighting/moth/bloom placement) while preserving fairness.
- Preserve save schema and migration safety.
**Impact:** medium. **Risk:** medium (save compatibility sensitivity).

## 10. Proposed Implementation Order (after approval)

1. **Baseline integrity fix** (V0/G0): root/www parity + `resetInput` + save/init reconciliation + smoke tests.
2. **Worm readability + core feedback** (V1/G1): biggest feel gain, low risk.
3. **Medina material/light pass** (V2/V3): biggest visual gain.
4. **Architecture/silhouette + ambient life** (V4/V5): depth and authenticity.
5. **Discovery/pacing/meta polish** (G2/G3/G4): only after base is stable.

## 11. Testing & Acceptance Criteria (required for every phase)

### 11.1 Mandatory checks per phase
- **Static/runtime smoke:** `node --check` not applicable (single HTML script), but run `node test-runner.js` and a `www/index.html` VM boot smoke.
- **Source parity:** confirm intended sync state (`index.html`, `www/index.html`, Android assets as applicable).
- **No destructive git actions.**
- **Manual browser test:** desktop + mobile emulation (touch, pointer cancel, resize/orientation).
- **Android/Capacitor sanity:** install/launch smoke when phase touches runtime-critical code.

### 11.2 Acceptance criteria (global)
- Game boots with no console-blocking error.
- FLOW/GATHER/PULSE all work on touch and mouse.
- Worm remains visible/readable in all zones and moods.
- No UI clutter added; no quest markers.
- All 4 core interactables still discoverable; fountain/water/listening wall/gate/chamber still function.
- No save/progression schema break; existing saves load.
- FPS/feel remains acceptable on low-end Android (no obvious jank from added effects).
- `index.html`/`www/index.html`/Android asset state is explicitly documented after each phase.

### 11.3 Phase-specific acceptance
- **V0/G0:** `node test-runner.js` passes; `www/index.html` boots; no `resetInput` ReferenceError; no unintended vibration before gesture.
- **V1:** player can distinguish FLOW/GATHER/PULSE states at a glance.
- **V2/V3:** Medina identity is recognizable in screenshots (materials + night light) without brightness washout.
- **V4/V5:** added detail does not reduce object readability or touch control clarity.
- **G1/G2:** a new player can trigger at least one discovery chain without text prompts.
- **G3/G4:** endings/summary/gallery/New Night remain functional; replay feels fresh but consistent.

## 12. Assumptions / Open Items for Approval

1. **Visual references were not attached.** Please provide the reference images so Phase 2 can be completed as requested.
2. **Source-of-truth decision needed:** should `index.html` remain canonical and be copied to `www/index.html`, or should `www/index.html` fixes be ported back? (Recommendation: fix root, then regenerate/sync `www` and Android assets in the same approved phase.)
3. **Current root HEAD is not boot-safe** due `resetInput` bug; implementation should start with integrity fix after approval.
4. No game code changes were made during this audit.

## 13. Audit Deliverables Checklist

- [x] Project / architecture audit
- [x] Feature inventory and status
- [x] Visual reference analysis section (blocked by missing user-provided images; explicitly documented)
- [x] Visual quality assessment
- [x] Gameplay / interaction assessment
- [x] Technical / performance risk assessment
- [x] Prioritized visual transformation roadmap
- [x] Prioritized gameplay enhancement roadmap
- [x] Testing / acceptance criteria
- [x] No implementation started

*End of report.*
