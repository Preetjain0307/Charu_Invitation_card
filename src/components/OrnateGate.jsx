import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, Volume2, VolumeX } from 'lucide-react';
import confetti from 'canvas-confetti';

export const OrnateGate = ({ onOpen, isOpen, onSkip }) => {
  const [opening, setOpening] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const handleOpenInvitation = () => {
    if (opening) return;
    setOpening(true);

    // Subtle celebratory confetti burst
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#D4AF37', '#E8A598', '#F5E5C9', '#FAF8F5']
      });
    } catch (e) {
      // safe fallback
    }

    // Give time for 3D doors to smoothly open
    setTimeout(() => {
      onOpen();
    }, 1200);
  };

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center bg-royal-deepMaroon transition-opacity duration-1000 ${isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      
      {/* 3D Gate Perspective Container */}
      <div className="gate-perspective-container relative w-full h-full flex overflow-hidden">
        
        {/* Left Gate Door */}
        <div className={`gate-door-left w-1/2 h-full bg-jaali-pattern border-r-2 border-gold-metallic/60 relative flex flex-col justify-between p-6 shadow-gate-depth ${opening ? 'open' : ''}`}>
          {/* Ornate arch trim */}
          <div className="absolute top-0 right-0 w-24 h-48 border-t-2 border-r-2 border-gold-metallic/50 rounded-tr-3xl pointer-events-none" />
          <div className="absolute top-1/4 right-3 w-1.5 h-16 bg-gold-gradient-bg rounded-full shadow-gold-glow" />
          
          {/* Top Brass Motif */}
          <div className="pt-8 pl-4 opacity-70">
            <div className="w-12 h-12 rounded-full border border-gold-antique/40 flex items-center justify-center">
              <span className="text-gold-antique text-xs font-cinzel">शुभ</span>
            </div>
          </div>

          {/* Central Handle Mount */}
          <div className="self-end my-auto mr-1 flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-metallic via-gold-antique to-amber-900 border-2 border-gold-light p-1 shadow-gold-glow flex items-center justify-center">
              <div className="w-4 h-4 rounded-full border border-royal-maroon/80" />
            </div>
            <div className="w-2 h-16 bg-gold-antique/70 rounded-b-md shadow-sm" />
          </div>

          {/* Bottom Filigree */}
          <div className="pb-8 pl-4 opacity-60">
            <div className="h-1 w-20 bg-gold-antique/40 rounded-full" />
          </div>
        </div>

        {/* Right Gate Door */}
        <div className={`gate-door-right w-1/2 h-full bg-jaali-pattern border-l-2 border-gold-metallic/60 relative flex flex-col justify-between p-6 shadow-gate-depth ${opening ? 'open' : ''}`}>
          {/* Ornate arch trim */}
          <div className="absolute top-0 left-0 w-24 h-48 border-t-2 border-l-2 border-gold-metallic/50 rounded-tl-3xl pointer-events-none" />
          <div className="absolute top-1/4 left-3 w-1.5 h-16 bg-gold-gradient-bg rounded-full shadow-gold-glow" />

          {/* Top Brass Motif */}
          <div className="pt-8 pr-4 self-end opacity-70">
            <div className="w-12 h-12 rounded-full border border-gold-antique/40 flex items-center justify-center">
              <span className="text-gold-antique text-xs font-cinzel">लाभ</span>
            </div>
          </div>

          {/* Central Handle Mount */}
          <div className="self-start my-auto ml-1 flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-metallic via-gold-antique to-amber-900 border-2 border-gold-light p-1 shadow-gold-glow flex items-center justify-center">
              <div className="w-4 h-4 rounded-full border border-royal-maroon/80" />
            </div>
            <div className="w-2 h-16 bg-gold-antique/70 rounded-b-md shadow-sm" />
          </div>

          {/* Bottom Filigree */}
          <div className="pb-8 pr-4 self-end opacity-60">
            <div className="h-1 w-20 bg-gold-antique/40 rounded-full" />
          </div>
        </div>

        {/* Center Floating Seal & Open Action */}
        <div className={`absolute inset-0 z-30 flex flex-col items-center justify-center p-6 text-center pointer-events-none transition-all duration-700 ${opening ? 'scale-90 opacity-0' : 'opacity-100'}`}>
          
          {/* Palace Arch Card */}
          <div className="w-full max-w-sm mx-auto bg-royal-deepMaroon/95 backdrop-blur-md border-2 border-gold-antique/60 rounded-3xl p-7 shadow-2xl relative pointer-events-auto">
            {/* Top Emblem */}
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-b from-gold-metallic/20 to-gold-deep/20 border border-gold-antique/70 mb-4 shadow-gold-glow">
              <Sparkles className="w-6 h-6 text-gold-metallic animate-pulse" />
            </div>

            <div className="text-gold-antique/90 font-cinzel text-xs tracking-[0.25em] uppercase mb-1">
              Royal Wedding Invitation
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl text-ivory tracking-wide mb-1">
              Charu <span className="text-gold-metallic font-light">&</span> Dishank Ji
            </h1>

            <p className="font-cinzel text-xs text-gold-antique tracking-widest uppercase mb-5">
              1st & 2nd February 2027 • Takhatgarh
            </p>

            <div className="h-px w-24 mx-auto bg-gradient-to-r from-transparent via-gold-antique to-transparent mb-6" />

            {/* Clear "Open Invitation" Button */}
            <button
              onClick={handleOpenInvitation}
              className="w-full group relative inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-gold-metallic via-gold-antique to-gold-deep text-royal-deepMaroon font-sans font-semibold text-sm tracking-wide shadow-gold-soft hover:shadow-gold-glow active:scale-[0.98] transition-all duration-300"
            >
              <span>Open Invitation</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            {/* Skip Intro Option */}
            <div className="mt-4">
              <button
                onClick={onSkip}
                className="text-xs text-gold-antique/70 hover:text-gold-light underline underline-offset-4 tracking-wider transition-colors"
              >
                Skip intro
              </button>
            </div>
          </div>

          <div className="mt-6 text-[11px] text-gold-antique/60 tracking-widest uppercase">
            Prakash Farm House • Takhatgarh, Rajasthan
          </div>
        </div>

      </div>
    </div>
  );
};
