import React, { useState } from 'react';
import { weddingData } from './data/weddingData';
import { OrnateGate } from './components/OrnateGate';
import { Hero } from './components/Hero';
import { EventCards } from './components/EventCards';
import { VenueSection } from './components/VenueSection';
import { RsvpSection } from './components/RsvpSection';
import { ClosingShare } from './components/ClosingShare';
import { PendingItemsBanner } from './components/PendingItemsBanner';

export default function App() {
  const [gateOpen, setGateOpen] = useState(false);

  return (
    <div className="min-h-screen bg-ivory text-neutral-800 flex flex-col font-sans relative selection:bg-gold-light selection:text-royal-maroon">
      
      {/* Pending Items Banner (Displays unconfirmed family details clearly) */}
      <PendingItemsBanner pendingItems={weddingData.pendingConfirmations} />

      {/* Ornate Gate 3D Opening Experience */}
      <OrnateGate
        isOpen={gateOpen}
        onOpen={() => setGateOpen(true)}
        onSkip={() => setGateOpen(true)}
      />

      {/* Main Single-Page Invitation (Mobile-First) */}
      <main className="flex-1 w-full max-w-xl mx-auto bg-ivory-parchment shadow-2xl relative">
        {/* Hero Section with Ganpati, Couple Names, Date, Live Countdown */}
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
