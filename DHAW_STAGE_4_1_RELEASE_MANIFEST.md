# DHAW — Stage 4.1 Release Manifest

**Release Name:** DHAW — The Sleeping City, Stage 4.1 Release Candidate 1  
**Release Date:** 2026-12-06  
**Status:** FROZEN — Release Candidate (not production-certified)

---

## APK Information

| Property | Value |
|----------|-------|
| **Release Name** | DHAW — Stage 4.1 Release Candidate 1 |
| **APK Location** | `/home/bss/dhaw/releases/stage-4.1/DHAW-Stage-4.1-RC1.apk` |
| **Original Build** | `/home/bss/dhaw/builds/dhaw-stage4-mixed-profile-2026-12-06.apk` |
| **APK Size** | 8,254,720 bytes (8.25 MB) |
| **SHA-256** | `50af333397138c2464e166a5aef205084d6091c52b854f83b96a81eb8724ad51` |
| **Package Identifier** | `com.dhaw.game` |
| **Version Name** | `1.0.0-rc1` |
| **Version Code** | `1` |
| **Min SDK** | 26 (Android 8.0) |
| **Target SDK** | 36 (Android 14) |
| **Compile SDK** | 36 |

---

## Git Information

| Property | Value |
|----------|-------|
| **Git Commit** | `b10a729` (Stage 4.1-E: Final evidence closure) |
| **Git Tag** | `dhaw-stage-4.1-rc1` (annotated) |
| **Branch** | `master` |
| **Working Tree** | Clean (only build artifacts untracked) |

---

## Stage 4.1 Verification Summary

### Systems Implemented & Verified

| System | Status | Verification |
|--------|--------|--------------|
| **DiscoveryManager** | ✅ | 3-dimension profiles (Awakening/Unraveling/Celebration), spam prevention, deterministic ending selection |
| **EndingManager** | ✅ | 3 distinct endings (Awakening/Unraveling/Celebration) with 8s transition + 12s presentation |
| **NightArtwork** | ✅ | 1080×1440 offscreen canvas, 4 glow passes, ending-specific styles |
| **SaveManager** | ✅ | localStorage schema v1, 10-night rotation, base64 PNG artwork |
| **ShareManager** | ✅ | Capacitor Filesystem/Share + web fallback |
| **NewNightManager** | ✅ | Deterministic variation (moths ±30%, blooms ±20%, plants ×0.5-0.7) |
| **Resonance Triggers** | ✅ | 13 discovery triggers wired to DiscoveryManager |

### Endings Implemented

| Ending | Trigger | Visual Theme | Audio |
|--------|---------|--------------|-------|
| **Awakening** | Awakening dominant | Warm glow, window lights | C-E-G-C chord |
| **Unraveling** | Unraveling dominant | Spiral glyphs, constellation | F-A-D-F# triangle |
| **Celebration** | Celebration dominant | Bloom rings, moth swarm | C-E-G-C-G-E melody |

### Mixed-Profile Blending (Implemented)

| Primary → Secondary | Visual Blend |
|---------------------|--------------|
| Awakening → Unraveling | Subtle geometric hints (gold lines) |
| Awakening → Celebration | Subtle bloom rings |
| Unraveling → Awakening | Subtle warm glow |
| Unraveling → Celebration | Subtle bloom hints |
| Celebration → Awakening | Subtle geometric hints |
| Celebration → Unraveling | Subtle geometric hints |

**Tie-breaking:** Awakening > Unraveling > Celebration (deterministic)

---

## Known Limitations (Documented)

| ID | Limitation | Severity |
|----|------------|----------|
| LIM-001 | No collision detection | Medium |
| LIM-002 | Capacitor Share untested on physical device | Medium |
| LIM-003 | No physical device visual verification | High |
| LIM-010 | No FPS measurement on physical device | Medium |
| LIM-011 | No collision with environment | Medium |
| LIM-013 | Auto-test limited to Can/Bell | Low |
| LIM-014 | No building interior | Low |
| LIM-015 | Fixed camera distance | Low |

---

## Acceptance Status

