'use client'
import { IonPage, IonContent, useIonViewWillEnter, useIonRouter, IonHeader } from "@ionic/react";
import styles from "./CollectionPage.module.css";
import { useEffect, useRef, useState } from "react";
import HomeComponent from "../HomeComponent/HomeComponent";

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

const wallpaperData = [{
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

export default function CollectionPage() {
    const [title, setTitle] = useState('');
    const contentRef = useRef(null);
    const router = useIonRouter();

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


    return (
        <IonPage>
            <IonHeader className={styles.headerContainer}>
                <h1 className={styles.title}> {capitalizeFirstLetter(title)} </h1>
                <p className={styles.subtitle}>{subHeaderData()}</p>
            </IonHeader>
            <IonContent className={styles.content} ref={contentRef}>
                <HomeComponent wallpaperData={wallpaperData}  />
            </IonContent>
        </IonPage>
    );
};  