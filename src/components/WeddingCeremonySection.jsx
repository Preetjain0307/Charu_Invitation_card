import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Calendar, MapPin } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { mediaConfig } from '../data/mediaConfig';
import { ResponsiveMediaFrame } from './ResponsiveMediaFrame';
import { PatrikaDivider, RoyalInnerFrame } from './PatrikaCardFrame';

export const WeddingCeremonySection = () => {
  const { couple, weddingDayDate, venue, formalInvitation, events } = weddingData;

  return (
    <div id="wedding-pheras" className="w-full px-4 pb-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-w-[420px] mx-auto rounded-3xl patrika-royal-card overflow-hidden"
      >
        <RoyalInnerFrame />
        {/* Top Crimson & Gold Accent Strip */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#9E2A3B] via-[#D4AF37] to-[#C97A84]" />

        <div className="relative z-20 p-5 sm:p-6 space-y-4">
          {/* Icon + Hindi Subtitle + Title */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#FDE8EA] to-[#F6CFD4] border border-[#E5B8BE] flex items-center justify-center shrink-0 shadow-xs">
              <Flame className="w-5 h-5 text-[#9E2A3B]" />
            </div>
            <div>
              <p className="font-hindi text-[11px] font-semibold text-[#9E2A3B]">
                Day 2 · ॥ शुभ विवाह ॥
              </p>
              <h3 className="font-cinzel text-lg sm:text-xl font-bold tracking-[0.05em] text-[#2F352E] uppercase leading-tight">
                Shubh Vivah &amp; Hast Milap
              </h3>
            </div>
          </div>

          {/* Exact Patrika Date & Venue Pills (no time shown) */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/95 border border-[#E3D5C5] text-xs font-sans font-medium text-[#4B3619] shadow-2xs">
              <Calendar className="w-3.5 h-3.5 text-[#8E6425] shrink-0" />
              <span>{weddingDayDate}</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/95 border border-[#E3D5C5] text-xs font-sans font-medium text-[#4B3619] shadow-2xs">
              <MapPin className="w-3.5 h-3.5 text-[#8E6425] shrink-0" />
              <span>{venue.fullAddress}</span>
            </div>
          </div>

          {/* Pheras Video (if supplied) or Matching HD Shubh Vivah Agni Illustration */}
          <div className="relative rounded-2xl overflow-hidden border border-[#C59B49]/45 shadow-[0_8px_22px_rgba(92,64,24,0.1)] bg-[#FAF5EC] group">
            <ResponsiveMediaFrame
              desktopSrc={events.wedding.media.desktop}
              mobileSrc={events.wedding.media.mobile}
              poster={mediaConfig.weddingPheras.photo}
              altLabel="Charu & Dishank Ji Shubh Vivah"
              aspectClass="aspect-[4/3]"
              fallbackContent={
                <img
                  src={mediaConfig.weddingPheras.photo}
                  alt="Charu & Dishank Ji Shubh Vivah before sacred Agni"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                />
              }
            />
          </div>

          {/* Exact Jain Invocations & Bride/Groom Parents from Patrika Page 4/6 */}
          <div className="rounded-2xl bg-gradient-to-b from-[#FFFDF9] to-[#FAF2E6] border border-[#D8C1A3] p-4 sm:p-5 text-center space-y-2.5 shadow-inner">
            <div className="space-y-0.5">
              {formalInvitation.invocations.map((line) => (
                <p key={line} className="font-hindi text-[11px] font-semibold text-[#8E6425]">
                  {line}
                </p>
              ))}
            </div>

            <PatrikaDivider className="w-28 h-3 mx-auto text-[#B68938]" />

            <div className="pt-0.5">
              <p className="font-script text-[42px] patrika-gold-gradient leading-tight py-0.5">
                {couple.bride.fullName}
              </p>
              <p className="font-serif text-xs text-[#4B3619]">
                Grand-Daughter of: {couple.bride.grandParents}
              </p>
              <p className="font-serif text-xs text-[#4B3619]">
                Daughter of: {couple.bride.parents}
              </p>
            </div>

            <div className="flex items-center justify-center gap-2.5 py-0.5">
              <span className="h-px w-8 bg-[#C59B49]/55" />
              <span className="font-serif italic text-sm text-[#8E6425]">With</span>
              <span className="h-px w-8 bg-[#C59B49]/55" />
            </div>

            <div>
              <p className="font-script text-[42px] patrika-gold-gradient leading-tight py-0.5">
                {couple.groom.fullName}
              </p>
              <p className="font-serif text-xs text-[#4B3619]">
                Grand-Son of: {couple.groom.grandParents}
              </p>
              <p className="font-serif text-xs text-[#4B3619]">
                Son of: {couple.groom.parents}
              </p>
            </div>

            <p className="font-hindi text-[11px] text-[#5C4018] leading-relaxed pt-2.5 border-t border-[#E3D5C5]">
              {formalInvitation.closing}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
