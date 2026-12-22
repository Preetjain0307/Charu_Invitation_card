import React, { useState } from 'react';
import { Share2, MessageCircle, Copy, Check, Heart, Sparkles } from 'lucide-react';
import { RoyalOrnament } from './Ornaments';

export const ClosingShare = ({ couple, venue, displayDates }) => {
  const [copied, setCopied] = useState(false);

  const shareText = `You are cordially invited to celebrate the wedding of Charu & Dishank Ji on ${displayDates} at ${venue.name}, ${venue.city}!`;

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Charu & Dishank Ji — Wedding Invitation',
          text: shareText,
          url: window.location.href
        });
      } catch (err) {
        // Fallback to clipboard
        copyToClipboard();
      }
    } else {
      copyToClipboard();
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(`${shareText}\n${window.location.href}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const openWhatsApp = () => {
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(`${shareText}\n${window.location.href}`)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <footer className="pt-12 pb-16 px-4 text-center bg-royal-deepMaroon text-ivory relative overflow-hidden">
      
      {/* Background Ornamentation */}
      <div className="absolute inset-0 bg-jaali-pattern opacity-10 pointer-events-none" />

      <div className="max-w-xl mx-auto relative z-10">
        
        <div className="w-12 h-12 mx-auto rounded-full bg-gold-metallic/20 border border-gold-antique/50 flex items-center justify-center mb-4">
          <Heart className="w-6 h-6 text-gold-metallic fill-gold-metallic/30" />
        </div>

        <h3 className="font-serif text-3xl sm:text-4xl text-ivory font-normal mb-2">
          Warm Regards & Best Compliments
        </h3>
        
        <p className="text-xs text-gold-antique/90 font-cinzel tracking-wider uppercase mb-3">
          From the Family of Charu & Dishank Ji
        </p>

        <p className="text-xs text-ivory/70 max-w-sm mx-auto leading-relaxed mb-6 font-sans">
          Your loving presence and heartfelt blessings are the most cherished gifts as we embark on this sacred lifetime journey together.
        </p>

        <div className="flex justify-center mb-8">
          <RoyalOrnament className="w-36 h-6 text-gold-antique" />
        </div>

        {/* Share Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-sm mx-auto">
          <button
            onClick={openWhatsApp}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-sans text-xs font-semibold tracking-wide transition-colors shadow-md"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Share on WhatsApp</span>
          </button>

          <button
            onClick={handleShare}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-gold-antique/40 text-gold-light font-sans text-xs font-medium tracking-wide transition-all"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Link Copied!</span>
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4" />
                <span>Share Invitation</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-12 pt-6 border-t border-gold-antique/20 text-[11px] text-gold-antique/50 font-cinzel tracking-widest uppercase">
          {couple.hashtag} • Takhatgarh, Rajasthan
        </div>

      </div>
    </footer>
  );
};
