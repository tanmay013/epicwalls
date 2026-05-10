'use client'
import React from "react";
import Lottie from "lottie-react";
import loadingAnimation from "../../public/Loader.json" // Add your Lottie JSON file
import styles from "./FullPageLoader.module.css";
import { IonLabel } from "@ionic/react";

const FullPageLoader = ({ isLoading, isOpacity=false }) => {
  if (!isLoading) return null; // Don't render if not loading

  return (
    <div className={styles.loaderOverlay} style={isOpacity ? {background: "linear-gradient(180deg, hsla(233, 100%, 96%, 1) 0%, hsla(0, 0%, 98%, 1) 100%)"} : {}}>
      <Lottie animationData={loadingAnimation} loop={true} className={styles.lottieAnimation} />
      {isOpacity && <IonLabel className={styles.loadingTitle}> Loading... </IonLabel>}
    </div>
  );
};

export default FullPageLoader;