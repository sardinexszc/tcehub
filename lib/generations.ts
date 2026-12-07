import { generations, generationYears } from '@/lib/mock-data';
export type GenerationInfo = {
  code: string;
  slug: string;
  years: string;
  number: number;
  summary: string;
  engines: string[];
  bodies: string;
  ownerNotes: string[];
};
// General reference for orientation. Specifications vary by market; check the car's own documents.
const details: Record<
  string,
  Pick<GenerationInfo, 'summary' | 'engines' | 'bodies' | 'ownerNotes'>
> = {
  XV10: {
    summary:
      'The first wide-body Camry, built for global markets. Simple, durable, and now a genuine classic.',
    engines: ['2.2 L four-cylinder (5S-FE)', '3.0 L V6 (3VZ-FE)'],
    bodies: 'Sedan, wagon, and coupe',
    ownerNotes: [
      'Rubber parts and seals are the usual age-related jobs.',
      'Original interior trim is hard to find; keep what you have.',
    ],
  },
  XV20: {
    summary:
      'A rounder, quieter Camry that cemented its reputation for reliability. Common as a long-serving daily driver.',
    engines: ['2.2 L four-cylinder (5S-FE)', '3.0 L V6 (1MZ-FE)'],
    bodies: 'Sedan and wagon',
    ownerNotes: [
      'Check suspension bushings and engine mounts on high-mileage cars.',
      'Timing belt service history matters on the V6.',
    ],
  },
  XV30: {
    summary:
      'Larger and more comfortable, with a longer wheelbase and a noticeably roomier cabin.',
    engines: ['2.4 L four-cylinder (2AZ-FE)', '3.0 L and 3.3 L V6'],
    bodies: 'Sedan',
    ownerNotes: [
      'Ask about oil consumption on the 2.4 L engine.',
      'Dashboard and door trim can rattle with age; easy to fix.',
    ],
  },
  XV40: {
    summary:
      'The generation that introduced the Camry Hybrid alongside a stronger 3.5 L V6.',
    engines: [
      '2.4 L four-cylinder (2AZ-FE)',
      '3.5 L V6 (2GR-FE)',
      '2.4 L hybrid',
    ],
    bodies: 'Sedan',
    ownerNotes: [
      'Water pump and VVT oil line are known items on the V6.',
      'Hybrid battery health is worth a scan before buying.',
    ],
  },
  XV50: {
    summary:
      'Sharper styling, better fuel economy, and a hybrid that became a favourite for high-mileage owners.',
    engines: ['2.0 L and 2.5 L four-cylinder', '3.5 L V6', '2.5 L hybrid'],
    bodies: 'Sedan',
    ownerNotes: [
      'Common on the used market; service records vary widely, so ask for them.',
      'Infotainment units age poorly; replacements are a common upgrade.',
    ],
  },
  XV70: {
    summary:
      'Built on Toyota’s TNGA platform, with a lower stance and noticeably better handling.',
    engines: ['2.5 L four-cylinder (A25A)', '3.5 L V6 (2GR)', '2.5 L hybrid'],
    bodies: 'Sedan',
    ownerNotes: [
      'Most cars are still under, or just out of, factory service plans.',
      'Factory wheels from higher trims are a popular OEM-plus swap.',
    ],
  },
  XV80: {
    summary:
      'The current Camry, hybrid-focused in most markets, with updated driver-assistance systems.',
    engines: ['2.5 L hybrid (front- or all-wheel drive, by market)'],
    bodies: 'Sedan',
    ownerNotes: [
      'Keep to dealer service intervals while under warranty.',
      'Owner experience is still building; share yours in a journal.',
    ],
  },
};
export const generationInfo: GenerationInfo[] = generations.map((code, i) => ({
  code,
  slug: code.toLowerCase(),
  years: generationYears[code],
  number: i + 1,
  ...details[code],
}));
export const findGeneration = (slug: string) =>
  generationInfo.find((g) => g.slug === slug.toLowerCase());
