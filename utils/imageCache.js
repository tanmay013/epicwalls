import { Filesystem, Directory } from '@capacitor/filesystem';
import { Capacitor } from '@capacitor/core';

const IMAGES_DIR = 'cached_images';

async function ensureDirectoryExists() {
    try {
      await Filesystem.mkdir({
        path: IMAGES_DIR,
        directory: Directory.Data,
        recursive: true,
      });
    } catch (e) {
      // Ignore if folder already exists
      if (!e?.message?.includes('exists')) {
        return;
      }
    }
  }
  

  export async function checkCachedImage(imageUrl) {
    const fileName = btoa(imageUrl);
    try {
      const file = await Filesystem.readFile({
        path: `${IMAGES_DIR}/${fileName}`,
        directory: Directory.Data,
      });
  
      return Capacitor.convertFileSrc(`data:image/jpeg;base64,${file.data}`);
    } catch {
      return null;
    }
  }
  
  export async function cacheImage(imageUrl) {
    const fileName = btoa(imageUrl);
  
    // ✅ Use the shared folder creation logic
    await ensureDirectoryExists();
  
    // Fetch and store
    const response = await fetch(imageUrl);
    const blob = await response.blob();
    const base64 = await blobToBase64(blob);
  
    await Filesystem.writeFile({
      path: `${IMAGES_DIR}/${fileName}`,
      data: base64,
      directory: Directory.Data,
    });
  }
  
  
  

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject('Error converting blob to base64');
    reader.onloadend = () => {
      const base64Data = (reader.result || '').toString().split(',')[1];
      resolve(base64Data);
    };
    reader.readAsDataURL(blob);
  });
}
