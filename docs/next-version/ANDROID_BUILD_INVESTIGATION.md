# Android Build Investigation — P1/P2 Continuation

**Date (UTC):** 2026-12-08  
**Branch:** `next-version/living-medina-p0`  
**HEAD at investigation:** `ca560f4` (plus this report commit when added)  
**Host:** Linux omarchy 7.2.15-4-omarchy, 4 CPU, 7.6Gi RAM (memory pressure present), 180G free on `/home`

## Environment (verified)

| Item | Value |
|---|---|
| Java | Temurin OpenJDK 21.0.13.1+2 LTS (`/home/bss/.local/share/mise/installs/java/21.0.13.1+2.0.LTS`) |
| Gradle wrapper | 9.8.2 (`android/gradle/wrapper/gradle-wrapper.properties`, dist cached at `~/.gradle/wrapper/dists/gradle-9.8.2-all`, 570M) |
| Android Gradle Plugin | `com.android.tools.build:gradle:9.4.1` (cached in `~/.gradle/caches/.../gradle/9.4.1`) |
| Capacitor | CLI/project 9.0.0, Android runtime 9.0.0, plugins `@capacitor/filesystem@9.0.0` `@capacitor/share@9.0.2` |
| Android SDK | `/home/bss/android-sdk` (platforms 26/29/36; build-tools 29.0.3/35.0.0/36.0.0; platform-tools 37.0.3) |
| ADB | `1.0.41 (37.0.3-16887417)`; `adb devices -l` => no attached devices during this pass |
| Gradle config | `android/gradle.properties`: `org.gradle.jvmargs=-Xmx1536m`, `android.useAndroidX=true` |

## Previous failure evidence (P0 / earlier session)

From `~/.gradle/daemon/9.8.2/daemon-874844.out.log` (2026-12-08T19:46 local): daemon terminated after user stop (`Runtime.exit(143)`, "Gradle build daemon has been stopped: the build was canceled after a stop was requested").  
From `daemon-872559.out.log`: periodic health checks continued with no build completion before interruption.  
`android/app/build/outputs/` contained no APK after the stalled attempts.

Observed host state during failed attempts (from P0 notes): ~6.3Gi used of 7.6Gi before run; Gradle daemon RSS ~570MB; total Gradle cache ~5.0GB; debug build produced no APK after >6 minutes and was manually killed.

## Root-cause assessment (evidence-based)

**Primary cause:** host memory pressure + Gradle/Kotlin daemon startup cost on a 4-core/7.6Gi machine already running heavy desktop/IDE processes (Codium/Kilo/Firefox using most RAM). The default Gradle daemon (`-Xmx1536m`) plus Kotlin compiler daemon pushed the system into slow/stalled progress; the build was manually interrupted, leaving no APK.

**Contributing factors:** no prior debug outputs for this worktree state; default daemon mode retained JVM state across attempts; first full build requires task execution across app + capacitor-android + capacitor-filesystem + capacitor-share (119 tasks).

**Not indicated:** missing SDK/build-tools/platform (android-36/build-tools 36.0.0 present), missing Java (21 LTS present), dependency resolution failure (no network-resolution error in logs; AGP 9.4.1 already cached), Capacitor/AGP incompatibility error (build later completed successfully with same versions).

## Minimal corrective action (applied)

No dependency versions, Android config, or caches were changed/deleted. The smallest justified correction was to run the build with constrained resources and no persistent daemon:

```sh
export ANDROID_HOME=/home/bss/android-sdk
export ANDROID_SDK_ROOT=/home/bss/android-sdk
export JAVA_HOME=/home/bss/.local/share/mise/installs/java/21.0.13.1+2.0.LTS
timeout 600 ./android/gradlew -p android --no-daemon --console=plain --max-workers=1 \
  -Dorg.gradle.jvmargs="-Xmx768m -XX:MaxMetaspaceSize=256m" assembleDebug
```

## Build result (verified)

- First constrained attempt: **EXIT 0**, `BUILD SUCCESSFUL in 3m 41s`, `119 actionable tasks: 94 executed, 25 up-to-date`.
- Process evidence during build: Gradle daemon JVM ~542MB RSS, Kotlin compiler daemon ~488MB RSS, active task progress observed (`:capacitor-filesystem:compileDebugKotlin`, `:app:mergeLibDexDebug`, etc.) before completion.
- A second build was required because the first APK was packaged before `npx cap sync android` copied the updated `www/index.html` into `android/app/src/main/assets/public` (stale-asset packaging risk; see below). After sync, rebuild: **EXIT 0**, `BUILD SUCCESSFUL in 1m 31s`, `119 actionable tasks: 3 executed, 116 up-to-date`.

## APK identity (fresh debug build)

| Field | Value |
|---|---|
| Path | `android/app/build/outputs/apk/debug/app-debug.apk` (copied to `releases/next-version/dhaw-next-version-p1p2-debug.apk`) |
| SHA-256 | `56cdb67f48b02c934772addaca9841848f7dfadafbb16a750e43f224f7e43e6b` |
| Size | `4,729,572 bytes` (4.6M) |
| Package | `com.dhaw.game` |
| versionName / versionCode | `1.0` / `1` |
| minSdk / targetSdk / compileSdk | `26` / `36` / `36` |
| Launchable activity | `com.dhaw.game.MainActivity` |
| AAPT source | `/home/bss/android-sdk/build-tools/36.0.0/aapt dump badging ...` |

Superseded stale-asset APK (built before sync, not used): SHA-256 `dabbe4da85fe75a0fcb2738e27910de74a75b6bf62cfb5f557c89e58b1cada48`.

## Process issue found and fixed

`assembleDebug` was run once before `cap sync` propagated the updated web bundle into `android/app/src/main/assets/public/`; the Android asset copy was stale (`index.html` differed). Fix: ran `npm run sync` (copy + `npx cap sync android`), confirmed assets match (`diff` SAME), rebuilt debug APK. Future release builds must follow `build -> sync -> assemble` (or `npm run deploy` after verification).

## Reproducible recovery procedure

1. Confirm no heavy Gradle daemons: `./android/gradlew -p android --stop`.
2. Confirm free memory (`free -h`); close heavy apps if <1.5Gi available.
3. Build web + sync assets: `mise x node@26.13.1 -- npm run build && ANDROID_HOME=/home/bss/android-sdk ANDROID_SDK_ROOT=/home/bss/android-sdk mise x node@26.13.1 -- npx cap sync android`.
4. Assemble with constrained JVM/no daemon: command above.
5. Verify APK identity: `sha256sum android/app/build/outputs/apk/debug/app-debug.apk` and `aapt dump badging ...`.
6. Install when device present: `adb install -r android/app/build/outputs/apk/debug/app-debug.apk`.
