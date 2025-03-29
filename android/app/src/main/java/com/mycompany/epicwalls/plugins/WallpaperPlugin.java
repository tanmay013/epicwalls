package com.mycompany.epicwalls.plugins;

import android.app.WallpaperManager;
import android.content.Context;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.os.Build;
import android.util.Log;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.PluginMethod;

import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;

@CapacitorPlugin(name = "WallpaperPlugin") // Ensure this matches your JS plugin name
public class WallpaperPlugin extends Plugin {

    @PluginMethod
    public void setWallpaper(PluginCall call) {
        String imageUrl = call.getString("url");
        String screenType = call.getString("screenType", "both"); // Default: both screens

        if (imageUrl == null || imageUrl.isEmpty()) {
            call.reject("Image URL is required");
            return;
        }

        try {
            WallpaperManager wallpaperManager = WallpaperManager.getInstance(getContext());
            Bitmap bitmap = getBitmapFromURL(imageUrl);

            if (bitmap != null) {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) { // Android 7.0+ required for flags
                    if ("home".equals(screenType)) {
                        wallpaperManager.setBitmap(bitmap, null, true, WallpaperManager.FLAG_SYSTEM);
                    } else if ("lock".equals(screenType)) {
                        wallpaperManager.setBitmap(bitmap, null, true, WallpaperManager.FLAG_LOCK);
                    } else {
                        // Apply wallpaper to both home and lock screens
                        wallpaperManager.setBitmap(bitmap);
                    }
                } else {
                    // On Android <7.0, only the general `setBitmap` method is available
                    wallpaperManager.setBitmap(bitmap);
                }

                JSObject result = new JSObject();
                result.put("success", true);
                call.resolve(result);
            } else {
                call.reject("Failed to decode image");
            }
        } catch (Exception e) {
            Log.e("WallpaperPlugin", "Error setting wallpaper", e);
            call.reject("Error setting wallpaper: " + e.getMessage());
        }
    }

    private Bitmap getBitmapFromURL(String src) {
        try {
            URL url = new URL(src);
            HttpURLConnection connection = (HttpURLConnection) url.openConnection();
            connection.setDoInput(true);
            connection.connect();
            InputStream inputStream = connection.getInputStream();
            return BitmapFactory.decodeStream(inputStream);
        } catch (Exception e) {
            Log.e("WallpaperPlugin", "Error downloading image", e);
            return null;
        }
    }
}