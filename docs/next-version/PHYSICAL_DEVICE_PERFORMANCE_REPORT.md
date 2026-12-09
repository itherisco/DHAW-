# Physical-Device Performance Report (M4)

**Date (UTC):** 2026-12-09  
**Branch:** `next-version/living-medina-p0`  
**HEAD:** `4e20fce732437b67074b0d2b1f56f744aba9fbfc`  
**Device:** Samsung SM-P610 (tablet), Android 13 / API 33, Exynos 9611, 1200x2000 @ 240dpi, 60Hz, ~3.8GB RAM  
**APK SHA-256:** `56cdb67f48b02c934772addaca9841848f7dfadafbb16a750e43f224f7e43e6b`  
**Package:** `com.dhaw.game` v1.0 (1), user 0, debug build

## Method / limitation
- Measurements collected via ADB (`dumpsys gfxinfo`, `dumpsys meminfo`, `dumpsys battery`, `dumpsys thermalservice`, `dumpsys display`).
- App was resumed on device during observation window; **no human natural-touch gameplay session** was performed (blocker). Therefore values are not representative of real interactive play (movement/gather/pulse/object chains/zones).
- No `-no-window` emulator; this is physical tablet data.
- GPU utilization not directly measured (no reliable per-process GPU% metric captured by available commands). Do not infer GPU utilization beyond frame/jank symptoms.

## Baseline device state
- Battery: AC powered, ~50-52%, ~3.95V, temp ~28.1-28.6C (battery), status charging.
- Thermal: `Thermal Status: 0`. AP temp samples: 39.9C (idle baseline), 50.6C (later sample), 47.5C (later) — requires human-session correlation.
- Memory available at baseline: MemAvailable ~1.16GB (MemTotal ~3.8GB).

## Runtime snapshots (SM-P610, MainActivity resumed)

| Snapshot | UTC | PID | TOTAL PSS | Native Heap | Dalvik Heap | Frames | Janky | 50/90/95/99th frame ms | Missed Vsync | High input latency | Slow UI thread | Slow draw cmds | Frame deadline missed |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Baseline | 2026-12-09T00:20:16Z | 17600 | 190,511 KB | 7,396 KB | 2,540 KB | 11,144 | 11,144 (100.00%) | 73/89/97/109 | 4,816 | 5,076 | 7,833 | 11,142 | 11,144 |
| Idle +10m | 2026-12-09T00:26:31Z | 17600 | 202,971 KB | 7,664 KB | 4,448 KB | 25,349 | 25,348 (100.00%) | 73/89/97/105 | 10,931 | 11,541 | 17,831 | 25,344 | 25,348 |
| Final | 2026-12-09T00:27:12Z | 17600 | 204,882 KB | 7,804 KB | 4,200 KB | 27,511 | 27,510 (100.00%) | 73/89/97/105 | 11,079 | 13,369 | 19,260 | 27,505 | 27,510 |

Additional gfxinfo fields (all snapshots): `50th/90th/95th/99th gpu percentile: 4950ms` reported by dumpsys (needs careful interpretation; not treated as direct GPU utilization).

## Interpretation (cautious)
- The app process stayed alive and memory remained bounded in observed window (~191MB -> ~205MB TOTAL PSS). No OOM/crash observed.
- `gfxinfo` counters indicate severe jank/deadline-miss signals in this observation context. **Not a final user-perceived verdict** because: no human interaction occurred, tablet may have been under background/system load, and WebView/gfxinfo semantics on this device need interactive correlation. Must be re-measured during a human-play session with clear scenario windows (idle, movement, gather/pulse, dense scene, extended play).
- No ANR/crash in captured log tail attributable to app.

## Missing required physical performance evidence
- Startup cold/warm timing measured by human-observed launch (only previous install smoke had monkey launch; not a user-perceived startup benchmark).
- Frame pacing during natural FLOW/GATHER/PULSE, object interactions, all zones, resonance-heavy moments.
- Extended human-play memory growth trend.
- Thermal comfort/behavior under real gameplay touch session.
- Battery delta over meaningful gameplay interval.

## Defects / risks
- **M4-PERF-001 (P1 risk, OBSERVED BUT NOT FULLY VERIFIED):** gfxinfo reports 100% janky / frame-deadline misses / very high slow-draw-command counts on SM-P610 during observed resumed state. Requires human-correlated gameplay profiling before classification as confirmed gameplay performance defect.

## Decision
**BLOCKED/PARTIALLY MEASURED.** Basic physical memory/runtime snapshots collected; performance acceptance not complete without human interactive play profiling.
