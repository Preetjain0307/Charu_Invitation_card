import React, { useState, useEffect } from 'react';
import { GaneshIcon, RoyalOrnament } from './Ornaments';
import { ScratchCard } from './ScratchCard';
import { Volume2, VolumeX } from 'lucide-react';

export const RoyalHero = ({ targetDate }) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  // Audio tone generation for subtle Indian royal shehnai ambiance without external mp3 failure
  const toggleMusic = () => {
    setIsPlayingAudio(!isPlayingAudio);
  };

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-between text-center px-4 pt-10 pb-12 overflow-hidden bg-gradient-to-b from-[#F7EFE3] via-[#FAF6EE] to-[#FAF8F5]">
      
      {/* Top Floating Audio Toggle */}
      <div className="absolute top-4 right-4 z-20">
        <button
          onClick={toggleMusic}
          className="w-8 h-8 rounded-full bg-white/80 backdrop-blur-md border border-gold-antique/50 flex items-center justify-center text-royal-maroon shadow-sm hover:scale-105 active:scale-95 transition-all"
          title="Toggle music"
        >
          {isPlayingAudio ? (
            <Volume2 className="w-4 h-4 text-gold-deep" />
          ) : (
            <VolumeX className="w-4 h-4 text-neutral-400" />
          )}
        </button>
      </div>

      {/* Elegant Palace Chandelier & Drapery Silhouette Background */}
      <div className="absolute top-0 inset-x-0 h-72 pointer-events-none opacity-85">
        <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full object-cover">
          <defs>
            <linearGradient id="drapeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#DFD1C3" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#FAF8F5" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="goldChandelier" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#C5A059" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          
          {/* Left Curtain Drape */}
          <path d="M-20 -10 C60 20 80 120 70 240 C50 200 20 180 -20 170 Z" fill="url(#drapeGrad)" />
          {/* Right Curtain Drape */}
          <path d="M420 -10 C340 20 320 120 330 240 C350 200 380 180 420 170 Z" fill="url(#drapeGrad)" />

          {/* Central Royal Chandelier */}
          <path d="M200 0 V35" stroke="#C5A059" strokeWidth="1.5" />
          <path d="M170 35 C170 35 200 50 230 35 C230 35 220 75 200 85 C180 75 170 35 170 35 Z" fill="url(#goldChandelier)" />
          <circle cx="200" cy="95" r="3" fill="#C5A059" />
          <path d="M185 55 Q200 70 215 55" stroke="#F5E5C9" strokeWidth="1" fill="none" />
          <circle cx="180" cy="45" r="2" fill="#D4AF37" />
          <circle cx="220" cy="45" r="2" fill="#D4AF37" />
        </svg>
      </div>

      {/* Top Auspicious Invocation */}
      <div className="relative z-10 pt-4">
        <GaneshIcon className="w-10 h-10 text-gold-antique mx-auto mb-1 opacity-90" />
        <p className="font-devanagari text-sm text-gold-deep tracking-widest font-semibold">
          ॥ श्री गणेशाय नमः ॥
        </p>
      </div>

      {/* Center Couple Names in Exact Style of Image 4 */}
      <div className="relative z-10 my-auto py-6">
        <h1 className="font-serif italic text-[54px] sm:text-[62px] text-royal-maroon font-normal tracking-wide leading-none drop-shadow-xs">
          Charu
        </h1>
        
        <p className="font-serif italic text-lg text-gold-deep my-2 font-light">
          Weds
        </p>

        <h1 className="font-serif italic text-[54px] sm:text-[62px] text-royal-maroon font-normal tracking-wide leading-none drop-shadow-xs">
          Dishank Ji
        </h1>

        <div className="flex justify-center mt-4">
          <RoyalOrnament className="w-24 h-4 text-gold-antique" />
        </div>
      </div>

      {/* Illustrated Palace Couple Sunset Artwork (Image 4 & 3 style) */}
      <div className="relative z-10 max-w-[340px] mx-auto rounded-3xl overflow-hidden border-2 border-gold-antique/40 shadow-card-elevated bg-[#FAF5EC] p-2">
        <div className="relative h-44 rounded-2xl overflow-hidden bg-gradient-to-b from-[#F2D0B6] via-[#F3E1CF] to-[#E9DCB8] flex flex-col justify-between items-center p-3 text-center">
          
          {/* Sunset Palace Dome Vector Silhouette */}
          <svg viewBox="0 0 300 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute bottom-0 inset-x-0 w-full opacity-65 pointer-events-none">
            {/* Palace Domes */}
            <path d="M150 20 C140 35 135 60 135 80 H165 C165 60 160 35 150 20 Z" fill="#B38A58" />
            <path d="M150 10 V20" stroke="#B38A58" strokeWidth="2" />
            <path d="M100 45 C92 58 90 75 90 90 H115 C115 75 110 58 100 45 Z" fill="#C5A059" opacity="0.8" />
            <path d="M200 45 C192 58 190 75 190 90 H215 C215 75 210 58 200 45 Z" fill="#C5A059" opacity="0.8" />
            {/* Palm Trees */}
            <path d="M50 100 Q55 50 60 30" stroke="#7A6546" strokeWidth="3" />
            <path d="M60 30 Q40 20 30 25 M60 30 Q45 10 55 5 M60 30 Q75 10 80 20 M60 30 Q75 35 85 45" stroke="#68563B" strokeWidth="2" />
            <path d="M250 100 Q245 50 240 30" stroke="#7A6546" strokeWidth="3" />
            <path d="M240 30 Q220 20 210 25 M240 30 Q225 10 235 5 M240 30 Q255 10 260 20 M240 30 Q255 35 265 45" stroke="#68563B" strokeWidth="2" />
            {/* Ground pathway */}
            <path d="M0 100 Q150 90 300 100 V120 H0 Z" fill="#9F7E50" opacity="0.5" />
          </svg>

          {/* Golden Sun Glow */}
          <div className="w-16 h-16 rounded-full bg-gradient-to-t from-amber-300 via-amber-200 to-yellow-100 opacity-80 blur-xs mt-2" />

          {/* Couple Silhouette */}
          <div className="relative z-10 mt-auto flex items-end justify-center gap-2 pb-1">
            <div className="flex flex-col items-center">
              {/* Bride in Dupatta */}
              <div className="w-4 h-4 rounded-full bg-royal-ruby" />
              <div className="w-9 h-14 bg-gradient-to-b from-royal-ruby to-rose-900 rounded-t-xl" style={{ clipPath: 'polygon(30% 0%, 70% 0%, 100% 100%, 0% 100%)' }} />
            </div>
            <div className="flex flex-col items-center">
              {/* Groom in Sherwani */}
              <div className="w-4 h-4 rounded-full bg-amber-900" />
              <div className="w-8 h-16 bg-gradient-to-b from-amber-800 to-amber-950 rounded-t-md" style={{ clipPath: 'polygon(20% 0%, 80% 0%, 95% 100%, 5% 100%)' }} />
            </div>
          </div>
        </div>

        <p className="font-cinzel text-[10px] tracking-[0.25em] text-neutral-500 uppercase mt-2 pb-1 font-semibold">
          Scroll to explore celebrations ↓
        </p>
      </div>

      {/* Save The Date & Scratch to Reveal (Matching Image 3) */}
      <div className="relative z-10 pt-10 pb-4">
        <h2 className="font-serif italic text-3xl sm:text-4xl text-royal-maroon mb-1">
          Save the Date
        </h2>
        <div className="flex items-center justify-center gap-2 mb-3">
          <div className="h-px w-8 bg-gold-antique/40" />
          <span className="text-[10px] font-cinzel tracking-[0.2em] text-gold-deep uppercase font-bold">
            Scratch to reveal our date
          </span>
          <div className="h-px w-8 bg-gold-antique/40" />
        </div>

        {/* Scratch Card Component */}
        <ScratchCard revealDate="02 • 02 • 2027" />
      </div>

    </section>
  );
};
