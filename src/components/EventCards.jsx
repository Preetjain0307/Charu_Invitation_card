import React from 'react';
import { Calendar, Clock, MapPin, Sparkles, Shirt, Info, Flame, Heart, Music, Sun } from 'lucide-react';
import { MandalaCorner, RoyalOrnament } from './Ornaments';

const getEventIcon = (id) => {
  switch (id) {
    case 'carnival':
      return <Sun className="w-5 h-5 text-amber-600" />;
    case 'sangeet':
      return <Music className="w-5 h-5 text-purple-700" />;
    case 'wedding':
      return <Heart className="w-5 h-5 text-rose-700" />;
    default:
      return <Sparkles className="w-5 h-5 text-gold-metallic" />;
  }
};

export const EventCards = ({ events }) => {
  return (
    <section className="py-12 px-4 max-w-xl mx-auto">
      
      {/* Section Heading */}
      <div className="text-center mb-10">
        <span className="text-[11px] uppercase tracking-[0.25em] text-gold-deep font-cinzel font-semibold">
          Order Of Celebrations
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl text-royal-maroon mt-1">
          Wedding Festivities
        </h2>
        <div className="flex justify-center mt-2">
          <RoyalOrnament className="w-28 h-5 text-gold-antique" />
        </div>
      </div>

      {/* Events List */}
      <div className="space-y-8">
        {events.map((event, index) => (
          <article
            key={event.id}
            className="relative bg-white rounded-3xl border border-gold-antique/35 p-6 sm:p-7 shadow-card-elevated overflow-hidden transition-all duration-300 hover:border-gold-antique/60"
          >
            {/* Corner Decorative Motif */}
            <div className="absolute top-0 right-0 pointer-events-none transform rotate-90">
              <MandalaCorner className="w-16 h-16 text-gold-antique/25" />
            </div>

            {/* Event Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-light/25 border border-gold-antique/25 text-xs font-cinzel text-royal-maroon font-semibold">
                {getEventIcon(event.id)}
                <span>{event.tag}</span>
              </div>
              <span className="text-xs font-serif italic text-gold-deep">
                Day {event.id === 'wedding' ? 'Two' : 'One'}
              </span>
            </div>

            {/* Event Title & Subtitle */}
            <h3 className="font-serif text-2xl sm:text-3xl text-royal-maroon font-medium mb-1.5">
              {event.title}
            </h3>
            <p className="text-xs text-neutral-600 mb-5 leading-relaxed font-sans">
              {event.subtitle}
            </p>

            {/* Date & Time Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-3.5 bg-ivory-parchment rounded-2xl border border-gold-antique/20 mb-5 text-xs">
              <div className="flex items-center gap-2 text-neutral-700">
                <Calendar className="w-4 h-4 text-gold-deep shrink-0" />
                <span className="font-medium">{event.dateFormatted}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-gold-deep shrink-0" />
                {event.isTimeConfirmed === false ? (
                  <span className="inline-flex items-center gap-1 font-semibold text-amber-800 bg-amber-100/80 px-2 py-0.5 rounded-md text-[11px]">
                    <Info className="w-3 h-3 text-amber-700" />
                    {event.timeFormatted}
                  </span>
                ) : (
                  <span className="font-semibold text-royal-maroon">{event.timeFormatted}</span>
                )}
              </div>
            </div>

            {/* Venue line */}
            <div className="flex items-center gap-2 text-xs text-neutral-600 mb-5 pl-1">
              <MapPin className="w-3.5 h-3.5 text-gold-deep shrink-0" />
              <span>{event.venueName}, {event.venueCity}</span>
            </div>

            {/* Attire Guidelines Card */}
            {event.dressCode && (
              <div className="p-4 rounded-2xl bg-gradient-to-br from-ivory-50 to-white border border-gold-antique/20 mb-4">
                <div className="flex items-center gap-1.5 text-xs font-cinzel font-semibold text-royal-maroon mb-2.5">
                  <Shirt className="w-3.5 h-3.5 text-gold-deep" />
                  <span>Attire & Dress Code</span>
                </div>

                <div className="space-y-1.5 text-xs">
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
                    <span className="font-semibold text-neutral-700 min-w-16">Men:</span>
                    <span className="text-neutral-800">{event.dressCode.men}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
                    <span className="font-semibold text-neutral-700 min-w-16">Women:</span>
                    <span className="text-neutral-800">{event.dressCode.women}</span>
                  </div>
                  {event.dressCode.paletteDescription && (
                    <div className="pt-1 text-[11px] text-neutral-500 italic">
                      Palette inspiration: {event.dressCode.paletteDescription}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Wedding Ceremonies List (Baraat Swagat, Hast Milap, Ashirwad Samaroh) */}
            {event.ceremonies && (
              <div className="mt-5 pt-4 border-t border-gold-antique/20">
                <div className="text-xs font-cinzel font-semibold text-royal-maroon mb-3 flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-gold-deep" />
                  <span>Sacred Wedding Ceremonies</span>
                </div>

                <div className="space-y-2.5">
                  {event.ceremonies.map((ceremony, cIdx) => (
                    <div
                      key={cIdx}
                      className="p-3 rounded-xl bg-ivory-parchment/70 border border-gold-antique/15 flex flex-col justify-between"
                    >
                      <div className="flex items-baseline justify-between gap-2 mb-1">
                        <h4 className="font-serif font-semibold text-sm text-royal-maroon">
                          {ceremony.name}
                        </h4>
                        <span className="text-[10px] uppercase tracking-wider font-sans font-medium text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200/60 shrink-0">
                          {ceremony.time}
                        </span>
                      </div>
                      <p className="text-[11px] text-neutral-600 leading-snug">
                        {ceremony.description}
                      </p>
                    </div>
                  ))}
                </div>
                
                <p className="text-[11px] text-neutral-500 italic mt-3 bg-amber-50/50 p-2 rounded-lg border border-amber-200/40">
                  * Note: Exact muhurat and ceremony timings are awaiting family confirmation and will be published once finalized.
                </p>
              </div>
            )}

          </article>
        ))}
      </div>
    </section>
  );
};
