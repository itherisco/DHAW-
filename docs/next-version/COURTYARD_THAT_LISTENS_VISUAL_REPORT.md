# Courtyard That Listens — Visual & Gameplay Validation Report

## Status: **BLOCKED (browser/Android visual gameplay not executable in this shell)**

## What was attempted
- Searched for browser automation/runtime tools: no Playwright package, no system Chrome/Chromium binary found.
- `npx` shim unavailable in this shell (`mise` shim error), and no local Playwright install detected.
- No Android device attached (`adb devices -l` returned no devices).

## What was validated instead (non-visual)
- Automated gameplay logic tests: **140/140 PASS** (`/usr/bin/node test-runner.js`).
- Browser-stubbed Node VM smoke of the courtyard chain (direct resonance/object calls) confirms the code path reaches:
  - water ripple/glow/link
  - fountain noticing/awakening
  - listening wall awakening/reveal
  - hidden symbol revealing
  - idempotent discovery recording
- Evidence: `docs/next-version/COURTYARD_THAT_LISTENS_EVIDENCE/chain-smoke.txt`, `docs/next-version/COURTYARD_THAT_LISTENS_EVIDENCE/test-run.txt`.

## Required manual/browser validation (not completed)
The following could **not** be visually confirmed here and must be checked on a real browser/device:
1. Courtyard arrival: no tutorial/quest marker; environment readable in nocturnal palette.
2. Proximity response near fountain/water/listening wall is subtle and understandable.
3. GATHER/PULSE causes visible resonance travel through water channel.
4. Fountain awakens with restrained, local light/ripple response (no washout).
5. Listening wall reveals hidden structure clearly but briefly.
6. HiddenSymbol reacts via wall resonance path (WALL_LISTEN) at ordinary gameplay scale.
7. Meaningful discovery feels discoverable (not scripted UI).
8. Transient traces fade naturally (ripples/glow/reflection/reveal pulse).
9. Revisit consequence visible after discovery/restart.
10. Contextual stillness near awakened fountain triggers once, subtly, with cooldown/cancel.
11. No visual clutter, no overlapping/blinding effects, no geometry/collision/navigation defect.
12. Existing gameplay still playable (FLOW/GATHER/PULSE/camera/objects/progression).

## Performance / Android status
- No browser frame-time capture (no browser).
- No Android runtime profiling (no attached device/emulator session).
- Static/perf-safety measures in code: bounded resonance queue/guard, visited-set cycle protection, per-pair cooldown, no new per-frame allocations in new logic beyond existing patterns, transient effects fade and are capped by existing object systems.
- Android sync command succeeded; no APK build/install performed.

## Evidence produced
- `docs/next-version/COURTYARD_THAT_LISTENS_EVIDENCE/test-run.txt`
- `docs/next-version/COURTYARD_THAT_LISTENS_EVIDENCE/chain-smoke.txt`

## Honest acceptance note
Visual acceptance is **not claimed**. Automated tests pass, but browser gameplay validation and physical-device validation remain required.
