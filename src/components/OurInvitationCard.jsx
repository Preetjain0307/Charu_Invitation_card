import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';
import { weddingData } from '../data/weddingData';
import { mediaConfig } from '../data/mediaConfig';
import { PatrikaDivider } from './PatrikaCardFrame';
import { prefersReducedMotion } from '../animations/gsapConfig';

const BOOK_COVER_EASE = [0.3, 0.05, 0.18, 1];
const PAGE_TURN_EASE = [0.36, 0.06, 0.2, 1];

/**
 * Pure blank cream cotton turning sheet — gives realistic fast book-flip motion
 * without showing extra printed pages before the invitation card.
 */
const BlankTurningSheet = ({ isTurned, delay = 0, duration = 0.62, zIndex, rightOffsetPx = 0 }) => (
  <motion.div
    initial={{ rotateY: 0, skewY: 0, zIndex }}
    animate={
      isTurned
        ? {
            rotateY: -176,
            skewY: [0, -2.4, 0.4, 0],
            zIndex,
          }
        : {
            rotateY: 0,
            skewY: 0,
            zIndex,
          }
    }
    transition={{
      rotateY: { duration, delay, ease: PAGE_TURN_EASE },
      skewY: { duration, delay, times: [0, 0.4, 0.8, 1], ease: 'easeInOut' },
    }}
    style={{
      transformOrigin: 'left center',
      transformStyle: 'preserve-3d',
      right: `${rightOffsetPx}px`,
    }}
    className="pointer-events-none absolute inset-y-0 left-0"
    aria-hidden="true"
  >
    {/* Front of blank cotton sheet */}
    <div
      style={{
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        background:
          'linear-gradient(105deg, #F3E9D8 0%, #FFFDF8 28%, #FAF3E6 78%, #EFE3CE 100%)',
      }}
      className="absolute inset-0 rounded-r-[18px] rounded-l-[4px] border-y border-r border-[#C59B49]/40 shadow-[4px_6px_16px_rgba(78,52,22,0.14)] overflow-hidden"
    >
      <div
        className="absolute inset-y-0 left-0 w-6"
        style={{
          background:
            'linear-gradient(90deg, rgba(102,70,30,0.16) 0%, transparent 100%)',
        }}
      />
      <motion.div
        initial={{ x: '-120%', opacity: 0 }}
        animate={isTurned ? { x: '135%', opacity: [0, 0.55, 0] } : { x: '-120%', opacity: 0 }}
        transition={{ duration: duration * 0.9, delay, ease: 'easeInOut' }}
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(100deg, transparent 20%, rgba(255,255,255,0.72) 50%, transparent 80%)',
        }}
      />
    </div>

    {/* Back of blank cotton sheet */}
    <div
      style={{
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        transform: 'rotateY(180deg)',
        background:
          'linear-gradient(255deg, #EFE2CC 0%, #FAF3E6 50%, #F4E9D6 100%)',
      }}
      className="absolute inset-0 rounded-l-[18px] rounded-r-[4px] border-y border-l border-[#C59B49]/32 shadow-[inset_-8px_0_18px_rgba(78,52,22,0.1)]"
    />
  </motion.div>
);

