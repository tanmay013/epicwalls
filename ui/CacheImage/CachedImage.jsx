import { useEffect, useState } from 'react';
import { checkCachedImage, cacheImage } from '../../utils/imageCache';

const CachedImage = ({ src, alt = '', style = {}, className = '', onLoad }) => {
  const [displaySrc, setDisplaySrc] = useState(src);

  useEffect(() => {
    let mounted = true;

    // First: check cache
    checkCachedImage(src).then((cached) => {
      if (cached && mounted) {
        setDisplaySrc(cached);
      }
    });

    // Always cache in background
    cacheImage(src).catch(console.error);

    return () => { mounted = false };
  }, [src]);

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
