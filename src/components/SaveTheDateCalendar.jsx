import React, { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, Check, RotateCcw, Heart } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../animations/gsapConfig';
import { PatrikaDivider } from './PatrikaCardFrame';
import { mediaConfig } from '../data/mediaConfig';

const MONTHS = [
  'JAN', 'FEB', 'MAR', 'APR',
  'MAY', 'JUN', 'JUL', 'AUG',
  'SEP', 'OCT', 'NOV', 'DEC',
];
const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const FIRST_DAY_OF_WEEK = 1; // Feb 1, 2027 is Monday
const TOTAL_DAYS = 28;
const WEDDING_DAY = 2;
const DAY_HOP_SEQUENCE = [26, 18, 15, 8, 5, 2];
const TARGET_TIMESTAMP = new Date('2027-02-02T11:00:00+05:30').getTime();

function getCountdownParts() {
  const diff = Math.max(0, TARGET_TIMESTAMP - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return {
    days: String(days),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  };
}

function openPhoneCalendar() {
  const title = 'Charu & Dishank Ji — Shubh Vivah';
  const details =
    'With the blessings of our families, join us for Barat Swagat (11:00 AM), Hast Milap (11:30 AM), and Shubh Vivah of Charu & Dishank Ji at Prakash Farm House, Takhatgarh.';
  const location = 'Prakash Farm House, Takhatgarh, Rajasthan';

  const isIOS =
    typeof navigator !== 'undefined' &&
    /iPad|iPhone|iPod/.test(navigator.userAgent);

  if (isIOS) {
    // iOS Safari opens Apple Calendar native sheet directly from data:text/calendar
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

  // Android & Desktop: redirect directly to Google Calendar Add Event page (opens Calendar app on Android)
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

function runBounceSequence({
  containerEl,
  heartEl,
  keys,
  refMap,
  onStepActive,
  onComplete,
  delay = 0.2,
  hopDuration = 0.48,
}) {
  if (!containerEl || !heartEl || keys.length === 0) return null;

  const getPos = (k) => {
    const el = refMap.current[k];
    if (!el) return null;
    const cRect = containerEl.getBoundingClientRect();
    const eRect = el.getBoundingClientRect();
    return {
      x: eRect.left - cRect.left + eRect.width * 0.5 + 9,
      y: eRect.top - cRect.top + eRect.height * 0.5 - 12,
    };
  };

  const firstKey = keys[0];
  const startPos = getPos(firstKey);
  if (!startPos) return null;

  gsap.set(heartEl, {
    x: startPos.x,
    y: startPos.y - 14,
    scale: 0.65,
    opacity: 0,
  });

  const tl = gsap.timeline({ delay });

  tl.to(heartEl, {
    y: startPos.y,
    scale: 1,
    opacity: 1,
    duration: 0.4,
    ease: 'back.out(1.7)',
    onStart: () => onStepActive(firstKey),
  });

  for (let i = 1; i < keys.length; i++) {
    const prevKey = keys[i - 1];
    const nextKey = keys[i];
    const pPos = getPos(prevKey);
    const nPos = getPos(nextKey);
    if (!pPos || !nPos) continue;

    const peakY = Math.min(pPos.y, nPos.y) - 22;
    const isFinal = i === keys.length - 1;

    tl.to(
      heartEl,
      {
        x: nPos.x,
        duration: hopDuration,
        ease: 'power1.inOut',
        onStart: () => onStepActive(nextKey),
      },
      '>+=0.07'
    )
      .to(
        heartEl,
        { y: peakY, scale: isFinal ? 1.18 : 1.08, duration: hopDuration * 0.48, ease: 'power2.out' },
        '<'
      )
      .to(
        heartEl,
        { y: nPos.y, scale: isFinal ? 1.06 : 1, duration: hopDuration * 0.52, ease: 'power2.in' },
        `<+=${hopDuration * 0.48}`
      );
  }

  if (onComplete) {
    tl.call(onComplete, null, '>+=0.4');
  }

  return tl;
}

export const SaveTheDateCalendar = () => {
  const rootRef = useRef(null);
  const stageBoxRef = useRef(null);
  const heartRef = useRef(null);
  const yearFlipPageRef = useRef(null);
  const monthRefs = useRef({});
  const dayRefs = useRef({});
  const tlRef = useRef(null);
  const startedStageRef = useRef(null);

  const [inView, setInView] = useState(false);
  const [stage, setStage] = useState('year'); // 'year' | 'month' | 'day'
  const [activeItem, setActiveItem] = useState(null);
  const [completed, setCompleted] = useState(false);
  const [savedIcs, setSavedIcs] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const [countdown, setCountdown] = useState(getCountdownParts);

  const cells = useMemo(() => {
    const arr = [];
    for (let i = 0; i < FIRST_DAY_OF_WEEK; i++) arr.push(null);
    for (let d = 1; d <= TOTAL_DAYS; d++) arr.push(d);
    return arr;
  }, []);

  useEffect(() => {
    if (!completed) return;
    setCountdown(getCountdownParts());
    const id = setInterval(() => {
      setCountdown(getCountdownParts());
    }, 1000);
    return () => clearInterval(id);
  }, [completed]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.45 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const triggerStageAnimation = useCallback(
    (currentStage) => {
      if (!inView) return;
      const runId = `${currentStage}-${replayKey}`;
      if (startedStageRef.current === runId) return;
      startedStageRef.current = runId;

      if (prefersReducedMotion()) {
        setStage('day');
        setActiveItem(WEDDING_DAY);
        setCompleted(true);
        return;
      }

      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      if (currentStage === 'year') {
        // Calendar page-flip animation: 2026 flips upward to reveal 2027
        if (!yearFlipPageRef.current) return;
        gsap.set(yearFlipPageRef.current, {
          rotateX: 0,
          y: 0,
          opacity: 1,
          transformOrigin: 'top center',
        });
        const tl = gsap.timeline({
          delay: 0.45,
          onComplete: () => {
            setActiveItem(null);
            setStage('month');
          },
        });
        tl.to(yearFlipPageRef.current, {
          rotateX: 115,
          y: -14,
          opacity: 0,
          duration: 0.95,
          ease: 'power2.inOut',
        }).to({}, { duration: 0.45 });
        tlRef.current = tl;
        return;
      }

      if (!stageBoxRef.current || !heartRef.current) return;

      if (currentStage === 'month') {
        tlRef.current = runBounceSequence({
          containerEl: stageBoxRef.current,
          heartEl: heartRef.current,
          keys: ['JAN', 'FEB'],
          refMap: monthRefs,
          onStepActive: (mo) => setActiveItem(mo),
          onComplete: () => {
            gsap.set(heartRef.current, { opacity: 0 });
            setActiveItem(null);
            setStage('day');
          },
          delay: 0.15,
          hopDuration: 0.5,
        });
      } else if (currentStage === 'day') {
        tlRef.current = runBounceSequence({
          containerEl: stageBoxRef.current,
          heartEl: heartRef.current,
          keys: DAY_HOP_SEQUENCE,
          refMap: dayRefs,
          onStepActive: (d) => setActiveItem(d),
          onComplete: () => setCompleted(true),
          delay: 0.15,
          hopDuration: 0.42,
        });
      }
    },
    [inView, replayKey]
  );

  useEffect(() => {
    if (inView && stage === 'year') {
      const id = requestAnimationFrame(() => triggerStageAnimation('year'));
      return () => cancelAnimationFrame(id);
    }
  }, [inView, stage, replayKey, triggerStageAnimation]);

  useEffect(() => {
    return () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }
    };
  }, []);

  const handleReplay = useCallback(() => {
    startedStageRef.current = null;
    setCompleted(false);
    setActiveItem(null);
    if (heartRef.current) gsap.set(heartRef.current, { opacity: 0 });
    setStage('year');
    setReplayKey((k) => k + 1);
  }, []);

  const handleAddToCalendar = () => {
    openPhoneCalendar();
    setSavedIcs(true);
    setTimeout(() => setSavedIcs(false), 2600);
  };

  const timerUnits = [
    { label: 'Days', value: countdown.days },
    { label: 'Hours', value: countdown.hours },
    { label: 'Minutes', value: countdown.minutes },
    { label: 'Seconds', value: countdown.seconds, pulse: true },
  ];

  return (
    <div ref={rootRef} className="w-full space-y-2.5 sm:space-y-3.5">
      {/* Light-Red Box Calendar crowned with User's C & D Floral Wreath Logo */}
      <div className="relative pt-7">
        {/* User's Floral C & D Wreath Logo */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 z-30 w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center">
          <img
            src={mediaConfig.shubhVivah.cdFloralLogo}
            alt="Charu & Dishank Ji Floral Logo"
            className="w-full h-full object-contain drop-shadow-[0_4px_10px_rgba(142,100,37,0.22)]"
          />
        </div>

        {/* Romantic Light-Red Box */}
        <div className="relative rounded-2xl bg-gradient-to-b from-[#FFF0F2] via-[#FDE0E4] to-[#FAD0D6] border border-[#C97A84]/70 px-3.5 pt-9 sm:pt-11 pb-3 shadow-[0_12px_28px_rgba(184,74,88,0.16)] overflow-hidden">
          <div className="absolute inset-1.5 rounded-xl border border-[#B68938]/35 pointer-events-none" />

          {/* Header */}
          <div className="relative z-10 text-center mb-1.5">
            <p className="font-script text-[24px] sm:text-[26px] text-[#5C1220] leading-none px-2">
              Save the Date
            </p>
            <div className="mt-0.5 flex items-center justify-center gap-2">
              <span className="font-cinzel text-[9.5px] font-bold tracking-[0.2em] text-[#4A101B]">
                {stage === 'year'
                  ? 'NEW YEAR • 2027'
                  : stage === 'month'
                  ? '2027 • SELECT MONTH'
                  : 'FEBRUARY 2027'}
              </span>
              <button
                type="button"
                onClick={handleReplay}
                aria-label="Replay date animation"
                className="inline-flex items-center gap-1 text-[8.5px] font-cinzel font-semibold text-[#5C1220] hover:text-[#3D0A14] border border-[#C97A84]/70 rounded-full px-1.5 py-0.5 bg-[#FFF9FA]/90"
              >
                <RotateCcw className="w-2.5 h-2.5" />
                Replay
              </button>
            </div>
          </div>

          {/* Interactive Stage Area */}
          <div ref={stageBoxRef} className="relative z-10 min-h-[144px] flex flex-col justify-center">
            <div
              ref={heartRef}
              className="pointer-events-none absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 z-20 opacity-0"
              aria-hidden="true"
            >
              <Heart className="w-4 h-4 fill-[#D9384D] text-[#9E1C2E] drop-shadow-[0_2px_8px_rgba(217,56,77,0.75)]" />
            </div>

            {/* STAGE 1: CALENDAR PAGE FLIP (2026 -> 2027) */}
            {stage === 'year' && (
              <motion.div
                key={`stage-year-${replayKey}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                onAnimationComplete={() => triggerStageAnimation('year')}
                className="flex items-center justify-center py-4"
                style={{ perspective: '900px' }}
              >
                <div className="relative w-40 h-28 rounded-xl border-2 border-[#C97A84] bg-[#FFFDF9] shadow-md overflow-visible">
                  {/* Calendar Spiral / Binding Rings */}
                  <div className="absolute -top-2 inset-x-4 flex justify-around z-30 pointer-events-none">
                    {[0, 1, 2, 3].map((r) => (
                      <span
                        key={r}
                        className="w-2 h-4 rounded-full bg-gradient-to-b from-[#D4AF37] to-[#8E6425] shadow-xs"
                      />
                    ))}
                  </div>

                  {/* Underneath Sheet: 2027 */}
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-b from-[#FFF5F6] to-[#FADADD] flex flex-col items-center justify-center">
                    <span className="font-cinzel text-[9px] tracking-[0.26em] text-[#8E2A3B] uppercase">
                      Wedding Year
                    </span>
                    <span className="font-cinzel text-3xl font-bold tracking-[0.18em] text-[#7D2231] mt-0.5">
                      2027
                    </span>
                  </div>

                  {/* Top Flipping Sheet: 2026 */}
                  <div
                    ref={yearFlipPageRef}
                    className="absolute inset-0 rounded-xl bg-gradient-to-b from-[#FFFDF9] to-[#F5E8E9] border border-[#C97A84]/50 flex flex-col items-center justify-center shadow-sm z-20"
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    <span className="font-cinzel text-[9px] tracking-[0.26em] text-[#8E6425] uppercase">
                      Year
                    </span>
                    <span className="font-cinzel text-3xl font-bold tracking-[0.18em] text-[#6E4D1B] mt-0.5">
                      2026
                    </span>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STAGE 2: ALL 12 MONTHS (JAN -> FEB) */}
            {stage === 'month' && (
              <motion.div
                key={`stage-month-${replayKey}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                onAnimationComplete={() => triggerStageAnimation('month')}
                className="grid grid-cols-4 gap-1.5 py-2"
              >
                {MONTHS.map((mo) => {
                  const isActive = activeItem === mo;
                  return (
                    <div
                      key={mo}
                      ref={(el) => {
                        monthRefs.current[mo] = el;
                      }}
                      className={`py-2 rounded-xl border text-center font-cinzel text-[10.5px] font-bold tracking-wider transition-all duration-300 ${
                        isActive
                          ? 'bg-[#FFF5F6] border-[#C93B4E] text-[#8E1C2C] scale-105 shadow-xs'
                          : 'bg-[#FFF9FA]/80 border-[#C97A84]/40 text-[#7D2231]/85'
                      }`}
                    >
                      {mo}
                    </div>
                  );
                })}
              </motion.div>
            )}

            {/* STAGE 3: FEBRUARY 2027 DAYS (26 -> 18 -> 15 -> 8 -> 5 -> 2) */}
            {stage === 'day' && (
              <motion.div
                key={`stage-day-${replayKey}`}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                onAnimationComplete={() => triggerStageAnimation('day')}
              >
                <div className="grid grid-cols-7 gap-1 text-center mb-1">
                  {WEEKDAYS.map((w, i) => (
                    <span
                      key={`${w}-${i}`}
                      className="font-cinzel text-[10px] font-bold text-[#4A101B]"
                    >
                      {w}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-0.5 text-center">
                  {cells.map((day, idx) => {
                    if (!day) return <div key={`empty-${idx}`} className="h-7" />;
                    const isWeddingDay = day === WEDDING_DAY;
                    const isHighlighted = activeItem === day;
                    const isLanded = completed && isWeddingDay;

                    return (
                      <div
                        key={day}
                        ref={(el) => {
                          dayRefs.current[day] = el;
                        }}
                        className={`w-7 h-7 mx-auto flex items-center justify-center rounded-full font-serif text-xs sm:text-[13px] font-semibold transition-all duration-300 ${
                          isLanded
                            ? 'bg-[#D9384D] border border-[#FFF5F6] text-white font-bold scale-110 shadow-[0_0_10px_rgba(217,56,77,0.6)]'
                            : isHighlighted
                            ? 'bg-[#FFF5F6] text-[#5C1220] font-bold scale-105'
                            : 'text-[#3D0E16]'
                        }`}
                      >
                        {day}
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </div>

          {/* Save Date Pill (blank placeholder before reveal so layout never jumps) */}
          <div className="relative z-10 mt-1.5 pt-1.5 border-t border-[#C97A84]/40 flex items-center justify-between gap-2 min-h-[30px]">
            {completed ? (
              <>
                <span className="font-serif italic text-xs font-bold text-[#4A101B]">
                  Tuesday, 2nd February 2027
                </span>
                <button
                  type="button"
                  onClick={handleAddToCalendar}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gradient-to-r from-[#C93B4E] to-[#E05C6D] text-white font-cinzel text-[8.5px] font-semibold tracking-wider uppercase shadow-xs"
                >
                  {savedIcs ? <Check className="w-2.5 h-2.5" /> : <CalendarPlus className="w-2.5 h-2.5" />}
                  {savedIcs ? 'Saved' : 'Add to Calendar'}
                </button>
              </>
            ) : (
              <span className="font-serif italic text-[11px] text-[#8E2A3B]/60 mx-auto">
                Revealing our wedding date...
              </span>
            )}
          </div>
        </div>
      </div>

      {/* ROYAL ARCHED COUNTDOWN TIMER: Always visible, numbers blank until date revealed */}
      <div className="text-center">
        <p className="font-script text-[26px] sm:text-[28px] patrika-gold-gradient leading-tight px-2">
          The Celebration Begins
        </p>
        <PatrikaDivider className="w-32 h-3 mx-auto text-[#A67C37] mt-0.5 mb-2" />

        <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
          {timerUnits.map((unit) => (
            <div
              key={unit.label}
              className={`relative rounded-t-full rounded-b-xl bg-gradient-to-b from-[#FFFDF9] to-[#F7ECE0] border px-1 pt-2.5 pb-1.5 shadow-[0_6px_14px_rgba(142,100,37,0.12)] ${
                completed && unit.pulse
                  ? 'border-[#C59B49] ring-1 ring-[#D4AF37]/35'
                  : 'border-[#B68938]/50'
              }`}
            >
              <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rotate-45 bg-[#B68938]" />
              <p className="font-serif text-lg sm:text-xl font-bold text-[#6B450F] tabular-nums leading-none min-h-[22px]">
                {completed ? unit.value : '--'}
              </p>
              <p className="font-cinzel text-[7.5px] tracking-[0.15em] uppercase text-[#8E6425] mt-0.5 font-semibold">
                {unit.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
