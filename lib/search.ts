import { shops, journals, events, guides, galleries } from '@/lib/mock-data';
import { generationInfo } from '@/lib/generations';
export type SearchKind =
  'Shop' | 'Journal' | 'Event' | 'Guide' | 'Gallery' | 'Generation' | 'Page';
export type SearchResult = {
  kind: SearchKind;
  title: string;
  detail: string;
  href: string;
  text: string;
};
const pages: [string, string, string][] = [
  ['About', '/about', 'what TCEHub is, how shops are listed'],
  ['Contact', '/contact', 'submit a shop, get in touch'],
  ['FAQ', '/faq', 'questions, help, listing, events'],
  ['Privacy', '/privacy', 'privacy policy, data'],
  ['Terms', '/terms', 'terms of use'],
];
export const searchIndex: SearchResult[] = [
  ...shops.map((s) => ({
    kind: 'Shop' as const,
    title: s.name,
    detail: `${s.category.join(', ')} · ${s.city}`,
    href: `/shops/${s.slug}`,
    text: `${s.name} ${s.city} ${s.region} ${s.category.join(' ')} ${s.generations.join(' ')}`,
  })),
  ...journals.map((j) => ({
    kind: 'Journal' as const,
    title: j.title,
    detail: `${j.tags.join(' · ')} · ${j.author}`,
    href: `/journals/${j.slug}`,
    text: `${j.title} ${j.excerpt} ${j.tags.join(' ')} ${j.author}`,
  })),
  ...events.map((e) => ({
    kind: 'Event' as const,
    title: e.title,
    detail: `${e.type} · ${e.location}`,
    href: `/events/${e.slug}`,
    text: `${e.title} ${e.type} ${e.location} ${e.description}`,
  })),
  ...guides.map((g) => ({
    kind: 'Guide' as const,
    title: g.title,
    detail: `${g.generation} · ${g.category}`,
    href: `/guides/${g.slug}`,
    text: `${g.title} ${g.excerpt} ${g.generation} ${g.category}`,
  })),
  ...galleries.map((g) => ({
    kind: 'Gallery' as const,
    title: g.title,
    detail: `${g.images.length} photos`,
    href: `/galleries/${g.slug}`,
    text: `${g.title} ${g.tags.join(' ')}`,
  })),
  ...generationInfo.map((g) => ({
    kind: 'Generation' as const,
    title: `${g.code} Camry`,
    detail: g.years,
    href: `/generations/${g.slug}`,
    text: `${g.code} ${g.years} ${g.summary} ${g.engines.join(' ')}`,
  })),
  ...pages.map(([title, href, text]) => ({
    kind: 'Page' as const,
    title,
    detail: 'Page',
    href,
    text: `${title} ${text}`,
  })),
];
/** Every query word must appear; title matches rank first. */
export function search(query: string, limit = Infinity): SearchResult[] {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return searchIndex
    .filter((r) => words.every((w) => r.text.toLowerCase().includes(w)))
    .map((r) => ({
      r,
      score: words.filter((w) => r.title.toLowerCase().includes(w)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ r }) => r);
}
