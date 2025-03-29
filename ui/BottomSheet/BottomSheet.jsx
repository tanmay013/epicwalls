import React, { useEffect, useRef, useState } from "react";
import {
  IonModal,
  IonRadio,
  IonRadioGroup,
  IonLabel,
  IonItem,
  IonIcon,
} from "@ionic/react";
import { radioButtonOff, radioButtonOn } from "ionicons/icons";
import styles from "./BottomSheet.module.css";


const BottomSheet = ({ isOpen, onClose, handleSelection }) => {
    const [selectedValue, setSelectedValue] = useState(false);
    const [blinkSelection, setBlinkSelection] = useState('');
    const timeoutRef = useRef(null);

    const handleSelect = (purpose) => {
      setBlinkSelection(purpose);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => {
        handleSelection(purpose);
        setBlinkSelection('');
        timeoutRef.current = null; // Reset ref after execution
      }, 100);
    };

  return (
    <IonModal
      isOpen={isOpen}
      onDidDismiss={onClose}
      className={styles.bottomSheet}
      breakpoints={[0, 0.3, 0.5, 1]}  /* Define breakpoints */
      initialBreakpoint={1}  /* Open at 30% height */
    >
      <div className={styles.sheetContainer}>

        <h2 className={styles.title}>Apply Wallpaper</h2>

        <IonRadioGroup
          value={selectedValue}
          onIonChange={(e) => setSelectedValue(e.detail.value)}
        >
          <IonItem className={styles.radioItem} onClick={() => { handleSelect('home'); }}>
            <IonRadio slot="start" value="home" style={{opacity: '0'}} />
            <IonIcon className={styles.radiobuttonIcon} src={blinkSelection == 'home' ? radioButtonOn : radioButtonOff} />
            <IonLabel>Home Screen</IonLabel>
          </IonItem>

          <IonItem className={styles.radioItem} onClick={() => {  handleSelect('lock'); }}>
            <IonRadio slot="start" value="both" style={{opacity: '0'}} />
            <IonIcon className={styles.radiobuttonIcon} src={blinkSelection == 'lock' ? radioButtonOn : radioButtonOff}  />
            <IonLabel>Lock Screen</IonLabel>
          </IonItem>

          <IonItem className={styles.radioItem} onClick={() => { handleSelect('both'); }}>
            <IonRadio slot="start" value="both" style={{opacity: '0'}} />
            <IonIcon className={styles.radiobuttonIcon} src={blinkSelection == 'both' ? radioButtonOn : radioButtonOff}  />
            <IonLabel>Home Screen & Lock Screen</IonLabel>
          </IonItem>
        </IonRadioGroup>
      </div>
    </IonModal>
  );
};

export default BottomSheet;