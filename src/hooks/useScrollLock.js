import { useEffect } from 'react';

/**
 * Reliable cross-browser & mobile scroll lock (blocks touchmove, wheel, and scroll keys),
 * while allowing touch interactions inside elements marked with [data-allow-touch="true"].
 */
export function useScrollLock(isLocked) {
  useEffect(() => {
    if (!isLocked) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const preventWheel = (e) => {
      e.preventDefault();
    };

    const preventTouchMove = (e) => {
      if (e.target && typeof e.target.closest === 'function') {
        if (e.target.closest('[data-allow-touch="true"]')) {
          return;
        }
      }
      e.preventDefault();
    };

    const preventKeyScroll = (e) => {
      const keys = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '];
      if (keys.includes(e.key)) {
        e.preventDefault();
      }
    };

    window.addEventListener('wheel', preventWheel, { passive: false });
    window.addEventListener('touchmove', preventTouchMove, { passive: false });
    window.addEventListener('keydown', preventKeyScroll, { passive: false });

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener('wheel', preventWheel);
      window.removeEventListener('touchmove', preventTouchMove);
      window.removeEventListener('keydown', preventKeyScroll);
    };
  }, [isLocked]);
}
