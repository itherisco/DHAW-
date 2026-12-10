# Courtyard That Listens — Implementation

## Scope / identity preserved
- Evolution of existing `index.html` only (no new engine, no new controls, no new endings).
- Kept one continuous Medina, one luminous player entity, existing FLOW/GATHER/PULSE, existing camera/world/render/object/progression systems.
- No new dependencies. No quest UI/tutorial/markers.

## Baseline inspected (before changes)
- Branch: `next-version/living-medina-p0`
- HEAD: `c6e7d66` (`docs: record blocked M4 physical gameplay validation attempt`)
- Working tree was already dirty (`index.html` modified) with courtyard-foundation work present.
- Baseline automated suite reproduced: `93/93` passing (`/usr/bin/node test-runner.js`).

## What already existed (confirmed in code)
- `Renderer.renderLighting()` controlled vignette + bounded local radial lights.
- `World.update()` / `World.pulseLightNear()` for light breathing/proximity/pulse boost.
- `onWormPulse()` emitted PULSE resonance, pulsed nearby light, recorded pulse memory.
- `WaterChannel` with ripples, connector channel, glow pulse, timed `memoryReflection`, fountain signal call.
- `CourtyardFountain` object (dormant/noticing/awakened, proximity/pulse/water-signal response, reset).
- `ListeningWall` object (dormant/listening/awakened, reveal/pulse response, reset).
- `HiddenSymbol` with `WALL_LISTEN` handler and PULSE reveal behavior.
- DiscoveryManager id/category dedupe-by-seen-key behavior and SaveManager local night-save system.
- New objects registered/reset/artwork-exported.

## What was changed (this pass)

### 1) Resonance safety (core)
File: `index.html` (`Resonance`)
- Added re-entrancy guard (`processing`).
- Added per-event `visited` map (source marked visited) to prevent circular activation loops.
- Kept bounded propagation depth (`CONFIG.MAX_RESONANCE_DEPTH`, existing config).
- Added per-connection `lastFired` pair cooldowns in addition to source cooldown.
- Added queue/guard caps (`MAX_SIMULTANEOUS_EVENTS`, loop guard 64, queue cap 32) to prevent uncontrolled growth.
- Reset now clears events, processing flag, cooldowns, and `lastFired`.

### 2) Courtyard That Listens cohesive chain
Files: `index.html`
- **WaterChannel**: kept transient ripples/glow/memory reflection; pulse in main/connector channel records idempotent discoveries, links/carries signal to fountain.
- **CourtyardFountain** (existing object, courtyard basin edge at `z=37.5`): receives water signal and direct pulse; awakens (`DORMANT -> NOTICING -> AWAKENED`); emits bounded courtyard resonance (`emitCooldown`) to propagate to listening wall; preserves transient glow/ripples; revisit glow consequence when re-pulsed after awakening.
- **ListeningWall** (existing object, moved to courtyard-adjacent wall `x:-9.4, y:1.7, z:34.0`): proximity -> `LISTENING`; pulse or connected courtyard water/fountain resonance -> `AWAKENED`; emits `WALL_LISTEN` (existing path) with strength payload; records `wall_listened` once.
- **HiddenSymbol**: keeps existing `WALL_LISTEN` reaction path (reveals symbol) and PULSE threshold behavior; also accepts architectural PULSE relay from `listeningWall` source as a bounded safety-compatible relay (does not replace WALL_LISTEN path).
- **Resonance connections**: added `waterChannel -> listeningWall`, `courtyardFountain -> listeningWall` (conditional) while preserving existing connections.

### 3) Contextual stillness reaction (existing object only)
File: `index.html` (`CourtyardFountain`)
- Triggers only when fountain is awakened, player is near (`<3.2`), not gathering, input/worm speed below small thresholds, after sustained stillness (`~2.4s`).
- Cooldown (`10s`) and trigger latch prevent repeats; cancels/resets when movement/context changes.
- Response is subtle/transient: basin memory glow + small ripple + soft tone + idempotent celebration discovery (`fountain_stillness`).
- No UI prompt, no control lock, no forced wait.

### 4) Environmental memory (three lifetimes)
- **Transient (no save):** water ripples, water glow pulse, water memory reflection (timed alpha fade), fountain pulse glow, listening-wall reveal glow decay (when not permanently awakened), stillness/revisit halo fade, sparks/light pulse boosts.
- **Session:** object states and cooldown/trigger flags reset on object reset/new night; resonance cooldowns reset.
- **Persistent (minimal, existing save architecture):** extended `SaveManager` (same key/schema object) with `discoveredKeys` map + `hasDiscovered/markDiscovered`; `DiscoveryManager.record()` writes only minimal key when a first discovery is recorded. Fountain reads remembered key on init and restores a subtle revisit consequence (small glow/linked memory) after restart. No second save/progression system; no per-frame writes.

### 5) Discovery idempotency / lifecycle
- `DiscoveryManager.record()` now returns early for already-seen key (prevents duplicate records/profile inflation).
- Repeated fountain/wall/symbol/water interactions do not duplicate meaningful discovery records.
- Existing reset paths preserved; fountain/listening wall/water transient fields reset.

## Final interaction sequence (intended)
1. Player enters Forgotten Courtyard (existing zone) — no tutorial/marker.
2. Fountain/water respond subtly to proximity (ripples/surface/glow) and GATHER can warm fountain response.
3. Player uses GATHER/PULSE near water/courtyard.
4. PULSE travels through existing water channel (ripples/glow; occasional transient water-memory reflection).
5. CourtyardFountain receives water signal / direct pulse and awakens.
6. Fountain emits bounded resonance; ListeningWall reveals/awakens through connected resonance.
7. ListeningWall emits `WALL_LISTEN`; HiddenSymbol reacts through existing WALL_LISTEN path (and bounded architectural relay), revealing symbol.
8. Meaningful discoveries recorded once (`water_memory`/`water_activated` as applicable, `fountain_awakened`, `wall_listened`, `symbol_revealed`).
9. Transient traces fade (ripples, glows, reflection, reveal pulse).
10. Returning/re-pulsing after discovery shows subtle consequence (fountain revisit glow; remembered glow after reload for discovered fountain).
11. Contextual stillness: standing calmly near awakened fountain can trigger one subtle basin response (cooldown/cancel-safe).

## Files modified
- `index.html` — resonance safety, courtyard chain wiring, fountain stillness/revisit memory, listening wall courtyard placement/connection, hidden symbol relay acceptance, minimal SaveManager discovery-key persistence, registration/connection updates.
- `test-harness.js` — added `Courtyard That Listens` automated coverage.
- `test-runner.js` — exposed new courtyard globals for tests.
- `www/index.html` — synced from `index.html` (build/cap sync).
- `docs/next-version/COURTYARD_THAT_LISTENS_*` reports/evidence (this task).

## Notes / constraints
- Did not modify the three existing endings.
- Did not add new zones, objects/classes, controls, quest systems, combat, or dependencies.
- Did not wipe/reset unrelated user work.
