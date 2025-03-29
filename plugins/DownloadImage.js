import { registerPlugin } from "@capacitor/core";

export const DownloadImage = registerPlugin("DownloadImagePlugin", {
  web: () => ({
    downloadImage: async ({ url }) => {
      console.warn("DownloadImagePlugin is not implemented on the web.");
      return { success: false };
    },
  }),
});