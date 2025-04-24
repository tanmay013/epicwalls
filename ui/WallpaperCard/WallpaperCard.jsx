'use client'
import React from "react";
import styles from "./WallpaperCard.module.css";
import CachedImage from "../CacheImage/CachedImage";

const WallpaperCard = ({ wallpaper, index, loadedImages, handleImageLoad, handleImageClick, customStyle={}, cardType = "", onlyShimmer = false}) => {
    if (onlyShimmer) {
        return (
            <div className={cardType === 'overlay' ? styles.shimmerOverlay : styles.shimmerCard} style={customStyle}>
                <div className={styles.shimmerEffect} />
            </div>
        )
    }
  
    if (cardType === 'overlay') {
    return (
        <div className={ styles.overlayCard} key={wallpaper.id} onClick={() => { handleImageClick(wallpaper.categoryUrl, wallpaper); }} style={customStyle}>
            {!loadedImages[wallpaper._id] && <div className={styles.shimmerEffect}></div>}
            {loadedImages[wallpaper._id] && <div className={styles.overlay}>
                <p className={styles.overlayText}>{wallpaper.categoryName}</p>
            </div>}
            <CachedImage
                className={styles.wallpaperImage}
                src={wallpaper.categoryUrl}
                alt="wallpaper"
                onLoad={() => handleImageLoad(wallpaper._id)}
            />
        </div>  
    );
  }

  return (
    <div className={ styles.walpaperCard} key={wallpaper.id} onClick={() => { handleImageClick(wallpaper.imglink); }} style={customStyle}>
        {!loadedImages[wallpaper._id] && <div className={styles.shimmerEffect}></div>}
        {index <= 5 ?  <CachedImage
        className={styles.wallpaperImage}
            src={wallpaper.galleryImg}
            alt="wallpaper"
            onLoad={() => handleImageLoad(wallpaper._id)}
            style={{ opacity: loadedImages[wallpaper._id] ? 1 : 0, transition: "opacity 0.5s ease-in-out" }}
        /> :  <img
            className={styles.wallpaperImage}
            src={wallpaper.galleryImg}
            alt="wallpaper"
            onLoad={() => handleImageLoad(wallpaper._id)}
            style={{ opacity: loadedImages[wallpaper._id] ? 1 : 0, transition: "opacity 0.5s ease-in-out" }} // Smooth fade-in
        />}
      
    </div>
  );
};

export default WallpaperCard;