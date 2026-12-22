import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Share2, Check, MessageCircle } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { mediaConfig } from '../data/mediaConfig';
import { PatrikaDivider, RoyalInnerFrame, FloralCorner } from './PatrikaCardFrame';
import { copyTextToClipboard } from '../utils/clipboard';

export const FinalMessageSection = () => {
  const [copied, setCopied] = useState(false);
  const { finalMessage, venue, couple, displayDates } = weddingData;

  const shareText = `You are warmly invited to the wedding of ${couple.bride.firstName} & ${couple.groom.firstName} on ${displayDates} at ${venue.fullAddress}.`;
  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `${shareText} ${shareUrl}`
  )}`;

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Charu & Dishank Ji — Wedding Patrika',
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to clipboard
      }
    }

    const ok = await copyTextToClipboard(`${shareText} ${shareUrl}`);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <footer id="farewell" className="w-full px-4 pb-12 pt-4">
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-w-[420px] mx-auto rounded-3xl patrika-royal-card px-6 py-9 text-center overflow-hidden"
      >
        <RoyalInnerFrame />
        <FloralCorner className="absolute -top-4 -left-4 w-20 h-20 opacity-45 pointer-events-none" />
        <FloralCorner className="absolute -top-4 -right-4 w-20 h-20 opacity-45 pointer-events-none -scale-x-100" />
        <FloralCorner className="absolute -bottom-4 -left-4 w-20 h-20 opacity-45 pointer-events-none -scale-y-100" />
        <FloralCorner className="absolute -bottom-4 -right-4 w-20 h-20 opacity-45 pointer-events-none -scale-x-100 -scale-y-100" />

        <div className="relative z-20">
          <div className="w-24 h-24 mx-auto mb-3 rounded-full bg-white/80 p-1.5 border border-[#C59B49]/40 shadow-[0_6px_20px_rgba(142,100,37,0.12)]">
            <img
              src={mediaConfig.shubhVivah.cdFloralLogo}
              alt="Charu & Dishank Ji Floral Crest"
              className="w-full h-full object-contain drop-shadow-sm"
            />
          </div>

          <h2 className="font-script text-[40px] patrika-gold-gradient leading-tight py-1 px-2">
            {finalMessage.headline}
          </h2>
          <PatrikaDivider className="w-40 h-3.5 mx-auto text-[#A67C37] my-2" />

          <p className="font-serif italic text-base text-[#5C4018] leading-relaxed max-w-[320px] mx-auto">
            “{finalMessage.quote}”
          </p>

          <p className="font-script text-4xl text-[#7A4F12] mt-4">
            {finalMessage.signature}
          </p>
          <p className="font-cinzel text-[10px] tracking-[0.24em] uppercase text-[#8E6425] mt-1">
            {couple.hashtag} • {displayDates}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-2.5">
            <a
              href={whatsappShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#24594D] hover:bg-[#1B463C] text-white text-xs font-sans font-medium shadow-sm transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp Share
            </a>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full border border-[#B68938]/70 text-[#6E4D1B] bg-white hover:bg-[#FAF5EC] text-xs font-sans font-medium shadow-2xs transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#24594D]" /> : <Share2 className="w-3.5 h-3.5 text-[#8E6425]" />}
              {copied ? 'Link Copied' : 'Share Link'}
            </button>
          </div>
        </div>
      </motion.div>
    </footer>
  );
};
