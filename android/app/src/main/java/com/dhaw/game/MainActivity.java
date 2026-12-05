package com.dhaw.game;

import android.os.Build;
import android.os.Bundle;
import android.view.View;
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

        // Enable WebView debugging for chrome://inspect
        android.webkit.WebView.setWebContentsDebuggingEnabled(true);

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
        // Configure WebView after BridgeActivity initializes it
        configureWebView();
    }

    private void configureWebView() {
        Bridge bridge = getBridge();
        if (bridge == null) return;
        WebView webView = bridge.getWebView();
        if (webView == null) return;

        WebSettings settings = webView.getSettings();

        // Allow Web Audio without user gesture (game starts audio on first touch)
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_ALWAYS_ALLOW);

        // Disable long-press text selection, zoom, context menu
        webView.setOnLongClickListener(v -> true);
        webView.setLongClickable(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);
        settings.setSupportZoom(false);
        settings.setLoadWithOverviewMode(true);
        settings.setUseWideViewPort(true);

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