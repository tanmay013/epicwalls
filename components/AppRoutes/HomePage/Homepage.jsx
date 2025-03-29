'use client'
import { IonContent, IonPage, useIonViewDidEnter, useIonRouter, IonHeader } from '@ionic/react';
import styles from "./Homepage.module.css";
import { useEffect, useRef, useState } from 'react';
import { Preferences } from '@capacitor/preferences';
import HomeComponent from '../HomeComponent/HomeComponent';
import ExplorePage from '../ExplorePage/ExplorePage';

const Homepage = () => {

    const data = [{
        id: 1,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/wallpapersden.com_solo-leveling-8k-art_2160x3840.jpg'
    }, {
        id: 2,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/naruto.jpg'
    }, {
        id: 3,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/demon-art.png'
    }, {
        id: 4,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/goku.png'
    }, {
        id: 5,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/wallpapersden.com_solo-leveling-8k-art_2160x3840.jpg'
    }, {
        id: 6,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/wallpapersden.com_solo-leveling-8k-art_2160x3840.jpg'
    }, {
        id: 7,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Minimal/nature-themed-k-mobile-wallpaper-vine-grapevine-191629721.webp'
    }, {
        id: 8,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/wallpapersden.com_solo-leveling-8k-art_2160x3840.jpg'
    }, {
        id: 9,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/wallpapersden.com_solo-leveling-8k-art_2160x3840.jpg'
    },  {
        id: 10,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/wallpapersden.com_solo-leveling-8k-art_2160x3840.jpg'
    }, {
        id: 11,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/wallpapersden.com_solo-leveling-8k-art_2160x3840.jpg'
    }, {
        id: 12,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/naruto.jpg'
    }, {
        id: 13,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/demon-art.png'
    }, {
        id: 14,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/goku.png'
    }, {
        id: 15,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/wallpapersden.com_solo-leveling-8k-art_2160x3840.jpg'
    }, {
        id: 16,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/wallpapersden.com_solo-leveling-8k-art_2160x3840.jpg'
    }, {
        id: 17,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/wallpapersden.com_solo-leveling-8k-art_2160x3840.jpg'
    }, {
        id: 18,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/wallpapersden.com_solo-leveling-8k-art_2160x3840.jpg'
    }, {
        id: 19,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/wallpapersden.com_solo-leveling-8k-art_2160x3840.jpg'
    },  {
        id: 20,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/wallpapersden.com_solo-leveling-8k-art_2160x3840.jpg'
    }, {
        id: 21,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/wallpapersden.com_solo-leveling-8k-art_2160x3840.jpg'
    }, {
        id: 22,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/naruto.jpg'
    }, {
        id: 23,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/demon-art.png'
    }, {
        id: 24,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/goku.png'
    }, {
        id: 25,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/wallpapersden.com_solo-leveling-8k-art_2160x3840.jpg'
    }, {
        id: 26,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/wallpapersden.com_solo-leveling-8k-art_2160x3840.jpg'
    }, {
        id: 27,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/wallpapersden.com_solo-leveling-8k-art_2160x3840.jpg'
    }, {
        id: 28,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/wallpapersden.com_solo-leveling-8k-art_2160x3840.jpg'
    }, {
        id: 29,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/wallpapersden.com_solo-leveling-8k-art_2160x3840.jpg'
    },  {
        id: 30,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/wallpapersden.com_solo-leveling-8k-art_2160x3840.jpg'
    }, {
        id: 31,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/wallpapersden.com_solo-leveling-8k-art_2160x3840.jpg'
    }, {
        id: 32,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/naruto.jpg'
    }, {
        id: 33,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/demon-art.png'
    }, {
        id: 34,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/goku.png'
    }, {
        id: 35,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/wallpapersden.com_solo-leveling-8k-art_2160x3840.jpg'
    }, {
        id: 36,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/wallpapersden.com_solo-leveling-8k-art_2160x3840.jpg'
    }, {
        id: 37,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/wallpapersden.com_solo-leveling-8k-art_2160x3840.jpg'
    }, {
        id: 38,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/wallpapersden.com_solo-leveling-8k-art_2160x3840.jpg'
    }, {
        id: 39,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/wallpapersden.com_solo-leveling-8k-art_2160x3840.jpg'
    },  {
        id: 40,
        image: 'https://wallpaper-video.b-cdn.net/Wallpaper/Anime/wallpapersden.com_solo-leveling-8k-art_2160x3840.jpg'
    }];

    const contentRef = useRef(null);
    const router = useIonRouter();
    const [activePage, setActivePage] = useState('home');

    useIonViewDidEnter(async() => {
        await Preferences.set({
            key: 'selectedImage',
            value: ``
          })
    })

    useEffect(() => {
        console.log(JSON.stringify(router.routeInfo), 'routes inforsss')
        if (router.routeInfo.search) {
            const params = router.routeInfo.search.split("=")[1];
            setActivePage(params);
        }
    }, [router.routeInfo])

    useEffect(() => {
        const isScrolling = { current: false };
        let startY = 0;
        let isTouchMoving = false;
        const smoothScroll = (distance) => {
            let startTime;
            const duration = 1200; // Increased duration for a smoother effect
            const step = (timestamp) => {
                if (!startTime) startTime = timestamp;
                const progress = Math.min((timestamp - startTime) / duration, 1);
            const easeOutQuad = 1 - Math.pow(1 - progress, 4); // Stronger easing for smooth deceleration
                contentRef.current?.scrollByPoint(0, distance * easeOutQuad, 0);
                if (progress < 1) {
                    requestAnimationFrame(step);
                } else {
                    isScrolling.current = false;
                }
            };
            requestAnimationFrame(step);
        };

        const handleWheelScroll = (event) => {
            if (!isScrolling.current) {
                isScrolling.current = true;
                smoothScroll(event.deltaY > 0 ? 2 : -2);
            }
        };

        const handleTouchStart = (event) => {
            startY = event.touches[0].clientY;
            isTouchMoving = false; // Reset touch movement flag
        };
        const handleTouchEnd = () => {
            isTouchMoving = false; // Reset flag when the touch ends
        };

        const handleTouchMove = (event) => {
            const deltaY = startY - event.touches[0].clientY;
            if (Math.abs(deltaY) > 300) { // Only trigger scroll if movement exceeds 5px
                isTouchMoving = true;
            }
            if (!isScrolling.current && isTouchMoving) {
                isScrolling.current = true;
                smoothScroll(deltaY > 0 ? 2 : -2);
            }
        };

        document.addEventListener("wheel", handleWheelScroll, { passive: false });
        document.addEventListener("touchstart", handleTouchStart, { passive: true });
        document.addEventListener("touchmove", handleTouchMove, { passive: false });
        document.addEventListener("touchend", handleTouchEnd, { passive: true });

        return () => {
            document.removeEventListener("wheel", handleWheelScroll);
            document.removeEventListener("touchstart", handleTouchStart);
            document.removeEventListener("touchmove", handleTouchMove);
            document.removeEventListener("touchend", handleTouchEnd);
        };
    }, []);

    const headerData = (activePage) => {
        if (activePage === 'home') {
            return "Find Your Vibe";
        } else if (activePage === 'category') {
            return "Categories";
        } else {
            return "Trending";
        }
    };

    const subHeaderData = (activePage) => {
        if (activePage === 'home') {
            return "100+ Handpicked Wallpapers Just for You";
        } else if (activePage === 'category') {
            return "Discover wallpapers by category";
        } else {
            return "Discover the hottest wallpapers trending now!";
        }
    };


    return (
        <IonPage>
            <IonHeader className={styles.headerContainer}>
                <h1 className={styles.title}> {headerData(activePage)} </h1>
                <p className={styles.subtitle}>{subHeaderData(activePage)}</p>
            </IonHeader>
            <IonContent className={styles.content} ref={contentRef}>
                {activePage === 'home' && <HomeComponent wallpaperData={data}  />}
                {activePage === 'category' && <ExplorePage />}
            </IonContent>
            <div className={styles.footerContainer}>
                <div className={activePage === 'trending' ? styles.footerMainDark : styles.footerMain}>
                    <div className={activePage === 'home' ? styles.activeButton : styles.inactiveButton} onClick={() => { setActivePage('home'); }}>
                        <img className={styles.buttonImage} src={(activePage === 'home' || activePage === 'trending') ? '/Home.png' : '/HomeInactive.svg'} alt="home" />
                    </div>
                    <div className={activePage === 'category' ? styles.activeButton : styles.inactiveButton} onClick={() => { setActivePage('category'); }}>
                        <img style={(activePage === 'category' || activePage === 'trending') ? {width: '26px', height: '26px', margin: '2px 2px'} : {width: '30px', height: '30px'}} src={(activePage === 'category' || activePage === 'trending') ? '/Application.svg' : '/ApplicationInactive.svg'} alt="home" />
                    </div>
                    <div className={activePage === 'trending' ? styles.activeLight : styles.inactiveButton} onClick={() => { setActivePage('trending'); }}>
                        <img style={activePage === 'trending' ? {width: '30px', height: '30px', margin: '0px'} : {width: '30px', height: '30px'}} className={styles.buttonImage} src={activePage === 'trending' ? '/Trending.svg' : '/TrendingInactive.svg'} alt="home" />
                    </div>
                </div>
            </div>
        </IonPage>
    );
}

export default Homepage;