# P0 Baseline Report — Dhaw Next Version

**Date (UTC):** 2026-12-08T18:47:36Z  
**Branch:** `next-version/living-medina-p0` (created from `main`)  
**HEAD:** `62ee8eeac9fa2c71b07520b297ce62505458deec` ("feat: complete autonomous development and verification")  
**Repo:** `/home/bss/Work/DHAW-` (`origin https://github.com/itherisco/DHAW-.git`)

## 1. Baseline verification

- Baseline commit `62ee8ee` exists locally and on `origin/main` (confirmed via `git log --all`, reflog shows clone/fast-forward).
- Working tree before this phase had only untracked planning docs: `docs/living-medina-blueprint/` (preserved, untouched). `package-lock.json` was transiently changed by `npm install` and restored to keep baseline clean.
- Dedicated implementation branch created: `next-version/living-medina-p0`. Original `main` not modified.

## 2. Environment (freshly verified)

| Item | Value |
|---|---|
| OS/Kernel | Linux omarchy 7.2.15-4-omarchy #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux |
| Node (mise) | v26.12.0 (`mise x node@26.13.1 -- ...` available; npm 11.20.0) |
| Java | OpenJDK Temurin 21.0.13.1+2 LTS (`JAVA_HOME=/home/bss/.local/share/mise/installs/java/21.0.13.1+2.0.LTS`) |
| Gradle | Wrapper-based (`android/gradlew`, Gradle 9.8.2 dist cached); no system `gradle` |
| Android SDK | `/home/bss/android-sdk` (platform-tools 37.0.3, build-tools 36.0.0, platforms android-26/29 present) |
| ADB | `Android Debug Bridge version 1.0.41 (37.0.3-16887417)` |
| Emulator | `/home/bss/android-sdk/emulator/emulator` (KVM usable per `emulator -accel-check`) |
| AVDs | `OPPO_A15S_ANDROID10`, `test_api29`, `zero_api29` (android-29 default x86_64, 2G RAM) |
| Capacitor | CLI 9.0.0 (project deps), Android runtime 9.0.0 |
| Host constraints | 4 CPU cores, 7.6Gi RAM (6.3Gi used at inspection), no connected Android devices, no browsers except Firefox installed; display is Wayland (`:0`).

## 3. Project/runtime facts (evidence)

- Single-file runtime: `index.html` (5955 lines). `www/index.html` is the Capacitor web copy (identical line count).
- Entry points: `index.html` served by `server.js` (Express static + fallback to index.html); Capacitor `webDir: www`.
- Android identity: `applicationId/com.dhaw.game`, `versionCode 1`, `versionName 1.0`, `minSdk 26`, `targetSdk/compileSdk 36` (from Gradle + aapt dump of RC1 APK).
- Capacitor plugins: `@capacitor/filesystem@9.0.0`, `@capacitor/share@9.0.2`.
- Build commands (package.json): `build` copies `index.html` -> `www/index.html`; `sync` copies+`npx cap sync android`; `deploy` syncs + gradle assembleDebug + adb install/launch.

## 4. Existing backup/recovery artifacts (verified present)

- `releases/stage-4.1/DHAW-Stage-4.1-RC1.apk` (5.4M, SHA-256 `50af333397138c2464e166a5aef205084d6091c52b854f83b96a81eb8724ad51`, aapt confirms `com.dhaw.game` v1.0).
- `test-evidence/final-release-acceptance/installed.apk` (SHA-256 `14706d06dcf1ab819aa9cd1d73b9abf6d15446ba539b7ff6ecc9bcef6e141581`).
- `test-evidence/stage-4-3d/installed_apk.apk` (SHA-256 `6c6ba5611f060328e5ee7b10e1d5ea56c6c7a35ecefca767a0515b00671dd307`).
- Extensive historical evidence under `test-evidence/` and root PNG/report files (not revalidated as current device truth).

## 5. Commands executed (P0)

| Command | Result |
|---|---|
| `git status/log/remote/branch` | Clean baseline; untracked blueprint docs only |
| `npm install --no-audit --no-fund` | Success (added 230 packages). `package-lock.json` restored afterward to avoid unintended drift. |
| `node test-runner.js` | **PASS 93/93** (exit 0) |
| `npm run lint` | **PASS with 2 warnings** (exit 0): `test-harness.js` unused `initialBlooms`, `initialPlants` (pre-existing) |
| `npm run build` | **PASS** (exit 0) copied index.html -> www/index.html |
| `npx cap sync android` | **PASS** (exit 0, 2 plugins detected) |
| `./android/gradlew -p android assembleDebug` | **BLOCKED/FAILED TO COMPLETE** — Gradle daemon started, consumed ~5GB Gradle cache / ~570MB RSS, produced no APK output after >6 minutes; process had to be killed to recover memory. Re-run with `--no-daemon -Dorg.gradle.jvmargs="-Xmx768m"` also produced no APK/output within 120s before shell timeout and no build outputs were created. |
| `adb devices -l` | No attached devices. |
| Firefox headless screenshot of `index.html` | **PASS** (screenshot captured; see BASELINE_SCREENSHOTS). |

## 6. Baseline health summary

- **JS/game logic baseline:** reproducible (tests/lint/build/sync pass).
- **Android build:** NOT reproducible in this session due to Gradle execution stalling under constrained host memory/CPU and no prior debug build outputs. Existing RC1 release APK is available and verified.
- **Device/emulator runtime evidence:** NOT freshly captured (no physical device attached; emulator AVDs exist but no emulator launched during P0; historical emulator evidence exists but is not fresh).
- **Visual baseline:** headless browser screenshot captured (Firefox headless, file://). This confirms the page renders but is not equivalent to Android WebView/device gameplay verification.

## 7. Blockers (must be resolved or explicitly accepted before claiming release readiness)

1. **Gradle debug build does not complete on this host in current state** (memory pressure / stalled daemon). Need either a successful local build run with controlled resources/time, or CI/another machine build evidence.
2. **No physical Android device connected**; fresh on-device install/launch/lifecycle/perf evidence cannot be produced.
3. **No emulator booted / no fresh emulator gameplay evidence** in this session (AVDs exist; KVM available). Booting an x86_64 AVD on a 4-core/7.6Gi host with existing memory pressure is risky without freeing resources.
4. **Headless Firefox screenshot is not a WebView parity test**; touch/audio/Capacitor plugins not exercised.

## 8. P0 gate decision

P0 baseline is **partially reproducible**: code/tests/build/sync are verified; Android packaging/runtime on device is **not freshly reproducible** in this environment. Per mandate, visual/gameplay implementation may begin only after baseline is reproducible or blockers are explicitly documented. Blockers are documented above. I will proceed with low-risk, test-backed P1/P2 code work in small commits while treating Android runtime verification as a required follow-up gate before release claims; any Android/device claim will remain explicitly unverified until executed.
