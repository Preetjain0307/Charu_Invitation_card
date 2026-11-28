import React, { useState } from 'react';
import { weddingData } from './data/weddingData';
import { OrnateGate } from './components/OrnateGate';
import { RoyalHero } from './components/RoyalHero';
import { CelebrationsTimeline } from './components/CelebrationsTimeline';
import { RoyalVenue } from './components/RoyalVenue';
import { RsvpSection } from './components/RsvpSection';
import { ClosingShare } from './components/ClosingShare';

export default function App() {
  const [gateOpen, setGateOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#111A24] text-neutral-800 flex justify-center selection:bg-gold-light selection:text-royal-maroon antialiased font-sans">
      
      {/* 3D Gate Experience */}
      <OrnateGate
        isOpen={gateOpen}
        onOpen={() => setGateOpen(true)}
        onSkip={() => setGateOpen(true)}
      />

      {/* Mobile-First Frame Exactly Matching the Screen in the User's Video */}
      <div className="w-full max-w-[420px] bg-[#FAF8F5] shadow-2xl relative flex flex-col min-h-screen">
        
        {/* Subtle Browser URL Bar Mockup matching the video frame (arjunwedsananya style) */}
        <div className="sticky top-0 z-30 bg-[#FAF8F5]/90 backdrop-blur-md px-3 py-2 border-b border-gold-antique/20 flex items-center justify-between text-[11px] text-neutral-500 font-sans">
          <div className="flex items-center gap-1.5 bg-white/90 border border-gold-antique/30 rounded-full px-3 py-1 w-full max-w-[260px] mx-auto text-neutral-700 shadow-xs">
            <span className="text-[10px] text-neutral-400">🔒</span>
            <span className="truncate font-serif italic text-xs text-royal-maroon font-medium">charuwedsdishank.com</span>
          </div>
        </div>

        {/* 1. Hero with Chandelier, Couple Names, Sunset Palace Illustration & Scratch Card */}
        <RoyalHero targetDate={weddingData.targetDate} />

        {/* 2. Timeline with 4-box Countdown, "Our Celebrations", and Spine Nodes */}
        <CelebrationsTimeline targetDate={weddingData.targetDate} />

        {/* 3. The Venue with Palace Lagoon Vignette and [ GET DIRECTIONS ] Pill */}
        <RoyalVenue venue={weddingData.venue} />

        {/* 4. Elegant Minimal RSVP Form */}
        <RsvpSection rsvp={weddingData.rsvp} />

        {/* 5. Closing Compliments & WhatsApp Sharing */}
        <ClosingShare
          couple={weddingData.couple}
          venue={weddingData.venue}
          displayDates={weddingData.displayDates}
        />

      </div>

    </div>
  );
}
