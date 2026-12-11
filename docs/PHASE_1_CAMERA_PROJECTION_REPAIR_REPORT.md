# Phase 1 Camera/Projection Repair Report

Date: 2026-12-11
Scope: `/home/bss/Work/DHAW-Visual-Lab/` only (no main Dhaw repo changes).

## Baseline (before changes)

- Repo status: laboratory is not a git repo (`git status` -> not a git repository). Main Dhaw repo was already dirty before this task; it remained untouched.
- Baseline tests: `node --test tests/*.test.js` -> 23 pass, 0 fail.
- Baseline source hashes (SHA-256):
  - `src/core/camera.js` `ae72c8a6111e1ded828fc46e83f9658819c6e68503b558b141609ca31f591fda`
  - `src/core/renderer.js` `f05600c6a91a1661963e4279519adaef8b16d3fbb7c849ccd2a03585f9133951`
  - `src/world/geometry.js` `0600c197db4be1f7813eb806b03973dd7edac348f9d388585b46e7de86f67e6c`
  - `src/main.js` `253c40c5286459d1927af75b4cdbfb6064a85b95a822da9bc2ad33602a48e01b`
- Existing evidence/audit files preserved (no overwrites).

## Defects targeted

- G-001: `Camera.screenToGround()` inverse transform used wrong trigonometric sign convention relative to forward projection.
- G-002: `Camera.setViewPreset()` left stale camera x/y/z while applying new yaw/pitch/zoom/target; `follow()` eased camera every frame even when follow disabled.
- G-003: `projectPoint/projectPolygon` clamped near/behind depth to `0.25` and projected anyway, producing extreme coordinates instead of near-plane clipping.

## Files/functions modified

- `src/world/geometry.js`
  - Added `NEAR_PLANE = 0.3`.
  - Added `toCameraSpace(p,camera)` (explicit forward transform; same math as before).
  - Added `cameraSpaceToScreen(cs,camera,viewport)`.
  - Reworked `projectPoint()` to mark behind/near-plane points as `behind:true` with NaN screen coords (no fake clamped projection).
  - Added `clipPolygonToNearPlane(points, nearZ)`.
  - Reworked `projectPolygon()` to transform to camera space, discard fully-behind polygons, clip polygons crossing near plane, project only surviving vertices, and report `clipped`/`nearClippedCount`/`behindCount`.
- `src/core/camera.js`
  - `setViewPreset()`: now establishes complete pose (x/y/z + target + yaw/pitch/zoom). Preset values unchanged.
  - `pan()`: moves camera and target together (no disabled-follow drift).
  - `follow()`: when disabled, returns without mutating camera/target; when enabled, preserves existing follow offset behavior.
  - `screenToGround()`: corrected inverse using same `-pitch/-yaw` convention as forward transform; added parallel-ray guard.
- `src/core/renderer.js`
  - Guarded entity/ground-glow/trail/particles/dust/pulse/debug marker against `behind` projected points (required because G-003 now returns behind markers instead of clamped fake coordinates).
- `src/lighting/lighting.js`
  - Guarded ground light projection against `behind` points (same G-003 API consequence).

No world generator, material, preset value, dependency, or main-repo file changed.

## Camera transform explanation (as implemented)

Forward (`toCameraSpace` / `projectPoint`):
1. Translate: `dx=x-cam.x`, `dy=y-cam.y`, `dz=z-cam.z`
2. Yaw around Y by `-yaw`: `x1=dx*cy-dz*sy`, `z1=dx*sy+dz*cy`, `y1=dy` (`cy=cos(-yaw), sy=sin(-yaw)`)
3. Pitch around X by `-pitch`: `x2=x1`, `y2=y1*cp-z1*sp`, `z2=y1*sp+z1*cp` (`cp=cos(-pitch), sp=sin(-pitch)`)
4. Screen (if `z2 >= NEAR_PLANE`): `scale=zoom/z2`, `screenX=width*0.5 + x2*scale`, `screenY=height*0.58 - y2*scale`

Inverse (`screenToGround`): unproject screen point at two positive depths (`d=1,20`) into camera space (`x2=nx*d/zoom`, `y2=ny*d/zoom`, `z2=d`), apply inverse pitch then inverse yaw using the same `-pitch/-yaw` convention, then intersect world-space ray with `y=groundY`.

## Before/after mathematical regression (G-001)

Audit baseline (pre-fix, stale hybrid pose): camera position (18,7,10) but street yaw/pitch/zoom (-0.52,0.56,72) gave projected screen ~(650.69,454.03) for world point (18,0,20) and old inverse returned ~(31.70,0,0.77), error (+13.70,-19.23).

