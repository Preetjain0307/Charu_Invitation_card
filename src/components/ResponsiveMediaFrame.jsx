import React from 'react';
import { Play, Pause, Film } from 'lucide-react';
import { useViewportVideo } from '../hooks/useViewportVideo';

/**
 * Reusable responsive video wrapper:
 * - Supports mobile portrait & desktop landscape sources
 * - Lazy loads and plays only when inside the viewport
 * - Pauses automatically when scrolled out of view
 * - Renders custom fallback scene cleanly if video asset is absent or fails
 */
export const ResponsiveMediaFrame = ({
  desktopSrc,
  mobileSrc,
  poster,
  altLabel = 'Wedding Celebration Scene',
  aspectClass = 'aspect-[9/14] md:aspect-video',
  loop = true,
  showControls = true,
  overlayClassName = '',
  fallbackContent,
  children,
}) => {
  const isMobile =
    typeof window !== 'undefined' && window.innerWidth < 768;
  const activeSrc = isMobile && mobileSrc ? mobileSrc : desktopSrc;

  const {
    videoRef,
    containerRef,
    hasLoadedSrc,
    isReady,
    hasError,
    isPlaying,
    handleLoadedData,
    handleError,
    togglePlay,
  } = useViewportVideo({
    src: activeSrc,
    loop,
    threshold: 0.3,
  });

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden rounded-2xl ${aspectClass} bg-royal-deepMaroon`}
    >
      {/* Video layer when source is available and valid */}
      {!hasError && activeSrc && (
        <video
          ref={videoRef}
          src={hasLoadedSrc ? activeSrc : undefined}
          poster={poster}
          muted
          playsInline
          loop={loop}
          preload="none"
          aria-label={altLabel}
          onLoadedData={handleLoadedData}
          onError={handleError}
          className={`w-full h-full object-cover transition-opacity duration-700 ${
            isReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Custom artistic fallback when video is loading or not yet supplied */}
      {(hasError || !isReady) && (
        <div className="absolute inset-0 w-full h-full">
          {fallbackContent || (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-royal-maroon to-royal-deepMaroon text-gold-light/70 p-6 text-center">
              <Film className="w-8 h-8 mb-2 opacity-70" />
              <p className="font-cinzel text-xs tracking-widest uppercase">
                {altLabel}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Optional gradient/cinematic overlay */}
      {overlayClassName && (
        <div className={`absolute inset-0 pointer-events-none ${overlayClassName}`} />
      )}

      {/* Optional play/pause control */}
      {showControls && !hasError && isReady && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause video' : 'Play video'}
          className="
            absolute bottom-3 right-3 z-20 w-9 h-9 rounded-full
            bg-black/45 hover:bg-black/65 backdrop-blur-md
            border border-gold-light/40 text-gold-light
            flex items-center justify-center transition-colors
          "
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
        </button>
      )}

      {/* Foreground children */}
      {children}
    </div>
  );
};
