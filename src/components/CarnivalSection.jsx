import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Calendar, Clock, MapPin, Shirt } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { mediaConfig } from '../data/mediaConfig';
import { PatrikaDivider, RoyalInnerFrame } from './PatrikaCardFrame';

export const CarnivalSection = () => {
  const carnival = weddingData.events.carnival;

  return (
    <div id="carnival" className="w-full px-4 pb-8">
      {/* Celebrations Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="text-center pt-10 pb-5"
      >
        <p className="font-hindi text-xs font-semibold text-[#7A5621]">
          <span className="tracking-normal">मांगलिक कार्यक्रम</span>
          <span className="mx-1.5 text-[#B68938]">·</span>
          <span className="font-cinzel text-[11px] tracking-[0.22em] uppercase">CELEBRATIONS</span>
        </p>
        <h2 className="font-script text-[48px] sm:text-[52px] patrika-gold-gradient leading-tight mt-0.5 py-1 px-2">
          Wedding Events
        </h2>
        <PatrikaDivider className="w-44 h-4 mx-auto text-[#A67C37] mt-0.5" />
      </motion.div>

      {/* Carnival Event Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-w-[420px] mx-auto rounded-3xl patrika-royal-card overflow-hidden"
      >
        <RoyalInnerFrame />
        <div className="h-1.5 w-full bg-gradient-to-r from-[#E6B8AF] via-[#C6D5BF] to-[#E6C99C]" />

        <div className="relative z-20 p-5 sm:p-6 space-y-4">
          {/* Header Row: Icon + Title + Day Pill */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#FDE8E4] to-[#F6CFC8] border border-[#E5B8B0] flex items-center justify-center shrink-0 shadow-xs">
                <Sun className="w-5 h-5 text-[#A85B4C]" />
              </div>
              <div>
                <p className="font-cinzel text-[9.5px] font-semibold tracking-[0.2em] text-[#9E5B4C] uppercase">
                  Day 1 · Afternoon
                </p>
                <h3 className="font-cinzel text-xl font-bold tracking-[0.06em] text-[#2F352E] uppercase leading-tight">
                  {carnival.title}
                </h3>
              </div>
            </div>
          </div>

          {/* Balanced Date & Time Grid + Venue Strip */}
          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/95 border border-[#E3D5C5] text-xs font-sans font-medium text-[#4B3619] shadow-2xs">
                <Calendar className="w-3.5 h-3.5 text-[#8E6425] shrink-0" />
                <span className="truncate">{carnival.date}</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/95 border border-[#E3D5C5] text-xs font-sans font-medium text-[#4B3619] shadow-2xs">
                <Clock className="w-3.5 h-3.5 text-[#8E6425] shrink-0" />
                <span className="truncate">{carnival.time}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/95 border border-[#E3D5C5] text-xs font-sans font-medium text-[#4B3619] shadow-2xs">
              <MapPin className="w-3.5 h-3.5 text-[#8E6425] shrink-0" />
              <span>{carnival.venue}</span>
            </div>
          </div>

          {/* Editorial Framed HD Photo */}
          <div className="relative rounded-2xl overflow-hidden border border-[#C59B49]/45 shadow-[0_8px_22px_rgba(92,64,24,0.1)] bg-[#FAF5EC] group">
            <img
              src={mediaConfig.carnival.photo}
              alt="Charu and Dishank Ji Carnival"
              className="w-full aspect-[4/3] object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/40 rounded-2xl" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#2F1D0E]/25 to-transparent" />
          </div>

          {/* Dress Code */}
          <div className="rounded-2xl bg-gradient-to-br from-white/95 to-[#FDF5F3] border border-[#E5C9C3]/80 p-3.5 space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FBEAE7] border border-[#E5B8B0] font-sans text-[11px] font-semibold tracking-wide text-[#6B332A]">
              <Shirt className="w-3.5 h-3.5" />
              Dress Code
            </div>
            <div className="text-xs font-sans text-[#5C4938] pl-1 space-y-1 leading-relaxed">
              <p><strong className="text-[#4B3619]">Male :</strong> {carnival.dressCode.men}</p>
              <p><strong className="text-[#4B3619]">Female :</strong> {carnival.dressCode.women}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
