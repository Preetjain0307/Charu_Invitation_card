import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  ExternalLink,
  Copy,
  Check,
  PhoneCall,
} from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { mediaConfig } from '../data/mediaConfig';
import { PatrikaDivider, RoyalInnerFrame } from './PatrikaCardFrame';
import { copyTextToClipboard } from '../utils/clipboard';

export const VenueCardSection = () => {
  const { venue, events } = weddingData;
  const contacts = events.manglik.contacts;

  const [copied, setCopied] = useState(false);

  const googleMapsUrl =
    'https://www.google.com/maps/search/?api=1&query=Prakash+Farm+House+Takhatgarh+Rajasthan';

  const handleCopyAddress = async () => {
    const ok = await copyTextToClipboard(`${venue.fullAddress}, Rajasthan, India`);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section id="venue" className="w-full px-4 pb-8">
      {/* Header: WEDDING VENUE & Where We Celebrate */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="text-center pt-6 pb-4"
      >
        <p className="font-cinzel text-[11px] font-semibold tracking-[0.26em] uppercase text-[#7A5621]">
          Wedding Venue
        </p>
        <h2 className="font-script text-[48px] sm:text-[52px] patrika-gold-gradient leading-tight mt-0.5 py-1 px-2">
          Where We Celebrate
        </h2>
        <PatrikaDivider className="w-44 h-4 mx-auto text-[#A67C37] mt-0.5" />
      </motion.div>

      {/* Editorial Venue Card */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-w-[420px] mx-auto rounded-3xl patrika-royal-card overflow-hidden"
      >
        <RoyalInnerFrame />
        {/* Top Venue Image with Overlay Title */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EBD9C1] group">
          <img
            src={mediaConfig.venue.photo}
            alt="Prakash Farm House, Takhatgarh"
            className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#24140B]/88 via-[#24140B]/28 to-transparent" />

          <div className="absolute inset-0 z-20 flex flex-col justify-end px-5 pb-4 text-left space-y-1.5">
            <span className="self-start inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFDF8]/92 text-[#5C4018] font-cinzel text-[9.5px] font-bold tracking-[0.16em] uppercase shadow-xs">
              <MapPin className="w-3 h-3 text-[#8E6425]" />
              Takhatgarh · Rajasthan
            </span>
            <h3 className="font-cinzel text-xl sm:text-2xl font-bold tracking-[0.06em] text-[#FFF9EE] uppercase drop-shadow">
              {venue.name}
            </h3>
          </div>
        </div>

        <div className="relative z-20 p-5 sm:p-6 space-y-4">
          {/* Address */}
          <p className="font-serif text-base text-[#4B3619] text-center leading-relaxed">
            {venue.fullAddress}, Rajasthan, India
          </p>

          {/* Primary Open in Google Maps Button + Copy Address */}
          <div className="space-y-2.5">
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#3A4A38] hover:bg-[#2E3C2D] text-[#FFFDF8] font-cinzel text-xs font-semibold tracking-[0.16em] uppercase shadow-sm transition-colors"
            >
              <MapPin className="w-4 h-4" />
              Open in Google Maps
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={handleCopyAddress}
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-white border border-[#D8C5B0] text-xs font-sans font-medium text-[#4B3619] hover:bg-[#FAF5EC] transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#3A4A38]" /> : <Copy className="w-3.5 h-3.5 text-[#8E6425]" />}
              {copied ? 'Address Copied' : 'Copy Address'}
            </button>
          </div>

          {/* Fancy Royal Patrika Quick Call Box */}
          <div className="relative rounded-2xl bg-gradient-to-b from-[#FFFDF9] via-[#FAF2E4] to-[#F6E8D4] border border-[#B68938]/55 p-4 text-center shadow-[0_10px_26px_rgba(142,100,37,0.12)]">
            <div className="absolute inset-1.5 rounded-xl border border-[#C59B49]/30 pointer-events-none" />
            <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-[#B68938]" />

            <div className="relative z-10 space-y-3">
              <div>
                <p className="font-cinzel text-[10px] font-bold tracking-[0.24em] text-[#7A4F12] uppercase">
                  ✦ Quick Call · Family Hosts ✦
                </p>
                <PatrikaDivider className="w-32 h-3 mx-auto text-[#B68938] mt-1" />
              </div>

              <div className="space-y-2.5">
                {contacts.map((contact) => (
                  <div
                    key={contact.name}
                    className="rounded-xl bg-white/90 border border-[#D8C5B0]/80 px-3.5 py-2.5 flex flex-col items-center gap-2 shadow-2xs"
                  >
                    <p className="font-serif text-base font-bold text-[#5C4018]">
                      {contact.name}
                    </p>
                    <div className="flex flex-wrap justify-center gap-2">
                      {contact.phones.map((num) => (
                        <a
                          key={num}
                          href={`tel:${num}`}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#8E2A3B] to-[#B04153] hover:opacity-95 text-[#FFFDF8] text-xs font-sans font-medium shadow-xs transition-opacity"
                        >
                          <PhoneCall className="w-3 h-3" />
                          <span>{num}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
