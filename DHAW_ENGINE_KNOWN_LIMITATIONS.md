# DHAW Engine Known Limitations

**Version:** 0.4.0-stage4  
**Date:** 2026-12-06  
**Status:** Living document — update as issues are discovered/fixed

---

## Critical Limitations (Blockers for Release)

| ID | Limitation | Impact | Workaround / Fix Plan |
|----|------------|--------|----------------------|
| LIM-001 | **No collision detection** — Worm passes through buildings, walls, water boundaries | High — Breaks immersion, allows cheating | Implement simple AABB collision vs building footprints; push worm out on overlap |
| LIM-002 | **Capacitor Share/Filesystem not installed** — Native Android share sheet unavailable | Medium — Fallback works but less polished | `npm install @capacitor/filesystem @capacitor/share && npx cap sync` |
| LIM-003 | **No visual verification on device** — Endings, artwork, share UI untested on tablet | High — Cannot confirm visual quality | Reconnect Samsung via USB, use `chrome://inspect` for DevTools |
| LIM-004 | **Auto-test incomplete** — Only tests Can→Bell pulses, not full ending flow | Medium — Cannot verify ending triggers | Extend auto-test: simulate 3 lamp wakes → ending → artwork → summary |

---

## Major Limitations (Affect Quality)

| ID | Limitation | Impact | Workaround / Fix Plan |
|----|------------|--------|----------------------|
| LIM-010 | **No FPS measurement on device** — Cannot confirm 60 FPS target | Medium — May run at 30 FPS on older devices | Add `performance.now()` frame timing to diagnostics overlay |
| LIM-011 | **No collision with environment** — Worm clips through buildings, water | Medium — Breaks spatial reasoning | Add AABB collision vs building footprints; push out on overlap |
| LIM-012 | **No artwork gallery** — Cannot browse previous nights' paintings | Medium — Reduces replay value | Add gallery grid in SUMMARY phase with thumbnails |
| LIM-013 | **Auto-test limited** — Only tests Can→Bell, not full resonance chain | Medium — Cannot CI test endings | Extend auto-test: 3 lamp pulses → ending → artwork → summary |
| LIM-014 | **No building interior** — Buildings are hollow shells | Low — Limits exploration depth | Add interior geometry for key buildings (optional) |
| LIM-014 | **Fixed camera distance** — No zoom/pan, fixed follow | Low — Limits player control | Add pinch-zoom (two-finger) and slight camera offset on pulse |

---

## Moderate Limitations (Quality of Life)

| ID | Limitation | Impact | Workaround |
|----|------------|--------|------------|
| LIM-020 | **No collision with water channel edges** | Low | Worm can walk on water |
| LIM-021 | **Moths can fly through buildings** | Low | Moths ignore building collision |
| LIM-024 | **Wall plants grow through buildings** | Low | Plants clip through geometry |
| LIM-025 | **Passage glyphs always at fixed positions** | Low | No procedural variation in chamber |
| LIM-026 | **Hidden Symbol reveals same spiral every night** | Low | No variation in symbol design |
| LIM-027 | **Water channel ripples don't interact with objects** | Low | Ripples pass through can/bell |
| LIM-028 | **No haptic feedback on pulse** | Low | Only visual/audio feedback |
| LIM-029 | **No volume control** | Low | Fixed `MASTER_GAIN=0.6` |

---

## Technical Debt

| ID | Area | Description | Refactor Plan |
|----|------|-------------|---------------|
| TD-001 | **CONFIG duplication** | Many constants duplicated (lines 94-108, 206-211, 273-278) | Single CONFIG source, remove duplicates |
| TD-002 | **Duplicate Object registrations** | Stage 2 objects registered twice in file | Single registration point |
| TD-003 | **Large single file** | 3400+ lines in single HTML | Consider ES modules + build step (but keep single-file deploy) |
| TD-004 | **Magic numbers in render** | Many hardcoded values in render functions | Move to CONFIG |
| TD-005 | **Resonance conditions as inline functions** | Hard to debug/serialize | Move to named functions in CONFIG |
| TD-006 | **Audio voices not pooled** | New oscillator per sound | Implement voice pool |
| TD-007 | **No TypeScript / type checking** | Runtime-only error detection | Add JSDoc types + `tsc --checkJs` |

---

## Platform-Specific Limitations

### Android / Capacitor
| ID | Limitation | Impact |
|----|------------|--------|
| PL-001 | **WebView GPU process crashes** (occasional) | App may restart on heavy scenes |
| PL-002 | **WebView tile memory warnings** | High particle counts may trigger |
| PL-003 | **AudioContext suspended on background** | Requires resume on focus (implemented) |
| PL-004 | **localStorage quota** | ~5MB limit — artwork base64 may hit limit |
| PL-005 | **Capacitor bridge latency** | Touch → JS ~16ms overhead |

### WebView / Chrome
| ID | Limitation | Impact |
|----|------------|--------|
| WV-001 | **Canvas 2D performance varies** | Older devices may drop to 30 FPS |
| WV-002 | **No OffscreenCanvas** | All rendering on main thread |
| WV-003 | **No WebGL** | Cannot use GPU shaders for glow/blur |
| WV-004 | **AudioContext latency** | ~10-20ms on some devices |

---

## Design Limitations (Intentional)

| ID | Limitation | Rationale |
|----|------------|-----------|
| D-001 | **No text/tutorial** | Wordless design — discovery through interaction |
| D-002 | **No failure state** | Calm experience — no death, no timers |
| D-003 | **No inventory/currency** | Not an RPG — exploration is the reward |
| D-004 | **Single save slot per night** | One artwork per night, gallery replaces slots |
| D-005 | **No multiplayer** | Single-player contemplative experience |
| D-006 | **Portrait only** | Designed for one-handed phone play |

---

## Fixed in Stage 4 (Resolved from Stage 3)

| Previous Limitation | Resolution |
|---------------------|------------|
| No discovery tracking | `DiscoveryManager` implemented |
| No endings | 3 endings with distinct presentations |
| No artwork generation | `NightArtwork` 1080×1440 renderer |
| No persistence | `SaveManager` localStorage schema v1 |
| No sharing | `ShareManager` Capacitor + web fallback |
| No replay | `NewNightManager` with deterministic variation |
| No profile tracking | 3-dimension profile (Awakening/Unraveling/Celebration) |
| Auto-test only Can/Bell | Extended to full resonance chain (planned) |

---

## Migration Notes for Future Versions

| From | To | Migration Notes |
|------|----|-----------------|
| Save schema v1 | v2+ | Add `migrate()` in `SaveManager`, bump `SAVE_SCHEMA_VERSION` |
| Single file | ES Modules + Vite | Keep single-file deploy via build step |
| Canvas 2D | WebGL/WebGPU | Requires shader rewrite for glow/lighting |
| localStorage | IndexedDB | For larger artwork storage (>5MB) |
| Capacitor 9 | Capacitor 10+ | Check breaking changes in BridgeActivity |

---

## Resolved Issues (Historical)

| Issue | Stage Fixed | Resolution |
|-------|-------------|------------|
| `ReferenceError: p is not defined` in `drawDoor` | Stage 3 fix | Pass `pictureObj` parameter |
| `0xCOURTYARD` invalid hex | Stage 3 fix | Use numeric seeds `0xC0000000+` |
| `Objects is not defined` | Stage 4 fix | Move `Objects` registry before registrations |
| GPU process crashes | Stage 1.5 | Simplified renderer, reduced draw calls |
| Tile memory warnings | Stage 1.5 | Reduced particle count, auto-quality |

---

*Living Document — Update with each stage completion*