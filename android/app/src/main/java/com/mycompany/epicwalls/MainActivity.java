package com.mycompany.epicwalls;

import com.getcapacitor.BridgeActivity;
import com.getcapacitor.Plugin;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.mycompany.epicwalls.plugins.WallpaperPlugin; // Import your plugin
import com.mycompany.epicwalls.plugins.DownloadImagePlugin;

public class MainActivity extends BridgeActivity {
    public MainActivity() {
        super();
        registerPlugin(WallpaperPlugin.class); // Register plugin manually
        registerPlugin(DownloadImagePlugin.class);
    }
}