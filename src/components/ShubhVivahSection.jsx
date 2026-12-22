import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { weddingData } from '../data/weddingData';
import { mediaConfig } from '../data/mediaConfig';
import { PatrikaCardFrame, PatrikaDivider } from './PatrikaCardFrame';
import { GaneshIcon } from './Ornaments';
import { SaveTheDateCalendar } from './SaveTheDateCalendar';
import { createRevealTimeline, prefersReducedMotion } from '../animations/gsapConfig';
import { fadeInUp } from '../animations/motionVariants';

const HangingBell = ({ className = '', delay = 0, angle = 10 }) => (
  <motion.img
    src={mediaConfig.shubhVivah.brassBell}
    alt=""
    aria-hidden="true"
    draggable={false}
    className={`w-9 sm:w-10 h-auto pointer-events-none drop-shadow-[0_4px_8px_rgba(92,64,24,0.28)] ${className}`}
    animate={
      prefersReducedMotion()
        ? undefined
        : { rotate: [-angle, angle, -angle] }
    }
    transition={{ duration: 3.4, repeat: Infinity, delay, ease: 'easeInOut' }}
    style={{ transformOrigin: 'top center' }}
  />
);

const FloatingPetals = () => {
  if (prefersReducedMotion()) return null;
  const petals = [
    { left: '12%', dur: 7, delay: 0 },
    { left: '28%', dur: 8.5, delay: 1.2 },
    { left: '52%', dur: 7.5, delay: 2.4 },
    { left: '74%', dur: 9, delay: 0.6 },
    { left: '88%', dur: 8, delay: 1.8 },
  ];
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10" aria-hidden="true">
      {petals.map((p, idx) => (
        <motion.span
          key={idx}
          style={{ left: p.left, top: '-4%' }}
          animate={{
            y: [0, 680],
            x: [0, idx % 2 === 0 ? 18 : -18, 0],
            rotate: [0, 220],
            opacity: [0, 0.75, 0],
          }}
          transition={{
            duration: p.dur,
            repeat: Infinity,
            delay: p.delay,
            ease: 'linear',
          }}
          className="absolute w-2.5 h-3.5 rounded-full bg-[#F6B8BE]/80 shadow-xs"
        />
      ))}
    </div>
  );
};

