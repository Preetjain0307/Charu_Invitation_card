import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Calendar, Clock, MapPin, Phone, ExternalLink } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { RoyalInnerFrame, PatrikaDivider } from './PatrikaCardFrame';

export const ManglikSection = () => {
  const manglik = weddingData.events.manglik;
  const { venue } = weddingData;

  return (
    <div id="manglik" className="w-full px-4 pb-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-w-[420px] mx-auto rounded-3xl patrika-royal-card overflow-hidden"
      >
        <RoyalInnerFrame />
        {/* Top Saffron-Gold Accent Strip */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#D4AF37] via-[#E59866] to-[#B68938]" />

        <div className="relative z-20 p-5 sm:p-6 space-y-4">
          {/* Icon + Title */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#FDF3DF] to-[#F7DEBA] border border-[#E5C494] flex items-center justify-center shrink-0 shadow-xs">
              <Sparkles className="w-5 h-5 text-[#9E6B24]" />
            </div>
            <div>
              <p className="font-hindi text-[11px] font-semibold text-[#9E6B24]">
                {manglik.heading}
              </p>
              <h3 className="font-cinzel text-xl font-bold tracking-[0.05em] text-[#2F352E] uppercase leading-tight">
                Manglik Karyakram
              </h3>
            </div>
          </div>

          {/* Top Devotional Invocations from Patrika Page 5/6 */}
          <div className="rounded-2xl bg-gradient-to-b from-[#FAF5EC] to-[#F5ECDD] border border-[#D9C3A3] px-4 py-3 text-center space-y-1 shadow-inner">
            {manglik.invocations.map((line) => (
              <p key={line} className="font-hindi text-xs font-semibold text-[#8E6425]">
                {line}
              </p>
            ))}
          </div>

          {/* Full Date, Barat Swagat (11:00) & Hast Milap (11:30) + Venue Link */}
          <div className="space-y-2">
            <div className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-white/95 border border-[#E3D5C5] text-xs font-hindi font-medium text-[#4B3619] shadow-2xs">
              <Calendar className="w-3.5 h-3.5 text-[#8E6425] shrink-0" />
              <span>{manglik.dateHindi}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="flex flex-col items-center justify-center gap-0.5 px-2.5 py-2 rounded-xl bg-white/95 border border-[#E3D5C5] text-center shadow-2xs">
                <span className="inline-flex items-center gap-1 font-hindi text-[11px] font-semibold text-[#7A5621]">
                  <Clock className="w-3 h-3 text-[#8E6425] shrink-0" />
                  {manglik.baratCeremonyHindi}
                </span>
                <span className="font-hindi text-xs font-medium text-[#4B3619]">
                  {manglik.baratTimeHindi}
                </span>
              </div>
              <div className="flex flex-col items-center justify-center gap-0.5 px-2.5 py-2 rounded-xl bg-white/95 border border-[#E3D5C5] text-center shadow-2xs">
                <span className="inline-flex items-center gap-1 font-hindi text-[11px] font-semibold text-[#7A5621]">
                  <Clock className="w-3 h-3 text-[#8E6425] shrink-0" />
                  {manglik.ceremonyHindi}
                </span>
                <span className="font-hindi text-xs font-medium text-[#4B3619]">
                  {manglik.timeHindi}
                </span>
              </div>
            </div>
            <a
              href={venue.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-white/95 border border-[#E3D5C5] text-xs font-sans font-medium text-[#4B3619] shadow-2xs hover:border-[#B68938] transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#8E6425] shrink-0" />
                {manglik.venueName} {manglik.venueCity}
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-[#8E6425] shrink-0" />
            </a>
          </div>

          {/* ॥ संपर्क ॥ Contacts from Patrika Page 5/6 */}
          <div className="rounded-2xl bg-white/95 border border-[#E3D5C5] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <p className="font-hindi text-xs font-bold text-[#8E6425]">
                {manglik.contactHeading}
              </p>
              <PatrikaDivider className="w-24 h-3 text-[#C59B49]" />
            </div>
            <div className="space-y-2 text-xs font-sans text-[#4B3619]">
              {manglik.contacts.map((contact) => (
                <div key={contact.name} className="flex flex-wrap items-center justify-between gap-1.5 pb-1.5 border-b border-[#F2E9DC] last:border-b-0 last:pb-0">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#5C4018]">
                    <Phone className="w-3 h-3 text-[#8E6425] shrink-0" />
                    {contact.name}
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {contact.phones.map((num) => (
                      <a
                        key={num}
                        href={`tel:${num}`}
                        className="px-2.5 py-0.5 rounded-full bg-[#FAF4E9] border border-[#D8C2A2] text-[11px] font-medium text-[#6B450F] hover:bg-[#F3E6D0] transition-colors"
                      >
                        {num}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
