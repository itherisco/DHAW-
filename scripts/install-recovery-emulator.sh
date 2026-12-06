#!/bin/bash
# Dhaw - Visible Emulator Launcher
# Run this script from your laptop's desktop terminal (not SSH/remote)
# This starts a visible Android emulator window running the corrected Dhaw APK

set -e

# Configuration
AVD_NAME="OPPO_A15S_ANDROID10"
APK_PATH="/home/bss/dhaw/builds/dhaw-stage4-3f-final-recovery.apk"
AVD_HOME="/home/bss/.config/.android/avd"
EMULATOR="/home/bss/android-sdk/emulator/emulator"
ADB="/home/bss/android-sdk/platform-tools/adb"
PACKAGE="com.dhaw.game"
ACTIVITY="com.dhaw.game.MainActivity"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}=== Dhaw Visible Emulator Launcher ===${NC}"
echo ""

# Check if we're in a graphical session
if [ -z "$DISPLAY" ] && [ -z "$WAYLAND_DISPLAY" ]; then
    echo -e "${RED}ERROR: No graphical display detected (DISPLAY=$DISPLAY, WAYLAND_DISPLAY=$WAYLAND_DISPLAY)${NC}"
    echo "This script must be run from a graphical desktop session (not SSH/remote)."
    exit 1
fi

echo -e "${GREEN}✓ Graphical session detected${NC}"
echo "  DISPLAY=$DISPLAY"
echo "  WAYLAND_DISPLAY=$WAYLAND_DISPLAY"
echo "  XDG_SESSION_TYPE=$XDG_SESSION_TYPE"
echo ""

# Check if emulator exists
if [ ! -f "$EMULATOR" ]; then
    echo -e "${RED}ERROR: Emulator not found at $EMULATOR${NC}"
    exit 1
fi

# Check if AVD exists
if [ ! -d "/home/bss/.config/.android/avd/OPPO_A15S_ANDROID10.avd" ]; then
    echo -e "${RED}ERROR: AVD 'OPPO_A15S_ANDROID10' not found${NC}"
    echo "Available AVDs:"
    ANDROID_AVD_HOME=/home/bss/.config/.android/avd $HOME/android-sdk/emulator/emulator -list-avds
    exit 1
fi

# Check if APK exists
if [ ! -f "$APK_PATH" ]; then
    echo -e "${RED}ERROR: APK not found at $APK_PATH${NC}"
    exit 1
fi

# Check ADB
if [ ! -f "$ADB" ]; then
    echo -e "${RED}ERROR: ADB not found at $ADB${NC}"
    exit 1
fi

echo -e "${GREEN}✓ All prerequisites found${NC}"
echo ""

# Kill any existing emulator instances for this AVD
echo "Stopping any existing emulator instances for $AVD_NAME..."
pkill -f "emulator.*OPPO_A15S_ANDROID10" 2>/dev/null || true
sleep 2

# Start ADB server
echo "Starting ADB server..."
$ADB kill-server 2>/dev/null
$ADB start-server

# Start emulator with visible window
echo -e "${BLUE}Starting emulator with visible window...${NC}"
echo "  AVD: OPPO_A15S_ANDROID10 (Android 10, API 29)"
echo "  GPU: auto (will use hardware acceleration if available)"
echo "  Window: visible (no -no-window flag)"
echo ""

ANDROID_AVD_HOME=/home/bss/.config/.android/avd \
ANDROID_EMULATOR_WAIT_TIME_BEFORE_KILL=600 \
$EMULATOR -avd OPPO_A15S_ANDROID10 \
    -no-snapshot-load \
    -gpu auto \
    -no-boot-anim \
    -no-audio \
    -qemu -enable-kvm &

EMU_PID=$!
echo "Emulator PID: $EMU_PID"
echo "Waiting for emulator to boot..."

# Wait for boot
BOOTED=false
for i in {1..60}; do
    if /home/bss/android-sdk/platform-tools/adb -s emulator-5554 shell getprop sys.boot_completed 2>/dev/null | grep -q "1"; then
        BOOTED=true
        break
    fi
    echo -n "."
    sleep 2
done
echo ""

if [ "$BOOTED" = false ]; then
    echo -e "${RED}ERROR: Emulator failed to boot within 120 seconds${NC}"
    kill $EMU_PID 2>/dev/null || true
    exit 1
fi

echo -e "${GREEN}✓ Emulator booted successfully${NC}"

# Install APK
echo "Installing APK..."
/home/bss/android-sdk/platform-tools/adb -s emulator-5554 install -r /home/bss/dhaw/builds/dhaw-stage4-3f-final-recovery.apk

# Launch app
echo "Launching Dhaw..."
/home/bss/android-sdk/platform-tools/adb -s emulator-5554 shell am start -n com.dhaw.game/com.dhaw.game.MainActivity

echo ""
echo -e "${GREEN}=== DHAW IS NOW RUNNING IN VISIBLE EMULATOR ===${NC}"
echo ""
echo "The emulator window should now be visible on your desktop."
echo "The game should be running with normal gameplay (no auto-test)."
echo ""
echo "You can now:"
echo "  - Watch the game running in the emulator window"
echo "  - Interact with the game using mouse/touch"
echo "  - Take screenshots: adb -s emulator-5554 exec-out screencap -p > screenshot.png"
echo "  - Test gameplay: drag to move (FLOW), hold (GATHER), release (PULSE)"
echo ""
echo "Press Ctrl+C to stop the emulator when done."

# Keep script running to maintain emulator
trap "echo 'Stopping emulator...'; kill $EMU_PID 2>/dev/null; exit 0" INT TERM
wait $EMU_PID