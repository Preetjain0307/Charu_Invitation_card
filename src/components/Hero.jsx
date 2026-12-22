import React, { useState, useEffect } from 'react';
import { GaneshIcon, RoyalOrnament } from './Ornaments';
import { Calendar, MapPin } from 'lucide-react';

export const Hero = ({ targetDate, displayDates, venue }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(targetDate) - +new Date();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <section className="relative pt-12 pb-10 px-4 text-center overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute inset-0 bg-mandala-overlay pointer-events-none opacity-60" />

      <div className="max-w-md mx-auto relative z-10">
        
        {/* Auspicious Blessing */}
        <div className="flex flex-col items-center justify-center mb-5">
          <GaneshIcon className="w-14 h-14 text-gold-antique mb-1.5 drop-shadow-sm" />
          <p className="font-devanagari text-xl text-gold-deep tracking-widest font-semibold">
            ॥ श्री गणेशाय नमः ॥
          </p>
          <div className="h-0.5 w-12 bg-gold-antique/40 rounded-full mt-2" />
        </div>

        {/* Monogram Seal */}
        <div className="inline-block relative mb-3">
          <div className="w-16 h-16 mx-auto rounded-full border-2 border-gold-antique/70 bg-gradient-to-br from-white via-gold-light/30 to-amber-100/50 flex items-center justify-center shadow-gold-soft">
            <span className="font-serif text-2xl font-bold text-royal-maroon tracking-wider">
              C <span className="text-gold-antique text-base font-normal">&</span> D
            </span>
          </div>
        </div>

        <p className="text-[11px] uppercase tracking-[0.25em] text-neutral-500 font-cinzel font-semibold mb-2">
          Together with their families
        </p>

        {/* Couple Names */}
        <div className="my-2">
          <h1 className="font-serif text-5xl sm:text-6xl text-royal-maroon font-normal tracking-tight">
            Charu
          </h1>
          <div className="flex items-center justify-center gap-3 my-1">
            <div className="h-px w-12 bg-gradient-to-r from-transparent via-gold-antique to-gold-antique" />
            <span className="font-serif italic text-3xl text-gold-deep font-light">&</span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent via-gold-antique to-gold-antique" />
          </div>
          <h1 className="font-serif text-5xl sm:text-6xl text-royal-maroon font-normal tracking-tight">
            Dishank Ji
          </h1>
        </div>

        {/* Royal Ornament */}
        <div className="flex justify-center my-3">
          <RoyalOrnament className="w-32 h-5 text-gold-antique" />
        </div>

        {/* Date & Venue Badges */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-3 text-xs font-sans">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-gold-antique/40 shadow-sm">
            <Calendar className="w-3.5 h-3.5 text-gold-deep" />
            <span className="font-semibold text-royal-maroon">{displayDates}</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-gold-antique/40 shadow-sm">
            <MapPin className="w-3.5 h-3.5 text-gold-deep" />
            <span className="font-medium text-neutral-700">{venue.city}, Rajasthan</span>
          </div>
        </div>

        {/* Countdown Timer */}
        <div className="mt-8 pt-5 border-t border-gold-antique/20 max-w-xs mx-auto">
          <div className="text-[10px] uppercase tracking-[0.25em] text-neutral-400 font-cinzel font-semibold mb-3">
            Countdown To The Celebration
          </div>
          
          <div className="grid grid-cols-4 gap-2">
            <div className="bg-white/95 border border-gold-antique/30 rounded-2xl py-2 px-1 shadow-sm">
              <span className="block font-serif text-2xl font-bold text-royal-maroon leading-tight">
                {timeLeft.days}
              </span>
              <span className="text-[9px] uppercase tracking-wider text-neutral-400 font-sans font-semibold">
                Days
              </span>
            </div>
            
            <div className="bg-white/95 border border-gold-antique/30 rounded-2xl py-2 px-1 shadow-sm">
              <span className="block font-serif text-2xl font-bold text-royal-maroon leading-tight">
                {String(timeLeft.hours).padStart(2, '0')}
              </span>
              <span className="text-[9px] uppercase tracking-wider text-neutral-400 font-sans font-semibold">
                Hours
              </span>
            </div>
            
            <div className="bg-white/95 border border-gold-antique/30 rounded-2xl py-2 px-1 shadow-sm">
              <span className="block font-serif text-2xl font-bold text-royal-maroon leading-tight">
                {String(timeLeft.minutes).padStart(2, '0')}
              </span>
              <span className="text-[9px] uppercase tracking-wider text-neutral-400 font-sans font-semibold">
                Mins
              </span>
            </div>
            
            <div className="bg-white/95 border border-gold-antique/30 rounded-2xl py-2 px-1 shadow-sm">
              <span className="block font-serif text-2xl font-bold text-gold-deep leading-tight">
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
              <span className="text-[9px] uppercase tracking-wider text-neutral-400 font-sans font-semibold">
                Secs
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
