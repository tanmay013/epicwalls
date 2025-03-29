'use client'
import React from "react";
import Lottie from "lottie-react";
import loadingAnimation from "../../public/Loader.json" // Add your Lottie JSON file
import styles from "./FullPageLoader.module.css";

const FullPageLoader = ({ isLoading }) => {
  if (!isLoading) return null; // Don't render if not loading

  return (
    <div className={styles.loaderOverlay}>
      <Lottie animationData={loadingAnimation} loop={true} className={styles.lottieAnimation} />
    </div>
  );
};

export default FullPageLoader;