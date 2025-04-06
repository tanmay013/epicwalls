import React from 'react';
import styles from "./UpdateModal.module.css";

const UpdateModal = ({ visible, isForceUpdate, onUpdate, onClose }) => {
  if (!visible) return null;

  return (
    <div className={styles.backdrop}>
      <div className={styles.modal}>
        <h2 className={styles.heading}>New Version Available</h2>
        <p className={styles.description}>
          {isForceUpdate ? "A new version of the app is available and is required to continue, please click below to update to the latest version." : "A new version of the app is available. Please update to continue using the latest features and improvements."}
        </p>

        <div className={styles.actions}>
          <button className={styles.updateButton} onClick={onUpdate}>
            Update Now
          </button>
          {!isForceUpdate && (
            <button className={styles.closeButton} onClick={onClose}>
              Maybe Later
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default UpdateModal;
