import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { mediaConfig } from '../data/mediaConfig';

const START_OFFSET_SECONDS = 20;

/**
 * Global background wedding music player.
 * - Preloads silently and seeks to 20 seconds so it is ready with zero delay.
 * - On ribbon pull (`wedding:unlock-music`), silently unlocks the audio element
 *   within the user gesture so mobile browsers allow delayed playback.
 * - Starts audibly right as the gate opens and video reveals (~2.75s later via
 *   `wedding:start-music`), looping continuously back to 20s.
 * - Floating bottom-left button lets the user turn audio OFF/ON anytime.
 */
export const BackgroundMusicPlayer = () => {
  const audioRef = useRef(null);
  const userMutedRef = useRef(false);
  const hasSeekedInitialRef = useRef(false);
  const hasRibbonPulledRef = useRef(false);
  const hasCueFiredRef = useRef(false);
  const hasAudiblyStartedRef = useRef(false);
  const pendingRetryRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [userMuted, setUserMuted] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || hasError) return;

    const getStartTarget = () =>
      Number.isFinite(audio.duration) && audio.duration > START_OFFSET_SECONDS
        ? START_OFFSET_SECONDS
        : 0;

    const ensureStartOffset = (force = false) => {
      if (hasSeekedInitialRef.current && !force) return;
      if (audio.readyState >= 1) {
        try {
          audio.currentTime = getStartTarget();
          hasSeekedInitialRef.current = true;
        } catch {
          // Will retry on loadedmetadata/canplay
        }
      }
    };

    const removeRetryListeners = () => {
      if (!pendingRetryRef.current) return;
      pendingRetryRef.current = false;
      window.removeEventListener('pointerup', onRetryGesture);
      window.removeEventListener('touchend', onRetryGesture);
      window.removeEventListener('click', onRetryGesture);
    };

    const attachRetryListeners = () => {
      if (pendingRetryRef.current || userMutedRef.current) return;
      pendingRetryRef.current = true;
      window.addEventListener('pointerup', onRetryGesture, { passive: true });
      window.addEventListener('touchend', onRetryGesture, { passive: true });
      window.addEventListener('click', onRetryGesture);
    };

    const unlockSilently = () => {
      if (userMutedRef.current || hasAudiblyStartedRef.current || hasCueFiredRef.current) return;
      ensureStartOffset();
      audio.muted = true;
      audio.volume = 0.45;
      audio
        .play()
        .then(() => {
          // If the gate cue fired while play() was resolving, start audibly now
          if (hasCueFiredRef.current && !userMutedRef.current) {
            startAudibly();
          } else {
            removeRetryListeners();
          }
        })
        .catch(() => {
          attachRetryListeners();
        });
    };

    const startAudibly = () => {
      if (userMutedRef.current || hasError) return;
      if (!hasAudiblyStartedRef.current) {
        ensureStartOffset(true);
      } else {
        ensureStartOffset();
      }
      audio.muted = false;
      audio.volume = 0.45;
      audio
        .play()
        .then(() => {
          hasAudiblyStartedRef.current = true;
          removeRetryListeners();
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
          attachRetryListeners();
        });
    };

    const onRetryGesture = (e) => {
      if (e?.target?.closest?.('[data-music-toggle="true"]')) return;
      if (!hasRibbonPulledRef.current || userMutedRef.current) {
        removeRetryListeners();
        return;
      }
      if (hasCueFiredRef.current) {
        if (audio.paused || audio.muted) startAudibly();
        else removeRetryListeners();
      } else {
        if (audio.paused) unlockSilently();
        else removeRetryListeners();
      }
    };

    const onMetadataOrCanPlay = () => {
      if (hasCueFiredRef.current && !hasAudiblyStartedRef.current && !userMutedRef.current) {
        startAudibly();
      } else {
        ensureStartOffset();
      }
    };

    // Loop back from 20 seconds instead of 0s when the track finishes
    const onEnded = () => {
      if (userMutedRef.current || !hasCueFiredRef.current) return;
      audio.currentTime = getStartTarget();
      audio.play().catch(() => {});
    };

    const onUnlockMusic = () => {
      hasRibbonPulledRef.current = true;
      if (userMutedRef.current || hasAudiblyStartedRef.current || hasCueFiredRef.current) return;
      unlockSilently();
    };

    const onStartMusic = () => {
      hasRibbonPulledRef.current = true;
      hasCueFiredRef.current = true;
      if (userMutedRef.current) return;
      // Already playing audibly (e.g., replay button) — keep playing seamlessly
      if (hasAudiblyStartedRef.current && !audio.paused && !audio.muted) return;
      startAudibly();
    };

    const onToggleMusic = () => {
      if (!userMutedRef.current) {
        userMutedRef.current = true;
        setUserMuted(true);
        removeRetryListeners();
        audio.pause();
        setIsPlaying(false);
      } else {
        userMutedRef.current = false;
        setUserMuted(false);
        hasCueFiredRef.current = true;
        startAudibly();
      }
    };

    audio.addEventListener('loadedmetadata', onMetadataOrCanPlay);
    audio.addEventListener('canplay', onMetadataOrCanPlay);
    audio.addEventListener('ended', onEnded);
    window.addEventListener('wedding:unlock-music', onUnlockMusic);
    window.addEventListener('wedding:start-music', onStartMusic);
    window.addEventListener('wedding:toggle-music', onToggleMusic);

    // Pre-seek silently if metadata is already cached
    ensureStartOffset();

    return () => {
      removeRetryListeners();
      audio.removeEventListener('loadedmetadata', onMetadataOrCanPlay);
      audio.removeEventListener('canplay', onMetadataOrCanPlay);
      audio.removeEventListener('ended', onEnded);
      window.removeEventListener('wedding:unlock-music', onUnlockMusic);
      window.removeEventListener('wedding:start-music', onStartMusic);
      window.removeEventListener('wedding:toggle-music', onToggleMusic);
    };
  }, [hasError]);

  const togglePlay = () => {
    window.dispatchEvent(new Event('wedding:toggle-music'));
  };

  if (hasError) {
    return null;
  }

  return (
    <>
      <audio
        ref={audioRef}
        src={mediaConfig.backgroundMusic}
        preload="auto"
        onError={() => setHasError(true)}
      />
      <button
        type="button"
        data-music-toggle="true"
        onClick={togglePlay}
        aria-label={!userMuted ? 'Turn off wedding music' : 'Turn on wedding music'}
        className={`fixed bottom-4 left-4 z-50 w-10 h-10 rounded-full bg-[#3A4A38]/92 backdrop-blur-md border border-[#E5C07B]/75 text-[#FAF0DE] flex items-center justify-center shadow-[0_8px_22px_rgba(46,60,45,0.35)] hover:bg-[#2E3C2D] transition-all ${
          isPlaying ? 'ring-2 ring-[#D4AF37]/45 ring-offset-2 ring-offset-[#FAF6EE]' : ''
        }`}
      >
        {!userMuted ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
      </button>
    </>
  );
};
