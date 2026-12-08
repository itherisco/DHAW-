# Remaining Visual and Gameplay Gaps (Post P1/P2 slice)

**Date:** 2026-12-08  
**Basis:** code inspection + automated tests + headless screenshot + Android build result. No fresh Android device/emulator gameplay run.

## Highest-impact gaps

### 1) Android runtime validation (blocking)
- Install/launch APK on device/emulator and capture evidence (startup, touch, gather/pulse, window awakening, back/pause/resume, logcat).
- Measure FPS/frame pacing and memory during movement + pulse chains.
- Confirm WebView audio/haptics behavior (especially haptic patterns on real hardware).

### 2) First five minutes (P2)
- No authored in-world micro-sequence yet; first discovery still depends on player wandering into objects.
- Need one clear early chain near spawn (e.g. can/water -> moth/lantern/window cue) with readable payoff and no tutorial text.
- Movement/camera feel still unverified on touch (acceleration/turn deadzone may need tuning after device test).

### 3) Visual readability vs atmosphere (P1)
- Static screenshot is too dark/indeterminate for acceptance; need in-motion captures across alley/courtyard/passage.
- Wall texture/door/ceramic details may be too subtle at mobile size; verify contrast and silhouette readability.
- Ensure added overlays do not muddy interaction targets (window/bell/can/symbol).

### 4) Environmental object expressiveness (P2/P3 bridge)
- Existing entities react, but cause/effect chains are still mostly local; add 1-2 deterministic staged chains using existing systems (lanterns/moths/water/gate/glyphs).
- Add a small "memory" payoff visible after interaction (light trace, bloom cluster, or awakened prop state) to reinforce learning.

### 5) Performance safety
- Validate texture/pattern cache behavior on real WebView (no per-frame pattern creation after resize/init).
- Confirm weathering overlays and particle caps on low-end device; consider disabling wall streak pass at quality tier 1 if frame cost is visible.

## Prioritized next small fixes (safe before device evidence)

1. **Startup readability pass (low risk):** slightly lift near-field object/value contrast (not global bloom) so window/can/bell cues read on dark screens; keep deterministic. 
2. **First-minute cue pass (low risk):** position/prime one existing interaction pair close to spawn and add subtle non-text diegetic cue (light pulse/water shimmer) using existing systems.
3. **Texture cost guard (low risk):** keep overlays quality-gated; add explicit debug counter for pattern cache rebuilds (dev-only) during manual profiling.
4. **Device test pack (required):** scripted manual checklist + logcat commands + screenshot points for emulator/device run.

## Defer until after device validation

- New mechanics, large geometry additions, new dependencies.
- Broad palette/lighting redesigns without device captures.
- P3 content expansion beyond 1-2 micro-discoveries.
