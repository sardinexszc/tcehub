import { photo } from '@/lib/photos';
export type Category =
  | 'parts'
  | 'repair'
  | 'tuning'
  | 'bodywork'
  | 'detailing'
  | 'tires'
  | 'electrical';
export type Shop = {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: Category[];
  generations: string[];
  address: string;
  city: string;
  region: string;
  lat: number;
  lng: number;
  phone?: string;
  email?: string;
  website?: string;
  hours: string;
  /** Photos of the shop itself. Empty until the shop sends its own. */
  images: string[];
  /** Average of verified owner reviews. Left unset until reviews exist, which hides it. */
  rating?: number;
  featured: boolean;
};
export type Journal = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  /** Only set when a member photo matches the generation in the story. */
  coverImage?: string;
  author: string;
  date: string;
  tags: string[];
  content: string;
};
export type Event = {
  id: string;
  slug: string;
  title: string;
  description: string;
  date: string;
  location: string;
  coverImage: string;
  type: 'meet' | 'show' | 'cruise' | 'track';
};
export type Gallery = {
  id: string;
  slug: string;
  title: string;
  coverImage: string;
  images: string[];
  date: string;
  tags: string[];
};
export type Guide = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  /** Only set when a member photo matches the guide's generation. */
  coverImage?: string;
  generation: string;
  category: string;
  content: string;
};
export const generations = [
  'XV10',
  'XV20',
  'XV30',
  'XV40',
  'XV50',
  'XV70',
  'XV80',
];
export const generationYears: Record<string, string> = {
  XV10: '1991 – 1996',
  XV20: '1996 – 2001',
  XV30: '2001 – 2006',
  XV40: '2006 – 2011',
  XV50: '2011 – 2017',
  XV70: '2017 – 2024',
  XV80: '2024 – present',
};
export const categories: Category[] = [
  'parts',
  'repair',
  'tuning',
  'bodywork',
  'detailing',
  'tires',
  'electrical',
];
export const demoToday = '2026-10-13T00:00:00+08:00';
// All names, venues, dates, and contact details below are fictional demo data.
// TODO: replace with Supabase query behind a server-only content repository.
const P = (...keys: (keyof typeof photo)[]) => keys.map((k) => photo[k].src);
// Member photos are all of one XV40, so they only go on XV40 content and on
// generation-neutral events. Everything else uses a typographic cover.
const eventPhotos = P(
  'nightMeet',
  'nightForecourt',
  'sunsetPink',
  'sunset',
  'rainLot',
  'palmsWide',
  'nightCity',
  'serviceBay',
);
const pick = (list: string[], i: number, offset = 0) =>
  list[(i + offset) % list.length];
