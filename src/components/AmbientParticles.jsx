import React from 'react';
import { motion } from 'framer-motion';
import { prefersReducedMotion } from '../animations/gsapConfig';

/**
 * Subtle ambient gold dust motes and drifting petals
 * for a dreamy, cinematic wedding film atmosphere.
 */
export const AmbientParticles = () => {
  if (prefersReducedMotion()) return null;

  const motes = [
    { left: '8%', top: '18%', size: 4, dur: 9, delay: 0 },
    { left: '22%', top: '65%', size: 3, dur: 11, delay: 1.4 },
    { left: '42%', top: '32%', size: 5, dur: 10, delay: 0.7 },
    { left: '68%', top: '72%', size: 3.5, dur: 12, delay: 2.1 },
    { left: '84%', top: '24%', size: 4.5, dur: 9.5, delay: 0.3 },
    { left: '92%', top: '54%', size: 3, dur: 10.5, delay: 1.8 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-20 overflow-hidden" aria-hidden="true">
      {motes.map((m, idx) => (
        <motion.span
          key={idx}
          style={{
            left: m.left,
            top: m.top,
            width: m.size,
            height: m.size,
          }}
          animate={{
            y: [0, -45, 0],
            x: [0, idx % 2 === 0 ? 18 : -18, 0],
            opacity: [0.15, 0.55, 0.15],
          }}
          transition={{
            duration: m.dur,
            repeat: Infinity,
            delay: m.delay,
            ease: 'easeInOut',
          }}
          className="absolute rounded-full bg-gold-light blur-[0.5px] shadow-[0_0_8px_rgba(212,175,55,0.65)]"
        />
      ))}
    </div>
  );
};
