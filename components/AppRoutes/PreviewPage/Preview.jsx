'use client'
import { IonPage, IonContent, useIonViewWillEnter, IonBackButton, IonButton, IonLabel } from "@ionic/react";
import styles from "./Preview.module.css";
import { Preferences } from "@capacitor/preferences";
import { useState } from "react";
import { arrowBack } from "ionicons/icons";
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
    const [isLoading, setIsLoading] = useState(true);
    const [isOpacity, setIsOpacity] = useState(true);

    useIonViewWillEnter(() => {
        const getImage = async() => {
            const { value } = await Preferences.get({ key: 'selectedImage' });
            setIsOpacity(true);
            setIsLoading(true);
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
                <FullPageLoader isLoading={isLoading} isOpacity={isOpacity} />
                <div className={styles.backgroundImageContainer}>
                    {imageUrl && <img className={styles.imageBg} src={imageUrl} alt="bgImage" onLoad={() => { setIsLoading(false); setIsOpacity(false); }} />}
                </div>
                <div className={styles.backButtonContainer}>
                    <IonBackButton defaultHref="/" className={styles.backButton} text="" icon={arrowBack} />
                    <div className={styles.buttonIcon} onClick={handleDownload}>
                    <img className={styles.buttonIcon} src="/download.svg" alt="download" />
                    </div> 
             
                </div>
                {!isSheetOpen && <div className={styles.footerContainer}>
                    <IonButton className={styles.buttonBottom} onClick={() => { setModalType(2); setIsSheetOpen(true); }}>
                        <div className={styles.buttonContainer}>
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