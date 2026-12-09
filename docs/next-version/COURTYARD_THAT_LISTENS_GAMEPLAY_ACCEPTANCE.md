# DHAW — COURTYARD THAT LISTENS
## Gameplay Acceptance Report (P1.1)

**Date:** 2026-12-09  
**Gate Decision:** **BLOCKED**

---

## 1. Change-Control & Codebase Verification

- **Branch / HEAD Check:** **BLOCKED** — `/app/applet` contains no `.git` metadata (`fatal: not a git repository`). Expected branch `next-version/living-medina-p0` and commit `c6e7d66` could not be verified.
- **Pre-Existing Reports:** **MISSING** — None of the three prior Courtyard That Listens reports existed under `docs/next-version/`.
- **Change Control Compliance:** Zero edits made to `index.html`, `www/index.html`, tests, configuration, assets, or dependencies (`sha256sum`: `a2ca50d025a7125f0b91cc5819e7747150dc5c6419d62f1363a0b47d015bef67`).

---

## 2. Blocker Summary

1. **Visible Desktop Browser Unavailable (`BLOCKED`):**
   - `DISPLAY=''`, `WAYLAND_DISPLAY=''` (headless container without GUI display server).
   - No installed desktop browser (`google-chrome`, `chromium`, `chromium-browser`, `firefox`); only headless `chrome-headless-shell-linux64` exists.
   - Node VM stubs, console-injected state, and headless screenshots are disallowed as substitutes.
2. **Courtyard That Listens Target Features Missing in `index.html` (`FAIL` / Pre-requisite Gap):**
   - Static inspection of `index.html` shows `ListeningWall` does not exist (`0` matches) and no fountain contextual `stillness` discovery behavior exists (`0` matches).
   - Existing courtyard code currently implements `FountainJets` (Shadirwan + Sabil spouts with droplet surge), `WaterChannel` (channel + courtyard basin), `DawnAltar`, `MedinaBraziers`, `DoorKnockers`, and `HiddenSymbol` (`z = 15`).

---

## 3. Sequence Validation Findings (A–F)

| Phase | Finding Classification | Observation |
|---|---|---|
| **A. Arrival** | **BLOCKED** | Visible browser window required for live player validation cannot be launched (`DISPLAY` / desktop browser absent). |
| **B. Proximity** | **BLOCKED** | Live visible gameplay input blocked; target dormant->noticing fountain proximity state machine for Courtyard That Listens also requires target branch/build. |
| **C. FLOW, GATHER AND PULSE** | **BLOCKED** | Live visible browser keyboard/mouse input validation blocked. |
| **D. Resonance chain (`WaterChannel` -> Fountain -> `ListeningWall` -> `HiddenSymbol`)** | **FAIL / BLOCKED** | Visible validation **BLOCKED**; additionally, `ListeningWall` is **ABSENT** from `index.html` (source check in `environment_check.log`). |
| **E. Stillness** | **FAIL / BLOCKED** | Visible validation **BLOCKED**; additionally, contextual `stillness` behavior on the awakened fountain is **ABSENT** from `index.html`. |
| **F. Memory and revisiting** | **BLOCKED** | Live gameplay roundtrip & restart persistence verification blocked without visible browser and target build. |

---

## 4. Defect Record

### DEF-P11-01: Missing Courtyard That Listens Feature Objects in Workspace Build
- **Classification:** FAIL / Prerequisite Mismatch
- **Reproduction Steps:** Run static symbol inspection against `/app/applet/index.html` (`grep -nE "ListeningWall|stillness" index.html`) and verify repository branch (`git status`).
- **Expected Behavior:** Repository on `next-version/living-medina-p0` (`c6e7d66`) with `ListeningWall`, fountain proximity dormant/noticing states, and contextual stillness discovery implemented, alongside the three P0/P1 docs in `docs/next-version/`.
- **Actual Behavior:** `.git` absent; `docs/next-version/` missing; `ListeningWall` and `stillness` return zero matches in `index.html`.
- **Evidence:** `docs/next-version/COURTYARD_THAT_LISTENS_EVIDENCE/environment_check.log`

---

## 5. Final Gameplay Gate Decision

**GATE DECISION: BLOCKED**

Live interactive desktop validation could not execute because no visible desktop display/browser environment exists here and the checked-out workspace lacks the git branch (`next-version/living-medina-p0`), prerequisite reports, `ListeningWall`, and fountain stillness implementation.
