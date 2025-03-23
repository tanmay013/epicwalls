package com.mycompany.myapp;

import com.getcapacitor.BridgeActivity;
import com.getcapacitor.Plugin;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.mycompany.myapp.plugins.WallpaperPlugin; // Import your plugin

public class MainActivity extends BridgeActivity {
    public MainActivity() {
        super();
        registerPlugin(WallpaperPlugin.class); // Register plugin manually
    }
}