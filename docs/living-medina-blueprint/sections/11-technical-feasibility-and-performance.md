# 11 — Technical Feasibility and Performance Assessment

## 1. Evidence (current stack and constraints)
- **Stack:** Vanilla JS + Canvas 2D + Web Audio API, single `index.html` entry for game logic; Capacitor 9 wraps Android (`com.dhaw.game`, minSdk 26, target/compile 36) [Evidence: `package.json`, `capacitor.config.json`, Android gradle/manifest].
- **Rendering:** multiple canvas layers/buffers (`bgCanvas`, `lightCanvas`, main), painter’s algorithm depth sort for quads, additive lighting composites [Evidence: `Renderer`].
- **Performance systems:** `Engine` dt clamp, auto-quality tiers, DPR cap `CONFIG.DPR_CAP`, performance report documents targets and bottlenecks (particle/draw calls, darkness layer notes) [Evidence: `Engine`, `DHAW_PERFORMANCE_REPORT.md`].
- **Known limits:** no collision in some historical notes? `DHAW_ENGINE_KNOWN_LIMITATIONS.md` lists issues (e.g. collision gaps mentioned in summaries earlier); emulator instability in reports; Capacitor plugin notes in reports [Evidence: `DHAW_ENGINE_KNOWN_LIMITATIONS.md`, stage reports].
- **Tests:** Node `test-runner.js` mocks environment and validates logic (93/93) [Verified (this pass)]. No headless browser visual regression suite documented.

## 2. Feasibility matrix (proposed work vs current architecture)

| Proposal | Feasible now? | Notes |
|---------|----------------|-------|
| New HEX palettes, material color rules | Yes | Config/docs + careful edits |
| Procedural noise overlays (cached offscreen tiles) | Yes | One-time init + drawImage; watch memory |
| More gradient layers, mood refinements | Yes | Measure frame time |
| Authored balcony/door/grille details (extra quads/strokes) | Yes | Increase draw calls modestly if batched |
| Offscreen composited building “skins” per variant | Yes with care | Cache invalidation tied to seed/variant |
| Dynamic soft shadows (blurred) | Risky | Prefer fake static AO; avoid `ctx.filter` blur on Android WebView without spikes |
| Large image texture atlas (PNG) | Possible but caution | Repo copies `index.html`/`www` via Node script today; adding assets means managing `www/` sync and size. Prefer code-generated textures first. |
| WebGL renderer | **No (not proposed)** | Out of scope; would break single-file Canvas 2D approach and require major rewrite |
| True 3D models | No | Not aligned with current pipeline |

## 3. Performance budgets [Proposed targets]
- Maintain **≥30 FPS** on low-end target referenced in reports; aim **60 FPS** feel on mid devices. Re-measure after each visual phase.
- Cap new **additive `lighter` passes** to documented count (worm + N object glows + pulse). Profile with `renderDiagnostics` extended if needed.
- Noise tile generation: run in `init` paths, not in `frame`; total extra memory target < **2–5 MB** for tiles on mobile (estimate, validate).

## 4. Android/WebView specifics
- `hardwareAccelerated` implied by manifest defaults in practice; WebView versions vary — test on Chrome WebView reported in device logs historically [Evidence: reports mention WebView strings].
- Avoid `pointer-events`/layout thrash; game already uses canvas + fixed layout [Evidence].
- File size: single `index.html` is large (~5.9k lines now) — further growth should be **monitored**; consider splitting into modules only with a build step (major process change) — **not recommended for next version** unless necessary.

## 5. Testing strategy
- **Logic:** keep/extend `test-runner.js` for pure functions (color utils, resonance rules, save schema) — fast, CI-friendly. [Evidence of existing harness]
- **Visual:** manual screenshot matrix on 1 low-end + 1 mid Android device per phase (Alley/Courtyard/Passage, each mood if changed). Store in `test-evidence/` with dates.
- **Performance:** DevTools performance recordings on desktop Chrome for quick iteration + on-device spot checks.

## 6. Migration notes (if refactoring later)
- If ever moving to a build step: must preserve `npm run build` producing `www/index.html` equivalent or update Capacitor `webDir` flow — document before changing. [Evidence: `package.json` build script copies `index.html` to `www`]

## 7. Recommendations (prioritized)
1. **Measure first:** capture baseline FPS/frame time on target device before visual work.
2. **Cache everything cacheable:** noise tiles, pre-blurred dot sprites for glows if beneficial.
3. **Gate expensive effects by quality tier and by zone** (passage may allow less mist animation).
4. **Reject** any proposal requiring WebGL or large binary assets without an approved asset pipeline plan.
