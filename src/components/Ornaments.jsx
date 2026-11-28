import React from 'react';

export const RoyalOrnament = ({ className = "w-32 h-6 text-gold-antique" }) => (
  <svg viewBox="0 0 200 30" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M10 15H80M120 15H190" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    <circle cx="100" cy="15" r="5" fill="currentColor" />
    <path d="M90 15C95 10 95 20 100 15C105 10 105 20 110 15" stroke="currentColor" strokeWidth="1.2" />
    <circle cx="80" cy="15" r="2" fill="currentColor" />
    <circle cx="120" cy="15" r="2" fill="currentColor" />
    <path d="M100 6L103 12L100 15L97 12L100 6Z" fill="currentColor" />
    <path d="M100 24L103 18L100 15L97 18L100 24Z" fill="currentColor" />
  </svg>
);

export const MandalaCorner = ({ className = "w-16 h-16 text-gold-antique/30" }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M0 0V80C20 80 40 70 50 50C70 40 80 20 80 0H0Z" fill="currentColor" fillOpacity="0.08" />
    <path d="M5 5V60C20 58 35 48 45 35C48 20 58 10 60 5H5Z" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
    <circle cx="20" cy="20" r="12" stroke="currentColor" strokeWidth="1" />
    <circle cx="20" cy="20" r="4" fill="currentColor" />
    <path d="M0 0L35 35" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

export const GaneshIcon = ({ className = "w-14 h-14 text-gold-antique" }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Stylized Auspicious Ganpati Icon */}
    <circle cx="32" cy="16" r="4" fill="currentColor" />
    <path d="M32 20C28 20 22 23 20 28C18 33 20 38 23 41C25 43 27 45 28 48C29 51 31 54 34 54C37 54 39 51 39 48C39 44 36 42 34 40C32 38 30 36 30 33C30 30 33 27 36 27C39 27 41 29 42 32" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M26 25C23 22 17 22 14 26C11 30 13 36 17 38" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M38 25C42 22 47 22 50 26C53 30 51 36 47 38" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <circle cx="32" cy="11" r="1.5" fill="#C5A059" />
  </svg>
);
