# UNATTENDED ACTIVATION — PHYSICAL VALIDATION PLAN (Samsung SM-P610)

**Target device:** Samsung SM-P610, Android 13 / API 33, `192.168.100.12:39633`, `gta4xlwifi`, 1200x2000, density 240.
**APK:** `android/app/build/outputs/apk/debug/app-debug.apk` SHA256 `0af6f99e70754590132fa2049fc1361f5960fada241e311cfc55f12c7e77bfb2`.
**Install:** `adb install -r android/app/build/outputs/apk/debug/app-debug.apk`.

## Test A — Untouched cold launch (no user touch)
1. Connect: `adb connect 192.168.100.12:39633`.
2. Install rebuilt APK (`adb install -r ...`).
3. Launch: `adb shell am start -W -n com.dhaw.game/.MainActivity`.
4. **Do NOT perform any input.** Run `adb logcat -c` and/or screen recording for ~60 s.
5. Expected observations:
   - No `[Worm] Secret spiral activated!` at boot.
   - No lantern_lit discovery or PULSE from worm before first pointerdown.
   - No vibration attempts via `navigator.vibrate` (blocked until gesture).
   - Lanterns may ignite automatically if moths wander near them; record whether this happens without player movement.
6. Capture screenshots of the initial frame.

## Test B — Natural controls (human touch play)
1. Perform FLOW through ordinary tap on the living light area.
2. Move cursor to interact with water channel, listen to wall, press bell, gather, etc.
3. Verify expected events: `lantern_lit`, `bell_rung`, `water_memory`, `water_activated`, `wall_listened`, `WALL_LISTEN`, `triple_echo`, `symbol_revealed`, `gate_unsealed`, `moth_approached`, `plant_grown`.
4. Confirm haptics fire only after a genuine interaction (e.g., tap + release).

## Test C — Ambient systems still alive
1. Observe moth wandering freely.
2. Observe worm head moving toward target positions.
3. Confirm lanterns animate and react to resonance (pulse glow, blink).
4. Confirm ambient ripples/glow/pulse from water/fountain/wall.
5. Confirm no permanent progression is awarded by ambient motion alone.

## Test D — Courtyard experience (Courtyard That Listens)
1. Approach WaterChannel → observe fountain response.
2. Use intentional player interaction (tap bell, move cursor near hiddenSymbol, emit PULSE over it).
3. Observe ListeningWall proximity → WALL_LISTEN → HiddenSymbol reveal.
4. Confirm gate unsealing requires player-originated chain.
5. Restart app; confirm no stale pointer state or automatic cascade repeats.

## Test E — Lifecycle & persistence
1. Close and reopen the app.
2. Background/resume the session.
3. Check that no saved game data was erased (fresh install = no localStorage key).
4. Confirm legitimate discoveries persist across restarts.
5. Confirm temporary effects reset appropriately.

## Regression checks
- Battery level should drop ~25% during normal play (observed 28→25%).
- Temperature rise ~27.5°C → 27.7°C.
- Meminfo RSS ~257–336 MB, PSS ~208–251 MB (unattended snapshot).

## Deliverables
- Human-operated validation logs in `docs/next-version/PHYSICAL_DEVICE_EVIDENCE/` (launch-logcat.txt, full-session, resume-session-2026-12-09.txt).
- Final acceptance decision recorded in `docs/next-version/PHYSICAL_DEVICE_FINAL_ACCEPTANCE.md`.

## Status
Not yet completed — requires a human tester on the physical SM-P610.
