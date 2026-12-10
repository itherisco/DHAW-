# DHAW — Physical Device Rendering and Performance

## Status: PARTIAL / BLOCKED

**Device:** Samsung Galaxy Tab S6 Lite SM-P610 (physical, ADB-authorized) — Android 13 (API 33), 1200x2000, 240dpi.  
**APK:** `android/app/build/outputs/apk/debug/app-debug.apk` SHA-256 `0af6f99e70754590132fa2049fc1361f5960fada241e311cfc55f12c7e77bfb2` (installed in-place, no data clear).  
**Session:** 2026-12-09 18:54+01:00. Launch captured; no natural-touch gameplay performed by agent.

## Rendering (physical)
| Item | Status | Evidence / limitation |
|---|---|---|
| App renders on device | PASS (limited) | `launch-initial.png`, `after-launch-auto-events.png`, `current-screen.png`, `resume-final-state.png` show rendered game scene (not blank/crashed). |
| Player glow / primary light source | BLOCKED | No natural-touch gameplay to evaluate glow behavior during movement/gather/pulse. |
| Local radial light falloff | BLOCKED | No gameplay interaction. |
| Nocturnal atmosphere | PARTIAL | Screenshots show dark nocturnal palette; full-scene/zone readability not validated by play. |
| Light breathing / pulse illumination | BLOCKED | No controlled gameplay. |
| Fountain/wall reveal/symbol effects | BLOCKED | No natural-touch sequence. Unattended logcat showed related events but no human-observed visual confirmation. |
| Architecture readability | BLOCKED | No zone traversal gameplay. |
| Excessive bloom/brightness | BLOCKED | No gameplay validation. |
| Water ripples / water-memory reflection / stillness reaction | BLOCKED | No natural-touch interaction. |
| Normal gameplay zoom visibility | BLOCKED | No natural gameplay. |

## Audio / haptics (physical)
| Item | Status | Evidence / limitation |
|---|---|---|
| Ambient sound | BLOCKED | Not physically heard/evaluated. |
| Pulse/object resonance/fountain/water audio | BLOCKED | Not physically heard/evaluated. |
| Volume balance / interruption / resume | BLOCKED | No real-play evaluation. |
| Haptics (actual vibration) | BLOCKED | Not physically felt. Logcat: `Blocked call to navigator.vibrate because user hasn't tapped on the frame...` before user tap (launch-logcat). |

## Performance (physical, unattended snapshot — not gameplay benchmark)

| Metric | Result | Methodology / limitation |
|---|---|---|
| Startup time | 2131ms (COLD) | `adb shell am start -W` (`launch.txt`). Single cold launch. |
| Crash/ANR | No Dhaw crash/ANR observed | Logcat scan during launch/idle/background/resume window; no Dhaw AndroidRuntime FATAL. |
| Memory (after launch/idle) | PSS ~220-251MB, RSS ~270-336MB (snapshots) | `dumpsys meminfo com.dhaw.game` (`meminfo-after-launch.txt`, `perf-final.txt`). Not measured during real gameplay. |
| Frame pacing / jank (unattended) | 43113 frames, 84.76% janky, 50/90/95/99th = 36/69/73/85ms; GPU 99th 4950ms | `dumpsys gfxinfo com.dhaw.game framestats` after unattended session (`perf-final.txt`). **Not a real gameplay benchmark**; includes unattended/idle period and suspicious GPU percentile spikes needing controlled measurement. |
| Thermal/battery | 25%→23%, 27.5C→27.7C | `dumpsys battery` snapshots only; no sustained gameplay thermal test. |
| Memory growth during courtyard interactions | NOT TESTED | No natural-touch courtyard interaction. |

## Acceptance
**BLOCKED** — rendering/audio/haptics/real-play performance not adequately validated. Technical launch/render/no-crash evidence exists, but gameplay-quality evidence is missing.