const shopNames = [
  'Apex Toyota Specialists',
  'Southline Auto Works',
  'Precision Paint & Body',
  'Northside Parts Co.',
  'Detail District',
  'Grip Theory Tires',
  'Voltage Auto Electric',
  'Camry Care Garage',
];
const cities = [
  'Quezon City',
  'Muntinlupa',
  'Pasig',
  'San Fernando',
  'Makati',
  'Taguig',
  'Angeles',
  'Baguio',
];
const regions = [
  'Metro Manila',
  'Metro Manila',
  'Metro Manila',
  'Central Luzon',
  'Metro Manila',
  'Metro Manila',
  'Central Luzon',
  'Cordillera',
];
const shopFocus = [
  'scheduled maintenance and suspension work',
  'diagnostics and genuine replacement parts',
  'panel repair and colour-matched paint',
  'hard-to-find OEM and surplus parts',
  'paint correction and interior detailing',
  'tire fitting, balancing, and alignment',
  'wiring faults, batteries, and lighting',
  'routine servicing and pre-purchase inspections',
];
const shopCategories: Category[][] = [
  ['repair', 'tuning'],
  ['repair', 'parts'],
  ['bodywork'],
  ['parts'],
  ['detailing'],
  ['tires'],
  ['electrical'],
  ['repair', 'detailing'],
];
export const shops: Shop[] = shopNames.map((name, i) => ({
  id: `shop-${i + 1}`,
  slug: name.toLowerCase().replaceAll(/[^a-z0-9]+/g, '-'),
  name,
  description: `${name} is an independent workshop in ${cities[i]} that Camry owners recommend for ${shopFocus[i]}. Ask about experience with your generation before booking, and request a written estimate.`,
  category: shopCategories[i],
  generations:
    i % 2 ? ['XV40', 'XV50', 'XV70'] : ['XV20', 'XV30', 'XV50', 'XV80'],
  address: `${cities[i]}, ${regions[i]}`,
  city: cities[i],
  region: regions[i],
  lat: 14.55 + i * 0.03,
  lng: 121.01 + i * 0.01,
  hours: 'Monday–Saturday, 8:00 AM–5:00 PM',
  images: [],
  featured: i < 3,
}));
const journalTitles = [
  'Rebuilding a 2004 XV30 as a daily driver',
  'Two years with an XV50 hybrid',
  'Why I kept my XV40 past 300,000 km',
  'Refreshing XV70 headlights at home',
  'The slow road to an OEM-plus XV70',
  'Keeping a 1998 XV20 on the road',
];
const journalExcerpts = [
  'New bushings, a timing-belt service, and a set of comfort tires turned a tired commuter into a car its owner trusts again.',
  'Real-world fuel figures, the one battery scare, and what the dealer service plan did and didn’t cover.',
  'A record of every repair since 2011, what each one cost, and why selling never made financial sense.',
  'Yellowed lenses, a weekend, and a polishing kit. What worked, what didn’t, and how long the finish lasted.',
  'Factory wheels from a higher trim, period-correct accessories, and nothing that can’t be undone.',
  'Sourcing parts for a 28-year-old sedan: surplus shops, owner groups, and one very patient mechanic.',
];
const journalTags = [
  ['XV30', 'Daily driver'],
  ['XV50', 'Ownership'],
  ['XV40', 'High mileage'],
  ['XV70', 'DIY'],
  ['XV70', 'OEM-plus'],
  ['XV20', 'Classic'],
];
export const journals: Journal[] = journalTitles.map((title, i) => ({
  id: `journal-${i}`,
  slug: `build-story-${i + 1}`,
  title,
  excerpt: journalExcerpts[i],
  coverImage: journalTags[i][0] === 'XV40' ? photo.sunset.src : undefined,
  author: ['Marco Reyes', 'TCEHub Editorial', 'Bea Santos'][i % 3],
  date: `2026-09-${String(26 - i * 3).padStart(2, '0')}T09:00:00+08:00`,
  tags: journalTags[i],
  content: `## The starting point
A dependable daily driver was the goal. Before changing the look, we documented service history, inspected the tires, and made a list of maintenance priorities.
## The build
Fresh fluids, a careful suspension inspection, and comfortable tires came first. Cosmetic choices followed the original lines of the car. Every change had to make sense on an everyday commute.
## Lessons from the road
Plan the work in stages and keep records. A realistic budget includes the unexpected. This is one owner’s experience, not a technical service procedure.`,
}));
const eventTitles = [
  'Sunday Cars & Coffee',
  'Camry Nights: South Edition',
  'The Lakeside Cruise',
  'Elite Hub Year-End Meet',
  'Community Show & Shine',
  'Track Day Fundamentals',
  'September Coffee Run',
  'Northern Camry Gathering',
];
const eventBlurbs = [
  'Monthly morning meet. Park by generation, grab a coffee, and be gone before the lunch crowd.',
  'Evening meet for south-side owners. Lit parking, food stalls nearby, and a short photo run after.',
  'A 60 km cruise with one regroup stop. Route notes go out the week before.',
  'End-of-year meet with a raffle for members and a group photo of every generation present.',
  'Bring the car clean. Owners vote on best in class for each generation.',
  'Classroom session in the morning, supervised laps in the afternoon. Helmets required.',
  'A short coffee run to close out the rainy season.',
  'Owners from Pampanga up to Baguio meet halfway for breakfast and a drive.',
];
export const events: Event[] = eventTitles.map((title, i) => ({
  id: `event-${i}`,
  slug: `community-event-${i + 1}`,
  title,
  description: `${eventBlurbs[i]} Respect the venue, keep noise down, and drive responsibly. The exact meeting point is posted the week before.`,
  date:
    [
      '2026-10-25',
      '2026-11-07',
      '2026-11-22',
      '2026-12-13',
      '2027-01-17',
      '2027-02-21',
      '2026-09-20',
      '2026-08-16',
    ][i] + 'T07:00:00+08:00',
  location: [
    'Quezon City, Metro Manila',
    'Alabang, Muntinlupa',
    'Calamba, Laguna',
  ][i % 3],
  coverImage: pick(eventPhotos, i),
  type: (['meet', 'show', 'cruise', 'track'] as const)[i % 4],
}));
const albums: [string, string[]][] = [
  [
    'Morning light, good company',
    P('sunset', 'sunsetPink', 'palmsSide', 'palmsWide', 'palmsRear'),
  ],
  [
    'After dark in the city',
    P('nightMeet', 'nightCity', 'nightForecourt', 'nightHalo'),
  ],
  ['Caught in the rain', P('rainLot', 'rainSide', 'wheelDark', 'nightHalo')],
  [
    'The details collection',
    P('taillight', 'wheelDark', 'engine', 'frontQuarter', 'rear'),
  ],
  [
    'Sunday at the garage',
    P('garageLift', 'serviceBay', 'engine', 'wheelDark'),
  ],
  [
    'One XV40, every angle',
    P('rear', 'palmsSide', 'frontQuarter', 'palmsRear', 'sunset', 'rainSide'),
  ],
];
export const galleries: Gallery[] = albums.map(([title, images], i) => ({
  id: `gallery-${i}`,
  slug: `album-${i + 1}`,
  title,
  coverImage: images[0],
  images,
  date: `2026-09-${String(24 - i * 2).padStart(2, '0')}T09:00:00+08:00`,
  tags: ['Community', 'XV40'],
}));
const guideTitles = [
  'Buying your first XV50',
  'A smarter pre-purchase inspection',
  'Understanding the XV70 lineup',
  'Keeping an XV40 comfortable',
  'Wheels and tires: start here',
  'Building a maintenance record',
];
const guideGenerations = ['XV50', 'XV30', 'XV70', 'XV40', 'XV80', 'XV20'];
export const guides: Guide[] = guideTitles.map((title, i) => ({
  id: `guide-${i}`,
  slug: `ownership-guide-${i + 1}`,
  title,
  excerpt: [
    'Which years to look at, what a fair asking price covers, and the paperwork to check before you pay.',
    'A checklist you can bring to any seller, and when to hand the car to a mechanic instead.',
    'Engines, trims, and the differences between local and imported units.',
    'Suspension, cabin noise, and air-con: the three things that make an older Camry feel new again.',
    'Sizes, load ratings, and why the cheapest set often costs more over two years.',
    'How to keep receipts and service notes so the next owner, and your mechanic, can trust them.',
  ][i],
  coverImage: guideGenerations[i] === 'XV40' ? photo.palmsSide.src : undefined,
  generation: guideGenerations[i],
  category: i % 2 ? 'Maintenance' : 'Buying advice',
  content: `## Before you begin
Confirm the year, market specification, and maintenance records. Advice can differ between engines and regions. Use the owner’s manual for your specific car.
## What to look for
Record tire condition, warning lights, visible leaks, and service documents. Have a qualified independent mechanic inspect the car before you commit to a purchase.
## Your next steps
Build a prioritized maintenance plan with your mechanic and keep receipts. This guide provides general orientation; it is not a workshop manual or a substitute for an inspection.`,
}));
