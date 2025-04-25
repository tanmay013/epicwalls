'use client'
import { IonPage, IonContent, useIonViewWillEnter, useIonRouter, IonHeader } from "@ionic/react";
import styles from "./CollectionPage.module.css";
import { useEffect, useRef, useState } from "react";
import HomeComponent from "../HomeComponent/HomeComponent";
import axios from "axios";

function getCollectionName(url) {
    if (url) {
        const parts = url.split("/").filter(Boolean); 
        return parts[parts.length - 1] || null; 
    }
}

function capitalizeFirstLetter(str) {
    if (!str) return ""; // Handle empty string
    return str.charAt(0).toUpperCase() + str.slice(1);
}

const getHomeImages = async(setCategoryData, categoryData, setIsLoading, setError, title) => {
    const body = {
        "key": "epicwalls",
        "page": categoryData?.page ? categoryData.page + 1 : 1,
        "limit": 10,
        "category": capitalizeFirstLetter(title)
    };
    const url = 'https://code-hustler.com/api/EpicWalls/Home';
    await axios.post(url,body)
        .then(async res => { categoryData?.items?.length > 0 ? setCategoryData({...res.data, items: [...categoryData.items, ...res.data.items]}) : setCategoryData(res.data); setIsLoading(false); setError(false); })
        .catch(async error => { setError(true); })        
};

export default function CollectionPage() {
    const [title, setTitle] = useState('');
    const [categoryData, setCategoryData] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(false);
    const contentRef = useRef(null);
    const router = useIonRouter();

    useEffect(() => {
        if (!categoryData?.items?.length && title) {
            setIsLoading(true);
            getHomeImages(setCategoryData, categoryData, setIsLoading, setError, title);
        }
    }, [categoryData, title]);

    useIonViewWillEnter(() => {
        const getTitle = () => {
            const dummytitle = getCollectionName(router.routeInfo.pathname);
            setTitle(dummytitle)
        };
        getTitle();
    }, []);

    const subHeaderData = () => {
        if (title === 'anime') {
            return "100+ Handpicked Wallpapers Just for You";
        } else if (title === 'bikes') {
            return "Discover wallpapers by category";
        }  else if (title === 'cars') {
            return "Discover wallpapers by category";
        }  else if (title === 'devotion') {
            return "Discover wallpapers by category";
        }  else if (title === 'minimal') {
            return "Discover wallpapers by category";
        } else {
            return "Discover wallpapers by category";
        }
    };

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

    const handleMoreImages = () => {
        if ((categoryData?.page * categoryData?.items?.length) < (categoryData?.totalPages * categoryData?.items?.length)) {
            getHomeImages(setCategoryData, categoryData, setIsLoading, setError, title);
        }
    };

    return (
        <IonPage  className={styles.homePage}>
            <IonHeader className={styles.headerContainer}>
                <h1 className={styles.title}> {capitalizeFirstLetter(title)} </h1>
                <p className={styles.subtitle}>{subHeaderData()}</p>
            </IonHeader>
            <IonContent className={styles.content} ref={contentRef}>
                <HomeComponent wallpaperData={categoryData} isLoading={isLoading} getMoreImages={handleMoreImages} homeLoader={false}  />
            </IonContent>
        </IonPage>
    );
};  