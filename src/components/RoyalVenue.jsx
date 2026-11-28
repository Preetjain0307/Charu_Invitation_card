import React from 'react';
import { MapPin, Navigation } from 'lucide-react';
import { RoyalOrnament } from './Ornaments';

export const RoyalVenue = ({ venue }) => {
  const handleOpenMap = () => {
    window.open(venue.mapUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="py-12 px-4 max-w-md mx-auto text-center bg-[#FAF8F5]">
      
      {/* Title matching Image 1: "The Venue" */}
      <h2 className="font-serif italic text-4xl sm:text-5xl text-royal-maroon font-normal mb-1">
        The Venue
      </h2>

      {/* Ornate Divider with Diamond/Eye Center */}
      <div className="flex items-center justify-center gap-2 mb-6">
        <div className="h-px w-10 bg-gold-antique/50" />
        <div className="w-2.5 h-2.5 rotate-45 border border-gold-antique bg-gold-light/40" />
        <div className="h-px w-10 bg-gold-antique/50" />
      </div>

      {/* Pin Icon and Palace Name */}
      <div className="mb-6">
        <div className="w-8 h-8 mx-auto rounded-full bg-gold-light/30 flex items-center justify-center mb-1">
          <MapPin className="w-5 h-5 text-gold-deep" />
        </div>

        <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-royal-maroon tracking-tight">
          {venue.name}
        </h3>
        <p className="font-sans text-xs text-neutral-600 mt-0.5 tracking-wide">
          {venue.city}, {venue.state}
        </p>
      </div>

      {/* Soft Vignette Watercolor Palace Illustration (Matching Image 1) */}
      <div className="relative max-w-[320px] mx-auto rounded-[32px] overflow-hidden shadow-card-elevated border-2 border-gold-antique/40 p-1 bg-white mb-6">
        <div className="relative h-60 rounded-[28px] overflow-hidden bg-gradient-to-t from-[#B58B54] via-[#DEBD94] to-[#F7EBDC] flex flex-col justify-end p-4">
          
          {/* Detailed Palace & Lake Lagoon Vector Graphic */}
          <svg viewBox="0 0 320 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 w-full h-full object-cover pointer-events-none">
            {/* Sunset Warm Sky Gradient */}
            <circle cx="160" cy="90" r="70" fill="#FFE8C2" opacity="0.6" />
            
            {/* Distant Hills */}
            <path d="M-20 120 Q60 90 140 115 Q220 95 340 125 V220 H-20 Z" fill="#9F784B" opacity="0.4" />

            {/* Rajasthan Palace Architecture Silhouette */}
            {/* Main Central Haveli & Chhatris */}
            <path d="M90 160 V100 H230 V160 Z" fill="#784E2A" />
            {/* Chhatri Domes */}
            <path d="M160 70 C150 82 145 95 145 100 H175 C175 95 170 82 160 70 Z" fill="#643C1D" />
            <path d="M160 62 V70" stroke="#FFE0A0" strokeWidth="1.5" />
            
            <path d="M110 82 C104 90 100 98 100 102 H120 C120 98 116 90 110 82 Z" fill="#643C1D" />
            <path d="M210 82 C204 90 200 98 200 102 H220 C220 98 216 90 210 82 Z" fill="#643C1D" />

            {/* Palace Arched Windows with warm lighting glow */}
            <rect x="150" y="112" width="20" height="32" rx="10" fill="#FFEAA7" />
            <rect x="115" y="118" width="14" height="24" rx="7" fill="#FFEAA7" />
            <rect x="191" y="118" width="14" height="24" rx="7" fill="#FFEAA7" />

            {/* Lake / Water Mirror Reflection */}
            <path d="M0 160 Q160 155 320 160 V220 H0 Z" fill="#5E381A" />
            <path d="M130 170 Q160 172 190 170" stroke="#FFEAA7" strokeWidth="1.5" opacity="0.6" />
            <path d="M110 185 Q160 188 210 185" stroke="#FFEAA7" strokeWidth="1.2" opacity="0.4" />
            <path d="M140 198 Q160 200 180 198" stroke="#FFEAA7" strokeWidth="1" opacity="0.3" />

            {/* Forefront Lush Palms & Garden */}
            <path d="M20 220 Q40 140 50 110" stroke="#3D2411" strokeWidth="4" />
            <path d="M50 110 Q25 95 15 105 M50 110 Q35 85 45 78 M50 110 Q65 85 75 95 M50 110 Q70 115 80 125" stroke="#3D2411" strokeWidth="2.5" />
            
            <path d="M290 220 Q275 140 265 110" stroke="#3D2411" strokeWidth="4" />
            <path d="M265 110 Q240 95 230 105 M265 110 Q250 85 260 78 M265 110 Q280 85 290 95 M265 110 Q285 115 295 125" stroke="#3D2411" strokeWidth="2.5" />
          </svg>

          {/* Vignette Shadow Overlay */}
          <div className="absolute inset-0 bg-radial-vignette pointer-events-none opacity-40" />
        </div>
      </div>

      {/* Exact Pill Button matching Image 1: [ ⚲ GET DIRECTIONS ] */}
      <button
        onClick={handleOpenMap}
        className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-white/95 border border-gold-antique/70 text-neutral-800 font-cinzel font-bold text-xs tracking-[0.2em] uppercase shadow-sm hover:bg-[#FAF6EE] hover:border-gold-antique active:scale-95 transition-all"
      >
        <Navigation className="w-3.5 h-3.5 text-gold-deep" />
        <span>Get Directions</span>
      </button>

    </section>
  );
};
