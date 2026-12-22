import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Users, HeartHandshake, Sparkles, Heart, Smile, ChevronRight } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { PatrikaDivider, FloralCorner, RoyalInnerFrame } from './PatrikaCardFrame';

export const FamilySection = () => {
  const { familyPatrika } = weddingData;

  const tabs = [
    {
      id: 'divyaAshish',
      label: 'Divya Ashish',
      hindi: 'दिव्य आशिष',
      title: 'DIVYA ASHISH',
      icon: Sun,
      accent: 'from-[#D4AF37] via-[#E5B8B0] to-[#B68938]',
      layout: 'rows',
      items: familyPatrika.divyaAshish.members,
    },
    {
      id: 'darshanabhilashi',
      label: 'Darshanabhilashi',
      hindi: 'दर्शनाभिलाषी',
      title: 'DARSHANABHILASHI',
      icon: Users,
      accent: 'from-[#C97A84] via-[#D4AF37] to-[#9E2A3B]',
      layout: 'chips',
      items: familyPatrika.darshanabhilashi.text.split(', ').map((s) => s.trim()),
    },
    {
      id: 'visheshPrarthi',
      label: 'Vishesh Prarthi',
      hindi: 'विशेष प्रार्थी',
      title: 'VISHESH PRARTHI',
      icon: HeartHandshake,
      accent: 'from-[#B68938] via-[#E8B4B8] to-[#8E6425]',
      layout: 'chips',
      items: familyPatrika.visheshPrarthi.text.split(', ').map((s) => s.trim()),
    },
    {
      id: 'snehashish',
      label: 'Snehashish',
      hindi: 'स्नेहाशीष',
      title: 'SNEHASHISH',
      icon: Heart,
      accent: 'from-[#D96B78] via-[#F4B6BB] to-[#9E2A3B]',
      layout: 'rows',
      items: familyPatrika.snehashish.members,
    },
    {
      id: 'aagrahAamantran',
      label: 'Aagrah Yukt Aamantran',
      hindi: 'आग्रह युक्त आमंत्रण',
      title: 'AAGRAH YUKT AAMANTRAN',
      icon: Sparkles,
      accent: 'from-[#D4AF37] via-[#C6D5BF] to-[#8E6425]',
      layout: 'chips',
      items: familyPatrika.aagrahAamantran.text.split(', ').map((s) => s.trim()),
    },
    {
      id: 'swagat',
      label: 'Swagat',
      hindi: 'हम भी करेंगे आपका स्वागत',
      title: 'SWAGAT',
      icon: Smile,
      accent: 'from-[#E6B8AF] via-[#D4AF37] to-[#C97A84]',
      layout: 'chips',
      items: familyPatrika.swagat.text.split(', ').map((s) => s.trim()),
    },
  ];

  const [activeTabId, setActiveTabId] = useState('divyaAshish');
  const activeIdx = tabs.findIndex((t) => t.id === activeTabId);
  const activeTab = tabs[activeIdx] || tabs[0];
  const ActiveIcon = activeTab.icon;

  const handleNextTab = () => {
    const nextIdx = (activeIdx + 1) % tabs.length;
    setActiveTabId(tabs[nextIdx].id);
  };

  return (
    <section id="family" className="w-full px-4 pb-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="text-center pt-6 pb-4"
      >
        <p className="font-hindi text-xs font-semibold text-[#7A5621]">
          <span className="tracking-normal">परिवार एवं आशीर्वाद</span>
          <span className="mx-1.5">·</span>
          <span className="font-cinzel text-[11px] tracking-[0.22em] uppercase">WITH WARMTH</span>
        </p>
        <h2 className="font-script text-[48px] sm:text-[52px] patrika-gold-gradient leading-tight mt-0.5 py-1 px-2">
          Family Directory
        </h2>
        <PatrikaDivider className="w-44 h-4 mx-auto text-[#A67C37] mt-0.5" />
      </motion.div>

      {/* Ornate Interactive Patrika Directory Card */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-w-[420px] mx-auto rounded-3xl patrika-royal-card overflow-hidden"
      >
        <RoyalInnerFrame />
        {/* Dynamic Top Gradient Accent */}
        <div className={`h-1.5 w-full bg-gradient-to-r ${activeTab.accent} transition-all duration-500`} />

        {/* Subtle Floral Corner Sprigs */}
        <FloralCorner className="absolute -bottom-4 -left-4 w-20 h-20 opacity-45 pointer-events-none -scale-y-100" />
        <FloralCorner className="absolute -bottom-4 -right-4 w-20 h-20 opacity-45 pointer-events-none -scale-x-100 -scale-y-100" />

        {/* Sliding Pill Tabs */}
        <div className="relative z-10 p-3.5 border-b border-[#B68938]/25 flex flex-wrap justify-center gap-1.5 bg-[#FFFDF8]/75 backdrop-blur-sm">
          {tabs.map((tab) => {
            const isActive = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTabId(tab.id)}
                className={`relative px-3 py-1.5 rounded-full font-sans text-[11px] font-semibold transition-colors ${
                  isActive ? 'text-[#FFFDF8]' : 'text-[#5C4018] hover:text-[#8E6425]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="familyTabActive"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#7A4F12] to-[#9E6B24] shadow-sm"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Content */}
        <div className="relative z-10 p-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
              className="text-center space-y-3.5"
            >
              {/* Emblem & Heading */}
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-b from-[#FFFDF9] to-[#F5E5C9] border border-[#B68938]/55 flex items-center justify-center shadow-xs mb-2">
                  <ActiveIcon className="w-5 h-5 text-[#8E6425]" />
                </div>
                <p className="font-hindi text-sm font-bold text-[#8E6425]">
                  {activeTab.hindi}
                </p>
                <h3 className="font-cinzel text-base font-bold tracking-[0.14em] text-[#4B3619] mt-0.5">
                  {activeTab.title}
                </h3>
                <PatrikaDivider className="w-28 h-3 mx-auto text-[#B68938] mt-1" />
              </div>

              {/* Stylized Name List or Pill Chips */}
              {activeTab.layout === 'rows' ? (
                <div className="rounded-2xl bg-white/90 border border-[#B68938]/35 px-4 py-2.5 shadow-inner space-y-1.5">
                  {activeTab.items.map((item, idx) => (
                    <motion.div
                      key={`${item}-${idx}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.04 }}
                      className="py-1.5 border-b border-[#EFE4D6] last:border-b-0 font-hindi text-sm font-medium text-[#4B3619] flex items-center justify-center gap-2"
                    >
                      <span className="text-[10px] text-[#B68938]">✦</span>
                      <span>{item}</span>
                      <span className="text-[10px] text-[#B68938]">✦</span>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl bg-white/90 border border-[#B68938]/35 p-3.5 shadow-inner flex flex-wrap justify-center gap-2">
                  {activeTab.items.map((item, idx) => (
                    <motion.span
                      key={`${item}-${idx}`}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.025 }}
                      className="inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-b from-[#FFFDF9] to-[#FAF1E3] border border-[#B68938]/45 font-hindi text-xs font-medium text-[#4B3619] shadow-2xs"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              )}

              {/* Subtle Next Group Action */}
              <div className="pt-1 flex justify-end">
                <button
                  type="button"
                  onClick={handleNextTab}
                  className="inline-flex items-center gap-1 text-[10px] font-cinzel font-semibold tracking-wider uppercase text-[#8E6425] hover:text-[#5C4018]"
                >
                  Next: {tabs[(activeIdx + 1) % tabs.length].label}
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
};
