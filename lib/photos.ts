/** Community photography of a member's silver Camry XV40 (3.5Q V6). Alt text lives with each file. */
// Pixel sizes of the optimised files in public/images/photos.
const sizes = {
  'engine-bay-2gr': [1012, 1800],
  'front-quarter': [1200, 1800],
  'garage-lift': [1800, 1350],
  'night-drive-thru': [1800, 1015],
  'night-forecourt': [1800, 1015],
  'night-halo-front': [1024, 1536],
  'night-meet': [1800, 1350],
  'palms-rear-quarter': [1200, 1800],
  'palms-side': [1800, 1200],
  'palms-side-wide': [1800, 1200],
  'rain-parking-lot': [1800, 1009],
  'rain-side-white-wheels': [1800, 1013],
  'rear-three-quarter': [1800, 1200],
  'service-bay': [1800, 1350],
  'sunset-front': [1800, 1350],
  'sunset-pink-front': [1800, 1350],
  'v6-taillight': [1200, 1800],
  'wheel-detail-dark': [1024, 1024],
} as const;
const p = (file: keyof typeof sizes, alt: string) => ({
  src: `/images/photos/${file}.jpg`,
  alt,
  width: sizes[file][0],
  height: sizes[file][1],
});
export const photo = {
  nightHalo: p(
    'night-halo-front',
    'Silver Camry XV40 at night, halo headlights and fog lamp lit, rain beading on the hood',
  ),
  wheelDark: p(
    'wheel-detail-dark',
    'Front fender and white six-spoke wheel of a silver Camry in low light',
  ),
  palmsSide: p(
    'palms-side',
    'Silver Camry XV40 parked under palm trees in front of a yellow building',
  ),
  palmsRear: p(
    'palms-rear-quarter',
    'Rear doors and quarter panel of a silver Camry under palm trees',
  ),
  frontQuarter: p(
    'front-quarter',
    'Front three-quarter view of a silver Camry XV40 in sunlight',
  ),
  palmsWide: p(
    'palms-side-wide',
    'Side profile of a silver Camry XV40 among palm trees',
  ),
  taillight: p(
    'v6-taillight',
    'Rear taillight with 3.5Q and V6 badges on a silver Camry',
  ),
  rear: p(
    'rear-three-quarter',
    'Rear view of a silver Camry XV40 with twin exhaust tips',
  ),
  rainSide: p(
    'rain-side-white-wheels',
    'Rain-wet silver Camry XV40 on white six-spoke wheels, parked on grass',
  ),
  nightCity: p(
    'night-drive-thru',
    'Silver Camry XV40 parked at night beside lit roadside restaurants',
  ),
  rainLot: p(
    'rain-parking-lot',
    'Silver Camry XV40 in heavy rain on an empty parking lot',
  ),
  nightForecourt: p(
    'night-forecourt',
    'Silver Camry parked at a lit forecourt on a wet night',
  ),
  garageLift: p(
    'garage-lift',
    'Silver Camry on a two-post lift in a workshop, new coilovers boxed beside it',
  ),
  serviceBay: p(
    'service-bay',
    'Lowered silver Camry on white wheels outside a service bay',
  ),
  sunset: p(
    'sunset-front',
    'Silver Camry XV40 facing the camera on an open lot at sunrise',
  ),
  sunsetPink: p(
    'sunset-pink-front',
    'Front of a silver Camry XV40 against a pink sunset sky',
  ),
  nightMeet: p(
    'night-meet',
    'Silver Camry XV40 lined up with other Toyotas at a night meet',
  ),
  engine: p(
    'engine-bay-2gr',
    'Engine bay of a Camry with the 2GR-FE V6 Dual VVT-i cover',
  ),
} as const;
export type Photo = (typeof photo)[keyof typeof photo];
const altBySrc: Record<string, string> = Object.fromEntries(
  Object.values(photo).map((x) => [x.src, x.alt]),
);
const bySrc: Record<string, Photo> = Object.fromEntries(
  Object.values(photo).map((x) => [x.src, x]),
);
/** Width / height of a known photo, for layouts that follow the photo's shape. */
export const ratioFor = (src: string) => {
  const x = bySrc[src];
  return x ? `${x.width} / ${x.height}` : undefined;
};
/** Alt text for a photo path; falls back to the given label for anything else. */
export const altFor = (src: string, fallback: string) =>
  altBySrc[src] ?? fallback;
export const wheelPanVideo = {
  src: '/images/photos/wheel-pan.mp4',
  poster: '/images/photos/wheel-pan-poster.jpg',
};
/** Commissioned by the car's owner. The artist's tag and notice stay in the image. */
export const stxncedArt = {
  src: '/images/photos/stxnced-xv40-front.jpg',
  alt: 'Illustration of the front of a silver Camry XV40 against a grey ink-splatter background, signed STXNCED',
  width: 1600,
  height: 1596,
  credit: 'STXNCED',
};
