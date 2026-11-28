import React, { useState } from 'react';
import { weddingData } from './data/weddingData';
import { OrnateGate } from './components/OrnateGate';
import { Hero } from './components/Hero';
import { EventCards } from './components/EventCards';
import { VenueSection } from './components/VenueSection';
import { RsvpSection } from './components/RsvpSection';
import { ClosingShare } from './components/ClosingShare';

export default function App() {
  const [gateOpen, setGateOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-neutral-800 flex flex-col font-sans relative selection:bg-gold-light selection:text-royal-maroon antialiased">
      
      {/* Ornate Gate 3D Opening Experience */}
      <OrnateGate
        isOpen={gateOpen}
        onOpen={() => setGateOpen(true)}
        onSkip={() => setGateOpen(true)}
      />

      {/* Main Single-Page Invitation (Mobile-First Luxury Container) */}
      <main className="flex-1 w-full max-w-md mx-auto bg-[#FAF7F2] shadow-2xl relative border-x border-[#EADFCF]/60">
        
        {/* Hero Section */}
        <Hero
          targetDate={weddingData.targetDate}
          displayDates={weddingData.displayDates}
          venue={weddingData.venue}
        />

        {/* 3 Event Cards: Carnival, Sangeet with DJ, Wedding */}
        <EventCards events={weddingData.events} />

        {/* Venue Location & Directions */}
        <VenueSection venue={weddingData.venue} />

        {/* RSVP Section */}
        <RsvpSection rsvp={weddingData.rsvp} />

        {/* Warm Closing & Social Sharing */}
        <ClosingShare
          couple={weddingData.couple}
          venue={weddingData.venue}
          displayDates={weddingData.displayDates}
        />
      </main>

    </div>
  );
}
