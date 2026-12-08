# Dhaw — Android Build & Deploy

This project wraps the `index.html` game (vanilla JS + Canvas) in a Capacitor Android app.

## Project Structure
```
/home/bss/dhaw/
├── index.html          ← YOUR GAME SOURCE (edit this)
├── www/                ← Copied to here for Capacitor
│   └── index.html
├── android/            ← Generated Android project (don't edit directly)
├── package.json
├── capacitor.config.json
└── README.md           ← This file
```

## One-Command Deploy
```bash
npm run deploy
```
This single command:
1. Copies `index.html` → `www/`
2. Runs `npx cap sync android`
3. Builds `assembleDebug` with Gradle
4. Installs APK on the connected device (`adb install -r`)
5. Launches the app (`adb shell am start`)

> **Requires:** Tablet connected via ADB (`adb devices` shows `device`).

---

## Manual Commands (if you prefer step-by-step)

### 1. Edit the game
Edit `/home/bss/dhaw/index.html` in any text editor.

### 2. Sync & rebuild
```bash
cd /home/bss/dhaw
npm run sync
```
This copies `index.html` to `www/` and syncs Capacitor.

### 3. Build APK only
```bash
cd /home/bss/dhaw/android
JAVA_HOME=$(mise where java@21) ./gradlew assembleDebug
```
APK appears at: `android/app/build/outputs/apk/debug/app-debug.apk`

### 4. Install on tablet
```bash
/home/bss/android-sdk/platform-tools/adb install -r /home/bss/dhaw/android/app/build/outputs/apk/debug/app-debug.apk
```

### 5. Launch on tablet
```bash
/home/bss/android-sdk/platform-tools/adb shell am start -n com.dhaw.game/com.dhaw.game.MainActivity
```

---

## Reconnect Tablet (if ADB disconnects)

### USB Cable
```bash
/home/bss/android-sdk/platform-tools/adb devices
# Should show: <serial>  device
```

### Wireless Debugging (if USB not available)
1. On tablet: **Settings → Developer options → Wireless debugging** → enable
2. Tap "Pair device with pairing code" → note the **IP:port** and **6-digit code**
3. On computer:
   ```bash
   /home/bss/android-sdk/platform-tools/adb pair <IP>:<PORT>
   # Enter the 6-digit code when prompted
   /home/bss/android-sdk/platform-tools/adb connect <IP>:<PORT>
   /home/bss/android-sdk/platform-tools/adb devices
   # Should show: <IP>:<PORT>  device
   ```

> **Samsung "Auto Blocker" / "Install unknown apps"**
> If `adb install` fails with `INSTALL_FAILED_USER_RESTRICTED`:
> - Settings → Biometrics and security → **Auto Blocker** → turn **OFF**
> - Settings → Apps → Special access → **Install unknown apps** → allow for "ADB" or your file manager

---

## Key Config Constants (in `index.html`)
All tuning numbers are at the top of `index.html` in `CONFIG`:
- `START_PARTICLES`, `MAX_PARTICLES` — swarm size
- `GATHER_SPEED`, `GATHER_DELAY`, `GATHER_FILL_TIME` — gather/pulse timing
- `PARTICLE_SIZE`, `BASE_SPREAD` — visual scale (adjust if "too small on tablet")
- `TRAIL_FADE` — trail length
- `PULSE_BURST`, `PULSE_DURATION` — pulse feel
- Palette colors: `NIGHT_TOP`, `TURQUOISE`, `WARM_WHITE`, etc.

Change `index.html`, run `npm run deploy`, test.

---

## Troubleshooting
| Problem | Fix |
|---------|-----|
| Black/blank screen | `npm run sync` → verify `android/app/src/main/assets/public/index.html` exists |
| Build fails: "invalid source release: 21" | Use Java 21: `JAVA_HOME=$(mise where java@21) ./gradlew ...` |
| `adb install` fails on Samsung | Disable **Auto Blocker** (see above) |
| Choppy frame rate | Lower `START_PARTICLES` / `MAX_PARTICLES` in `CONFIG` |
| Layout stretched on tablet | Game uses `window.innerWidth/Height` — it scales. If needed, add CSS `max-width: 600px; margin: auto;` to `canvas` in `index.html` |

---

## Versions Used
- Node.js 26 (via mise)
- npm 11
- Java 21 (Temurin, via mise)
- Android SDK: platform-36, build-tools-36.0.0
- Capacitor 9.0.0
- Gradle 9.8.2 (wrapper)
- minSdk 26, targetSdk 36, compileSdk 36# DHAW-
