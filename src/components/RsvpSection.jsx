import React, { useState } from 'react';
import { Send, CheckCircle2, User, Phone, Users, MessageSquare } from 'lucide-react';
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
    <section className="py-8 px-4 max-w-md mx-auto">
      <div className="text-center mb-6">
        <span className="text-[10px] uppercase tracking-[0.3em] text-gold-deep font-cinzel font-bold">
          Your Gracious Presence
        </span>
        <h2 className="font-serif text-3xl text-royal-maroon mt-0.5">
          Confirm Your RSVP
        </h2>
        <div className="flex justify-center mt-1.5">
          <RoyalOrnament className="w-24 h-4 text-gold-antique" />
        </div>
      </div>

      <div className="bg-white rounded-3xl border-2 border-gold-antique/40 p-6 shadow-card-elevated">
        
        {submitted ? (
          <div className="text-center py-6">
            <div className="w-14 h-14 mx-auto rounded-full bg-emerald-50 border border-emerald-300 flex items-center justify-center mb-3">
              <CheckCircle2 className="w-7 h-7 text-emerald-600" />
            </div>
            <h3 className="font-serif text-2xl text-royal-maroon font-bold mb-1">
              Thank You!
            </h3>
            <p className="text-xs text-neutral-600 max-w-xs mx-auto">
              Your confirmation has been received. We look forward to celebrating together with you!
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-4 text-xs font-cinzel font-bold text-gold-deep hover:underline"
            >
              Submit another response
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1">
                Your Name / Family Name *
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Ramesh Shah & Family"
                  className="w-full px-3.5 py-2.5 pl-10 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:border-gold-antique focus:ring-1 focus:ring-gold-antique"
                />
                <User className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1">
                WhatsApp / Phone Number *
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
                  <option value="all">All Events (1-2 Feb)</option>
                  <option value="carnival">Carnival</option>
                  <option value="sangeet">Sangeet</option>
                  <option value="wedding">Wedding Day</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1">
                Blessings / Message (Optional)
              </label>
              <textarea
                rows={2}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Send warm wishes to the couple..."
                className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 text-xs focus:outline-none focus:border-gold-antique focus:ring-1 focus:ring-gold-antique resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-2 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-gold-metallic via-gold-antique to-gold-deep text-royal-deepMaroon font-sans font-bold text-xs tracking-wider uppercase shadow-gold-soft hover:shadow-gold-glow active:scale-[0.98] transition-all"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Confirm RSVP</span>
            </button>
          </form>
        )}

      </div>
    </section>
  );
};
