package com.dhaw.game;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.os.Build;
import android.os.Bundle;
import android.util.Log;
import android.view.View;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import androidx.activity.EdgeToEdge;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.Bridge;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    private WindowInsetsControllerCompat insetsController;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);

        // Enable WebView debugging for chrome://inspect (debug builds only)
        boolean isDebuggable = (getApplicationInfo().flags & android.content.pm.ApplicationInfo.FLAG_DEBUGGABLE) != 0;
        if (isDebuggable) {
            android.webkit.WebView.setWebContentsDebuggingEnabled(true);
        }

        // Keep screen awake
        getWindow().addFlags(android.view.WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        // Immersive fullscreen: hide status & nav bars, swipe from edge to show
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        insetsController = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        if (insetsController != null) {
            insetsController.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            hideSystemBars();
        }

        // Draw behind display cutout (camera notch)
        getWindow().getAttributes().layoutInDisplayCutoutMode = android.view.WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;

        // TEST-ONLY: Broadcast receiver to trigger JS test hooks via evaluateJavascript
        // This allows automated acceptance testing without manual touch input.
        // Does not affect normal gameplay.
        BroadcastReceiver testReceiver = new BroadcastReceiver() {
            @Override
            public void onReceive(Context context, Intent intent) {
                String action = intent.getAction();
                if (action == null) return;
                final String js;
                if ("com.dhaw.TEST_PROFILE".equals(action)) {
                    String profile = intent.getStringExtra("profile");
                    if (profile == null) profile = "0,0,0";
                    js = "if (typeof DiscoveryManager !== 'undefined' && DiscoveryManager.setTestProfile) { DiscoveryManager.setTestProfile(" + profile.replace(',', ',') + "); }";
                } else if ("com.dhaw.TEST_PULSE".equals(action)) {
                    String pos = intent.getStringExtra("pos");
                    String strength = intent.getStringExtra("strength");
                    if (pos == null) pos = "0,0,0";
                    if (strength == null) strength = "1.0";
                    String[] parts = pos.split(",");
                    String px = parts.length > 0 ? parts[0].trim() : "0";
                    String pz = parts.length > 2 ? parts[2].trim() : "0";
                    js = "console.log('TEST_PULSE: calling onWormPulse with pos=(' + " + px + " + ',0.2,' + " + pz + " + '), strength=' + " + strength + "); if (typeof window.onWormPulse === 'function') { window.onWormPulse({ x: " + px + ", y: 0.2, z: " + pz + " }, " + strength + "); } else { console.log('TEST_PULSE: onWormPulse not available'); }";
                } else if ("com.dhaw.TEST_RESET".equals(action)) {
                    js = "if (typeof fullReset === 'function') { fullReset(); }";
                } else {
                    return;
                }
                getBridge().getWebView().evaluateJavascript(js, new android.webkit.ValueCallback<String>() {
                    @Override
                    public void onReceiveValue(String value) {
                        Log.d("DhawTest", "JS result: " + value);
                    }
                });
            }
        };
        IntentFilter filter = new IntentFilter();
        filter.addAction("com.dhaw.TEST_PROFILE");
        filter.addAction("com.dhaw.TEST_PULSE");
        filter.addAction("com.dhaw.TEST_RESET");
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            registerReceiver(testReceiver, filter, Context.RECEIVER_NOT_EXPORTED);
        } else {
            registerReceiver(testReceiver, filter);
        }

        // Keep screen awake
        getWindow().addFlags(android.view.WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        // Immersive fullscreen: hide status & nav bars, swipe from edge to show
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        insetsController = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        if (insetsController != null) {
            insetsController.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            hideSystemBars();
        }

        // Draw behind display cutout (camera notch)
        getWindow().getAttributes().layoutInDisplayCutoutMode = android.view.WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus && insetsController != null) {
            hideSystemBars();
        }
    }

    private void hideSystemBars() {
        insetsController.hide(WindowInsetsCompat.Type.systemBars());
    }

    @Override
    public void onStart() {
        super.onStart();
        Log.d("DhawTest", "onStart called");
        // Configure WebView after BridgeActivity initializes it
        configureWebView();
    }

    private void configureWebView() {
        Log.d("DhawTest", "configureWebView called");
        Bridge bridge = getBridge();
        if (bridge == null) {
            Log.d("DhawTest", "Bridge is null");
            return;
        }
        WebView webView = bridge.getWebView();
        if (webView == null) {
            Log.d("DhawTest", "WebView is null");
            return;
        }
        Log.d("DhawTest", "WebView available, setting WebChromeClient");

        WebSettings settings = webView.getSettings();

        // Allow Web Audio without user gesture (game starts audio on first touch)
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);

        // Disable long-press text selection, zoom, context menu
        webView.setOnLongClickListener(v -> true);
        webView.setLongClickable(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);
        settings.setSupportZoom(false);
        settings.setLoadWithOverviewMode(false);
        settings.setUseWideViewPort(false);

        // Allow WebView to play audio/video without explicit user gesture
        try {
            java.lang.reflect.Method setMediaPlaybackRequiresUserGesture = WebSettings.class.getMethod("setMediaPlaybackRequiresUserGesture", boolean.class);
            setMediaPlaybackRequiresUserGesture.invoke(settings, false);
        } catch (Exception e) {
            // Ignore if method doesn't exist on this API level
        }

        // Enable DOM storage (needed for localStorage)
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);

        // Allow file access for Capacitor
        settings.setAllowFileAccess(true);
        settings.setAllowContentAccess(true);
    }

    @Override
    public void onPause() {
        super.onPause();
        // Pause WebView to save battery when app is backgrounded
        Bridge bridge = getBridge();
        if (bridge != null) {
            WebView webView = bridge.getWebView();
            if (webView != null) {
                webView.onPause();
            }
        }
    }

    @Override
    public void onResume() {
        super.onResume();
        // Resume WebView and re-hide system bars
        Bridge bridge = getBridge();
        if (bridge != null) {
            WebView webView = bridge.getWebView();
            if (webView != null) {
                webView.onResume();
            }
        }
        if (insetsController != null) {
            hideSystemBars();
        }
    }
}