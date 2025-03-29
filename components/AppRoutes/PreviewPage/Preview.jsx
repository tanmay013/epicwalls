'use client'
import { IonPage, IonContent, useIonViewWillEnter, IonBackButton, IonIcon, IonButton, IonLabel } from "@ionic/react";
import styles from "./Preview.module.css";
import { Preferences } from "@capacitor/preferences";
import { useState } from "react";
import { arrowBack, download, phonePortrait } from "ionicons/icons";
import { DownloadImage } from "../../../plugins/DownloadImage";
import BottomSheet from "../../../ui/BottomSheet/BottomSheet";
import Wallpaper from "../../../plugins/SetWallpaper";
import WallpaperSuccessModal from "../../../ui/WallpaperSuccessModal/WallpaperSuccessModal";
import FullPageLoader from "../../../ui/FullPageLoader/FullPageLoader";

export default function Preview() {

    const [imageUrl, setImageUrl] = useState('');
    const [isSheetOpen, setIsSheetOpen] = useState(false);
    const [isWallpaperApplied, setIsWallpaperApplied] = useState(false);
    const [modalType, setModalType] = useState(1);
    const [isLoading, setIsLoading] = useState(false);

    useIonViewWillEnter(() => {
        const getImage = async() => {
            const { value } = await Preferences.get({ key: 'selectedImage' });
            setImageUrl(value);
        };
        getImage();
    }, []);

    const handleDownload = async () => {
        setIsLoading(true);
        setModalType(1);
        try {
          const result = await DownloadImage.downloadImage({ url: imageUrl });
          if (result.success) {
            setIsLoading(false);
            setIsWallpaperApplied(true);
          } else {
            setIsLoading(false);
            alert("Failed to download image.");
          }
        } catch (error) {
          console.error("Download error:", error);
          alert("Error downloading image.");
          setIsLoading(false);
        }
      };

    const handleSelection = async(option) => {
        setIsSheetOpen(false);
        setIsLoading(true); 
        try {
            const response = await Wallpaper.setWallpaper({
              url: imageUrl,
              screenType: option, // Options: "home", "lock", "both"
            });
            if (response) {
              setIsLoading(false);
              setIsWallpaperApplied(true);
            }
          } catch (error) {
            setIsLoading(false);
            alert("Failed to set wallpaper:");
          }
    };
    
    return (
        <IonPage>
            <IonContent className={styles.content}>
                <BottomSheet isOpen={isSheetOpen} onClose={() => setIsSheetOpen(false)} handleSelection={handleSelection} />
                <WallpaperSuccessModal isOpen={isWallpaperApplied} onClose={() => setIsWallpaperApplied(false)} modalType={modalType} />
                <FullPageLoader isLoading={isLoading} />
                <div className={styles.backgroundImageContainer}>
                    {!imageUrl ? <div className={styles.shimmerEffect}></div> : <img className={styles.imageBg} src={imageUrl} alt="bgImage" />}
                </div>
                <div className={styles.backButtonContainer}>
                    <IonBackButton defaultHref="/" className={styles.backButton} text="" icon={arrowBack} />
                </div>
                {!isSheetOpen && <div className={styles.footerContainer}>
                    <IonButton className={styles.buttonBottom} onClick={handleDownload}>
                        <div className={styles.buttonContainer}>
                            <IonIcon className={styles.buttonIcon} src={download} />
                            <IonLabel className={styles.buttonText}>
                                Download
                            </IonLabel>
                        </div>
                    </IonButton>
                    <IonButton className={styles.buttonBottom} onClick={() => { setModalType(2); setIsSheetOpen(true); }}>
                        <div className={styles.buttonContainer}>
                            <IonIcon className={styles.buttonIconPhone} src={phonePortrait} />
                            <IonLabel className={styles.buttonText}>
                                Apply
                            </IonLabel>
                        </div>
                    </IonButton>
                </div>}
            </IonContent>

        </IonPage>
    );
};  