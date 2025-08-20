import { useState, useRef, useEffect } from 'react';

const OptimizedImage = ({ 
  src, 
  alt, 
  className = '', 
  style = {}, 
  loading = 'lazy',
  placeholder = '/images/placeholder.jpg',
  ...props 
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          img.src = src;
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (loading === 'lazy') {
      observer.observe(img);
    } else {
      img.src = src;
    }

    return () => observer.disconnect();
  }, [src, loading]);

  const handleLoad = () => setIsLoaded(true);
  const handleError = () => {
    setHasError(true);
    if (imgRef.current) {
      imgRef.current.src = placeholder;
    }
  };

  return (
    <div className={`image-container ${className}`} style={style}>
      <img
        ref={imgRef}
        alt={alt}
        className={`optimized-image ${isLoaded ? 'loaded' : 'loading'} ${hasError ? 'error' : ''}`}
        onLoad={handleLoad}
        onError={handleError}
        loading={loading}
        {...props}
      />
      {!isLoaded && !hasError && (
        <div className="image-placeholder">
          <div className="loading-skeleton" style={{ width: '100%', height: '100%' }} />
        </div>
      )}
    </div>
  );
};

export default OptimizedImage;