'use client'
import React from "react";
import styles from "./WallpaperCard.module.css";

const WallpaperCard = ({ wallpaper, index, loadedImages, handleImageLoad, handleImageClick, customStyle={}, cardType = "" }) => {

  if (cardType === 'overlay') {
    return (
        <div className={ styles.overlayCard} key={wallpaper.id} onClick={() => { handleImageClick(wallpaper.image, wallpaper); }} style={customStyle}>
            {!loadedImages[index] && <div className={styles.shimmerEffect}></div>}
            <div className={styles.overlay}>
                <p className={styles.overlayText}>{wallpaper.name}</p>
            </div>
            <img
                className={styles.wallpaperImage}
                src={wallpaper.image}
                alt="wallpaper"
                onLoad={() => handleImageLoad(index)}
                style={{ opacity: loadedImages[index] ? 1 : 0, transition: "opacity 0.5s ease-in-out" }} // Smooth fade-in
            />
        </div>  
    );
  }

  return (
    <div className={ styles.walpaperCard} key={wallpaper.id} onClick={() => { handleImageClick(wallpaper.image); }} style={customStyle}>
        {!loadedImages[index] && <div className={styles.shimmerEffect}></div>}
        <img
            className={styles.wallpaperImage}
            src={wallpaper.image}
            alt="wallpaper"
            onLoad={() => handleImageLoad(index)}
            style={{ opacity: loadedImages[index] ? 1 : 0, transition: "opacity 0.5s ease-in-out" }} // Smooth fade-in
        />
    </div>
  );
};

export default WallpaperCard;