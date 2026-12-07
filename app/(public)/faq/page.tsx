import Link from 'next/link';
import { SEO } from '@/components/seo';
import { PageHeader } from '@/components/page-header';
import { FaqAccordion, type Faq } from '@/components/faq-accordion';
import { Reveal } from '@/components/motion/reveal';
import { Button } from '@/components/ui/button';
export const metadata = SEO(
  'FAQ',
  'How shop listings work, how to submit a meet, and other common questions.',
  '/faq',
);
const groups: { id: string; title: string; items: Faq[] }[] = [
  {
    id: 'shops',
    title: 'Shops',
    items: [
      {
        q: 'How does a shop get listed?',
        a: 'An owner recommends it through the contact form. We note the services it offers and the generations it works on, then add it to the directory.',
      },
      {
        q: 'Do shops pay to be listed or featured?',
        a: 'No. Listings are free. “Featured” marks shops with several strong owner recommendations, and it can’t be bought.',
      },
      {
        q: 'A listing is wrong or the shop has closed. What do I do?',
        a: (
          <>
            Send a correction through the{' '}
            <Link href="/contact" className="text-link">
              contact form
            </Link>{' '}
            with the shop’s name and what changed.
          </>
        ),
      },
      {
        q: 'Why don’t shops have ratings?',
        a: 'We only want to show ratings that come from verified owner reviews. Until reviews open, shops are listed without a score.',
      },
    ],
  },
  {
    id: 'community',
    title: 'Journals & events',
    items: [
      {
        q: 'Can I write a build journal?',
        a: 'Yes. Pitch it through the contact form with your car’s generation and a few lines about the project. Costs are welcome but optional.',
      },
      {
        q: 'How do I add a meet to the calendar?',
        a: 'Send the date, time, venue, and a contact person through the contact form. Each event page has an “Add to calendar” file you can share.',
      },
      {
        q: 'Do I need a specific generation to join a meet?',
        a: 'No. Every Camry generation is welcome, and so are owners who are still shopping for one.',
      },
    ],
  },
  {
    id: 'site',
    title: 'About the site',
    items: [
      {
        q: 'Is TCEHub affiliated with Toyota?',
        a: 'No. It’s an independent community project, not affiliated with or endorsed by Toyota Motor Corporation or Toyota Motor Philippines.',
      },
      {
        q: 'Is there a quick way to search?',
        a: 'Press ⌘K (Ctrl+K on Windows) or / on any page to open search.',
      },
    ],
  },
];
export default function FaqPage() {
  return (
    <div className="container-shell pb-12 pt-10 md:pt-14">
      <PageHeader
        title="Questions & answers"
        description="How listings work, how to submit a meet, and what this site is (and isn’t)."
      />
      <div className="grid gap-10 lg:grid-cols-[220px_1fr]">
        <nav aria-label="FAQ sections" className="h-fit lg:sticky lg:top-24">
          <ul className="flex flex-wrap gap-2 lg:grid">
            {groups.map((g) => (
              <li key={g.id}>
                <a
                  href={`#${g.id}`}
                  className="chip lg:w-full lg:justify-start"
                >
                  {g.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="grid gap-12">
          {groups.map((g) => (
            <Reveal as="section" key={g.id}>
              <h2
                id={g.id}
                className="section-title mb-5 scroll-mt-28 text-2xl md:text-3xl"
              >
                {g.title}
              </h2>
              <FaqAccordion id={g.id} items={g.items} />
            </Reveal>
          ))}
          <Reveal className="glow-border glass-strong rounded-3xl p-6 md:p-8">
            <h2 className="text-xl font-bold">Still stuck?</h2>
            <p className="mt-2 text-muted">
              Ask us directly. We read every message.
            </p>
            <Button asChild className="mt-5">
              <Link href="/contact">Contact TCEHub</Link>
            </Button>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
