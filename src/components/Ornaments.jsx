import React from 'react';

export const RoyalOrnament = ({ className = 'w-44 h-8 text-gold-antique' }) => (
  <svg viewBox="0 0 260 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    <path d="M12 20H98M162 20H248" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeOpacity="0.7" />
    <path d="M40 20C55 12 72 28 92 20M168 20C188 28 205 12 220 20" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.55" />
    {/* Center Lotus */}
    <path d="M130 6C134 13 134 20 130 24C126 20 126 13 130 6Z" fill="currentColor" />
    <path d="M130 24C137 18 144 19 146 23C141 26 135 26 130 24Z" fill="currentColor" fillOpacity="0.85" />
    <path d="M130 24C123 18 116 19 114 23C119 26 125 26 130 24Z" fill="currentColor" fillOpacity="0.85" />
    <path d="M130 34L134 27H126L130 34Z" fill="currentColor" fillOpacity="0.7" />
    <circle cx="102" cy="20" r="2.2" fill="currentColor" />
    <circle cx="158" cy="20" r="2.2" fill="currentColor" />
  </svg>
);

export const MandalaCorner = ({ className = 'w-20 h-20 text-gold-antique/45' }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    <path d="M2 2V92C28 90 52 76 66 56C78 40 90 26 92 2H2Z" fill="currentColor" fillOpacity="0.06" />
    <path d="M8 8V72C28 68 46 54 58 38C64 26 70 16 72 8H8Z" stroke="currentColor" strokeWidth="1.2" />
    <path d="M14 14V52C28 48 38 38 46 26C50 20 52 16 52 14H14Z" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 3" />
    <circle cx="24" cy="24" r="9" stroke="currentColor" strokeWidth="1.1" />
    <circle cx="24" cy="24" r="3.5" fill="currentColor" />
    <path d="M8 8L42 42" stroke="currentColor" strokeWidth="1" strokeOpacity="0.6" />
  </svg>
);

export const GaneshIcon = ({ className = 'w-12 h-14' }) => (
  <img
    src="/media/ganpati-logo-gold.png"
    alt="Lord Ganesha"
    draggable={false}
    className={`object-contain select-none pointer-events-none drop-shadow-[0_1px_3px_rgba(92,64,24,0.22)] ${className}`}
  />
);

export const PalaceArchDivider = ({ className = 'w-full h-14 text-gold-antique/50' }) => (
  <svg viewBox="0 0 600 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} preserveAspectRatio="none" aria-hidden="true">
    <path
      d="M0 58C80 58 140 58 190 42C240 26 270 6 300 4C330 6 360 26 410 42C460 58 520 58 600 58"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <circle cx="300" cy="14" r="3.5" fill="currentColor" />
  </svg>
);

export const WaxSealMonogram = ({ initials = 'C & D', className = '' }) => (
  <div
    className={`relative w-16 h-16 rounded-full bg-gradient-to-br from-royal-ruby via-royal-maroon to-royal-deepMaroon border-2 border-gold-metallic/70 shadow-gold-soft flex items-center justify-center ${className}`}
    aria-hidden="true"
  >
    <div className="absolute inset-1 rounded-full border border-gold-light/40 border-dashed" />
    <span className="font-cinzel text-xs font-bold tracking-wider text-gold-light">
      {initials}
    </span>
  </div>
);
