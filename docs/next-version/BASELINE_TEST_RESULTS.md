# P0 Baseline Test Results

**Date (UTC):** 2026-12-08  
**Branch:** `next-version/living-medina-p0`  
**Commit:** `62ee8eeac9fa2c71b07520b297ce62505458deec`

## Node test harness (`node test-runner.js`)

- Exit code: `0`
- Result: **93 passed / 0 failed / 93 total**
- Notes: Harness runs in mocked DOM/storage/Canvas/Capacitor environment (`test-runner.js`). Console shows expected test logs (NewNightManager seed/mood, ShareManager fallback, profile injection). This confirms logic-level regressions are not present at baseline but does not validate rendering, touch feel, audio, or Android WebView behavior.

## Lint (`npm run lint`)

- Exit code: `0`
- Result: **0 errors, 2 warnings** (pre-existing)
- Warnings:
  - `test-harness.js:400:11` `initialBlooms` assigned but never used (`no-unused-vars`)
  - `test-harness.js:401:11` `initialPlants` assigned but never used (`no-unused-vars`)

## Production build (`npm run build`)

- Exit code: `0`
- Action: `cp index.html -> www/index.html` (per package.json script)
- Verified: `index.html` and `www/index.html` both 5955 lines after build.

## Capacitor sync (`npx cap sync android`)

- Exit code: `0`
- Result: web assets copied to `android/app/src/main/assets/public`, capacitor config copied, 2 Android plugins detected (`@capacitor/filesystem@9.0.0`, `@capacitor/share@9.0.2`).

## Android debug build (`./android/gradlew -p android assembleDebug`)

- Result: **NOT COMPLETED / BLOCKED**
- Evidence:
  - First attempt (default daemon, default JVM args): Gradle daemon started (`GradleDaemon 9.8.2`, Java 21) and ran >6 minutes with no APK output; host memory pressure observed (~6.3Gi used of 7.6Gi before run; daemon RSS ~570MB; total Gradle cache ~5.0GB). Process killed manually.
  - Second attempt (`--no-daemon -Dorg.gradle.jvmargs="-Xmx768m"`): no APK/build outputs produced within 120s shell timeout; no `android/app/build/outputs` APK emitted.
- Conclusion: Fresh debug APK build is not reproducible in this session on this host.

## Historical/reference APK artifacts (not freshly built this session)

- `releases/stage-4.1/DHAW-Stage-4.1-RC1.apk` — 8,254,720 bytes, SHA-256 `50af333397138c2464e166a5aef205084d6091c52b854f83b96a81eb8724ad51`, package `com.dhaw.game` v1.0 (versionCode 1), minSdk 26, targetSdk 36.
- `test-evidence/final-release-acceptance/installed.apk` — SHA-256 `14706d06dcf1ab819aa9cd1d73b9abf6d15446ba539b7ff6ecc9bcef6e141581`.
- `test-evidence/stage-4-3d/installed_apk.apk` — SHA-256 `6c6ba5611f060328e5ee7b10e1d5ea56c6c7a35ecefca767a0515b00671dd307`.

## Baseline test verdict

Code-level baseline is green (93/93, lint clean of errors, build/sync pass). Android packaging is blocked on this host; runtime device verification is blocked by no attached device / no emulator booted in-session.
