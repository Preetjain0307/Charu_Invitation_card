import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../animations/gsapConfig';

/**
 * Hook for lazy-loading, viewport-triggered video playback,
 * automatic pause when out of viewport, and graceful error fallback.
 */
export function useViewportVideo({
  src,
  threshold = 0.35,
  loop = true,
  autoPlayInView = true,
} = {}) {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const [isInView, setIsInView] = useState(false);
  const [hasLoadedSrc, setHasLoadedSrc] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [hasError, setHasError] = useState(!src);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    setHasError(!src);
    setIsReady(false);
  }, [src]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      setHasLoadedSrc(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting;
        setIsInView(visible);
        if (visible) {
          setHasLoadedSrc(true);
        }
      },
      { threshold, rootMargin: '120px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || hasError || !hasLoadedSrc) return;

    if (prefersReducedMotion()) {
      video.pause();
      setIsPlaying(false);
      return;
    }

    if (isInView && autoPlayInView) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => {
            // Autoplay may be blocked by browser policy until user interaction
            setIsPlaying(false);
          });
      }
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }, [isInView, hasLoadedSrc, hasError, autoPlayInView]);

  const handleLoadedData = () => {
    setIsReady(true);
    setHasError(false);
  };

  const handleError = () => {
    setHasError(true);
    setIsPlaying(false);
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video || hasError) return;
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return {
    videoRef,
    containerRef,
    isInView,
    hasLoadedSrc,
    isReady,
    hasError,
    isPlaying,
    loop,
    handleLoadedData,
    handleError,
    togglePlay,
  };
}
