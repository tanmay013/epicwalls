import { IonButton, IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';

export default function Homepage() {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>My Ionic Next.js App</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <h2>Welcome to Ionic + Next.js!</h2>
        <IonButton expand="full">Click Me</IonButton>
      </IonContent>
    </IonPage>
  );
}
