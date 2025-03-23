'use client'
import { IonPage, IonContent, useIonViewWillEnter, IonBackButton, IonIcon, IonButton, IonLabel } from "@ionic/react";
import styles from "./Preview.module.css";
import { Preferences } from "@capacitor/preferences";
import { useState } from "react";
import { arrowBack, download, phonePortrait } from "ionicons/icons";

export default function Preview() {

    const [imageUrl, setImageUrl] = useState('');

    useIonViewWillEnter(() => {
        const getImage = async() => {
            const { value } = await Preferences.get({ key: 'selectedImage' });
            setImageUrl(value);
        };
        getImage();
    }, []);


    const downloadImage = async () => {
        try {
          // Request storage permission
          const permissionStatus = await Filesystem.checkPermissions();
          if (permissionStatus.publicStorage !== "granted") {
            const requestStatus = await Filesystem.requestPermissions();
            if (requestStatus.publicStorage !== "granted") {
              alert("Permission denied. Cannot download image.");
              return;
            }
          }
          const response = await Http.get({ url: imageUrl, responseType: "blob" });
    
          if (!response || !response.data) {
            console.error("Failed to fetch image");
            return;
          }
    
          // Convert Blob to Base64
          const reader = new FileReader();
          reader.readAsDataURL(response.data);
          reader.onloadend = async () => {
            const base64Data = reader.result.split(",")[1];
    
            // Save the file
            const fileName = `downloaded_image_${Date.now()}.jpg`;
            await Filesystem.writeFile({
              path: fileName,
              data: base64Data,
              directory: Directory.ExternalStorage, // Save in public storage
              encoding: Encoding.Base64,
            });
    
            console.log("Image saved:", fileName);
            alert("Image downloaded successfully!");
          };
        } catch (error) {
          console.error("Error downloading image:", error);
          alert("Failed to download image.");
        }
      };

    return (
        <IonPage>
            <IonContent className={styles.content}>
                <div className={styles.backgroundImageContainer}>
                    {!imageUrl ? <div className={styles.shimmerEffect}></div> : <img className={styles.imageBg} src={imageUrl} alt="bgImage" />}
                </div>
                <div className={styles.backButtonContainer}>
                    <IonBackButton defaultHref="/" className={styles.backButton} text="" icon={arrowBack} />
                </div>
                <div className={styles.footerContainer}>
                    <IonButton className={styles.buttonBottom}>
                        <div className={styles.buttonContainer}>
                            <IonIcon className={styles.buttonIcon} src={download} />
                            <IonLabel className={styles.buttonText}>
                                Download
                            </IonLabel>
                        </div>
                    </IonButton>
                    <IonButton className={styles.buttonBottom}>
                        <div className={styles.buttonContainer}>
                            <IonIcon className={styles.buttonIconPhone} src={phonePortrait} />
                            <IonLabel className={styles.buttonText}>
                                Apply
                            </IonLabel>
                        </div>
                    </IonButton>
                </div>
            </IonContent>

        </IonPage>
    );
};  