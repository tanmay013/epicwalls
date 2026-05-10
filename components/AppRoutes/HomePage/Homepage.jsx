'use client'
import { IonContent, IonPage, useIonViewDidEnter, useIonRouter, IonHeader } from '@ionic/react';
import styles from "./Homepage.module.css";
import { useEffect, useRef, useState } from 'react';
import { Preferences } from '@capacitor/preferences';
import HomeComponent from '../HomeComponent/HomeComponent';
import ExplorePage from '../ExplorePage/ExplorePage';
import ImageCarousel from '@/ui/ImageCarousel/ImageCarousel';
import { App } from '@capacitor/app';
import axios from 'axios';

const getHomeImages = async(setImageData, imageData, setIsLoading, setError) => {
        const body = {
            "key": "epicwalls",
            "page": imageData?.page ? imageData.page + 1 : 1,
            "limit": imageData?.page ? 20 : 6
        };
        const url = 'https://code-hustler.com/api/EpicWalls/Home';
        await axios.post(url,body)
            .then(async res => { imageData?.items?.length > 0 ? setImageData({...res.data, items: [...imageData.items, ...res.data.items]}) : setImageData(res.data); setIsLoading(false); setError(false); })
            .catch(async error => { setError(true); })        
};

const getCategoryImages = async(setCategoryData, setIsLoading, setError) => {
    const body = {
        "key": "epicwalls"
    };
    const url = 'https://code-hustler.com/api/EpicWalls/Categories';
    await axios.post(url,body)
        .then(async res => { setCategoryData(res.data?.categories); setIsLoading(false); setError(false); })
        .catch(async error => { setError(true); })        
};


function extractIds(data) {
    if (data?.items?.length > 0) {
        return data.items.map(item => item._id);  
    }
    return [];
}

const getTrendingData = async(setTrendingData, trendingData, setIsLoading, setError) => {
    const body = {
        "key": "epicwalls",
        "page": trendingData?.page ? trendingData.page + 1 : 1,
        "limit": 20,
        "excludedIds": extractIds(trendingData)
    };
    const url = 'https://code-hustler.com/api/EpicWalls/Trending';
    await axios.post(url,body)
        .then(async res => { trendingData?.items?.length > 0 ? setTrendingData({...res.data, items: [...trendingData.items, ...res.data.items]}) : setTrendingData(res.data); setIsLoading(false); setError(false); })
        .catch(async error => { setError(true); })        
};

const Homepage = () => {
    const contentRef = useRef(null);
    const router = useIonRouter();
    const [activePage, setActivePage] = useState('');
    const [categoryData, setCategoryData] = useState([]);
    const [imageData, setImageData] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [trendingData, setTrendingData] = useState({});
    const [error, setError] = useState(false);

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
        // Scroll to top when activePage changes
        const scrollToTop = async () => {
          // Use Capacitor scrollByPoint or scrollToPoint depending on platform
          try {
            await contentRef.current?.scrollToTop(10); // duration in ms (optional smooth scroll)
          } catch (err) {
            console.warn('Scroll failed:', err);
          }
        };
      
        scrollToTop();
      }, [activePage]);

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

    useEffect(() => {
        if (router.routeInfo.routeAction == "pop" && (router.routeInfo.search == '?page=category' || router.routeInfo.search == '?page=trending') && router.routeInfo.lastPathname == '/home') {
            router.push("/home?page=home", "root", "replace");
        }
    }, [router.routeInfo.pathname, router.routeInfo.search]);

    useEffect(() => {
        const handleBack = (event) => {
            if (!router.routeInfo.prevRouteLastPathname || router.routeInfo.search === '?page=home') {
                App.exitApp();
            }
        };
        document.addEventListener("ionBackButton", handleBack);
        return () => {
          document.removeEventListener("ionBackButton", handleBack);
        };
      }, [router]);

    useEffect(() => {
        if (activePage === 'home' && !isLoading && !imageData?.items?.length) {
            setIsLoading(true);
            getHomeImages(setImageData, imageData, setIsLoading, setError);
        } else if (activePage === 'category' && !isLoading && !categoryData?.length) {
            setIsLoading(true);
            getCategoryImages(setCategoryData, setIsLoading, setError);
        } else if (activePage === 'trending' && !isLoading && !trendingData?.items?.length) {
            setIsLoading(true);
            getTrendingData(setTrendingData, trendingData, setIsLoading, setError);
        }
    }, [activePage])

    console.log(trendingData, 'kkkaaa');

    const handleMoreImages = () => {
        if (activePage == 'home') {
            if (imageData?.page < imageData?.totalPages) {
                getHomeImages(setImageData, imageData, setIsLoading, setError);
            }
        } else if (activePage == 'trending') {
            if (trendingData?.page < trendingData?.totalPages) {
                getTrendingData(setTrendingData, trendingData, setIsLoading, setError);
            }
        }
    };

    useEffect(() => {
        if (error) {
            if (activePage === 'home') {
                getHomeImages(setImageData, imageData, setIsLoading, setError);
            } else if (activePage === 'category') {
                getCategoryImages(setCategoryData, setIsLoading, setError);
            } else if (activePage === 'trending') {
                getTrendingData(setTrendingData, trendingData, setIsLoading, setError);
            }
        }
    }, [error])

    return (
        <IonPage className={styles.homePage}>
            <IonHeader className={styles.headerContainer} style={activePage == 'trending' ? {padding: '16px 16px 16px'} : {}}>
                <h1 className={styles.title}> {headerData(activePage)} </h1>
                <p className={styles.subtitle}>{subHeaderData(activePage)}</p>
            </IonHeader>
            <IonContent className={styles.content} ref={contentRef}>
                {activePage === 'home' && <HomeComponent wallpaperData={imageData} isLoading={isLoading} getMoreImages={handleMoreImages} />}
                {activePage === 'category' && <ExplorePage categoryData={categoryData} isLoading={isLoading} />}
                {activePage === 'trending' && <ImageCarousel wallpaperData={trendingData} isLoading={isLoading} getMoreImages={handleMoreImages}  />}
            </IonContent>
            <div className={styles.footerContainer}>
                <div className={activePage === 'trending' ? styles.footerMainDark : styles.footerMain}>
                    <div className={activePage === 'home' ? styles.activeButton : styles.inactiveButton} onClick={() => { router.push("/home?page=home");}}>
                        <img className={styles.buttonImage} src={(activePage === 'home' || activePage === 'trending') ? '/Home.png' : '/HomeInactive.svg'} alt="home" />
                    </div>
                    <div className={activePage === 'category' ? styles.activeButton : styles.inactiveButton} onClick={() => { router.push("/home?page=category"); }}>
                        <img style={(activePage === 'category' || activePage === 'trending') ? {width: '26px', height: '26px', margin: '2px 2px'} : {width: '30px', height: '30px'}} src={(activePage === 'category' || activePage === 'trending') ? '/Application.svg' : '/ApplicationInactive.svg'} alt="home" />
                    </div>
                    <div className={activePage === 'trending' ? styles.activeLight : styles.inactiveButton} onClick={() => { router.push("/home?page=trending"); }}>
                        <img style={activePage === 'trending' ? {width: '30px', height: '30px', margin: '0px'} : {width: '30px', height: '30px'}} className={styles.buttonImage} src={activePage === 'trending' ? '/Trending.svg' : '/TrendingInactive.svg'} alt="home" />
                    </div>
                </div>
            </div>
        </IonPage>
    );
}

export default Homepage;