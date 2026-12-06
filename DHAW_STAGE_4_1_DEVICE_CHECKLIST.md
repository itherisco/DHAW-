# DHAW — STAGE 4.1 DEVICE CHECKLIST

**Device:** Samsung Galaxy Tab S6 Lite (SM-P610)  
**Android:** 13 (API 33)  
**WebView:** 158.0.8127.92  
**Build:** `a3c726e` — `dhaw-stage4-final-2026-12-06.apk` (8.25 MB)

---

## Pre-Flight Checks

- [ ] Device connected via USB (or wireless ADB verified)
- [ ] APK installed: `adb install -r dhaw-stage4-final-2026-12-06.apk`
- [ ] WebView debugging enabled: `chrome://inspect` shows app
- [ ] Screen recording ready: `adb shell screenrecord /sdcard/dhaw_test.mp4`
- [ ] Logcat capture: `adb logcat -c && adb logcat -s "chromium:V" "CONSOLE:V" "ConsoleMessage:V" > dhaw_test.log`

---

## Test Sequence

### 1. Cold Launch
```
Command: adb shell am start -n com.dhaw.game/com.dhaw.game.MainActivity
Verify:
  ☐ App launches to dark screen with luminous worm
  ☐ Debug div shows "Dhaw Engine: Night N" (N = night count + 1)
  ☐ No JS errors in logcat
  ☐ 60 FPS visible in debug overlay (triple-tap bottom-left)
```

### 2. Awakening Ending
```
Setup: Use test harness to set Awakening profile
  console.log('[TEST] Setting Awakening profile');
  DiscoveryManager.setTestProfile(5, 0, 0);

Play:
  ☐ Navigate worm to Metal Can (-2.5, -10) → hold still → pulse
  ☐ Metal Can awakens (wobble, roll, metallic tone)
  ☐ Navigate to Bell (-1.5, -5) → pulse (strength >0.4)
  ☐ Bell rings, swings
  ☐ Navigate to Window (3.5, -8) → pulse (strength >0.3)
  ☐ Window glows → LIT state
  ☐ Navigate to Hidden Symbol (0, 15) → pulse (strength >0.2)
  ☐ Symbol reveals (Fibonacci spiral)
  ☐ Three objects awake → Ending triggers
  ☐ Phase: TRANSITION (8s) → PRESENTATION (12s) → COMPLETE
  ☐ Awakening visual: warm glow spreads, windows light up
  ☐ Audio: C-E-G-C chord progression
  ☐ SUMMARY phase: artwork displays, Share/Play Again buttons
```

### 3. Unraveling Ending
```
Setup: DiscoveryManager.setTestProfile(0, 5, 0)
  Navigate to Symbol → pulse (strength >0.2)
  → Passage Glyphs activate (strength >0.3)
  → Ending: Unraveling

Visuals:
  ☐ Geometric spiral appears
  ☐ Glyphs connect with lines
  ☐ Constellation-like connections
  ☐ Central spiral forms

Audio:
  ☐ F-A-D-F# triangle tones (ethereal)
```

### 4. Celebration Ending
```
Setup: DiscoveryManager.setTestProfile(0, 0, 5)
Play:
  ☐ Multiple bloom openings
  ☐ Moth interactions
  ☐ Bell rings
  ☐ Three objects awake

Visuals:
  ☐ Rhythmic bloom rings expand
  ☐ Moth swarm at center
  ☐ Playful, rhythmic

Audio:
  ☐ C-E-G-C-G-E playful melody
```

### 4. Celebration Ending
```
Setup: DiscoveryManager.setTestProfile(0, 0, 5)
Play:
  ☐ Multiple bloom openings
  ☐ Moth interactions
  ☐ Bell rings
  ☐ Three objects awake

Visuals:
  ☐ Rhythmic bloom rings expand
  ☐ Moth swarm at center
  ☐ Playful, rhythmic

Audio:
  ☐ C-E-G-C-G-E playful melody
```

### 5. Mixed Profile
```
Setup: DiscoveryManager.setTestProfile(3, 3, 3)
Play normally → all three endings compete
  ☐ Awakening wins (tie-break priority)
  ☐ **Secondary Unraveling blends in** → subtle geometric hints (gold lines)
  ☐ **Secondary Celebration blends in** → subtle bloom rings

Setup: DiscoveryManager.setTestProfile(4, 4, 1)
Play normally → Awakening + Unraveling compete
  ☐ Awakening wins (tie-break priority)
  ☐ **Unraveling secondary** → subtle geometric hints (gold lines)
```

