import { createAnimation, IonApp, IonRouterOutlet, setupIonicReact} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { Route } from 'react-router-dom';
import Homepage from './AppRoutes/HomePage/Homepage';
import Preview from './AppRoutes/PreviewPage/Preview';

setupIonicReact({});

const AppRoutes = (animationBuilder) => {
    return (
      <IonReactRouter animation={animationBuilder}>
        <IonRouterOutlet id="main">
            <Route path="/" component={Homepage} exact={true} />
            <Route path="/preview/" component={Preview} exact={true} />
        </IonRouterOutlet>
      </IonReactRouter>
    )
}

const AppShell = () => {

  const animationBuilder = (baseEl, opts) => {
    const enteringAnimation = createAnimation()
      .addElement(opts.enteringEl)
      .fromTo('opacity', 0, 1)
      .duration(250);
    
    const leavingAnimation = createAnimation()
      .addElement(opts.leavingEl)
      .fromTo('opacity', 1, 0)
      .duration(250);
    
    const animation = createAnimation()
      .addAnimation(enteringAnimation)
      .addAnimation(leavingAnimation);
    
    return animation;
  };

    return (
      <IonApp id="app-dom">
        {AppRoutes(animationBuilder)}
      </IonApp>
    );  
};

export default AppShell;
