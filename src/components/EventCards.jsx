import React from 'react';
import { Calendar, Clock, MapPin, Sparkles, Shirt, Music, Sun, Heart } from 'lucide-react';
import { MandalaCorner, RoyalOrnament } from './Ornaments';

const getEventTheme = (id) => {
  switch (id) {
    case 'carnival':
      return {
        badge: 'bg-amber-100/90 text-amber-900 border-amber-300/60',
        icon: <Sun className="w-4 h-4 text-amber-600" />,
        accentBar: 'from-amber-400 via-amber-200 to-transparent',
        borderGold: 'border-[#DFC69C]',
        bgCard: 'bg-gradient-to-b from-white via-[#FCFBF8] to-[#FDF8F2]',
      };
    case 'sangeet':
      return {
        badge: 'bg-purple-100/90 text-purple-900 border-purple-300/60',
        icon: <Music className="w-4 h-4 text-purple-700" />,
        accentBar: 'from-purple-400 via-pink-300 to-transparent',
        borderGold: 'border-[#D5B8C8]',
        bgCard: 'bg-gradient-to-b from-white via-[#FAF7FA] to-[#F7F2F6]',
      };
    case 'wedding':
      return {
        badge: 'bg-rose-100/90 text-royal-maroon border-rose-300/70',
        icon: <Heart className="w-4 h-4 text-rose-700 fill-rose-600/30" />,
        accentBar: 'from-gold-metallic via-amber-300 to-transparent',
        borderGold: 'border-[#C5A059]',
        bgCard: 'bg-gradient-to-b from-white via-[#FAF5EE] to-[#F8EFE4]',
      };
    default:
      return {
        badge: 'bg-gold-light/40 text-royal-maroon border-gold-antique/40',
        icon: <Sparkles className="w-4 h-4 text-gold-deep" />,
        accentBar: 'from-gold-metallic via-gold-light to-transparent',
        borderGold: 'border-gold-antique/40',
        bgCard: 'bg-white',
      };
  }
};

export const EventCards = ({ events }) => {
  return (
    <section className="py-8 px-4 max-w-md mx-auto">
      
      {/* Aesthetic Section Title */}
      <div className="text-center mb-8">
        <span className="text-[10px] uppercase tracking-[0.3em] text-gold-deep font-cinzel font-bold">
          Celebration Timeline
        </span>
        <h2 className="font-serif text-3xl text-royal-maroon mt-0.5 tracking-tight">
          Wedding Festivities
        </h2>
        <div className="flex justify-center mt-1.5">
          <RoyalOrnament className="w-24 h-4 text-gold-antique" />
        </div>
      </div>

      {/* Aesthetic Cards */}
      <div className="space-y-6">
        {events.map((event) => {
          const theme = getEventTheme(event.id);

          return (
            <article
              key={event.id}
              className={`relative rounded-3xl border-2 ${theme.borderGold} ${theme.bgCard} p-5 sm:p-6 shadow-card-elevated overflow-hidden transition-transform duration-300 active:scale-[0.99]`}
            >
              {/* Corner Mandala */}
              <div className="absolute top-0 right-0 pointer-events-none transform rotate-90 opacity-40">
                <MandalaCorner className="w-14 h-14 text-gold-antique" />
              </div>

              {/* Tag Header */}
              <div className="flex items-center justify-between mb-3">
                <div className={`inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full border text-[11px] font-cinzel font-semibold tracking-wide ${theme.badge}`}>
                  {theme.icon}
                  <span>{event.tag}</span>
                </div>
                <span className="text-[11px] font-serif italic text-gold-deep/80 font-medium">
                  {event.id === 'wedding' ? 'The Main Event' : 'Day One'}
                </span>
              </div>

              {/* Event Name */}
              <h3 className="font-serif text-2xl sm:text-[26px] text-royal-maroon font-semibold tracking-tight mb-3">
                {event.title}
              </h3>

              {/* Date & Time Capsule */}
              <div className="grid grid-cols-2 gap-2 p-3 bg-white/90 backdrop-blur-sm rounded-2xl border border-gold-antique/25 mb-4 shadow-sm">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-gold-light/40 flex items-center justify-center shrink-0">
                    <Calendar className="w-3.5 h-3.5 text-royal-maroon" />
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-neutral-400 block font-cinzel">Date</span>
                    <span className="text-xs font-semibold text-neutral-800 leading-tight block">
                      {event.id === 'wedding' ? 'Tue, 2 Feb 2027' : 'Mon, 1 Feb 2027'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 border-l border-gold-antique/20 pl-2">
                  <div className="w-7 h-7 rounded-full bg-gold-light/40 flex items-center justify-center shrink-0">
                    <Clock className="w-3.5 h-3.5 text-royal-maroon" />
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-neutral-400 block font-cinzel">Timing</span>
                    <span className="text-xs font-semibold text-neutral-800 leading-tight block">
                      {event.timeFormatted}
                    </span>
                  </div>
                </div>
              </div>

              {/* Attire Dress Code Pill */}
              {event.dressCode && (
                <div className="p-3.5 rounded-2xl bg-white/80 border border-gold-antique/20 mb-3">
                  <div className="flex items-center gap-1.5 text-[11px] font-cinzel font-bold text-royal-maroon mb-2">
                    <Shirt className="w-3.5 h-3.5 text-gold-deep" />
                    <span>Attire Guidelines</span>
                  </div>

                  <div className="space-y-1 text-xs">
                    <div className="flex items-baseline gap-2">
                      <span className="font-semibold text-neutral-600 text-[11px] min-w-14">Men:</span>
                      <span className="text-neutral-800 font-medium">{event.dressCode.men}</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-semibold text-neutral-600 text-[11px] min-w-14">Women:</span>
                      <span className="text-neutral-800 font-medium">{event.dressCode.women}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Wedding Ceremonies (Baraat Swagat, Hast Milap, Ashirwad Samaroh) */}
              {event.ceremonies && (
                <div className="mt-4 pt-3.5 border-t border-gold-antique/25">
                  <div className="text-[11px] font-cinzel font-bold text-royal-maroon mb-2.5 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-gold-deep" />
                    <span>Sacred Rituals</span>
                  </div>

                  <div className="grid grid-cols-1 gap-2">
                    {event.ceremonies.map((ceremony, cIdx) => (
                      <div
                        key={cIdx}
                        className="px-3.5 py-2 rounded-xl bg-white/95 border border-gold-antique/20 flex items-center justify-between gap-2 shadow-xs"
                      >
                        <div className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold-metallic shrink-0" />
                          <h4 className="font-serif font-bold text-sm text-royal-maroon">
                            {ceremony.name}
                          </h4>
                        </div>
                        <span className="text-[10px] uppercase tracking-wider font-cinzel font-medium text-gold-deep bg-gold-light/30 px-2 py-0.5 rounded-full">
                          {ceremony.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Venue footnote */}
              <div className="mt-4 pt-2 flex items-center justify-between text-[11px] text-neutral-500 font-sans border-t border-gold-antique/15">
                <span className="flex items-center gap-1 text-neutral-600">
                  <MapPin className="w-3 h-3 text-gold-deep" />
                  {event.venueName}, {event.venueCity}
                </span>
              </div>

            </article>
          );
        })}
      </div>
    </section>
  );
};
