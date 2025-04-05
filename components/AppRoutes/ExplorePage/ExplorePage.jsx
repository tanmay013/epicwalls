import { useState } from "react";
import { useIonRouter } from "@ionic/react";
import WallpaperCard from "../../../ui/WallpaperCard/WallpaperCard";
import styles from "./ExplorePage.module.css";



const ExplorePage = ({ categoryData, isLoading}) => {

    const IS_INITIAL_SHIMMMERS = 3;
    const [loadedImages, setLoadedImages] = useState({});
    const router = useIonRouter();

    const handleImageLoad = (index) => {
      setLoadedImages((prev) => ({ ...prev, [index]: true }));
    };

    const handleImageClick = async (imageUrl, wallpaperData) => {
        router.push(wallpaperData.categoryRedirectionLink);
    };

    return (
        <div className={styles.wallpaperGrid}>
            {categoryData?.map((wallpaper, index) => {
                return (
                    <WallpaperCard key={wallpaper._id} wallpaper={wallpaper} index={index} loadedImages={loadedImages} handleImageLoad={handleImageLoad} handleImageClick={handleImageClick} customStyle={{aspectRatio: "2/1"}} cardType="overlay" />
                );
            })}
            {!categoryData?.length && [...Array(IS_INITIAL_SHIMMMERS)].map((_, index) => (
                <WallpaperCard key={`wallpaper-shimmer_new-${index}`} onlyShimmer={true} cardType="overlay"  />
            ))}
        </div>
    );  
};

export default ExplorePage;
