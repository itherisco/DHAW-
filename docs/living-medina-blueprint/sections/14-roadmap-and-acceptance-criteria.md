# 14 — Prioritized Development Roadmap with Implementation Phases and Acceptance Criteria

## Principles
- **No baseline changes during this design phase** (this document assumes approval gates before code work).
- Each phase ends with a **reviewable artifact**: code diff + screenshots + test notes.
- Prefer **small PRs** that can be reverted independently.

## P0 — Lock baseline and measurement (pre-implementation gate)
**Goals:** reproducible builds, known-good reference.
- Tag/release note the current commit `62ee8ee` as “design-freeze baseline” in your process (git tag suggested, not done here).
- Document toolchain: Node, Java (mise), Gradle, Capacitor CLI versions used for last successful deploy (from `README.md` / reports).
- Run: `npm ci` (or install per lock), `node test-runner.js`, `npm run lint` (record results), `npm run build`, `npm run sync` (record hashes of `index.html` vs `www/index.html`).
- Capture **baseline screenshots** on one reference Android device: Alley, Courtyard, Passage, Summary UI (save to `test-evidence/baseline-<date>/`).

**Acceptance criteria:**
- `node test-runner.js` exits 0 with same 93/93 (or updated count with rationale).
- APK installs and launches to PLAYING state without JS fatal errors in logcat (smoke).
- Baseline images committed or archived with SHA manifest.

## P1 — Visual language implementation (Canvas 2D)
**Goals:** apply palette/material rules, add cached noise/overlays, refine lighting layers per sections 04–05.
- Implement **offscreen noise tiles** (init once) and apply to plaster/base walls at low alpha.
- Refine lighting: reserve/low-light visuals for Worm, tune mood overlays for readability.
- Add **2–3** architectural detail upgrades (e.g. door studs lines, grille hints on hero windows, tile band expansion) — small batches.

**Acceptance criteria (per batch):**
- Visual: screenshots show improved material depth; no new “neon” artifacts.
- Performance: frame time median not worse than baseline by >15% on reference device (document measurement method).
- Functional: all existing interactions unchanged (manual smoke: drag/gather/pulse, one resonance chain, open Archive).

## P2 — Gameplay clarity and living-world feedback
**Goals:** stronger feedback signatures, documented resonance registry, optional subtle cues.
- Implement pulse/gather feedback enhancements (section 07 P0).
- Add consistent **audio+visual signature** mapping per object class (section 10 table start).
- Produce `docs/living-medina-blueprint/sections/08-registry.md` (or table in 08) generated manually from code review of `Resonance.register` calls.

**Acceptance criteria:**
- Playtest (3 people, notes): ≥2/3 can explain “what happened” after a Bell/Window/CAN chain without being told.
- No regression in `test-runner.js`.
- Resonance debug (when enabled) shows expected chains for scripted test pulses (document procedure).

## P3 — Zone depth and replay
**Goals:** alley/courtyard/passage readability and mood, Murals/Lanterns/Gate/Altar narrative clarity, New Night perceptibility.
- Implement zone tweaks from section 06 (authored vignettes, arch framing, niche suggestions) — only if perf allows.
- Tune `NewNightManager` variation visibility (section 09) with playtest.
- Polish SUMMARY/Gallery messaging (poetic, not spreadsheet) if in scope.

**Acceptance criteria:**
- New Night shows at least one obvious environmental difference within first 30 seconds (tester observation log).
- PassageGate/Altar unlock cues understandable without reading code (playtest notes).
- Save/load still works across app restart (manual test).

## P4 — Audio cohesion
**Goals:** ambient beds per zone/mood, sonification refinements, mix balance.
- Add or refine synthesized beds with crossfades; implement spatial panning where cheap.
- Ensure voice limits respected; no clipping.

**Acceptance criteria:**
- Mute/unmute works reliably.
- No sustained voice-node leaks (monitor in DevTools performance/audio if available, or stress test for 5 minutes).
- On reference device, audio does not cause audible underruns in normal play (subjective pass).

## P5 — Release hardening
**Goals:** prepare next playable candidate.
- Device matrix smoke: at least one low-tier and one mid-tier Android (or documented equivalents).
- Verify Share/Save on device (native paths where available).
- Update `README.md` / release notes with new version story (preserving “Sleeping City” legacy note if desired).
- Final regression: `test-runner.js`, lint, full manual checklist from `DHAW_EXTERNAL_PLAYTEST_PLAN.md` adapted.

**Acceptance criteria:**
- All P0–P4 acceptance items signed off in a short release checklist doc.
- No P0/P1 bugs open from playtest log.
- APK artifact archived with SHA-256 and git SHA.

## Ongoing governance
- **Every PR** that touches visuals must include before/after screenshots.
- **Every PR** that touches `Resonance.register` or discovery thresholds must include a short rationale and test notes.
- **No** new external runtime dependencies without a written tradeoff (size, maintenance, offline, licensing).

## Traceability
This roadmap implements the blueprint sections 01–13; deviations must be recorded in commit messages or a `DECISIONS.md` created at implementation time (not in this design phase).
