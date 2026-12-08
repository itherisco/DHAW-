# 07 — Worm, Controls, Interaction, and Gameplay Improvements

## 1. Evidence (current)
- `Worm`: `GATHER_SPEED = 25*0.01` (scaled in context), `GATHER_DELAY 0.45s`, `GATHER_FILL_TIME 1.1s`, `MIN_PULSE_ENERGY 0.35`, `PULSE_RADIUS 8`, `PULSE_DURATION 0.7s`, `lightReserve` 0.32–1.0 behavior described in comments, combo/echo system, secret spiral 5s hold, proximity hum, gather hum/chime, path history sampling [Evidence: `Worm` in `index.html`].
- Input: pointer down/move/up, `Camera.screenToGround` for targeting, swipe/tap handling including HUD/archive/summary branches [Evidence: `Input` in `index.html`].
- Resonance: pulse emits events consumed by objects with strength/distance conditions (examples in object files/sections of code: MetalCan needs sustained energy or strong pulse or repeated hits in some logic paths described earlier in conversation context? Verify in code when implementing — **do not assume** beyond what was read: “MetalCan personality Deep Sleeper - needs sustained energy or strong pulse or repeated pulses” was visible in a prior read snippet) [Evidence of pattern in earlier read; confirm exact numbers in implementation tickets].
- Haptics: `triggerHaptic` used in places [Evidence].

## 2. Player fantasy [Proposed]
“You are a careful glow learning the city’s moods.” Success feels like **attunement**, not reflex twitching (except gentle precision in placing pulses).

## 3. Problems to solve (from prompt + inferred)
- **Shallow moment-to-moment?** If players only “drag and occasionally hold/pulse,” deepen via **object-specific rhythms** and **environmental chaining goals** that are visible through world state, not menus.
- **Ambiguity:** “Did my pulse count?” — needs clearer feedback tiers (approach → in range → charged → fired).
- **Reserve anxiety:** low `lightReserve` should feel like **dusk**, not fail-state; communicate recovery sources (lights, water, blooms, gathering near sources — verify which exist).

## 4. Proposed improvements (prioritized)

### P0 — Feedback clarity (no new systems)
- **Pulse readiness arc:** strengthen gather ring visual (exists) — add **color shift** at `MIN_PULSE_ENERGY` threshold and a subtle **audio cue** distinct from hum (if not present). [Proposed]
- **Range hint:** when hovering in range of a “listening” object, show a **very faint concentric hint** tied to that object’s interaction radius (debug-style hidden normally? No — propose subtle, optional in quality settings) or rely on improved object glows. **Prefer object-side feedback first** (cheaper, clearer). [Proposed]
- **Haptic grammar:** short tap on gather start, medium on threshold reached, strong on successful awakening event (map to existing haptic calls where sensible). [Proposed]

### P1 — Meaningful reserve economy
- Document exact recharge sources from code (`lightReserve` updates in `Worm.update` and elsewhere) and tune **visibility**: UI-free bar is a design choice? Current HUD shows reserve line in `renderPlayingHUD` snippet context? (earlier read showed “res line…” in HUD area) — confirm and if present, keep unobtrusive; if not, consider a **diegetic** indicator (worm tail dimming) as primary. [Proposed — needs code confirmation of current HUD]
- **Proposed:** allow **slow passive recharge** in “safe” lit zones (courtyard center at night mood clear) as a gentle comfort, not exploitation.

### P2 — Interaction depth through object personalities (tune, don’t explode)
- Keep existing personalities (Metal Can deep sleeper, Bell immediate, Window shy, Symbol threshold) as **teaching steps** [Evidence of comments/behavior in prior reads]. Add **one new “lesson” object** only if it teaches a *new* verb; otherwise deepen existing ones (e.g. Window needs **two pulses in X seconds** — verify current timing in code).
- **Proposed:** introduce **“call and response”** micro-puzzles: pulse pattern timing (not complex rhythm game) — e.g. Bell-like object that responds to two pulses spaced ~1s apart — **only if** it fits meditative pace (test carefully).

### P3 — Movement feel
- Current follow uses exponential smoothing toward `targetPos` with collision resolution [Evidence]. **Proposed:** slightly increase perceived “weight” by adding a tiny **lag trail emphasis** in visuals when moving fast (aesthetic), not physics change.
- **Avoid:** stamina bars, fall damage, or speed penalties that feel punitive.

## 5. Controls (platform)
- **Touch (primary):** one-finger drag = FLOW target; hold still = GATHER (speed threshold `stillSpeed` logic) [Evidence]. Preserve.
- **Android back button / system gestures:** ensure they don’t conflict with immersive mode expectations (manifest already sets immersive behaviors in MainActivity) [Evidence]. Document edge cases.
- **No virtual buttons** in normal play [Proposed/consistent with minimal HUD].

## 6. Accessibility considerations [Proposed]
- Option to **increase pulse ring contrast** (future setting) — not implemented now.
- Haptics toggle exists via `CONFIG.ENABLE_HAPTICS`? Check code: `triggerHaptic` checks `CONFIG.ENABLE_HAPTICS` [Evidence]. Expose in Archive/settings UI if desired later.

## 7. Testing checklist (implementation phase)
- [ ] Time-to-first-pulse tutorial-free: can a new user produce a pulse in <30s? (playtest)
- [ ] Resonance feedback is distinguishable per object class (audio + visual A/B in notes).
- [ ] No input loss during rapid PointerEvents on low-end device (regression).
