package com.mycompany.epicwalls.plugins;

import android.Manifest;
import android.app.DownloadManager;
import android.content.Context;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.util.Log;
import android.content.pm.PackageManager;

import androidx.core.content.ContextCompat;
import androidx.core.app.ActivityCompat;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.PluginMethod;

@CapacitorPlugin(
    name = "DownloadImagePlugin",
    permissions = {
        @Permission(strings = {Manifest.permission.WRITE_EXTERNAL_STORAGE}, alias = "storage")
    }
)
public class DownloadImagePlugin extends Plugin {

    @PluginMethod
    public void downloadImage(PluginCall call) {
        String imageUrl = call.getString("url");

        if (imageUrl == null || imageUrl.isEmpty()) {
            call.reject("Image URL is required");
            return;
        }

        // Check permission for Android < 10
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.Q) {
            if (!getPermissionState("storage").equals("granted")) {
                requestPermissionForAlias("storage", call, "storagePermissionCallback");
                return;
            }
        }

        startDownload(imageUrl, call);
    }

    private void startDownload(String imageUrl, PluginCall call) {
        try {
            DownloadManager downloadManager = (DownloadManager) getContext().getSystemService(Context.DOWNLOAD_SERVICE);
            Uri uri = Uri.parse(imageUrl);
            DownloadManager.Request request = new DownloadManager.Request(uri);
            request.setTitle("Downloading Image");
            request.setDescription("Downloading file...");
            request.setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED);
            request.setDestinationInExternalPublicDir(Environment.DIRECTORY_DOWNLOADS, "downloaded_image.jpg");

            downloadManager.enqueue(request);

            JSObject result = new JSObject();
            result.put("success", true);
            call.resolve(result);
        } catch (Exception e) {
            Log.e("DownloadImagePlugin", "Error downloading image", e);
            call.reject("Error downloading image: " + e.getMessage());
        }
    }
}