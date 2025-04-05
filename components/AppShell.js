import { createAnimation, IonApp, IonRouterOutlet, setupIonicReact} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { Route } from 'react-router-dom';
import Homepage from './AppRoutes/HomePage/Homepage';
import Preview from './AppRoutes/PreviewPage/Preview';
import CollectionPage from './AppRoutes/CollectionPage/CollectionPage';
import AppSpash from './AppRoutes/AppSplash/AppSplash';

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
        {AppRoutes(animationBuilder)}
      </IonApp>
    );  
};

export default AppShell;
