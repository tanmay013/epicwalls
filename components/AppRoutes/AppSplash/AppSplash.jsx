import { IonPage, useIonRouter } from "@ionic/react";
import { useEffect } from "react";

const AppSpash = () => {

    const router = useIonRouter();

    useEffect(() => {
        const searchParams = new URLSearchParams(window.location.search);
        if (!searchParams.has("page")) {
          router.push("/home?page=home", "forward", "replace");
        }
      }, []);
    

    return (
        <IonPage>

        </IonPage>
    );
};

export default AppSpash;