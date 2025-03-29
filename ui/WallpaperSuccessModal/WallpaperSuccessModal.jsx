'use client'
import React from "react";
import { IonModal, IonButton, IonContent } from "@ionic/react";
import Lottie from "lottie-react";
import successAnimation from "../../public/successLottie.json"; // Add your Lottie file here
import styles from "./WallpaperSuccessModal.module.css";

const WallpaperSuccessModal = ({ isOpen, onClose, modalType }) => {
  return (
    <IonModal isOpen={isOpen} onDidDismiss={onClose} className={styles.successModal}>
      <IonContent className={`ion-padding ${styles.successContainer}`}>
        <div className={styles.mainContainer}>
            <Lottie animationData={successAnimation} loop={true} />
            <h2 className={styles.successText}>{modalType != 1 ? 'Wallpaper Applied Successfully!' : 'Wallpaper Downloaded Successfully!'}</h2>
            <IonButton shape="round" expand="full" onClick={onClose} className={styles.closeButton}>
                Done
            </IonButton>
        </div>
      </IonContent>
    </IonModal>
  );
};

export default WallpaperSuccessModal;