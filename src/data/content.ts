// Verified brand data for Metro The Salon.
// Sourced from the brand brief and the existing site
// (https://mediumblue-hummingbird-341545.hostingersite.com/). No invented
// statistics, awards, prices or reviews are included — only confirmed facts.

export const brand = {
  name: 'Metro The Salon',
  legalOwner: 'Pranav Gondaliya',
  since: 1960,
  tagline: 'Where Classic Artistry Meets Modern Luxury',
  campaignLine: 'An Icon Since 1960. Reimagined for Today.',
  address: {
    line1: 'Metro House, 32, Pushpkunj Road',
    line2: 'Opposite Idgah Masjid, Prankunj Society',
    line3: 'Kankaria, Maninagar, Ahmedabad, Gujarat 380028, India',
    mapsQuery: 'Metro House, 32 Pushpkunj Road, Kankaria, Maninagar, Ahmedabad, Gujarat 380028',
  },
  phone: '+91 99740 41007',
  phoneHref: 'tel:+919974041007',
  reception: '079 2546 8146',
  receptionHref: 'tel:+917925468146',
  email: 'info@metrothesalon.net',
  hours: [
    { days: 'Monday — Saturday', time: '9:00 AM – 8:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],
  social: {
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
  },
  whatsappHref:
    'https://wa.me/919974041007?text=Hello%20Metro%20The%20Salon%2C%20I%20would%20like%20to%20book%20an%20appointment.',
};

export type ServiceCategory = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  highlights: string[];
};

export const services: ServiceCategory[] = [
  {
    slug: 'hair-styling-haircuts',
    title: 'Hair Styling & Haircuts',
    shortTitle: 'Hair Styling',
    description:
      'Precision cutting and editorial styling, shaped to your face and your life — from timeless shapes to runway-current silhouettes.',
    highlights: ['Precision haircuts', 'Editorial styling', 'Blow-dry & finishing'],
  },
  {
    slug: 'hair-colour-treatments',
    title: 'Hair Colour & Treatments',
    shortTitle: 'Colour & Treatments',
    description:
      'Customised colour artistry and nourishing treatments, balancing bold transformation with the long-term health of your hair.',
    highlights: ['Bespoke colour', 'Global & balayage techniques', 'Restorative treatments'],
  },
  {
    slug: 'professional-hair-care',
    title: 'Professional Hair Care',
    shortTitle: 'Hair Care',
    description:
      'Ongoing care built on premium international haircare lines, designed to keep every style looking as good at home as it does in the chair.',
    highlights: ['Scalp & strand therapy', 'Premium product rituals', 'Personalised regimens'],
  },
  {
    slug: 'skin-care-facials',
    title: 'Skin Care & Facials',
    shortTitle: 'Skin Care',
    description:
      'Rejuvenating facials and advanced skin treatments that cleanse, hydrate and restore a natural, lasting glow.',
    highlights: ['Rejuvenating facials', 'Advanced skin treatments', 'Hydration therapy'],
  },
  {
    slug: 'nail-care',
    title: 'Nail Care',
    shortTitle: 'Nail Care',
    description:
      'Meticulous nail artistry — from everyday polish to the fine detail work our clients request for their most important occasions.',
    highlights: ['Nail artistry', 'Precision shaping', 'Occasion-ready finishes'],
  },
  {
    slug: 'manicure-pedicure',
    title: 'Manicure & Pedicure',
    shortTitle: 'Manicure & Pedicure',
    description:
      'Expert manicures and pedicures using premium products and technique, for hands and feet that feel as good as they look.',
    highlights: ['Classic & spa manicure', 'Classic & spa pedicure', 'Premium product care'],
  },
  {
    slug: 'beauty-grooming',
    title: 'Beauty & Grooming',
    shortTitle: 'Beauty & Grooming',
    description:
      'Complete grooming and beauty services for every occasion, delivered with the same personalised attention Metro has offered since 1960.',
    highlights: ['Occasion styling', 'Grooming rituals', 'Personalised consultation'],
  },
];

export const partners: string[] = [
  'Wella Professionals',
  'Schwarzkopf',
  'System Professional',
  'Moroccanoil',
  'GK Hair Professional',
  'Biotop Professional',
  'Lotus Professional',
  'Rica Made In Italy',
  'Esla Italy',
  'Bluesky',
  'Amazon Series',
  'Anitas Aromatics',
  'Be Care Love Spa',
  'Beauty Garage Professional',
  'De FABULOUS',
  'Professional 3 Plush',
];

export type Review = {
  name: string;
  rating: number;
  text?: string;
  source: 'Google';
};

// Only reviews with verifiable text from the existing site are shown in full;
// others are listed by name and rating only, with no invented review text.
export const reviews: Review[] = [
  {
    name: 'Sayali Kulkarni',
    rating: 5,
    text: 'I had an amazing experience with Vishwa for my engagement nails. Her patience, precision and professionalism made all the difference — the nails drew so many compliments.',
    source: 'Google',
  },
  { name: 'Mohinder Jit Singh', rating: 5, source: 'Google' },
  { name: 'Chirag Pandya', rating: 5, source: 'Google' },
  { name: 'Angela Art', rating: 4, source: 'Google' },
  { name: 'Beena Pandya', rating: 5, source: 'Google' },
  { name: 'Anand Patel', rating: 5, source: 'Google' },
  { name: 'Mithun Singh', rating: 5, source: 'Google' },
  { name: 'Gondliya Keval', rating: 5, source: 'Google' },
];

export const founder = {
  name: 'Pranav Gondaliya',
  role: 'Owner, Metro The Salon',
  bio: [
    'Pranav Gondaliya carries forward a salon his family has built since 1960 — a legacy measured not in trends, but in generations of trust.',
    'His approach pairs a genuine passion for beauty and creativity with close attention to every client\'s needs, keeping Metro current with the latest techniques and premium international products without ever losing the personal care the salon was built on.',
    'Under his direction, Metro The Salon continues to be a space where luxury meets comfort, and where every visit is shaped around the individual in the chair.',
  ],
};
