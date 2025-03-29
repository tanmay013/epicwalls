import { useState } from "react";
import styles from "./HomeComponent.module.css";
import { useIonRouter } from "@ionic/react";
import { Preferences } from "@capacitor/preferences";
import WallpaperCard from "@/ui/WallpaperCard/WallpaperCard";


const HomeComponent = ({wallpaperData}) => {

    const [loadedImages, setLoadedImages] = useState({});
    const router = useIonRouter();

    const handleImageClick = async (imageUrl) => {
        await Preferences.set({
            key: 'selectedImage',
            value: `${imageUrl}`
        });
        router.push('/preview/');
    };

    const handleImageLoad = (index) => {
      setLoadedImages((prev) => ({ ...prev, [index]: true }));
    };


    return (
        <div className={styles.wallpaperGrid}>
            <div className={styles.gridInner}>
                {wallpaperData.map((wallpaper, index) => {
                    if (index % 2 === 0) {
                        return (
                            <WallpaperCard wallpaper={wallpaper} index={index} loadedImages={loadedImages} handleImageLoad={handleImageLoad} handleImageClick={handleImageClick} key={wallpaper.id} />
                        );
                    }
                })}
            </div>
            <div className={styles.gridInner}>
                {wallpaperData.map((wallpaper, index) => {
                    if (index % 2 !== 0) {
                        return (
                            <WallpaperCard wallpaper={wallpaper} index={index} loadedImages={loadedImages} handleImageLoad={handleImageLoad} handleImageClick={handleImageClick} key={wallpaper.id} />
                        );
                    }
                })}
            </div>
        </div>
    );  
};

export default HomeComponent;