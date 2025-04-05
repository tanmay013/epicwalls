import React, { useState, useCallback } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import styles from "./ImageCarousel.module.css";
import { Preferences } from "@capacitor/preferences";
import { useIonRouter } from "@ionic/react";
import { Pagination } from "swiper/modules";

const ImageCarousel = ({wallpaperData, isLoading, getMoreImages}) => {

    const router = useIonRouter();
    const [loadedImages, setLoadedImages] = useState({});
    const [lastFetchedIndex, setLastFetchedIndex] = useState(6); 

    const handleImageLoad = (index) => {
        setLoadedImages((prev) => ({ ...prev, [index]: true }));
    };

    const getAspectRatio = () => {
        const height = window.innerHeight;
        const width = window.innerWidth;
        if (height / width > 1.8) {
            console.log('verti');
            return "87%";
        } else if (width / height > 1.8) {
            console.log('hori');
            return "84%";
        } else {
            console.log('norm');
            return "84%";
        }
    };

    const handleImageClick = async (imageUrl) => {
        await Preferences.set({
            key: 'selectedImage',
            value: `${imageUrl}`
        });
        router.push('/preview/');
    };

    const handleSlideChange = useCallback((swiper) => {
        const activeIndex = swiper.activeIndex + 1; // Convert 0-based index to 1-based index
        console.log("Current Slide:", activeIndex);

        if (activeIndex >= lastFetchedIndex) {
            console.log("Fetching more images...");
            getMoreImages(); // Call API to fetch more images
            setLastFetchedIndex(lastFetchedIndex + 6); // Update for the next trigger
        }
    }, [lastFetchedIndex, getMoreImages]);

  return (
        <Swiper
            key={wallpaperData}
            direction="vertical"  // Enable vertical scrolling
            grabCursor={true}
            loop={false}
            className={styles.swiper_container}
            speed={1000}
            slidesPerView={1}
            pagination={{ clickable: true }}
            modules={[Pagination]} // Add Pagination module
            onSlideChange={handleSlideChange} // Detect slide change
        >
    
        {(!wallpaperData?.items || isLoading) && (
            <SwiperSlide className={styles.slides}>
                <div className={styles.shimmerEffect} style={{height: getAspectRatio()}} />
            </SwiperSlide>
        )}
        {wallpaperData?.items?.map((data) => (
            <SwiperSlide key={data._id} className={styles.slides} onClick={() => { handleImageClick(data.imglink); }}>
                {!loadedImages[data._id] && <div className={styles.shimmerEffect} style={{height: getAspectRatio()}}></div>}
                <img className={`${styles.imageSlided} ${loadedImages[data._id] ? styles.fadeIn : ""}`} style={{maxHeight: getAspectRatio()}} src={data.imglink} alt="slider_images" onLoad={() => handleImageLoad(data._id)} />
            </SwiperSlide>
        ))}
  </Swiper>
  );
};

export default ImageCarousel;