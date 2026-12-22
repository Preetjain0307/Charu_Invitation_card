import React, { useEffect, lazy, Suspense } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { initScrollTriggerDefaults } from './animations/gsapConfig';
import { CinematicOpening } from './components/CinematicOpening';
import { OurInvitationCard } from './components/OurInvitationCard';
import { ShubhVivahSection } from './components/ShubhVivahSection';
import { CarnivalSection } from './components/CarnivalSection';
import { SangeetSection } from './components/SangeetSection';
import { BackgroundMusicPlayer } from './components/BackgroundMusicPlayer';

const WeddingCeremonySection = lazy(() =>
  import('./components/WeddingCeremonySection').then((m) => ({
    default: m.WeddingCeremonySection,
  }))
);
const ManglikSection = lazy(() =>
  import('./components/ManglikSection').then((m) => ({
    default: m.ManglikSection,
  }))
);
const VenueCardSection = lazy(() =>
  import('./components/VenueCardSection').then((m) => ({
    default: m.VenueCardSection,
  }))
);
const FamilySection = lazy(() =>
  import('./components/FamilySection').then((m) => ({
    default: m.FamilySection,
  }))
);
const FinalMessageSection = lazy(() =>
  import('./components/FinalMessageSection').then((m) => ({
    default: m.FinalMessageSection,
  }))
);

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    initScrollTriggerDefaults();
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#EFE3D0] bg-[radial-gradient(ellipse_at_top,#F7EFE1_0%,#E8D7BE_100%)] flex justify-center text-[#4B3619] antialiased selection:bg-[#F5E5C9] selection:text-[#6E4D1B]">
        {/* Centered Mobile/Tablet Website Canvas */}
        <div className="relative w-full max-w-[540px] min-h-screen bg-patrika-paper shadow-[0_0_60px_rgba(75,54,25,0.16)] border-x border-[#C59B49]/25 overflow-x-hidden">
          {/* Delicate Gold Reading Progress Thread */}
          <motion.div
            style={{ scaleX }}
            className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-[540px] h-[2.5px] bg-gradient-to-r from-[#C59B49] via-[#E8C872] to-[#9E6B24] origin-left z-50 pointer-events-none"
          />
          <main className="relative z-10 w-full flex flex-col items-center">
            {/* 1. Embroidered Lavender Silk Curtain -> Arched Organza Veil -> Mandap Couple Hero */}
            <CinematicOpening onExplore={() => scrollToSection('our-invitation')} />

            {/* 2. Inner Page 1: Our Invitation 3D Flip Card with Peel Seal & Petal Burst */}
            <OurInvitationCard />

            {/* 3. Shubh Vivah Lake Palace + Original Year -> Month -> Date Calendar & Countdown */}
            <ShubhVivahSection />

            {/* 4. Carnival */}
            <CarnivalSection />

            {/* 4. Sangeet with DJ */}
            <SangeetSection />

            {/* Lazy-loaded lower sections for fast mobile initial paint */}
            <Suspense fallback={<div className="py-12 text-center font-serif italic text-sm text-[#8E6425]">Loading...</div>}>
              {/* 5. Shubh Vivah & Hast Milap (Marriage Card) */}
              <WeddingCeremonySection />

              {/* 6. Manglik Karyakram + Contacts */}
              <ManglikSection />

              {/* 7. Wedding Venue — Where We Celebrate */}
              <VenueCardSection />

              {/* 8. Family Directory */}
              <FamilySection />
            </Suspense>
          </main>

          {/* 9. Final Farewell & Share */}
          <Suspense fallback={null}>
            <div className="relative z-10">
              <FinalMessageSection />
            </div>
          </Suspense>

          {/* Floating Background Music Toggle */}
          <BackgroundMusicPlayer />
        </div>
      </div>
    </MotionConfig>
  );
}
