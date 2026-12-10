# Courtyard That Listens — Visual Acceptance

## Scope / constraints
- Validation-only pass. No gameplay/source/config/asset/dependency changes made.
- No JS console commands, no game-state mutation, no test shortcuts used for gameplay.
- Existing working tree preserved (pre-existing dirty files left untouched).

## Environment
- Date: 2026-12-09T15:59:24+01:00
- Branch/HEAD: `next-version/living-medina-p0` @ `c6e7d66`
- Worktree status at validation start: modified `index.html`, `test-harness.js`, `test-runner.js`, `www/index.html`; untracked prior Courtyard reports/evidence.
- Desktop: Hyprland Wayland session (`DISPLAY=:0`, `WAYLAND_DISPLAY=wayland-1`, monitor `LVDS-1 1366x768@60Hz`).
- Browser available: Firefox (`/usr/bin/firefox`).
- Server used (existing tool): `python3 -m http.server 4173 --bind 127.0.0.1` serving repo root; `GET /index.html` returned `HTTP 200` (282819 bytes).

## Visible browser launch evidence
- Launched Firefox visibly in Hyprland: window `Dhaw — The Sleeping City — Mozilla Firefox` (addr `0x564833fcc8a0`, workspace 2, 651x718, visible).
- Screenshot captured (real visible window crop): `docs/next-version/COURTYARD_THAT_LISTENS_EVIDENCE/browser-visible-load.png`.
- Desktop context screenshot: `docs/next-version/COURTYARD_THAT_LISTENS_EVIDENCE/desktop-workspace2-context.png`.

## Blocker (prevents required gameplay validation)
- Dhaw input is pointer-driven (`pointerdown/move/up` handlers; no keyboard movement/gather/pulse controls found in `index.html`).
- No pointer-input injection tool available on this system (`ydotool`/`dotool`/`xdotool`/`wlrctl` absent; `hyprctl dispatch` has no mouse click dispatcher). Wayland+Hyprland session cannot be driven by X11-only tools.
- Result: I could launch and visibly render the game, but could not perform normal pointer/touch-equivalent FLOW/GATHER/PULSE/stillness/revisit interactions. Required interactive sequence is therefore untestable without fabricating input.

## Checklist (required)
| Item | Status | Evidence / note |
|---|---|---|
| 1. Courtyard arrival screenshot | BLOCKED (interactive arrival state) | Visible load screenshot only: `browser-visible-load.png`. Cannot confirm courtyard-specific arrival state via normal gameplay movement. |
| 2. Fountain before proximity | BLOCKED | No pointer control to position player near/away from fountain. |
| 3. Fountain responding to proximity | BLOCKED | No pointer control. |
| 4. GATHER near the fountain | BLOCKED | No pointer control; no keyboard alternative. |
| 5. Water-channel pulse response | BLOCKED | No pointer control. |
| 6. Fountain awakening | BLOCKED | No pointer control. |
| 7. ListeningWall reveal | BLOCKED | No pointer control. |
| 8. HiddenSymbol reaction | BLOCKED | No pointer control. |
| 9. Stillness reaction | BLOCKED | No pointer control / cannot perform natural stillness near awakened fountain. |
| 10. Courtyard after discovery | BLOCKED | No pointer control. |
| 11. Courtyard after restart | BLOCKED | Restart without deleting/resetting save is possible in principle, but cannot reach/verify courtyard discovery state first by normal gameplay. |

## Visual assessment (limited to visible load frame)
- PASS (limited): Game loads in visible Firefox window; nocturnal scene renders; no obvious crash/blank page.
- BLOCKED: Courtyard composition, proximity/ripple/glow visibility at gameplay scale, GATHER/pulse readability, wall reveal, hidden symbol reaction, water-memory reflection quality, stillness cue, revisit consequence, and post-restart consequence. No close-up-only judgments made (no gameplay close-ups obtainable).

## Visual acceptance decision
**BLOCKED** — visible browser render confirmed, but required interactive courtyard visual acceptance cannot be completed without a real pointer/touch input path.
