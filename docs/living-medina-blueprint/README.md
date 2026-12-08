# Dhaw — The Living Medina
## Next-Version Planning Directory (Design Phase Only)

**Status:** Design, research, and blueprint phase. **No changes** to the existing playable baseline (`index.html`, runtime assets, Android build behavior) are made here except creation of planning/design documents in this directory.

**Baseline reference (evidence snapshot, this workspace):**
- Repo: `/home/bss/Work/DHAW-` (git), branch `main`, HEAD `62ee8ee` (“feat: complete autonomous development and verification”), clean working tree at inspection time.
- Primary playable web/runtime source: `index.html` (single-file Canvas/Web Audio + game logic). `www/index.html` is the Capacitor web asset copy per `capacitor.config.json` (`webDir: "www"`). `server.js` serves root/index and static `www/`.
- Node harness: `test-runner.js` + `test-harness.js` load the embedded script from `index.html` with mocks; latest run in this investigation: **93 passed / 0 failed / 93 total** (recorded in conversation).
- Android: Capacitor 9, `com.dhaw.game`, see `android/app/src/main/AndroidManifest.xml`, `android/app/build.gradle`, `android/variables.gradle`.

## Documents in this directory
- `DHAW_NEXT_VERSION_MASTER_DESIGN_BLUEPRINT.md` — master blueprint (all required sections synthesized).
- `sections/01-creative-vision-and-pillars.md`
- `sections/02-artistic-direction-visual-identity.md`
- `sections/03-tunisian-medina-architecture-spec.md`
- `sections/04-color-palettes-and-materials.md`
- `sections/05-texture-lighting-atmosphere.md`
- `sections/06-environment-zone-redesign.md`
- `sections/07-worm-controls-interaction-gameplay.md`
- `sections/08-living-world-and-resonance-architecture.md`
- `sections/09-exploration-progression-replayability.md`
- `sections/10-audio-and-emotional-experience.md`
- `sections/11-technical-feasibility-and-performance.md`
- `sections/12-existing-strengths-weaknesses-opportunities.md`
- `sections/13-reference-boards-and-evidence.md`
- `sections/14-roadmap-and-acceptance-criteria.md`

## How to read this material
- **Evidence-based:** statements tied to files in the repo (paths + symbols/line ranges described in text) are labeled **[Evidence]**.
- **Verified behavior:** outcomes confirmed by commands run in this investigation (e.g. `node test-runner.js`) or by cited historical reports that explicitly state test conditions — labeled **[Verified (this pass)]** or **[Verified (report)]**.
- **Proposed improvements:** design recommendations — **[Proposed]**.
- **Speculative ideas:** creative options not yet validated — **[Speculative]**.

## Non-negotiables (from project direction)
- Preserve the meditative, wordless, discovery-driven identity; avoid generic mobile-game loops, intrusive HUDs-as-objectives, and arbitrary mission checklists.
- Respect current technical reality: single-file `index.html`, Canvas 2D + Web Audio API, Capacitor Android, portrait mobile-first, offline-capable intent, low/mid Android WebView constraints (see `DHAW_PERFORMANCE_REPORT.md`, `DHAW_ENGINE_KNOWN_LIMITATIONS.md`).
- No engine migration or heavy runtime dependencies proposed as a requirement for the next version unless explicitly justified as optional with fallbacks.
