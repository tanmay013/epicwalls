import { useState } from "react";
import { useIonRouter } from "@ionic/react";
import WallpaperCard from "../../../ui/WallpaperCard/WallpaperCard";
import styles from "./ExplorePage.module.css";


const ExplorePage = () => {

    const [loadedImages, setLoadedImages] = useState({});
    const router = useIonRouter();

    const handleImageLoad = (index) => {
      setLoadedImages((prev) => ({ ...prev, [index]: true }));
    };

    const collectionData = [{
        name: "Anime",
        id: "anime_cat_1",
        image: "https://wallpaper-video.b-cdn.net/Wallpaper/CMS/anime-naruto.png",
        link: "/collection/anime"
    }, {
        name: "Games",
        id: "games_cat_1",
        image: "https://wallpaper-video.b-cdn.net/Wallpaper/CMS/valorant.jpeg",
        link: "/collection/games"
    }, {
        name: "Bikes",
        id: "bikes_cat_1",
        image: "https://wallpaper-video.b-cdn.net/Wallpaper/CMS/ducati-bike.png",
        link: "/collection/bikes"
    }, {
        name: "Cars",
        id: "cars_cat_1",
        image: "https://wallpaper-video.b-cdn.net/Wallpaper/CMS/bugati-car.jpg",
        link: "/collection/cars"
    }, {
        name: "Devotion",
        id: "devotion_cat_1",
        image: "https://wallpaper-video.b-cdn.net/Wallpaper/CMS/mahadeva.png",
        link: "/collection/devotion"
    }, {
        name: "Minimal",
        id: "minimal_cat_1",
        image: "https://wallpaper-video.b-cdn.net/Wallpaper/CMS/minimal.jpg",
        link: "/collection/minimal"
    }];

    const handleImageClick = async (imageUrl, wallpaperData) => {
        router.push(wallpaperData.link);
    };


    return (
        <div className={styles.wallpaperGrid}>
            {collectionData.map((wallpaper, index) => {
                return (
                    <WallpaperCard wallpaper={wallpaper} index={index} loadedImages={loadedImages} handleImageLoad={handleImageLoad} handleImageClick={handleImageClick} key={wallpaper.id} customStyle={{aspectRatio: "2/1"}} cardType="overlay" />
                );
            })}
        </div>
    );  
};

export default ExplorePage;