### 5. Artwork Verification
```
At SUMMARY screen:
  ☐ Artwork renders fullscreen (1080×1440)
  ☐ Ending-specific style visible
  ☐ Caption: "Night N" + date
  ☐ Path, pulses, blooms, glyphs, objects visible
  ☐ Ending-specific style distinct
```

### 5. Native Share Sheet
```
Tap "Share Artwork":
  ☐ Android share sheet opens
  ☐ PNG attached (not JPEG)
  ☐ Filename: "dhaw_night_<timestamp>.png"
  ☐ Share to Google Drive / Photos / email works
  ☐ Cancellation handled (no crash)
```

### 6. Application Kill & Restart
```
1. Swipe away app from recents
2. Relaunch: adb shell am start -n com.dhaw.game/com.dhaw.game.MainActivity
Verify:
  ☐ Debug div shows "Night N+1" (incremented)
  ☐ Previous night count preserved
  ☐ Previous artwork not lost
  ☐ No JS errors
```

### 7. Save Restoration
```
Verify localStorage:
  adb shell "run-as com.dhaw.game cat /data/data/com.dhaw.game/files/dhaw_night_save"
  ☐ Schema version 1
  ☐ nightCount = N
  ☐ nights array length ≤ 10
  ☐ Each night has: profile, ending, timestamp, artworkPreview
```

### 7. New Night Replay
```
Tap "Play Again":
  ☐ World resets (worm at start)
  ☐ Objects reset (Can, Window, Bell, Symbol, Water)
  ☐ Moths, Blooms, Plants reinitialized
  ☐ Variation applied (moths ±30%, blooms ±20%, plants ×0.5-0.7)
  ☐ Previous artwork preserved in SaveManager
  ☐ Night count incremented
```

### 8. Previous Artwork Preservation
```
After New Night:
  ☐ SaveManager.nightCount = N+1
  ☐ nights array length = min(N+1, 10)
  ☐ Previous night's artworkPreview accessible
```

### 9. Performance Observation
```
During 5-min play session:
  ☐ FPS ≥ 55 (debug overlay)
  ☐ Frame time ≤ 18ms average
  ☐ No GC spikes > 100ms
  ☐ No GPU crashes in logcat
  ☐ Touch latency < 16ms
  ☐ Audio continuous, no crackling
```

---

## Commands Reference

| Action | Command |
|--------|---------|
| Install | `adb install -r dhaw-stage4-final-2026-12-06.apk` |
| Launch | `adb shell am start -n com.dhaw.game/com.dhaw.game.MainActivity` |
| Screenshot | `adb exec-out screencap -p > screen.png` |
| Logcat | `adb logcat -s "chromium:V" "CONSOLE:V" "ConsoleMessage:V"` |
| Clear logcat | `adb logcat -c` |
| Clear app data | `adb shell pm clear com.dhaw.game` |
| Screen record | `adb shell screenrecord /sdcard/dhaw_test.mp4 --time-limit 180` |
| Pull recording | `adb pull /sdcard/dhaw_test.mp4` |
| Test harness | In DevTools console: `runDhawTests()` |

---

## Debug Controls

| Action | Method |
|--------|--------|
| Toggle debug overlay | Triple-tap bottom-left corner |
| Set Awakening profile | `DiscoveryManager.setTestProfile(5, 0, 0)` |
| Set Unraveling profile | `DiscoveryManager.setTestProfile(0, 5, 0)` |
| Set Celebration profile | `DiscoveryManager.setTestProfile(0, 0, 5)` |
| Set Mixed profile | `DiscoveryManager.setTestProfile(3, 3, 3)` |
| Trigger auto-test | Wait 3s after launch (auto) |
| Run test harness | `runDhawTests()` in DevTools console |

---

## Pass/Fail Recording

| Test | Pass | Fail | Notes |
|------|------|------|-------|
| Cold launch | ☐ | ☐ | |
| Awakening ending | ☐ | ☐ | |
| Unraveling ending | ☐ | ☐ | |
| Celebration ending | ☐ | ☐ | |
| Mixed profile | ☐ | ☐ | |
| Artwork generation | ☐ | ☐ | |
| PNG export | ☐ | ☐ | |
| Native share | ☐ | ☐ | |
| Fallback share | ☐ | ☐ | |
| App restart | ☐ | ☐ | |
| Save restore | ☐ | ☐ | |
| New Night | ☐ | ☐ | |
| Artwork preservation | ☐ | ☐ | |
| Performance | ☐ | ☐ | |

---

**Tester:** _______________  
**Date:** _______________  
**Build:** `a3c726e` — `dhaw-stage4-final-2026-12-06.apk`  
**Device:** Samsung Galaxy Tab S6 Lite (Android 13, WebView 158.0.8127.92)