After G-002 the street preset is coherent (camera at 10,4.5,12, yaw -0.52, pitch 0.56, zoom 72), so projection for the same world point is different (expected). The invariant is round-trip correctness.

Coherent street preset, point (18,0,20):
- Forward project: screen `(701.3552328559739, 433.15192605637935)`, depth `11.6403256647761`, behind `false`.
- Old inverse formula (manual simulation, wrong signs): `(11.030151405816415, 0, 6.784317920670657)`, error `(-6.969848594183585, -13.215682079329344)`.
- Fixed inverse: `(18.000000000000007, 0, 19.999999999999996)`, error `(7.11e-15, -3.55e-15)`.

Automated G-001 coverage (`tests/camera-projection-phase1.test.js`): regression point + 6 world points x 6 camera poses x 3 zoom levels (valid in-front points only), all round-trip within 1e-2 world units (regression case within 1e-3).

## Near-plane behavior and tests (G-003)

- `NEAR_PLANE = 0.3` (camera-space forward depth). Points/polygons closer than this are clipped/discarded; no `max(0.25,depth)` denominator clamp.
- Fully behind polygons: discarded (`allBehind=true`, no projected points).
- Crossing polygons: clipped against near plane with linear edge interpolation; only surviving vertices projected.
- Degenerate/insufficient polygons: rejected safely.
- Behind point projection: marked `behind:true`, NaN screen coords (callers guard).

Automated G-003 coverage (`tests/near-plane-clipping-phase1.test.js`): fully-front unchanged, fully-behind discarded, crossing clipped finite/intersections in front of near plane, vertex exactly on near plane, degenerate, behind point marker, fully-front unchanged across street/courtyard/roof/overview presets.

Runtime sanity check (seed 1042, settled street preset pose, no follow drift): 154/242 surfaces visible after culling, 7 surfaces near-plane clipped (`house_b_wall_east_0`, `house_b_wall_north_0/2/4/5`, `ground_alley`, `alley_channel_surface`), projected bounds finite and bounded (xMin -1743.52, xMax 2128.25, yMin 363.56, yMax 1675.00). Previous settled-street audit showed negative-depth/extreme off-screen bounds from clamped projection.

## Camera preset/follow behavior (G-002)

- `setViewPreset()` now sets complete pose immediately (position + target + yaw/pitch/zoom). Preset values remain the same.
- `follow(..., enabled=false)` no longer eases position or mutates target.
- `follow(..., enabled=true)` keeps existing offset-follow behavior and sets target to camera.
- `pan()` moves camera and target together.

Automated G-002 coverage: complete pose assertion, no-drift over 120 frames when disabled, enabled follow converges predictably to entity offset, pan moves camera/target by same delta.

## Automated test results

- Baseline: `node --test tests/*.test.js` -> 23 pass, 0 fail.
- After changes: `node --test tests/*.test.js` -> 36 pass, 0 fail.
- New tests: `tests/camera-projection-phase1.test.js` (6), `tests/near-plane-clipping-phase1.test.js` (7).

## World determinism comparison

Read-only generation check (same algorithm, no generator changes) for seeds 1042 and 1033 before/after:

- Seed 1042: hash `0c3e1f879195827ea477b4b09e65f9d9d5266fbb5b710b86cdc2026759bb03c4`, buildings 5, surfaces 242, ids unchanged.
- Seed 1033: hash `fb6fcaead75b8602aa2134daeb3e9aa4b53b5d0e9b225dce4e7fdbe89c6e74eb`, buildings 5, surfaces 202, ids unchanged.
- Same-seed regeneration equal for both seeds.
- Camera presets remain available: street/courtyard/roof/overview.

## Remaining limitations (not fixed in Phase 1)

- G-004 stairs spatial/affordance mismatch remains (world geometry/layout issue).
- G-005 overlapping wall segments for overlapping openings remains.
- G-006 horizontal surface winding/normal convention remains.
- G-008 stairs/water collision policy remains.
- G-009 evidence filename/metadata provenance mismatch remains (evidence artifact issue).
- Near-plane clipping solves projection correctness but does not redesign scene layout/camera framing.

## Main repo safety confirmation

`/home/bss/Work/DHAW-` was not modified by this Phase 1 repair. `git -C /home/bss/Work/DHAW- status --short` remained:

```
 M index.html
 M test-harness.js
 M test-runner.js
 M www/index.html
?? docs/next-version/V0_G0_INTEGRITY_SAFETY_REPAIR_REPORT.md
?? docs/next-version/comprehensive-audit-2026-12-10/
?? test-v0g0-runner.js
?? test-v0g0.js
```
