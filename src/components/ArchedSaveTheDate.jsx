import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';
import { CalendarPlus, RotateCcw } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../animations/gsapConfig';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const FIRST_DAY_OF_WEEK = 1; // Feb 1, 2027 is Monday
const TOTAL_DAYS = 28;
const WEDDING_DAY = 2;
// Preserves user's requested hop sequence landing on 2!
const DAY_HOP_SEQUENCE = [26, 18, 15, 8, 5, 2];

function openPhoneCalendar() {
  const title = 'Charu & Dishank Ji — Shubh Vivah';
  const details =
    'With the blessings of our families, join us for Barat Swagat (11:00 AM), Hast Milap (11:30 AM), and Shubh Vivah of Charu & Dishank Ji at Prakash Farm House, Takhatgarh.';
  const location = 'Prakash Farm House, Takhatgarh, Rajasthan';

  const isIOS =
    typeof navigator !== 'undefined' &&
    /iPad|iPhone|iPod/.test(navigator.userAgent);

  if (isIOS) {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Charu & Dishank Ji//Wedding Patrika//EN',
      'BEGIN:VEVENT',
      'UID:charu-dishank-20270202@patrika',
      'DTSTAMP:20261220T120000Z',
      'DTSTART;TZID=Asia/Kolkata:20270202T110000',
      'DTEND;TZID=Asia/Kolkata:20270202T230000',
      `SUMMARY:${title}`,
      `DESCRIPTION:${details}`,
      `LOCATION:${location}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    window.location.href = `data:text/calendar;charset=utf8,${encodeURIComponent(icsContent)}`;
    return;
  }

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: '20270202T110000/20270202T230000',
    ctz: 'Asia/Kolkata',
    details,
    location,
  });

  const gcalUrl = `https://calendar.google.com/calendar/render?${params.toString()}`;
  const win = window.open(gcalUrl, '_blank', 'noopener,noreferrer');
  if (!win) {
    window.location.href = gcalUrl;
  }
}

export const ArchedSaveTheDate = () => {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const heartRef = useRef(null);
  const cellRefs = useRef({});
  const animTl = useRef(null);

  const isInView = useInView(sectionRef, { once: true, amount: 0.35 });
  const [revealed, setRevealed] = useState(false);
  const [sealFlipped, setSealFlipped] = useState(false);

  const runHeartHop = useCallback(() => {
    if (!gridRef.current || !heartRef.current) return;
    if (animTl.current) animTl.current.kill();
    setRevealed(false);
    setSealFlipped(true);

    const getCellCenter = (day) => {
      const cell = cellRefs.current[day];
      if (!cell || !gridRef.current) return null;
      const gRect = gridRef.current.getBoundingClientRect();
      const cRect = cell.getBoundingClientRect();
      return {
        x: cRect.left - gRect.left + cRect.width / 2,
        y: cRect.top - gRect.top + cRect.height / 2,
      };
    };

    if (prefersReducedMotion()) {
      const finalPt = getCellCenter(WEDDING_DAY);
      if (finalPt) {
        gsap.set(heartRef.current, { x: finalPt.x, y: finalPt.y, opacity: 1, scale: 1 });
      }
      setRevealed(true);
      return;
    }

    const startPt = getCellCenter(DAY_HOP_SEQUENCE[0]);
    if (!startPt) return;

    gsap.set(heartRef.current, {
      x: startPt.x,
      y: startPt.y - 18,
      scale: 0.65,
      opacity: 0,
    });

    const tl = gsap.timeline({ delay: 0.45 });
    animTl.current = tl;

    tl.to(heartRef.current, {
      y: startPt.y,
      scale: 1,
      opacity: 1,
      duration: 0.38,
      ease: 'back.out(1.7)',
    });

    for (let i = 1; i < DAY_HOP_SEQUENCE.length; i++) {
      const prevPt = getCellCenter(DAY_HOP_SEQUENCE[i - 1]);
      const nextPt = getCellCenter(DAY_HOP_SEQUENCE[i]);
      if (!prevPt || !nextPt) continue;
      const peakY = Math.min(prevPt.y, nextPt.y) - 24;
      const isFinal = i === DAY_HOP_SEQUENCE.length - 1;

      tl.to(
        heartRef.current,
        {
          x: nextPt.x,
          duration: 0.42,
          ease: 'power1.inOut',
        },
        '>+=0.08'
      )
        .to(
          heartRef.current,
          {
            y: peakY,
            scale: isFinal ? 1.18 : 1.06,
            duration: 0.2,
            ease: 'power2.out',
          },
          '<'
        )
        .to(
          heartRef.current,
          {
            y: nextPt.y,
            scale: isFinal ? 1.08 : 1,
            duration: 0.22,
            ease: 'bounce.out',
          },
          '>'
        );
    }

    tl.call(() => setRevealed(true));
  }, []);

  useEffect(() => {
    if (isInView) {
      const t = setTimeout(runHeartHop, 250);
      return () => clearTimeout(t);
    }
  }, [isInView, runHeartHop]);

  useEffect(() => {
    return () => {
      if (animTl.current) animTl.current.kill();
    };
  }, []);

  const cells = [];
  for (let i = 0; i < FIRST_DAY_OF_WEEK; i++) cells.push(null);
  for (let d = 1; d <= TOTAL_DAYS; d++) cells.push(d);

  return (
    <section
      id="shubh-vivah"
      ref={sectionRef}
      className="relative w-full px-5 pt-10 pb-14 text-center"
    >
      {/* Heading: Save the date (exact match to frames in_465..in_735) */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="mb-10"
      >
        <h2 className="leading-none flex items-baseline justify-center gap-2">
          <span className="font-serif text-[32px] sm:text-[36px] text-[#3B2A1A] font-normal tracking-tight">
            Save the
          </span>
          <span className="font-script text-[46px] sm:text-[50px] text-[#8E6425] leading-none">
            date
          </span>
        </h2>
      </motion.div>

      {/* Arched Double-Bordered Stationery Card */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75 }}
        className="relative max-w-[348px] mx-auto pt-8"
      >
        {/* Decorative Dotted Crown Arc above the Wax Seal */}
        <svg
          viewBox="0 0 260 64"
          className="w-[210px] h-auto mx-auto -mb-14 pointer-events-none"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M 28 58 A 102 68 0 0 1 232 58"
            stroke="#B68938"
            strokeWidth="2.2"
            strokeDasharray="1.5 7.5"
            strokeLinecap="round"
            opacity="0.72"
          />
        </svg>

        {/* Top Glossy Dusty-Rose & Antique-Gold Wax Seal Medallion (3D flip to reveal C & D) */}
        <div
          className="relative z-20 mx-auto -mb-7 w-[58px] h-[58px]"
          style={{ perspective: '600px' }}
        >
          <motion.div
            animate={sealFlipped ? { rotateY: 360 } : { rotateY: 0 }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full rounded-full bg-gradient-to-br from-[#C9858A] via-[#A95F66] to-[#7D3A42] border-2 border-[#E5C996]/85 shadow-[0_6px_18px_rgba(122,79,18,0.28)] flex items-center justify-center"
          >
            <div className="w-[46px] h-[46px] rounded-full border border-[#F5E5C9]/55 flex items-center justify-center">
              <span className="font-script text-[18px] text-[#FFF8EE] tracking-tight pr-0.5">
                C&amp;D
              </span>
            </div>
          </motion.div>
        </div>

        {/* Arched Card Frame */}
        <div
          className="relative rounded-t-[155px] rounded-b-[26px] border border-[#C59B49]/55 shadow-[0_18px_46px_rgba(92,64,24,0.12)] px-6 pt-12 pb-7"
          style={{
            background:
              'linear-gradient(180deg, #FFFDF8 0%, #FAF3E6 55%, #FCF5EB 100%)',
          }}
        >
          {/* Inner Delicate Double Arch Line */}
          <div className="pointer-events-none absolute inset-2 rounded-t-[147px] rounded-b-[20px] border border-[#C59B49]/35" />

          {/* Month & Year Header */}
          <div className="relative z-10 flex items-baseline justify-center gap-2 mb-5">
            <span className="font-script text-[40px] text-[#8E6425] leading-none">
              February
            </span>
            <span className="font-serif text-[20px] text-[#4B3619] tracking-wide">
              2027
            </span>
          </div>

          {/* Weekday Headers */}
          <div className="relative z-10 grid grid-cols-7 gap-y-2 mb-2 text-[11px] font-sans font-medium text-[#7A5621]">
            {WEEKDAYS.map((day) => (
              <div key={day} className="py-1">
                {day}
              </div>
            ))}
          </div>

          {/* Date Grid + Floating Hand-Drawn Rose-Gold Heart Outline */}
          <div ref={gridRef} className="relative z-10 grid grid-cols-7 gap-y-2.5 text-[14.5px] font-serif text-[#3B2A1A]">
            {/* Hopping Hand-Drawn Rose Heart Ring */}
            <div
              ref={heartRef}
              className="pointer-events-none absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 z-20 opacity-0"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 44 40"
                className="w-10 h-9 text-[#A95F66] drop-shadow-[0_2px_6px_rgba(169,95,102,0.28)]"
                fill="none"
              >
                <path
                  d="M22 36.2 C 20 34.4, 5.5 23.4, 5.5 13.8 C 5.5 8.1, 10 4.2, 15.2 4.2 C 18.4 4.2, 20.9 5.9, 22 8.2 C 23.1 5.9, 25.6 4.2, 28.8 4.2 C 34 4.2, 38.5 8.1, 38.5 13.8 C 38.5 23.4, 24 34.4, 22 36.2 Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {cells.map((day, idx) =>
              day === null ? (
                <div key={`empty-${idx}`} className="h-9" />
              ) : (
                <div
                  key={day}
                  ref={(el) => {
                    cellRefs.current[day] = el;
                  }}
                  className={`relative h-9 flex items-center justify-center rounded-full transition-colors ${
                    revealed && day === WEDDING_DAY
                      ? 'font-bold text-[#8E2A3B]'
                      : 'text-[#3B2A1A]'
                  }`}
                >
                  {day}
                </div>
              )
            )}
          </div>

          {/* Revealed Date Caption */}
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 font-serif italic text-[17px] text-[#5C4018] mt-5 pt-2"
          >
            Tuesday, 2 February
          </motion.p>
        </div>

        {/* Clean Underlined "Add to calendar" Link + Replay */}
        <div className="mt-5 flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={openPhoneCalendar}
            className="inline-flex items-center gap-1.5 font-sans text-[13px] font-medium text-[#4B3619] border-b border-[#B68938]/75 pb-0.5 hover:text-[#8E6425] transition-colors"
          >
            <CalendarPlus className="w-3.5 h-3.5 text-[#8E6425]" />
            <span>Add to calendar</span>
          </button>

          <button
            type="button"
            onClick={runHeartHop}
            aria-label="Replay calendar animation"
            className="inline-flex items-center gap-1 font-serif italic text-xs text-[#8E6425]/80 hover:text-[#4B3619] transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Replay</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
};
