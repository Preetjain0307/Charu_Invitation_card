/**
 * Single source of truth for Charu & Dishank's Wedding Invitation
 * All texts, dates, attire guidelines, ceremony elements, and confirmation notes.
 */

export const weddingData = {
  couple: {
    bride: {
      firstName: "Charu",
      fullName: "Charu",
      familyTitle: "Daughter of",
      parents: "Mrs. & Mr. Family Name", // Pending confirmation from family
      status: "unconfirmed_family_names"
    },
    groom: {
      firstName: "Dishank",
      fullName: "Dishank",
      familyTitle: "Son of",
      parents: "Mrs. & Mr. Family Name", // Pending confirmation from family
      status: "unconfirmed_family_names"
    },
    hashtag: "#CharuWedsDishank",
    blessing: "॥ श्री गणेशाय नमः ॥",
    subBlessing: "With the divine blessings of Almighty & our beloved elders",
    invitationNote: "cordially invite you to celebrate the joyous wedding celebration of their beloved children"
  },

  // Main countdown target: Wedding Day - 2 February 2027
  targetDate: "2027-02-02T00:00:00",
  displayDates: "1st & 2nd February 2027",

  // 3 Primary Events specified in the invitation
  events: [
    {
      id: "carnival",
      title: "Carnival",
      subtitle: "Sun-drenched festivities, laughter, games & joyous melodies",
      dateFormatted: "Monday, 1 February 2027",
      timeFormatted: "2:00 PM onwards",
      venueName: "Prakash Farm House",
      venueCity: "Takhatgarh, Rajasthan",
      dressCode: {
        men: "Jacket or Short Kurta",
        women: "Co-ords or Indo-Western in pastel colours",
        paletteDescription: "Pastel yellows, mint, soft peach, lilac & blush"
      },
      icon: "Sun",
      colorAccent: "from-amber-600/20 to-orange-500/10",
      borderAccent: "border-amber-500/30",
      tag: "Day Celebration"
    },
    {
      id: "sangeet",
      title: "Sangeet with DJ",
      subtitle: "An enchanting evening of music, dance, glamour & celebration",
      dateFormatted: "Monday, 1 February 2027",
      timeFormatted: "7:00 PM onwards",
      venueName: "Prakash Farm House",
      venueCity: "Takhatgarh, Rajasthan",
      dressCode: {
        men: "Indo-Western",
        women: "Drape or Saree",
        paletteDescription: "Glamorous jewel tones, metallics, royal midnight & shimmering silk"
      },
      icon: "Music",
      colorAccent: "from-purple-900/25 to-pink-900/15",
      borderAccent: "border-purple-400/35",
      tag: "Musical Evening"
    },
    {
      id: "wedding",
      title: "The Wedding Celebration",
      subtitle: "Sacred vows, auspicious rituals & the divine union of two souls",
      dateFormatted: "Tuesday, 2 February 2027",
      // Timing rule: The invitation does not state ceremony timings. Show "Timing to be confirmed" - NEVER invent.
      timeFormatted: "Timing to be confirmed",
      isTimeConfirmed: false,
      venueName: "Prakash Farm House",
      venueCity: "Takhatgarh, Rajasthan",
      dressCode: {
        men: "Royal Traditional / Sherwani / Kurta",
        women: "Traditional Lehengas / Sarees in Royal Colours",
        paletteDescription: "Auspicious red, gold, emerald, ivory & royal hues"
      },
      icon: "HeartHandshake",
      colorAccent: "from-rose-950/30 to-amber-900/20",
      borderAccent: "border-gold-antique",
      tag: "Subh Vivah",
      ceremonies: [
        {
          name: "Baraat Swagat",
          description: "Grand royal welcome of the groom and his procession with traditional dhol & hospitality",
          time: "Timing to be confirmed"
        },
        {
          name: "Hast Milap",
          description: "The sacred union of hands, panigrahana, and holy pheras around the eternal fire",
          time: "Timing to be confirmed"
        },
        {
          name: "Ashirwad Samaroh",
          description: "Blessings from elders, warm family felicitations, dinner & heartfelt memories",
          time: "Timing to be confirmed"
        }
      ]
    }
  ],

  // Venue information
  venue: {
    name: "Prakash Farm House",
    city: "Takhatgarh",
    district: "Pali District",
    state: "Rajasthan, India",
    addressPlaceholder: "Prakash Farm House, Takhatgarh, Rajasthan",
    // Marked as placeholder until family provides exact Google Maps link
    mapUrl: "https://maps.google.com/?q=Takhatgarh+Rajasthan+India",
    isLocationConfirmed: false,
    confirmationNote: "Exact Google Maps pin and driving directions will be updated once confirmed by the host family."
  },

  // RSVP details
  rsvp: {
    status: "placeholder",
    isDestinationConfirmed: false,
    placeholderNote: "RSVP contact numbers and WhatsApp confirmation destinations will be updated upon family confirmation.",
    suggestedDeadlines: "Kindly confirm your gracious presence by 15 January 2027",
    contacts: [
      {
        role: "Family Host Coordination",
        name: "Host Family Coordinator",
        phone: "+91 98XXX XXXXX (To be updated)"
      }
    ]
  },

  // Items explicitly requiring host confirmation as per project guidelines
  pendingConfirmations: [
    {
      id: "wedding_timings",
      label: "Wedding Ceremony Timings",
      status: "Pending confirmation from family",
      detail: "Timings for Baraat Swagat, Hast Milap, and Ashirwad Samaroh are currently marked as 'Timing to be confirmed'."
    },
    {
      id: "exact_map_pin",
      label: "Exact Venue Location Pin",
      status: "Pending confirmation from family",
      detail: "Currently pointing to general Takhatgarh, Rajasthan. Exact Prakash Farm House coordinates to be linked."
    },
    {
      id: "family_names",
      label: "Parents & Grandparents Full Names & Spellings",
      status: "Pending confirmation from family",
      detail: "Formal invitation lines and elder blessings awaiting finalized family directory."
    },
    {
      id: "rsvp_destination",
      label: "RSVP Submission Channel",
      status: "Pending confirmation from family",
      detail: "Awaiting family's preferred WhatsApp numbers, Google Sheet, or email address for guest confirmations."
    }
  ]
};
