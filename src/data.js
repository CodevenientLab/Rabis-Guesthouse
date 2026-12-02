export const WHATSAPP_NUMBER = '27605280978';
export const DISPLAY_PHONE = '060 528 0978';

export const SUITES = {
  "garden": {
    "id": "garden",
    "name": "Garden View Double Room",
    "property": "Rabi’s Guest House",
    "suburb": "Libertas",
    "address": "31 Baden Powell Ave, Libertas, Mahikeng, 2745",
    "badge": "Libertas • ~30 m²",
    "shortDesc": "31 Baden Powell Ave • ~30 m² • Garden Access, DStv/Netflix/Showmax",
    "cardDesc": "Spacious ~30 m² ground-level room opening toward our landscaped garden. Equipped with climate control, en-suite bathroom, and full entertainment streaming.",
    "tags": [
      "Air Conditioning",
      "DStv • Netflix • Showmax",
      "Bar Fridge & Kettle",
      "En-Suite Shower/Bath"
    ],
    "image": "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=80",
    "fallback": "https://placehold.co/800x550/E2DDD2/18221E?text=Double+Room+Garden+View",
    "directRate": 850,
    "otaRate": 945,
    "category": "libertas",
    "accentBtn": "bg-[#18221E] hover:bg-[#24322C] text-[#FAF8F5]"
  },
  "executive": {
    "id": "executive",
    "name": "Executive Large Double",
    "property": "Rabi’s Guest House",
    "suburb": "Libertas",
    "address": "31 Baden Powell Ave, Libertas, Mahikeng, 2745",
    "badge": "Libertas • Extended Floorplan",
    "shortDesc": "31 Baden Powell Ave • Extended Floorplan • Dedicated Seating & Refreshment Prep",
    "cardDesc": "Generous floorplan tailored for multi-night corporate guests or couples seeking extra seating space, a dedicated refreshment station, and serene courtyard privacy.",
    "tags": [
      "9.9-Rated Wi-Fi",
      "Full Streaming Suite",
      "Tea/Coffee & Kitchenware",
      "Gated Parking"
    ],
    "image": "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
    "fallback": "https://placehold.co/800x550/E2DDD2/18221E?text=Large+Double+Room",
    "directRate": 950,
    "otaRate": 1055,
    "category": "libertas",
    "accentBtn": "bg-[#18221E] hover:bg-[#24322C] text-[#FAF8F5]"
  },
  "studio": {
    "id": "studio",
    "name": "Modern Studio Apartment",
    "property": "Rabi’s Studio Apartments",
    "suburb": "Golf View",
    "address": "860 North St, Golf View, Mahikeng, 2745",
    "badge": "Golf View • Studio Layout",
    "shortDesc": "860 North St • Open-Plan Studio, Ambient LED Lighting, Self-Catering Kitchenette",
    "cardDesc": "Contemporary studio apartment at 860 North St featuring architectural LED mood lighting, self-catering kitchenette essentials, and 3-minute access to Mafikeng Mall.",
    "tags": [
      "Ambient LED Finishes",
      "Self-Catering Prep",
      "DStv • Netflix • Showmax",
      "Air Conditioning"
    ],
    "image": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
    "fallback": "https://placehold.co/800x550/E2DDD2/18221E?text=Modern+Studio+Apartment",
    "directRate": 1000,
    "otaRate": 1110,
    "category": "golfview",
    "accentBtn": "bg-[#A67C46] hover:bg-[#8F6836] text-white"
  }
};

export const STAY_PRESETS = [
  {
    "key": "business",
    "title": "1-Night Business Stopover",
    "subtitle": "1 Night • 10% Direct Rate",
    "nights": 1,
    "guests": "1 Guest"
  },
  {
    "key": "weekend",
    "title": "Weekend Escape",
    "subtitle": "2 Nights • Flex Check-Out",
    "nights": 2,
    "guests": "2 Guests"
  },
  {
    "key": "extended",
    "title": "Extended Work Stay",
    "subtitle": "5 Nights • VIP Welcome Pack",
    "nights": 5,
    "guests": "1 Guest"
  }
];

export const PREFERENCE_OPTIONS = [
  "Late Arrival (After 18:00)",
  "Need Undercover/Driveway Bay",
  "Twin/Extra Pillows",
  "VAT Invoice Needed"
];

export const PROPERTIES = [
  {
    id: 'libertas',
    name: 'Rabi’s Guest House',
    suburb: 'Libertas',
    address: '31 Baden Powell Ave, Libertas, Mahikeng, 2745',
    blurb: 'Garden-facing rooms and extended doubles with gated parking, suited to business travellers and couples.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'golfview',
    name: 'Rabi’s Studio Apartments',
    suburb: 'Golf View',
    address: '860 North St, Golf View, Mahikeng, 2745',
    blurb: 'Open-plan studio with a self-catering kitchenette, a short drive from Mafikeng Mall.',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=80'
  }
];

export const WHY = [
  { key: 'wifi', title: 'Work-ready rooms', text: 'High-speed Wi-Fi, a refreshment station and space to work in every room.' },
  { key: 'stream', title: 'Streaming included', text: 'DStv, Netflix and Showmax for the evenings.' },
  { key: 'park', title: 'Secure parking', text: 'Gated parking at the guest house, with a driveway bay on request.' },
  { key: 'direct', title: 'Direct booking saving', text: 'About 10% below the rate listed on booking platforms, with no agent in between.' }
];

export const POLICIES = {
  privacy: {
    title: 'Privacy Notice',
    body: [
      'This website does not store the details you type into the stay planner. Your name, dates and notes are placed into a WhatsApp message that you choose to send, or into text you choose to copy.',
      'Once you send a WhatsApp message, it is handled by WhatsApp and by Rabi’s Guest House under the WhatsApp terms and POPIA. We use your details only to respond to your enquiry and confirm a reservation.',
      'To ask what we hold about you, or to have it corrected or deleted, message us on WhatsApp.',
      'Final wording of this notice should be reviewed by a qualified legal adviser before launch.'
    ]
  },
  terms: {
    title: 'Booking Terms',
    body: [
      'The stay planner produces an enquiry, not a confirmed booking. A reservation is confirmed only when the hosts reply and agree dates, room and rate with you.',
      'Estimates shown are per room, per night, and may change with the dates requested. Confirm the final rate before you pay.',
      'Check-in is from 14:00 to 22:00 and check-out is between 05:00 and 10:00 unless agreed otherwise.',
      'Full booking terms are to be supplied by the business and reviewed before launch.'
    ]
  },
  cancellation: {
    title: 'Cancellation Policy',
    body: [
      'The cancellation policy has not yet been supplied by the business.',
      'Until it is published, please confirm cancellation and change terms with the hosts on WhatsApp before you reserve.'
    ]
  }
};
