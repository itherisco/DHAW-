# 12 — Existing-System Strengths, Weaknesses, and Improvement Opportunities

## 1. Strengths [Evidence]
- **Strong core mechanic scaffold:** FLOW/GATHER/PULSE with tunables and feedback hooks (audio, haptics, visuals) in `Worm`/`Input` [Evidence: `index.html`].
- **Systemic backbone:** `Resonance` graph + `Objects` registry enables composable interactions; `EnvironmentalMemory` adds persistence-within-night texture [Evidence].
- **Feature completeness for a “first arc”:** discoveries, three endings, artwork, save/share, new night variation, meta unlocks, multiple zones and interactive set (Murals, Lanterns, Gate, Altar, etc.) as described in reports and code [Evidence: `DHAW_AUTONOMOUS_DEVELOPMENT_REPORT.md`, `index.html`].
- **Testable logic layer:** Node harness runs 93/93 tests against mocked game module extraction [Verified (this pass): `node test-runner.js`].
- **Documentation density:** many stage/acceptance/performance reports aid institutional memory (also a risk if stale — must date-check).
- **Android packaging present:** Capacitor project, permissions minimal (`VIBRATE`, `WAKE_LOCK`) [Evidence: `AndroidManifest.xml`].

## 2. Weaknesses / risks [Evidence + Reported]
- **Visual identity vs aspiration gap:** repo states intent for authentic Tunis Medina mood; current rendering is stylized Canvas 2D with flat/lerped fills and procedural shapes — risk of “flat/digital” feel noted in master prompt context [Proposed diagnosis; aligns with `DHAW_MEDINA_VISUAL_DIRECTION.md` goals].
- **Monolithic `index.html`:** ~5955 lines makes safe iteration and onboarding harder; merge/conflict risk higher [Evidence: `wc -l index.html`].
- **Collision/interaction polish historically fragile:** reports mention collision gaps or emulator/viewport issues in past stages (e.g. visual recovery reports) — must be revalidated on current baseline [Evidence: `DHAW_ENGINE_KNOWN_LIMITATIONS.md`, various `DHAW_*REPORT.md` files].
- **Opacity in causality:** many resonance links and object rules live in code/comments; without a registry doc, tuning is error-prone [Proposed].
- **Device verification burden:** emulator instability reported; relying on physical device tests is necessary but slower [Evidence: reports].
- **Save/share platform variance:** native share depends on plugins/capacitor behavior; fallbacks exist but QA matrix is non-trivial [Evidence: `ShareManager` code, reports].

## 3. Improvement opportunities (mapped)
| Opportunity | Type | Priority hint |
|------------|------|----------------|
| Codify Medina visual spec into review checklist + palette tokens doc (done in principle here) | Process + docs | P1 |
| Add offscreen noise/texture caches for plaster/water | Visual tech | P1 |
| Improve resonance feedback signatures (sound + flash) per class | Gameplay feel | P1–P2 |
| Document full resonance registry from code | Engineering hygiene | P2 |
| Introduce optional “clarity mode” hints (very subtle) behind a debug/secret toggle first? Or playtest-gated | UX | P2 |
| Consider splitting `index.html` into ES modules with a build step | Engineering | P3 (high risk) |
| Expand automated tests for pure logic (Resonance math, discovery thresholds) in Node harness | Quality | P2 |

## 4. What NOT to change hastily
- **Resonance cooldown/depth numbers** without playtests — they shape pacing.
- **Ending thresholds** without data from real sessions — current values are tuned in code/tests context [Evidence: CONFIG + tests].
- **Core gesture model** (drag/hold/pulse) — identity-defining; iterate feedback, not verbs, first.

## 5. Quick wins [Proposed]
- Standardize all “awakening” cues to one gold flash profile.
- Add a single “first-time pulse” toast-like in-world cue only once (if not present) — optional, must be skippable in spirit (no modal block).
- Ensure `ENABLE_DIAGNOSTICS` off by default in production builds (verify `CONFIG.ENABLE_DIAGNOSTICS`) [Evidence: seen false in some reports].
