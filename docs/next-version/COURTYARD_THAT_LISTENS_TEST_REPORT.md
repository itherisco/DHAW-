# Courtyard That Listens — Test Report

## Environment
- Date: 2026-12-09
- Branch/HEAD: `next-version/living-medina-p0` @ `c6e7d66` (working tree dirty before/after task; no commit made)
- Node: `v26.12.0` (`/usr/bin/node`)
- npm shim unavailable via mise in shell (`npm`/`npx` shim error), so Node binaries were used directly.

## Baseline (before this pass)
- Command: `/usr/bin/node test-runner.js`
- Result: **93/93 passed** (existing suite reproduced)

## Automated tests added (this pass)
Added `testCourtyardThatListens()` in `test-harness.js` and exposed required globals in `test-runner.js`.

Coverage added:
- Fountain state transitions: `DORMANT -> NOTICING -> AWAKENED` (water signal + direct pulse).
- Water pulse carries signal to fountain / connector ripple + glow + link state.
- Listening wall transitions: `DORMANT -> LISTENING -> AWAKENED` (proximity + pulse).
- `WALL_LISTEN` propagation to HiddenSymbol (registered resonance path).
- Resonance circular protection (A<->B no infinite loop).
- Resonance depth limit enforced (`CONFIG.MAX_RESONANCE_DEPTH`).
- Resonance cooldown blocks rapid repeat firing; allows after cooldown.
- Contextual stillness: no early trigger, movement cancels timer, sustained stillness triggers once, glow fades (transient), cooldown/latch behavior.
- Discovery idempotency (same key recorded once; profile not inflated).
- Reset/lifecycle clears transient courtyard state (fountain/wall/water).
- Save/reload compatibility: minimal discovery key persisted in existing SaveManager save data; fountain remembered consequence restored after reload.
- Repeated fountain pulses do not duplicate awakening discovery.
- Courtyard chain reaches wall/symbol from fountain-area pulse (fountain awakened, wall awakened, symbol revealing).

## Commands run / results
| Check | Command | Result |
|---|---|---|
| Existing + new unit/integration harness | `/usr/bin/node test-runner.js` | **PASS 140/140** |
| Lint (direct eslint binary; npm shim unavailable) | `/usr/bin/node ./node_modules/eslint/bin/eslint.js server.js test-harness.js test-runner.js` | **PASS** (exit 0, no output) |
| Build (project build script equivalent) | `/usr/bin/node -e "require('fs').mkdirSync('www',{recursive:true}); require('fs').copyFileSync('index.html','www/index.html');"` | **PASS** |
| Capacitor Android sync | `/usr/bin/node ./node_modules/@capacitor/cli/bin/capacitor sync android` | **PASS** (`Sync finished in 0.282s`) |
| Courtyard chain smoke (browser-stubbed VM harness) | inline Node VM script (`docs/next-version/COURTYARD_THAT_LISTENS_EVIDENCE/chain-smoke.txt`) | **PASS (code-path smoke)** |

## Evidence
- `docs/next-version/COURTYARD_THAT_LISTENS_EVIDENCE/test-run.txt` (full test run)
- `docs/next-version/COURTYARD_THAT_LISTENS_EVIDENCE/chain-smoke.txt` (chain smoke output summary)

## Regression / safety notes
- Existing 93 tests remained passing; total now 140/140.
- No new dependencies.
- No changes to ending selection/ending manager logic.
- Resonance now has visited-node cycle protection, per-pair cooldown, processing guard, bounded queue/loop.
