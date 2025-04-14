import { createAnimation, IonApp, IonRouterOutlet, setupIonicReact} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { Route } from 'react-router-dom';
import Homepage from './AppRoutes/HomePage/Homepage';
import Preview from './AppRoutes/PreviewPage/Preview';
import CollectionPage from './AppRoutes/CollectionPage/CollectionPage';
import AppSpash from './AppRoutes/AppSplash/AppSplash';
import { useEffect, useState } from 'react';
import { App } from '@capacitor/app';
import axios from 'axios';
import UpdateModal from "../ui/UpdateModal/UpdateModal";
import { Preferences } from '@capacitor/preferences';
import { Browser } from '@capacitor/browser';
import { SafeArea } from "@capacitor-community/safe-area";

setupIonicReact({});

const AppRoutes = (animationBuilder) => {
    return (
      <IonReactRouter >
        <IonRouterOutlet animation={animationBuilder} id="main">
            <Route path="/" component={AppSpash} exact={true} />
            <Route path="/home" component={Homepage} exact={true} />
            <Route path="/preview/" component={Preview} exact={true} />
            <Route path="/collection/:colname" component={CollectionPage} exact={true} />
        </IonRouterOutlet>
      </IonReactRouter>
    )
}

const AppShell = () => {

  const [version, setVersion] = useState(null);
  const [latestVersion, setLatestVersion] = useState(null);
  const [updateModal, setUpdateModal] = useState(false);

  const openPlayStore = async () => {
    await Browser.open({
      url: 'https://play.google.com/store/apps/details?id=com.mycompany.epicwalls'
    });
  };

  useEffect(() => {
    const getCurrentAppVersion = async () => {
      try {
        const info = await App.getInfo(); // Gets versionName, versionCode, name, id
        setVersion(Number(info?.build));
      } catch (error) {
        setVersion(Number('3'));
      }
    };

    const getAppVersion = async() => {
      const body = {
          "app": "Epicwalls"
      };
      const url = 'https://code-hustler.com/api/appUpdate';
      await axios.post(url,body)
          .then(async res => { setLatestVersion(res.data); })
          .catch(async error => { console.log(error); })        
    };

    getAppVersion();
    getCurrentAppVersion();
  }, []);

  SafeArea.enable({
    config: {
      customColorsForSystemBars: true,
      statusBarColor: '#00000000', // transparent
      statusBarContent: 'dark',
      navigationBarColor: '#00000000', // transparent
      navigationBarContent: 'dark',
    },
  });

  const checkUpdateRequirement = async () => {
    if (!version || !latestVersion) return;

    const latest = Number(latestVersion.version);
    const force = latestVersion.forceUpdate;

    if (version < latest) {
      if (force) {
        setUpdateModal(true);
      } else {
        const today = new Date().toISOString().split('T')[0];
        const stored = await Preferences.get({ key: "lastUpdatePromptDate" });

        if (stored.value !== today) {
          await Preferences.set({ key: "lastUpdatePromptDate", value: today });
          setUpdateModal(true);
        }
      }
    }
  };

  useEffect(() => {
    checkUpdateRequirement();
  }, [version, latestVersion]);

  const animationBuilder = (baseEl, opts) => {
    const enteringEl = opts.enteringEl;
    const leavingEl = opts.leavingEl;
  
    if (!enteringEl || !leavingEl) return null;
  
    const rootTransition = createAnimation()
      .duration(400) // Smooth transition speed
      .easing("cubic-bezier(0.3, 0, 0.2, 1)"); // Smooth curve for a premium feel
  
    const enteringAnimation = createAnimation()
      .addElement(enteringEl)
      .beforeStyles({ opacity: 1 }) // Ensures the element is visible
      .keyframes([
        { offset: 0, transform: "translateX(20px) scale(0.98)", opacity: 0 },
        { offset: 1, transform: "translateX(0px) scale(1)", opacity: 1 },
      ]);
  
    // **Leaving Page Animation (Fade + Slight Slide)**
    const leavingAnimation = createAnimation()
      .addElement(leavingEl)
      .keyframes([
        { offset: 0, transform: "translateX(0px) scale(1)", opacity: 1 },
        { offset: 1, transform: "translateX(-10px) scale(0.98)", opacity: 0 },
      ])
      .duration(250); // Faster exit for a natural feel
  
    return rootTransition.addAnimation([enteringAnimation, leavingAnimation]);
  };

    return (
      <IonApp id="app-dom">
        <UpdateModal visible={updateModal} isForceUpdate={latestVersion?.forceUpdate} onUpdate={() => { openPlayStore(); }} onClose={() => { setUpdateModal(false); }}  />
        {AppRoutes(animationBuilder)}
      </IonApp>
    );  
};

export default AppShell;