export const OurInvitationCard = () => {
  const sectionRef = useRef(null);
  const bookRef = useRef(null);
  const isInView = useInView(bookRef, { once: true, amount: 0.55 });
  const { couple, venue } = weddingData;

  const [phase, setPhase] = useState('closed'); // 'closed' | 'unsealing' | 'opening' | 'done'
  const timersRef = useRef([]);
  const hasStartedRef = useRef(false);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  // Automatic fast book opening on scroll (no manual tap/replay controls)
  useEffect(() => {
    if (!isInView || hasStartedRef.current) return;
    hasStartedRef.current = true;

    if (prefersReducedMotion()) {
      setPhase('done');
      return;
    }

    timersRef.current.push(setTimeout(() => setPhase('unsealing'), 220));
    timersRef.current.push(setTimeout(() => setPhase('opening'), 520));
    timersRef.current.push(setTimeout(() => setPhase('done'), 1800));
  }, [isInView]);

  const isTurning = phase === 'opening' || phase === 'done';

  return (
    <section
      id="our-invitation"
      ref={sectionRef}
      className="relative w-full px-5 pt-14 pb-12 overflow-hidden"
    >
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="text-center mb-8 relative z-10"
      >
        <h2 className="leading-none flex items-baseline justify-center gap-2">
          <span className="font-serif text-[32px] sm:text-[36px] text-[#3B2A1A] font-normal tracking-tight">
            Our
          </span>
          <span className="font-script text-[48px] sm:text-[52px] text-[#8E6425] leading-none">
            invitation
          </span>
        </h2>
        <PatrikaDivider className="w-36 h-3.5 mx-auto text-[#B68938] mt-1.5" />
      </motion.div>

      {/* 3D Book Stage */}
      <div
        ref={bookRef}
        className="relative max-w-[388px] mx-auto"
        style={{ perspective: '2000px' }}
      >
        {/* Ambient shadow beneath book */}
        <div
          className="pointer-events-none absolute -bottom-3.5 inset-x-3 h-9 rounded-[50%] bg-[#4B3619]/18 blur-xl"
          aria-hidden="true"
        />

        {/* Subtle stacked page edge on right when closed */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-[6px] -right-[7px] w-[10px] rounded-r-[14px] border-y border-r border-[#C5A572]/55 transition-opacity duration-500 ${
            isTurning ? 'opacity-35' : 'opacity-100'
          }`}
          style={{
            background:
              'repeating-linear-gradient(90deg, #FBF4E8 0px, #FBF4E8 1.5px, #D7C2A0 1.5px, #D7C2A0 2.5px)',
          }}
        />

        {/* === FINAL BASE INVITATION PAGE === */}
        <div
          className="relative w-full min-h-[444px] rounded-r-[20px] rounded-l-[6px] border border-[#C59B49]/52 shadow-[0_24px_54px_-14px_rgba(78,52,22,0.24)] overflow-hidden flex flex-col justify-between px-4 sm:px-6 py-8 text-center z-0"
          style={{
            background:
              'linear-gradient(108deg, #F5EBD9 0%, #FFFDF9 18%, #FAF3E6 65%, #F4E9D6 100%)',
          }}
        >
          <div className="pointer-events-none absolute inset-2.5 rounded-r-[14px] rounded-l-[4px] border border-[#C59B49]/40">
            <span className="absolute -top-1 -left-1 w-2 h-2 rotate-45 bg-[#C59B49]/65" />
            <span className="absolute -top-1 -right-1 w-2 h-2 rotate-45 bg-[#C59B49]/65" />
            <span className="absolute -bottom-1 -left-1 w-2 h-2 rotate-45 bg-[#C59B49]/65" />
            <span className="absolute -bottom-1 -right-1 w-2 h-2 rotate-45 bg-[#C59B49]/65" />
          </div>
          <div className="pointer-events-none absolute inset-4 rounded-r-[10px] rounded-l-[2px] border border-[#C59B49]/20" />

          {/* Spine fold crease */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-7 z-10"
            style={{
              background:
                'linear-gradient(90deg, rgba(92,62,26,0.16) 0%, rgba(92,62,26,0.05) 45%, transparent 100%)',
            }}
            aria-hidden="true"
          />

          {/* Fast sweeping page shadow */}
          <motion.div
            initial={{ x: '0%', opacity: 0.45 }}
            animate={isTurning ? { x: '-115%', opacity: 0 } : { x: '0%', opacity: 0.4 }}
            transition={{ duration: 0.72, delay: isTurning ? 0.36 : 0, ease: PAGE_TURN_EASE }}
            className="pointer-events-none absolute inset-0 z-20"
            style={{
              background:
                'linear-gradient(90deg, rgba(64,42,18,0.26) 0%, rgba(64,42,18,0.1) 50%, transparent 90%)',
            }}
            aria-hidden="true"
          />

          {/* Letterpress Content */}
          <motion.div
            initial={{ opacity: 0.35, y: 6 }}
            animate={isTurning ? { opacity: 1, y: 0 } : { opacity: 0.35, y: 6 }}
            transition={{ duration: 0.55, delay: isTurning ? 0.45 : 0, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col justify-between flex-1"
          >
            <div className="pt-3 space-y-2">
              <p className="font-serif italic text-[18px] text-[#5C4018]">
                Dear family and friends,
              </p>
              <p className="font-serif text-[14.5px] leading-[1.65] text-[#4B3619] max-w-[264px] mx-auto">
                Come celebrate with us at {venue.name}, {venue.city}. We&apos;d love
                your blessings as we take our seven steps together.
              </p>
            </div>

            <PatrikaDivider className="w-32 h-3 mx-auto text-[#C59B49] my-3" />

            <div className="grid grid-cols-[1fr_auto_1fr] items-start gap-1.5 text-center">
              <div className="space-y-1 min-w-0">
                <p className="font-script text-[28px] sm:text-[31px] text-[#8E6425] leading-[1.08] whitespace-nowrap">
                  {couple.bride.firstName}
                </p>
                <p className="font-cinzel text-[9px] tracking-[0.22em] text-[#8E6425] uppercase pt-0.5">
                  Taprani
                </p>
                <p className="font-serif italic text-[12px] text-[#7A5621] pt-1">
                  Daughter of
                </p>
                <p className="font-serif text-[12px] text-[#4B3619] leading-snug">
                  {couple.bride.parents}
                </p>
              </div>

              <span className="font-serif italic text-base text-[#B68938] pt-2 px-0.5">
                &amp;
              </span>

              <div className="space-y-1 min-w-0">
                <p className="font-script text-[28px] sm:text-[31px] text-[#8E6425] leading-[1.08] whitespace-nowrap">
                  {couple.groom.firstName}
                </p>
                <p className="font-cinzel text-[9px] tracking-[0.22em] text-[#8E6425] uppercase pt-0.5">
                  Mehta
                </p>
                <p className="font-serif italic text-[12px] text-[#7A5621] pt-1">
                  Son of
                </p>
                <p className="font-serif text-[12px] text-[#4B3619] leading-snug">
                  {couple.groom.parents}
                </p>
              </div>
            </div>

            <PatrikaDivider className="w-32 h-3 mx-auto text-[#C59B49] my-3" />

            <div className="pb-1 space-y-0.5">
              <p className="font-serif italic text-[13.5px] text-[#6E4D1B]">
                With love,
              </p>
              <p className="font-script text-[32px] text-[#8E6425] leading-tight">
                Both our families
              </p>
            </div>
          </motion.div>
        </div>

        {/* Two quick blank cotton turning sheets for crisp realistic book-flip motion */}
        <BlankTurningSheet isTurned={isTurning} delay={0.34} duration={0.62} zIndex={20} rightOffsetPx={1} />
        <BlankTurningSheet isTurned={isTurning} delay={0.18} duration={0.62} zIndex={30} rightOffsetPx={2} />

        {/* === FRONT HARDCOVER WITH PROVIDED C & D FLORAL LOGO === */}
        <motion.div
          initial={{ rotateY: 0 }}
          animate={isTurning ? { rotateY: -178 } : { rotateY: 0 }}
          transition={{ duration: 0.78, ease: BOOK_COVER_EASE }}
          style={{
            transformOrigin: 'left center',
            transformStyle: 'preserve-3d',
            zIndex: 40,
          }}
          className="pointer-events-none absolute inset-0"
        >
          {/* Front cover face */}
          <div
            style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
            className="absolute inset-0 rounded-r-[20px] rounded-l-[6px] overflow-hidden border border-[#B68938]/60 shadow-[0_18px_42px_-8px_rgba(78,52,22,0.3)]"
          >
            <img
              src={mediaConfig.openingGate.curtainBackground}
              alt="Wedding Invitation Book Cover"
              className="w-full h-full object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-3 rounded-r-[14px] rounded-l-[4px] border border-[#B68938]/55" />

            {/* Left spine crease */}
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-5"
              style={{
                background:
                  'linear-gradient(90deg, rgba(70,48,22,0.34) 0%, rgba(70,48,22,0.1) 60%, transparent 100%)',
              }}
            />
            <div className="pointer-events-none absolute inset-y-0 left-3.5 w-px bg-[#8E6425]/25" />

            {/* Dusty-rose satin belly-band */}
            <motion.div
              initial={{ opacity: 1, scaleX: 1 }}
              animate={phase !== 'closed' ? { opacity: 0, scaleX: 1.04 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.36, ease: 'easeOut' }}
              className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-9 flex items-center justify-center"
            >
              <div
                className="w-full h-8 shadow-[0_4px_12px_rgba(88,46,48,0.22)]"
                style={{
                  background:
                    'linear-gradient(180deg, #B57B7F 0%, #EAC9CA 34%, #C78E92 70%, #965D61 100%)',
                  borderTop: '1px solid rgba(255,245,235,0.65)',
                  borderBottom: '1px solid rgba(122,79,18,0.35)',
                }}
              />
            </motion.div>

            {/* User's Provided C & D Floral Crest Logo Seal on Cover */}
            <motion.div
              initial={{ opacity: 1, scale: 1 }}
              animate={phase !== 'closed' ? { opacity: 0, scale: 0.9 } : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.32, ease: 'easeOut' }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="w-[116px] h-[116px] rounded-full bg-[#FAF5EC]/96 border-2 border-[#B68938]/75 shadow-[0_10px_26px_rgba(78,52,22,0.28)] p-2 flex items-center justify-center">
                <img
                  src={mediaConfig.shubhVivah.cdFloralLogo}
                  alt="Charu and Dishank Ji Floral Logo"
                  draggable={false}
                  className="w-full h-full object-contain"
                />
              </div>
            </motion.div>
          </div>

          {/* Back cover endpaper face */}
          <div
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
              background:
                'linear-gradient(135deg, #F6ECDC 0%, #FAF3E6 50%, #EFE2CE 100%)',
            }}
            className="absolute inset-0 rounded-l-[20px] rounded-r-[6px] border border-[#C59B49]/50 shadow-[inset_-14px_0_26px_rgba(78,52,22,0.14)]"
            aria-hidden="true"
          >
            <div className="absolute inset-3 rounded-l-[14px] rounded-r-[4px] border border-[#C59B49]/35" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
