import React from 'react';
import { motion } from 'framer-motion';
import { Music, Calendar, Clock, MapPin, Shirt } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { mediaConfig } from '../data/mediaConfig';
import { RoyalInnerFrame } from './PatrikaCardFrame';

export const SangeetSection = () => {
  const sangeet = weddingData.events.sangeet;

  return (
    <div id="sangeet" className="w-full px-4 pb-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-w-[420px] mx-auto rounded-3xl patrika-royal-card overflow-hidden"
      >
        <RoyalInnerFrame />
        <div className="h-1.5 w-full bg-gradient-to-r from-[#5D376E] via-[#C59B49] to-[#4A2545]" />

        <div className="relative z-20 p-5 sm:p-6 space-y-4">
          {/* Icon + Title */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#F5E9FA] to-[#E7D0F0] border border-[#D5B5E0] flex items-center justify-center shrink-0 shadow-xs">
              <Music className="w-5 h-5 text-[#6E3580]" />
            </div>
            <div>
              <p className="font-cinzel text-[9.5px] font-semibold tracking-[0.2em] text-[#6E3580] uppercase">
                Day 1 · Evening
              </p>
              <h3 className="font-cinzel text-xl font-bold tracking-[0.06em] text-[#2F352E] uppercase leading-tight">
                {sangeet.title}
              </h3>
            </div>
          </div>

          {/* Balanced Date & Time Grid + Venue Strip */}
          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/95 border border-[#E3D5C5] text-xs font-sans font-medium text-[#4B3619] shadow-2xs">
                <Calendar className="w-3.5 h-3.5 text-[#8E6425] shrink-0" />
                <span className="truncate">{sangeet.date}</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/95 border border-[#E3D5C5] text-xs font-sans font-medium text-[#4B3619] shadow-2xs">
                <Clock className="w-3.5 h-3.5 text-[#8E6425] shrink-0" />
                <span className="truncate">{sangeet.time}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/95 border border-[#E3D5C5] text-xs font-sans font-medium text-[#4B3619] shadow-2xs">
              <MapPin className="w-3.5 h-3.5 text-[#8E6425] shrink-0" />
              <span>{sangeet.venue}</span>
            </div>
          </div>

          {/* Editorial Framed HD Photo */}
          <div className="relative rounded-2xl overflow-hidden border border-[#C59B49]/45 shadow-[0_8px_22px_rgba(68,32,82,0.14)] bg-[#241236] group">
            <img
              src={mediaConfig.sangeet.photo}
              alt="Charu and Dishank Ji Sangeet with DJ"
              className="w-full aspect-[4/3] object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/25 rounded-2xl" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#1E0F2E]/35 to-transparent" />
          </div>

          {/* Dress Code */}
          <div className="rounded-2xl bg-gradient-to-br from-white/95 to-[#F8F1FA] border border-[#DCC4E3]/85 p-3.5 space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5EDF7] border border-[#D2B6DB] font-sans text-[11px] font-semibold tracking-wide text-[#5B2E6B]">
              <Shirt className="w-3.5 h-3.5" />
              Dress Code
            </div>
            <div className="text-xs font-sans text-[#5C4938] pl-1 space-y-1 leading-relaxed">
              <p><strong className="text-[#4B3619]">Male :</strong> {sangeet.dressCode.men}</p>
              <p><strong className="text-[#4B3619]">Female :</strong> {sangeet.dressCode.women}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
