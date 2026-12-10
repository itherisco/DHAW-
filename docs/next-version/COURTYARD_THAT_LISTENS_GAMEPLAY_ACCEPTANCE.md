# Courtyard That Listens — Gameplay Acceptance

## Scope / constraints
- Validation-only. No implementation or visual patching performed.
- No JS console commands, no direct game-state mutation, no test shortcuts.
- Did not clear/reset existing saves.

## Test conditions
- Branch/HEAD: `next-version/living-medina-p0` @ `c6e7d66`
- Visible browser: Firefox (`/usr/bin/firefox`) on Hyprland Wayland, LVDS-1 1366x768.
- Game served locally: `python3 -m http.server 4173 --bind 127.0.0.1` (existing Python runtime; no new deps). `index.html` loaded in Firefox.
- Existing save not cleared. (No isolated test profile mechanism was used/required because interactive gameplay could not be driven.)

## Sequence results

### A. Arrival
- **BLOCKED**. Game page/window loaded visibly (screenshot evidence), but I could not move the player through normal pointer input to reach/confirm courtyard arrival state. No gameplay mutation used.

### B. Proximity
- **BLOCKED**. Cannot approach/move away/return via normal pointer controls (no pointer injector available on Wayland session).

### C. FLOW, GATHER AND PULSE
- **BLOCKED**. Controls are pointer-only in code; no keyboard controls available. Could not execute normal movement, gather, or pulse.

### D. Resonance chain
- **BLOCKED**. Cannot trigger/observe water->fountain->listening wall->hidden symbol chain through normal gameplay.

### E. Stillness
- **BLOCKED**. Cannot position player near awakened fountain and perform natural stillness/cancel/cooldown checks.

### F. Memory and revisiting
- **BLOCKED**. Cannot create a verified first-discovery state via normal gameplay, then revisit/restart to distinguish transient vs persistent consequence. Existing save was preserved.

## Non-visual supporting evidence (not acceptance proof)
- Prior automated tests reported by implementation pass: 140/140 PASS (see `COURTYARD_THAT_LISTENS_TEST_REPORT.md`).
- Code-path smoke (browser-stubbed VM, not visual proof): `COURTYARD_THAT_LISTENS_EVIDENCE/chain-smoke.txt` shows water/fountain/wall/symbol state transitions and discovery key recording.
- These do **not** satisfy the requested visible gameplay acceptance criteria.

## Defects found
- No reproducible gameplay defect observed (interactive gameplay could not be exercised).

## Gameplay acceptance decision
**BLOCKED** — environment lacks a usable input path for normal pointer/touch-equivalent gameplay in the visible browser session.
