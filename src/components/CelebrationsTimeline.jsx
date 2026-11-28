import React, { useState, useEffect } from 'react';
import { RoyalOrnament } from './Ornaments';

export const CelebrationsTimeline = ({ targetDate }) => {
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

  // Timeline events precisely structured as in Image 2
  const timelineItems = [
    {
      time: "02:00 PM",
      date: "01 FEB 2027",
      title: "Carnival",
      venueSub: "Lakeside Lawn",
      attire: "Pastels / Indo-Western"
    },
    {
      time: "07:00 PM",
      date: "01 FEB 2027",
      title: "Sangeet with DJ",
      venueSub: "Grand Courtyard",
      attire: "Glamour / Drape or Saree"
    },
    {
      time: "TBC",
      date: "02 FEB 2027",
      title: "Baraat Swagat",
      venueSub: "Palace Welcome Gate",
      attire: "Royal Traditional"
    },
    {
      time: "TBC",
      date: "02 FEB 2027",
      title: "Wedding (Hast Milap)",
      venueSub: "Sacred Mandap",
      attire: "Traditional Elegance",
      isHighlight: true
    },
    {
      time: "TBC",
      date: "02 FEB 2027",
      title: "Ashirwad Samaroh",
      venueSub: "Banquet & Celebrations",
      attire: "Festive Grandeur"
    }
  ];

  return (
    <section className="py-12 px-4 max-w-md mx-auto text-center bg-[#FAF8F5]">
      
      {/* 4-Box Countdown Timer exactly as shown at top of Image 2 */}
      <div className="grid grid-cols-4 gap-2 max-w-[320px] mx-auto mb-10">
        <div className="bg-white rounded-xl py-2 px-1 border border-gold-antique/30 shadow-sm">
          <span className="block font-serif text-2xl font-bold text-royal-maroon leading-tight">
            {timeLeft.days}
          </span>
          <span className="text-[9px] uppercase tracking-wider text-neutral-400 font-cinzel font-semibold">
            Days
          </span>
        </div>

        <div className="bg-white rounded-xl py-2 px-1 border border-gold-antique/30 shadow-sm">
          <span className="block font-serif text-2xl font-bold text-royal-maroon leading-tight">
            {String(timeLeft.hours).padStart(2, '0')}
          </span>
          <span className="text-[9px] uppercase tracking-wider text-neutral-400 font-cinzel font-semibold">
            Hours
          </span>
        </div>

        <div className="bg-white rounded-xl py-2 px-1 border border-gold-antique/30 shadow-sm">
          <span className="block font-serif text-2xl font-bold text-royal-maroon leading-tight">
            {String(timeLeft.minutes).padStart(2, '0')}
          </span>
          <span className="text-[9px] uppercase tracking-wider text-neutral-400 font-cinzel font-semibold">
            Minutes
          </span>
        </div>

        <div className="bg-white rounded-xl py-2 px-1 border border-gold-antique/30 shadow-sm">
          <span className="block font-serif text-2xl font-bold text-gold-deep leading-tight">
            {String(timeLeft.seconds).padStart(2, '0')}
          </span>
          <span className="text-[9px] uppercase tracking-wider text-neutral-400 font-cinzel font-semibold">
            Seconds
          </span>
        </div>
      </div>

      {/* Script Section Title matching Image 2 ("Our Celebrations") */}
      <h2 className="font-serif italic text-4xl text-royal-maroon font-normal mb-1">
        Our Celebrations
      </h2>

      {/* Ornate Divider with Eye / Floral Center */}
      <div className="flex items-center justify-center gap-2 mb-8">
        <div className="h-px w-10 bg-gold-antique/50" />
        <div className="w-2.5 h-2.5 rotate-45 border border-gold-antique bg-gold-light/40" />
        <div className="h-px w-10 bg-gold-antique/50" />
      </div>

      {/* Vertical Spine Timeline (Matching Image 2 exact layout) */}
      <div className="relative max-w-xs mx-auto py-2">
        {/* Central Vertical Line */}
        <div className="absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-px bg-gold-antique/40" />

        <div className="space-y-8 relative z-10">
          {timelineItems.map((item, idx) => (
            <div key={idx} className="relative flex items-center">
              
              {/* Left Column: Time & Date */}
              <div className="w-1/2 pr-5 text-right">
                <span className="font-serif text-base sm:text-lg font-bold text-royal-maroon block leading-tight">
                  {item.time}
                </span>
                <span className="text-[10px] font-cinzel tracking-wider text-neutral-400 block mt-0.5">
                  {item.date}
                </span>
              </div>

              {/* Center Floral / Circle Node on the Spine */}
              <div className="absolute left-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-[#FAF8F5] border border-gold-antique flex items-center justify-center shadow-xs">
                {item.isHighlight ? (
                  <div className="w-3.5 h-3.5 rounded-full bg-gold-metallic" />
                ) : (
                  <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4 text-gold-antique">
                    <circle cx="10" cy="10" r="2.5" fill="currentColor" />
                    <circle cx="10" cy="5" r="1" fill="currentColor" />
                    <circle cx="10" cy="15" r="1" fill="currentColor" />
                    <circle cx="5" cy="10" r="1" fill="currentColor" />
                    <circle cx="15" cy="10" r="1" fill="currentColor" />
                  </svg>
                )}
              </div>

              {/* Right Column: Event Title & Venue */}
              <div className="w-1/2 pl-5 text-left">
                <h3 className="font-serif text-base sm:text-lg font-semibold text-royal-maroon leading-tight">
                  {item.title}
                </h3>
                <span className="text-[11px] font-sans text-neutral-500 block">
                  {item.venueSub}
                </span>
                <span className="text-[9px] font-cinzel text-gold-deep block tracking-wider uppercase">
                  {item.attire}
                </span>
              </div>

            </div>
          ))}
        </div>
      </div>

    </section>
  );
};
