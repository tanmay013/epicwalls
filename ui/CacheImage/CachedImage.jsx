import { useEffect, useState } from 'react';
import { checkCachedImage, cacheImage } from '../../utils/imageCache';

const CachedImage = ({ src, alt = '', style = {}, className = '', onLoad }) => {
  const [displaySrc, setDisplaySrc] = useState(null);

  useEffect(() => {
    let mounted = true;

    const loadImage = async () => {
      const cached = await checkCachedImage(src);
      if (mounted) {
        if (cached) {
          setDisplaySrc(cached);
        } else {
          setDisplaySrc(src); // Only fallback to remote if no cache found
        }
      }

      // Cache it in background
      cacheImage(src).catch(console.error);
    };

    loadImage();

    return () => {
      mounted = false;
    };
  }, [src]);

  // Until the image source is determined, render nothing or a placeholder
  if (!displaySrc) return null;

  return (
    <img
      src={displaySrc}
      alt={alt}
      style={style}
      className={className}
      onLoad={onLoad}
      loading="lazy"
    />
  );
};

export default CachedImage;
