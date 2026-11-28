import React, { useState, useEffect } from 'react';
import { GaneshIcon, RoyalOrnament } from './Ornaments';
import { Calendar, MapPin, Clock } from 'lucide-react';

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
    <section className="relative pt-10 pb-16 px-4 text-center overflow-hidden">
      {/* Background Decorative Gradient */}
      <div className="absolute inset-0 bg-mandala-overlay pointer-events-none" />

      <div className="max-w-xl mx-auto relative z-10">
        
        {/* Ganpati Blessing */}
        <div className="flex flex-col items-center justify-center mb-6">
          <GaneshIcon className="w-12 h-12 text-gold-antique mb-2" />
          <p className="font-devanagari text-lg text-gold-deep tracking-wider">
            ॥ श्री गणेशाय नमः ॥
          </p>
          <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500 font-cinzel mt-1">
            With the divine blessings of our beloved elders
          </p>
        </div>

        {/* Royal Monogram Emblem */}
        <div className="inline-block relative mb-4">
          <div className="w-16 h-16 mx-auto rounded-full border-2 border-gold-antique/60 bg-gold-light/20 flex items-center justify-center shadow-gold-soft">
            <span className="font-serif text-2xl font-bold text-royal-maroon tracking-wider">
              C <span className="text-gold-antique text-base font-normal">&</span> D
            </span>
          </div>
        </div>

        {/* Subtitle invitation text */}
        <p className="text-xs uppercase tracking-[0.25em] text-gold-antique font-cinzel font-semibold mb-3">
          We cordially invite you to celebrate the wedding of
        </p>

        {/* Couple Names - Real HTML */}
        <div className="my-3">
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-royal-maroon font-normal tracking-tight">
            Charu
          </h1>
          <div className="flex items-center justify-center gap-3 my-1">
            <div className="h-px w-10 bg-gold-antique/40" />
            <span className="font-serif italic text-2xl text-gold-antique font-light">&</span>
            <div className="h-px w-10 bg-gold-antique/40" />
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-royal-maroon font-normal tracking-tight">
            Dishank
          </h1>
        </div>

        {/* Central Ornament */}
        <div className="flex justify-center my-4">
          <RoyalOrnament className="w-36 h-6 text-gold-antique" />
        </div>

        {/* Date and Location pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-4 text-xs font-sans text-neutral-700">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 border border-gold-antique/30 shadow-sm">
            <Calendar className="w-3.5 h-3.5 text-gold-deep" />
            <span className="font-semibold text-royal-maroon">{displayDates}</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 border border-gold-antique/30 shadow-sm">
            <MapPin className="w-3.5 h-3.5 text-gold-deep" />
            <span>{venue.name}, {venue.city}</span>
          </div>
        </div>

        {/* Live Countdown Box */}
        <div className="mt-8 pt-6 border-t border-gold-antique/20">
          <div className="text-[11px] uppercase tracking-[0.25em] text-neutral-500 font-cinzel mb-3">
            Counting Down To The Sacred Day
          </div>
          
          <div className="grid grid-cols-4 gap-2 sm:gap-3 max-w-sm mx-auto">
            <div className="bg-white/90 backdrop-blur-sm border border-gold-antique/30 rounded-xl p-2.5 shadow-sm">
              <span className="block font-serif text-2xl sm:text-3xl font-bold text-royal-maroon">
                {timeLeft.days}
              </span>
              <span className="text-[10px] uppercase tracking-wider text-neutral-500 font-sans">
                Days
              </span>
            </div>
            
            <div className="bg-white/90 backdrop-blur-sm border border-gold-antique/30 rounded-xl p-2.5 shadow-sm">
              <span className="block font-serif text-2xl sm:text-3xl font-bold text-royal-maroon">
                {String(timeLeft.hours).padStart(2, '0')}
              </span>
              <span className="text-[10px] uppercase tracking-wider text-neutral-500 font-sans">
                Hours
              </span>
            </div>
            
            <div className="bg-white/90 backdrop-blur-sm border border-gold-antique/30 rounded-xl p-2.5 shadow-sm">
              <span className="block font-serif text-2xl sm:text-3xl font-bold text-royal-maroon">
                {String(timeLeft.minutes).padStart(2, '0')}
              </span>
              <span className="text-[10px] uppercase tracking-wider text-neutral-500 font-sans">
                Mins
              </span>
            </div>
            
            <div className="bg-white/90 backdrop-blur-sm border border-gold-antique/30 rounded-xl p-2.5 shadow-sm">
              <span className="block font-serif text-2xl sm:text-3xl font-bold text-gold-deep">
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
              <span className="text-[10px] uppercase tracking-wider text-neutral-500 font-sans">
                Secs
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
