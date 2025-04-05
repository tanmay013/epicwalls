import { useRef, useState, useEffect } from "react";
import styles from "./HomeComponent.module.css";
import { useIonRouter } from "@ionic/react";
import { Preferences } from "@capacitor/preferences";
import WallpaperCard from "@/ui/WallpaperCard/WallpaperCard";
import DotLoader from "@/ui/DotLoader/DotLoader";

const IS_INITIAL_SHIMMMERS = 3;

const HomeComponent = ({wallpaperData, getMoreImages, homeLoader = true}) => {

    const [loadedImages, setLoadedImages] = useState({});
    const observerRef = useRef(null);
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

    useEffect(() => {
        if (observerRef.current) {
            const observer = new IntersectionObserver(
                (entries) => {
                    if (entries[0].isIntersecting) {
                        getMoreImages();
                    }
                },
                { rootMargin: "10px", threshold: 0.5 } 
            );
            if (observerRef.current) {
                observer.observe(observerRef.current);
            } else {
                console.error("observerRef.current is NULL!");
            }
            return () => {
                if (observerRef.current) {
                    observer.unobserve(observerRef.current);
                }
            };
        }
    }, [observerRef.current, wallpaperData]);

    return (
        <>
        <div className={styles.wallpaperGrid}>
            {wallpaperData?.items && <div className={styles.gridInner}>
                {wallpaperData?.items?.map((wallpaper, index) => {
                    if (index % 2 === 0) {
                        return (
                            <WallpaperCard wallpaper={wallpaper} index={index} loadedImages={loadedImages} handleImageLoad={handleImageLoad} handleImageClick={handleImageClick} key={wallpaper._id} />
                        );
                    }
                })}
            </div>}
            {wallpaperData?.items && <div className={styles.gridInner}>
                {wallpaperData?.items?.map((wallpaper, index) => {
                    if (index % 2 !== 0) {
                        return (
                            <WallpaperCard wallpaper={wallpaper} index={index} loadedImages={loadedImages} handleImageLoad={handleImageLoad} handleImageClick={handleImageClick} key={wallpaper._id} />
                        );
                    }
                })}
            </div>}
            {!wallpaperData?.items && <div className={styles.gridInner}>
                {[...Array(IS_INITIAL_SHIMMMERS)].map((_, index) => (
                    <WallpaperCard key={`wallpaper-shimmer-${index}`} onlyShimmer={true} />
                ))}
            </div>}
            {!wallpaperData?.items && <div className={styles.gridInner}>
                {[...Array(IS_INITIAL_SHIMMMERS)].map((_, index) => (
                    <WallpaperCard key={`wallpaper-shimmer_new-${index}`} onlyShimmer={true} />
                ))}
            </div>}
        </div>
        {wallpaperData?.items && <div ref={observerRef} style={ homeLoader ? { width: "100%", display: 'flex', justifyContent: 'center', marginBottom: '14vh' } : { width: "100%", display: 'flex', justifyContent: 'center', marginBottom: '4vh' }}>
            {(wallpaperData?.page < wallpaperData?.totalPages) && <DotLoader />}
        </div>}
        </>
    );  
};

export default HomeComponent;