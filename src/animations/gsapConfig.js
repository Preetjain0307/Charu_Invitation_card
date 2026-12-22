import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const prefersReducedMotion = () => {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * Initialize GSAP ScrollTrigger defaults that preserve native scrolling
 * and handle mobile resize cleanly.
 */
export const initScrollTriggerDefaults = () => {
  ScrollTrigger.config({
    ignoreMobileResize: true,
    autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load',
  });
};

/**
 * Animate elements entering viewport with cinematic ease.
 */
export const createRevealTimeline = (triggerEl, targets, options = {}) => {
  if (prefersReducedMotion() || !triggerEl) return null;

  return gsap.fromTo(
    targets,
    {
      y: options.y ?? 32,
      opacity: 0,
      scale: options.scale ?? 0.98,
    },
    {
      y: 0,
      opacity: 1,
      scale: 1,
      duration: options.duration ?? 0.9,
      stagger: options.stagger ?? 0.12,
      ease: options.ease ?? 'power3.out',
      scrollTrigger: {
        trigger: triggerEl,
        start: options.start ?? 'top 80%',
        once: options.once ?? true,
      },
    }
  );
};

/**
 * Subtle camera-like parallax scrub for scenic backgrounds.
 */
export const createParallaxScrub = (triggerEl, targetEl, yPercent = -10) => {
  if (prefersReducedMotion() || !triggerEl || !targetEl) return null;

  return gsap.to(targetEl, {
    yPercent,
    ease: 'none',
    scrollTrigger: {
      trigger: triggerEl,
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1.1,
    },
  });
};

export { gsap, ScrollTrigger };
