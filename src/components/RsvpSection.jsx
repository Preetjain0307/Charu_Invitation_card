import React, { useState } from 'react';
import { Send, CheckCircle2, User, Phone, Users, MessageSquare, AlertCircle } from 'lucide-react';
import { RoyalOrnament } from './Ornaments';

export const RsvpSection = ({ rsvp }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    guests: '2',
    attendingEvents: 'all',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-12 px-4 max-w-xl mx-auto">
      <div className="text-center mb-8">
        <span className="text-[11px] uppercase tracking-[0.25em] text-gold-deep font-cinzel font-semibold">
          Your Gracious Presence
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl text-royal-maroon mt-1">
          RSVP & Celebrations
        </h2>
        <div className="flex justify-center mt-2">
          <RoyalOrnament className="w-28 h-5 text-gold-antique" />
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gold-antique/35 p-6 sm:p-8 shadow-card-elevated">
        
        {/* Placeholder confirmation notice */}
        <div className="p-3.5 rounded-2xl bg-amber-50/90 border border-amber-200 mb-6 flex items-start gap-2.5 text-left">
          <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <div className="text-xs text-amber-900 leading-relaxed">
            <span className="font-semibold block mb-0.5">RSVP Channel Notice:</span>
            {rsvp.placeholderNote} Submissions recorded below are preserved in the current browser preview.
          </div>
        </div>

        {submitted ? (
          <div className="text-center py-8">
            <div className="w-14 h-14 mx-auto rounded-full bg-emerald-50 border border-emerald-300 flex items-center justify-center mb-3">
              <CheckCircle2 className="w-7 h-7 text-emerald-600" />
            </div>
            <h3 className="font-serif text-2xl text-royal-maroon font-medium mb-1">
              Thank You!
            </h3>
            <p className="text-xs text-neutral-600 max-w-xs mx-auto">
              Your response has been recorded. Once the family confirms their direct coordinator desk, your confirmation will be seamlessly routed.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-4 text-xs font-cinzel text-gold-deep hover:underline"
            >
              Submit another response
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1">
                Your Full Name *
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Anand & Family"
                  className="w-full px-3.5 py-2.5 pl-10 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:border-gold-antique focus:ring-1 focus:ring-gold-antique"
                />
                <User className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1">
                Contact Phone / WhatsApp *
              </label>
              <div className="relative">
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full px-3.5 py-2.5 pl-10 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:border-gold-antique focus:ring-1 focus:ring-gold-antique"
                />
                <Phone className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  Total Guests
                </label>
                <select
                  value={formData.guests}
                  onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:border-gold-antique focus:ring-1 focus:ring-gold-antique bg-white"
                >
                  <option value="1">1 Person</option>
                  <option value="2">2 Persons</option>
                  <option value="3">3 Persons</option>
                  <option value="4">4 Persons</option>
                  <option value="5+">5+ (Family)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  Attending
                </label>
                <select
                  value={formData.attendingEvents}
                  onChange={(e) => setFormData({ ...formData, attendingEvents: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:border-gold-antique focus:ring-1 focus:ring-gold-antique bg-white"
                >
                  <option value="all">All Celebrations (1-2 Feb)</option>
                  <option value="carnival">Carnival only</option>
                  <option value="sangeet">Sangeet only</option>
                  <option value="wedding">Wedding day only</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1">
                Warm Blessings or Note for Charu & Dishank
              </label>
              <textarea
                rows={2}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Share your love and good wishes..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:border-gold-antique focus:ring-1 focus:ring-gold-antique resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-2 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-gold-metallic via-gold-antique to-gold-deep text-royal-deepMaroon font-sans font-semibold text-xs tracking-wider uppercase shadow-gold-soft hover:shadow-gold-glow active:scale-[0.98] transition-all"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Confirm Your Presence (RSVP)</span>
            </button>
          </form>
        )}

      </div>
    </section>
  );
};
