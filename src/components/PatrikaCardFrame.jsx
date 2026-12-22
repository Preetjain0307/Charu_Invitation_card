import React from 'react';
import { motion } from 'framer-motion';

/**
 * Blush Pink & Cream Floral Corner Cluster matching the Wedding Patrika.
 */
export const FloralCorner = ({ className = '' }) => (
  <svg
    viewBox="0 0 120 120"
    className={`w-24 h-24 sm:w-28 sm:h-28 pointer-events-none ${className}`}
    fill="none"
    aria-hidden="true"
  >
    <path d="M18 52C6 44 4 30 14 22C22 30 24 42 18 52Z" fill="#B7BF99" fillOpacity="0.72" />
    <path d="M54 18C44 6 30 4 22 14C30 22 42 24 54 18Z" fill="#B7BF99" fillOpacity="0.72" />
    <path d="M40 60C30 56 26 44 34 36C42 42 46 52 40 60Z" fill="#C7CEAC" fillOpacity="0.7" />
    <circle cx="24" cy="24" r="14" fill="#F6B8BE" fillOpacity="0.88" />
    <circle cx="24" cy="24" r="8" fill="#EB8F98" fillOpacity="0.85" />
    <circle cx="24" cy="24" r="3" fill="#F4C97A" />
    <circle cx="48" cy="20" r="8" fill="#FAD2D6" fillOpacity="0.9" />
    <circle cx="48" cy="20" r="2.5" fill="#E6B45B" />
    <circle cx="20" cy="48" r="8" fill="#FAD2D6" fillOpacity="0.9" />
    <circle cx="20" cy="48" r="2.5" fill="#E6B45B" />
    <circle cx="38" cy="38" r="5.5" fill="#F8C2C7" fillOpacity="0.85" />
  </svg>
);

/**
 * Gold Ornamental Divider with Center Lotus/Diamond matching Patrika.
 */
export const PatrikaDivider = ({ className = 'w-48 h-5 mx-auto text-[#A67C37]' }) => (
  <svg viewBox="0 0 240 22" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="patrikaLineL" x1="0" y1="11" x2="96" y2="11" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0.8" />
      </linearGradient>
      <linearGradient id="patrikaLineR" x1="144" y1="11" x2="240" y2="11" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="currentColor" stopOpacity="0.8" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
      </linearGradient>
    </defs>
    <line x1="4" y1="11" x2="96" y2="11" stroke="url(#patrikaLineL)" strokeWidth="1.1" />
    <line x1="144" y1="11" x2="236" y2="11" stroke="url(#patrikaLineR)" strokeWidth="1.1" />
    <circle cx="102" cy="11" r="1.6" fill="currentColor" fillOpacity="0.7" />
    <circle cx="138" cy="11" r="1.6" fill="currentColor" fillOpacity="0.7" />
    <path d="M120 2.5L123.2 8.2L129 11L123.2 13.8L120 19.5L116.8 13.8L111 11L116.8 8.2L120 2.5Z" fill="currentColor" fillOpacity="0.9" />
    <circle cx="120" cy="11" r="2.2" fill="#FFFDF8" />
  </svg>
);

/**
 * Subtle Royal Inner Filigree Frame + Corner Diamonds for Event Cards.
 */
export const RoyalInnerFrame = () => (
  <div className="pointer-events-none absolute inset-2.5 rounded-[18px] border border-[#C59B49]/25 z-10" aria-hidden="true">
    <span className="absolute -top-1 -left-1 w-2 h-2 rotate-45 bg-[#C59B49]/55" />
    <span className="absolute -top-1 -right-1 w-2 h-2 rotate-45 bg-[#C59B49]/55" />
    <span className="absolute -bottom-1 -left-1 w-2 h-2 rotate-45 bg-[#C59B49]/55" />
    <span className="absolute -bottom-1 -right-1 w-2 h-2 rotate-45 bg-[#C59B49]/55" />
  </div>
);

/**
 * Patrika Section Banner Pill (e.g., Carnival, Sangeet with DJ, Venue).
 */
export const PatrikaBannerHeading = ({ children, className = '' }) => (
  <div className={`inline-flex items-center justify-center px-8 py-2 rounded-full border border-[#B68938]/70 bg-[#FFFDF8]/90 shadow-xs ${className}`}>
    <span className="font-script text-3xl sm:text-4xl text-[#8E6425] leading-none pt-1">
      {children}
    </span>
  </div>
);

/**
 * Unified Website Section Card:
 * Sits on the single continuous Patrika background and reveals smoothly on scroll.
 */
export const PatrikaCardFrame = ({ id, children, showPalaceBackdrop = false, className = '' }) => (
  <section id={id} className="w-full py-6 px-4 flex justify-center">
    <motion.div
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className={`relative w-full max-w-[400px] bg-[#FFFDF8]/88 backdrop-blur-sm rounded-2xl border border-[#B68938]/45 shadow-[0_12px_34px_rgba(92,64,24,0.08)] overflow-hidden ${className}`}
    >
      {/* Subtle Inner Gold Hairline */}
      <div className="absolute inset-2 border border-[#B68938]/25 rounded-xl pointer-events-none z-20" />

      {/* Optional Soft Watercolor Palace on Lake Backdrop */}
      {showPalaceBackdrop && (
        <div
          className="pointer-events-none absolute inset-x-0 bottom-4 opacity-20 z-0"
          aria-hidden="true"
        >
          <svg viewBox="0 0 430 160" className="w-full h-auto" fill="none">
            <path d="M0 130H430V160H0V130Z" fill="#D9E2EC" fillOpacity="0.55" />
            <path
              d="M15 130V88H45V68C52 55 62 50 68 45C74 50 84 55 91 68V88H125V62C136 44 150 34 162 28C174 34 188 44 199 62V88H230V130H15Z"
              fill="#E8D2B5"
              stroke="#B68938"
              strokeOpacity="0.4"
            />
            <path
              d="M310 130V96H340V78C348 68 358 64 366 60C374 64 384 68 392 78V96H418V130H310Z"
              fill="#E8D2B5"
              stroke="#B68938"
              strokeOpacity="0.4"
            />
          </svg>
        </div>
      )}

      {/* Card Inner Content */}
      <div className="relative z-10 px-5 py-8">{children}</div>
    </motion.div>
  </section>
);
