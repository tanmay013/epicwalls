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
            return "87%";
        } else if (width / height > 1.8) {
            return "84%";
        } else {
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
        console.log("Current Slide:", activeIndex, lastFetchedIndex);

        if (activeIndex >= lastFetchedIndex - 5) {
            console.log("Fetching more images...");
            getMoreImages(); // Call API to fetch more images
            setLastFetchedIndex(lastFetchedIndex + 6); // Update for the next trigger
        }
    }, [lastFetchedIndex, getMoreImages]);

  return (
        <Swiper
            key={wallpaperData}
            direction="vertical"
            grabCursor={false}
            loop={false}
            className={styles.swiper_container}
            speed={900}
            slidesPerView={1} // Show one slide
            centeredSlides={true}
            allowTouchMove={true}
            resistanceRatio={0} // Disable elastic effect
            threshold={8} // Require more drag to change slide
            pagination={{ clickable: false }}
            modules={[Pagination]}
            onSlideChange={handleSlideChange}
        >
        {wallpaperData?.items?.map((data, index) => (
            <>
            {data?.compressedImageUrl && <SwiperSlide key={`${data.imageUrl}-${index}`} className={styles.slides} onClick={() => { handleImageClick(data.imageUrl); }}>
                <div className={styles.shimmerEffect} style={{maxHeight: getAspectRatio(), display: loadedImages[data.imageUrl] ? 'none' : "flex"}}></div>
                <img className={styles.imageSlided} style={{maxHeight: getAspectRatio(), display: !loadedImages[data.imageUrl] ? 'none' : "flex", opacity: loadedImages[data.imageUrl] ? 1 : 0, transition: "opacity 0.5s ease-in-out" }} src={data.compressedImageUrl} alt="slider_images" onLoad={() => handleImageLoad(data.imageUrl)} />
            </SwiperSlide>}
            </>
       
        ))}
        {(wallpaperData?.items?.length || isLoading) && (
            <SwiperSlide className={styles.slides}>
                <div className={styles.shimmerEffect} style={{maxHeight: getAspectRatio()}} />
            </SwiperSlide>
        )}
  </Swiper>
  );
};

export default ImageCarousel;