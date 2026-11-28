import React, { useState } from 'react';
import { MapPin, ExternalLink, Navigation, Info, AlertCircle } from 'lucide-react';
import { RoyalOrnament } from './Ornaments';

export const VenueSection = ({ venue }) => {
  const [showPlaceholderNotice, setShowPlaceholderNotice] = useState(false);

  const handleOpenMap = () => {
    setShowPlaceholderNotice(true);
    // Open the general location URL in a new tab
    window.open(venue.mapUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="py-12 px-4 max-w-xl mx-auto">
      <div className="text-center mb-8">
        <span className="text-[11px] uppercase tracking-[0.25em] text-gold-deep font-cinzel font-semibold">
          Venue & Directions
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl text-royal-maroon mt-1">
          Celebration Grounds
        </h2>
        <div className="flex justify-center mt-2">
          <RoyalOrnament className="w-28 h-5 text-gold-antique" />
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gold-antique/35 p-6 sm:p-8 shadow-card-elevated text-center">
        
        {/* Palace Icon Badge */}
        <div className="w-14 h-14 mx-auto rounded-full bg-gold-light/30 border border-gold-antique/40 flex items-center justify-center mb-4">
          <MapPin className="w-7 h-7 text-gold-deep" />
        </div>

        <h3 className="font-serif text-2xl sm:text-3xl text-royal-maroon font-medium mb-1">
          {venue.name}
        </h3>
        
        <p className="text-sm font-sans text-neutral-600 mb-1">
          {venue.city}, {venue.district}
        </p>
        <p className="text-xs font-cinzel tracking-wider text-gold-deep uppercase mb-6">
          {venue.state}
        </p>

        {/* Action Button for Map */}
        <div className="space-y-3">
          <button
            onClick={handleOpenMap}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-royal-maroon text-ivory font-sans font-medium text-xs tracking-wider uppercase shadow-md hover:bg-royal-deepMaroon active:scale-[0.98] transition-all"
          >
            <Navigation className="w-4 h-4 text-gold-metallic" />
            <span>View Venue on Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5 text-gold-antique/70" />
          </button>

          {/* Placeholder Notice Badge */}
          <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200/80 text-left flex items-start gap-2.5">
            <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div className="text-xs text-amber-900 leading-relaxed">
              <span className="font-semibold block mb-0.5">Location pin note:</span>
              {venue.confirmationNote}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