| Milestone | Status | Evidence |
|-----------|--------|----------|
| **Stage 4.1 Code Complete** | ✅ | All 6 managers integrated |
| **Emulator Acceptance** | ✅ | All 3 endings + mixed tested |
| **Physical Device Acceptance** | ⏳ PENDING | Requires Samsung tablet |
| **External Playtesting** | ⏳ PENDING | Requires physical device |
| **Production Certification** | ⏳ BLOCKED | Requires physical device validation |

---

## Known Limitations

1. **Physical Device Testing Required** — All validation to date performed on Android emulator (API 26, SwiftShader). Samsung Galaxy Tab S6 Lite (Android 13, API 33) not yet tested.
2. **Native Share Unverified** — Capacitor Share/Filesystem plugins installed but native share sheet not tested on physical device.
3. **Collision Detection Missing** — Worm passes through buildings/water boundaries.
4. **No FPS Measurement on Device** — Emulator uses SwiftShader software rendering; physical device performance unverified.
5. **Ending Screenshots Corrupted** — 92-byte PNGs from timing issues; valid ending screenshots captured separately.
5. **Auto-Test Limited** — Only tests Can→Bell chain, not full resonance chain.
6. **No Building Interiors** — Buildings are hollow shells.
6. **Fixed Camera Distance** — No zoom/pan, fixed follow distance.

---

## Physical-Device Acceptance Status

**Status: PENDING** — Requires Samsung Galaxy Tab S6 Lite connection.

**Required for Acceptance:**
1. Samsung Galaxy Tab S6 Lite connected via USB
2. APK installed and launched
3. 12-step device checklist executed (see `DHAW_STAGE_4_1_DEVICE_CHECKLIST.md`)
6. All three endings verified on physical display
7. Native share sheet tested with real apps
7. Save/restore verified across app kill/restart
8. New Night replay verified with variation
9. Performance measured (target: ≥55 FPS)

---

## External Playtesting Status

**Status: BLOCKED** — Requires physical device acceptance first.

**Planned:** 3–5 participants, 15–25 min sessions, neutral introduction, observe discovery of FLOW/GATHER/PULSE, document findings in `DHAW_EXTERNAL_PLAYTEST_RESULTS.md`.

---

## Files Included in Release

| File | Purpose |
|------|---------|
| `DHAW-Stage-4.1-RC1.apk` | Release candidate APK (8.25 MB) |
| `DHAW_STAGE_4_1_RELEASE_MANIFEST.md` | This document |
| `DHAW_STAGE_4_1_DEVICE_CHECKLIST.md` | 12-step physical device test sequence |
| `DHAW_STAGE_4_1E_FINAL_EVIDENCE_REPORT.md` | Final evidence closure report |
| `DHAW_STAGE_4_1D_EMULATOR_ACCEPTANCE_REPORT.md` | Emulator acceptance report |
| `DHAW_STAGE_4_1B_REPORT.md` | Offline verification summary |
| `DHAW_STAGE_4_1C_EMULATOR_ACCEPTANCE_REPORT.md` | Emulator acceptance report |
| `DHAW_STAGE_4_1B_REPORT.md` | Offline verification summary |
| `DHAW_STAGE_3_REPORT.md` | Stage 3 completion report |
| `DHAW_ENGINE_AUDIT.md` | Engine audit report |
| `test-harness.js` | 29 automated tests |
| `test-evidence/stage-4-1e/endings/*.png` | 4 validated ending screenshots |

---

## Next Steps

1. **Connect Samsung Galaxy Tab S6 Lite** via USB
2. **Execute** `DHAW_STAGE_4_1_DEVICE_CHECKLIST.md` (12-step sequence)
3. **Verify** all three endings on physical display
4. **Test** native share sheet with real apps
5. **Measure** FPS/performance on physical hardware
6. **Document** results in `DHAW_STAGE_4_2_TABLET_ACCEPTANCE_REPORT.md`
7. **Conduct** external playtesting (3–5 participants)
8. **Produce** `DHAW_EXTERNAL_PLAYTEST_PLAN.md` and results
9. **Only then** proceed to Stage 5 development

---

**Release Status:** FROZEN — Ready for physical device validation  
**Next Milestone:** Physical device acceptance (Stage 4.2)  
**Stage 5 Development:** PROHIBITED until external playtesting complete