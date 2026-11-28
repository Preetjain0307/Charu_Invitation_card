import React from 'react';
import { MapPin, Navigation, ExternalLink } from 'lucide-react';
import { RoyalOrnament } from './Ornaments';

export const VenueSection = ({ venue }) => {
  const handleOpenMap = () => {
    window.open(venue.mapUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="py-8 px-4 max-w-md mx-auto">
      <div className="text-center mb-6">
        <span className="text-[10px] uppercase tracking-[0.3em] text-gold-deep font-cinzel font-bold">
          Venue & Location
        </span>
        <h2 className="font-serif text-3xl text-royal-maroon mt-0.5">
          Celebration Grounds
        </h2>
        <div className="flex justify-center mt-1.5">
          <RoyalOrnament className="w-24 h-4 text-gold-antique" />
        </div>
      </div>

      <div className="bg-gradient-to-b from-white to-[#FDFBF7] rounded-3xl border-2 border-gold-antique/40 p-6 shadow-card-elevated text-center relative overflow-hidden">
        
        {/* Palace Icon Badge */}
        <div className="w-14 h-14 mx-auto rounded-full bg-gradient-to-br from-gold-light via-amber-100 to-amber-200 border border-gold-antique/50 flex items-center justify-center mb-3 shadow-gold-soft">
          <MapPin className="w-7 h-7 text-royal-maroon" />
        </div>

        <h3 className="font-serif text-2xl sm:text-3xl text-royal-maroon font-bold mb-1">
          {venue.name}
        </h3>
        
        <p className="text-sm font-sans font-medium text-neutral-700">
          {venue.city}, {venue.district}
        </p>
        <p className="text-xs font-cinzel tracking-widest text-gold-deep uppercase font-semibold mt-0.5 mb-5">
          {venue.state}
        </p>

        {/* Action Button for Map */}
        <button
          onClick={handleOpenMap}
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-royal-maroon text-ivory font-sans font-semibold text-xs tracking-wider uppercase shadow-md hover:bg-royal-deepMaroon active:scale-[0.98] transition-all"
        >
          <Navigation className="w-4 h-4 text-gold-metallic" />
          <span>Get Directions / View Map</span>
          <ExternalLink className="w-3.5 h-3.5 text-gold-antique" />
        </button>

      </div>
    </section>
  );
};