export const ShubhVivahSection = () => {
  const wrapRef = useRef(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const anim = createRevealTimeline(el, el.querySelectorAll('.patrika-reveal'), {
      stagger: 0.1,
      y: 20,
    });
    return () => {
      if (anim) anim.kill();
    };
  }, []);

  return (
    <div ref={wrapRef} className="w-full">
      {/* Patrika Page 2/6: Same breadth & structure as Page 1 */}
      <section id="shubh-vivah" className="w-full flex justify-center">
        <div className="relative w-full min-h-[100svh] sm:min-h-[780px] flex flex-col justify-between overflow-hidden bg-[#FAF6EE]">
          {/* Full-bleed Lake Palace & Peacock Watercolor Background matching Page 1 */}
          <motion.img
            src={mediaConfig.shubhVivah.background}
            alt="Rajasthani Lake Palace and Peacock Patrika"
            initial={{ scale: 1.05 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 5.5, ease: 'easeOut' }}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          {/* Soft Cream Wash Behind Center Text & Calendar */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(253,246,234,0.82)_0%,rgba(253,246,234,0.44)_48%,transparent_80%)] pointer-events-none" />

          {/* Floating Blush Rose Petals & Waving Realistic Brass Temple Bells */}
          <FloatingPetals />
          <HangingBell className="absolute top-0 left-4 z-20" delay={0} angle={10} />
          <HangingBell className="absolute top-2 left-14 z-20 w-7" delay={0.6} angle={12} />
          <HangingBell className="absolute top-0 right-4 z-20" delay={0.3} angle={10} />
          <HangingBell className="absolute top-2 right-14 z-20 w-7" delay={0.9} angle={12} />

          {/* Page Content sized to fit 100svh on all devices */}
          <div className="relative z-20 px-4 sm:px-6 py-4 sm:py-6 text-center flex flex-col justify-evenly flex-1 min-h-[100svh]">
            {/* Top: ॥ श्री गणेशाय नमः ॥ & ॥ शुभविवाह ॥ */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              custom={0.1}
              className="space-y-1"
            >
              <GaneshIcon className="w-8 h-9 mx-auto" />
              <p className="font-hindi text-[11px] tracking-wider text-[#8E6425] font-semibold">
                ॥ श्री गणेशाय नमः ॥
              </p>
              <PatrikaDivider className="w-32 h-3 mx-auto text-[#A67C37]" />
              <h2 className="font-hindi text-xl sm:text-2xl font-bold text-[#7A4F12]">
                ॥ शुभविवाह ॥
              </h2>
              <p className="font-serif italic text-xs sm:text-sm text-[#5C4018] max-w-[300px] mx-auto leading-tight">
                With the divine blessings of our elders, we joyfully invite you to celebrate our auspicious union
              </p>
            </motion.div>

            {/* Integrated Date Reveal Calendar + Post-Reveal Countdown Timer */}
            <div className="w-full">
              <SaveTheDateCalendar />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export const FormalInvitationSection = () => {
  const { couple, weddingDayDate, formalInvitation } = weddingData;
  return (
    <PatrikaCardFrame id="formal-invitation" showPalaceBackdrop>
      <div className="text-center space-y-3">
        <div className="patrika-reveal space-y-0.5">
          {formalInvitation.invocations.map((line) => (
            <p key={line} className="font-hindi text-xs sm:text-sm font-semibold text-[#8E6425]">
              {line}
            </p>
          ))}
        </div>

        <PatrikaDivider className="w-40 h-4 mx-auto text-[#A67C37]" />

        <div className="patrika-reveal font-hindi text-sm sm:text-base text-[#5C4018] leading-relaxed">
          <p className="font-semibold">{formalInvitation.salutation}</p>
          <p>{formalInvitation.intro}</p>
        </div>

        <div className="patrika-reveal pt-1">
          <p className="font-script text-5xl text-[#8E6425] leading-tight">
            {couple.bride.fullName}
          </p>
          <p className="font-serif text-sm text-[#4B3619] font-medium mt-0.5">
            Grand-Daughter of: {couple.bride.grandParents}
          </p>
          <p className="font-serif text-sm text-[#4B3619] font-medium">
            Daughter of: {couple.bride.parents}
          </p>
        </div>

        <div className="patrika-reveal flex items-center justify-center gap-2 py-1">
          <span className="h-px w-10 bg-[#B68938]/55" />
          <span className="px-5 py-0.5 rounded-full border border-[#B68938]/65 bg-[#FFFDF8]/90 font-serif italic text-lg text-[#8E6425]">
            With
          </span>
          <span className="h-px w-10 bg-[#B68938]/55" />
        </div>

        <div className="patrika-reveal">
          <p className="font-script text-5xl text-[#8E6425] leading-tight">
            {couple.groom.fullName}
          </p>
          <p className="font-serif text-sm text-[#4B3619] font-medium mt-0.5">
            Grand-Son of: {couple.groom.grandParents}
          </p>
          <p className="font-serif text-sm text-[#4B3619] font-medium">
            Son of: {couple.groom.parents}
          </p>
        </div>

        <div className="patrika-reveal pt-2 space-y-1.5">
          <p className="font-hindi text-lg font-bold text-[#8E6425]">
            {formalInvitation.heading}
          </p>
          <p className="font-serif text-xl font-semibold text-[#5C4018]">
            {weddingDayDate}
          </p>
          <PatrikaDivider className="w-36 h-4 mx-auto text-[#A67C37]" />
          <p className="font-hindi text-xs sm:text-sm text-[#5C4018] leading-relaxed max-w-[300px] mx-auto pt-1">
            {formalInvitation.closing}
          </p>
        </div>
      </div>
    </PatrikaCardFrame>
  );
};
