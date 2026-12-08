# 09 — Exploration, Discovery, Progression, and Replayability Design

## 1. Evidence (current)
- **Zones:** Alley, Courtyard, Passage/Chamber generated in `World.init()` [Evidence].
- **Gating:** `PassageGate` logic referenced (locked until resonant objects/counts met, bump feedback) [Evidence from earlier code reads and reports].
- **Dawn Altar:** voluntary ending trigger after conditions (e.g. wonders awake) described in reports/code comments context [Evidence: `DHAW_AUTONOMOUS_DEVELOPMENT_REPORT.md`, `DawnAltar` in code].
- **Discovery:** `DiscoveryManager` three profiles, thresholds, spam rules; feeds `EndingManager` (Awakening/Unraveling/Celebration) with transition/presentation phases [Evidence].
- **Persistence:** `SaveManager` localStorage schema v1, max nights/rotation mentioned in CONFIG/reports; `ShareManager` native+fallback; `NightArtwork` generation [Evidence].
- **Replay:** `NewNightManager` new seed, mood selection from `CONFIG.NIGHT_MOODS`, applies variations to moths/blooms/plants/decorations, resets relevant state [Evidence: `NewNightManager`, `CONFIG`].
- **Meta:** `MetaProgress` unlocks palettes/secrets, bonuses to segments/pulse scale [Evidence: tail of `index.html` read earlier].

## 2. What “progression” means here [Proposed]
Not levels or XP gates on mechanics except **earned understanding** and **unlocked cosmetic/expressive layers** (palettes) plus **subtle mechanical comfort** (bonus segments/pulse scale) as long as they don’t trivialize discovery. The main progression is **knowledge of the city** across nights (mental model) supported by **saved artifacts** (artwork gallery conceptually in reports/UI).

## 3. Exploration goals [Proposed]
- **Make traversal meaningful:** each zone has a “question” (Alley: what responds? Courtyard: how do systems chain? Passage: what was sealed?).
- **Reduce dead ends feel:** ensure every dead-looking corner has either a memory trace, a mood detail, or a future hook — or remove it.
- **Gate with understanding, not keys:** PassageGate should feel like “the city isn’t ready” until resonance is demonstrated, reinforced by Murals/Lanterns as teachable steps (aligns with `DHAW_AUTONOMOUS_DEVELOPMENT_REPORT.md` notes about murals/lanterns/gate) [Evidence].

## 4. Discovery design [Proposed]
- **Three profiles as playstyles of attention:**
  - *Awakening:* engage objects and lights (Can, Window, Bell, Water, Plants awakening events) [Evidence of categories].
  - *Unraveling:* seek symbols, glyphs, passage depth [Evidence].
  - *Celebration:* rhythms, blooms, moths, chain joy [Evidence].
- **Improve legibility:** when a discovery is recorded, show a **fleeting icon-free cue** (color flash + sound) mapped to category — helps players learn the taxonomy without a journal UI overload.
- **Avoid spam frustration:** current spam windows exist [Evidence] — tune so “trying hard” isn’t punished but “machine-gunning” is.

## 5. Endings [Proposed]
- Keep three endings as **emotional culminations** tied to profile dominance with tie-breaking as implemented [Evidence: `DiscoveryManager.getEnding` logic described in tests/reports].
- **Proposed enhancement:** in SUMMARY, show **which actions mattered** (top 3 event types) in a poetic way, not a spreadsheet — reinforces learning for next night.
- **Dawn Altar** as voluntary early/alternate resolution: document its exact unlock and effect clearly (prevents confusion) [Evidence of existence; verify final behavior in code path].

## 6. Replayability (New Night) [Proposed]
- **Perceptible variation:** ensure seed changes produce at least one obvious difference per zone (moth cluster moved, a bloom batch shifted) — `NewNightManager` already varies those [Evidence].
- **Night moods:** rotate via `NIGHT_MOODS` array in CONFIG [Evidence] — pair each with a one-line player-facing name in Archive (already implied by HUD banner reads) and distinct audio bed (section 10).
- **MetaProgress:** palettes and secrets as **long-term delight**, not required for any ending. Cap bonus power so mastery doesn’t erase challenge of discovery.
- **Past Nights Gallery:** preserve artwork + maybe ending tag + mood — strengthen emotional attachment (reports mention gallery features) [Verified (report)].

## 7. Risks
- Too many secrets → fatigue; curate to **~7 meaningful stars** as in MetaProgress concept? (seen in archive HUD text “Stars X/7”) [Evidence from `renderPlayingHUD`/archive reads].
- Save schema migrations: `SAVE_SCHEMA_VERSION` exists [Evidence] — any new persisted field needs migration plan.

## 8. Acceptance criteria
- A returning player can start a New Night and within 60 seconds notice “this night feels different” (mood or layout variation).
- Ending selection is explainable post-hoc via Discovery profile summary in SUMMARY.
- No save corruption on interrupted app close in normal Android lifecycle (manual test matrix).
