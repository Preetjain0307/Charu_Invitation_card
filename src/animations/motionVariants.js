/**
 * Framer Motion animation variants for royal, cinematic transitions.
 * Respects reduced-motion via MotionConfig in App.jsx.
 */

export const royalEase = [0.22, 1, 0.36, 1];

export const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      delay,
      ease: royalEase,
    },
  }),
};

export const letterRevealContainer = {
  hidden: { opacity: 0 },
  visible: (staggerDelay = 0.06) => ({
    opacity: 1,
    transition: {
      staggerChildren: staggerDelay,
      delayChildren: 0.15,
    },
  }),
};

export const letterRevealChild = {
  hidden: { opacity: 0, y: 18, filter: 'blur(4px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.55,
      ease: royalEase,
    },
  },
};

export const royalCardVariant = {
  hidden: { opacity: 0, y: 28, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: royalEase,
    },
  },
};

export const floatingPetalVariant = {
  animate: (custom = 0) => ({
    y: [0, -10, 0],
    rotate: [-2, 3, -2],
    transition: {
      duration: 4.5 + (custom % 3),
      repeat: Infinity,
      ease: 'easeInOut',
    },
  }),
};
