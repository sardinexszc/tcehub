import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { HomeHero } from '@/components/home/hero';
import { GenerationExplorer } from '@/components/home/generation-explorer';
import { GalleryStrip } from '@/components/home/gallery-strip';
import { VideoFeature } from '@/components/home/video-feature';
import { PhotoBand } from '@/components/home/photo-band';
import { ShopCard } from '@/components/shop-card';
import { SectionHeading } from '@/components/section-heading';
import {
  JournalCard,
  EventRow,
  GuideRow,
  time,
  weekday,
} from '@/components/content-cards';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/reveal';
import { Button } from '@/components/ui/button';
import {
  shops,
  journals,
  events,
  galleries,
  guides,
  demoToday,
} from '@/lib/mock-data';
import { generationInfo } from '@/lib/generations';
import { formatDate } from '@/lib/utils';
import { SEO } from '@/components/seo';
export const metadata = SEO(
  'Camry shops, meets, and build journals',
  'Find Camry specialist shops, upcoming meets, owners’ build journals, and ownership guides for every generation.',
  '/',
);
const DAY = 86_400_000;
export default function Home() {
  const upcoming = events
    .filter((e) => e.date >= demoToday)
    .sort((a, b) => a.date.localeCompare(b.date));
  const next = upcoming[0];
  // Lead with the story that has a matching member photo.
  const lead = journals.find((j) => j.coverImage) ?? journals[0];
  const moreJournals = journals.filter((j) => j !== lead);
  const counts = Object.fromEntries(
    generationInfo.map((g) => [
      g.code,
      {
        shops: shops.filter((s) => s.generations.includes(g.code)).length,
        guides: guides.filter((x) => x.generation === g.code).length,
      },
    ]),
  );
  return (
    <>
      <HomeHero
        next={next}
        daysToNext={
          next
            ? Math.max(
                0,
                Math.round(
                  (new Date(next.date).getTime() -
                    new Date(demoToday).getTime()) /
                    DAY,
                ),
              )
            : 0
        }
        nextLabel={
          next
            ? `${weekday(next.date)}, ${formatDate(next.date)} · ${time(next.date)}`
            : ''
        }
        stats={[
          { label: 'Shops', value: shops.length, href: '/shops' },
          { label: 'Meets', value: upcoming.length, href: '/events' },
          { label: 'Journals', value: journals.length, href: '/journals' },
        ]}
      />
      <div className="container-shell">
        <section id="generations" className="section-space scroll-mt-24">
          <SectionHeading
            kicker="Pick your car"
            title="Every generation, XV10 to XV80"
            href="/generations"
            linkLabel="All generations"
          />
          <Reveal>
            <GenerationExplorer items={generationInfo} counts={counts} />
          </Reveal>
        </section>
        <section className="section-space" aria-label="Upcoming meets">
          <SectionHeading
            kicker="Calendar"
            title="Upcoming meets"
            href="/events"
            linkLabel="Full calendar"
          />
          <Stagger className="grid gap-3">
            {upcoming.slice(0, 4).map((e) => (
              <StaggerItem key={e.id}>
                <EventRow event={e} />
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      </div>
      <PhotoBand />
      <div className="container-shell">
        <section className="section-space" aria-label="Build journals">
          <SectionHeading
            kicker="From the garage"
            title="Build journals"
            href="/journals"
            linkLabel="All journals"
          />
          <Reveal>
            <JournalCard journal={lead} lead />
          </Reveal>
          <Stagger className="content-grid mt-5">
            {moreJournals.slice(0, 3).map((j) => (
              <StaggerItem key={j.id}>
                <JournalCard journal={j} />
              </StaggerItem>
            ))}
          </Stagger>
        </section>
        <section className="section-space" aria-label="Featured shops">
          <SectionHeading
            kicker="Directory"
            title="Featured shops"
            href="/shops"
            linkLabel={`Browse all ${shops.length} shops`}
          />
          <Stagger className="content-grid">
            {shops
              .filter((s) => s.featured)
              .map((s) => (
                <StaggerItem key={s.id}>
                  <ShopCard shop={s} />
                </StaggerItem>
              ))}
          </Stagger>
        </section>
      </div>
      <section
        className="container-shell section-space pt-0"
        aria-label="Featured car"
      >
        <VideoFeature />
      </section>
      <section className="section-space" aria-label="Galleries">
        <div className="container-shell">
          <SectionHeading
            kicker="Swipe or use the arrows"
            title="Galleries"
            href="/galleries"
            linkLabel="All galleries"
          />
        </div>
        <div className="pl-4 sm:pl-6 md:pl-8 xl:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          <GalleryStrip galleries={galleries} />
        </div>
      </section>
      <div className="container-shell">
        <div className="section-space grid grid-cols-1 gap-5 lg:grid-cols-[1.1fr_1fr]">
          <Reveal className="glass rounded-3xl p-4 md:p-6">
            <div className="mb-2 flex items-center justify-between px-3 pt-2">
              <h2 className="section-title text-2xl md:text-3xl">
                Ownership guides
              </h2>
              <Link href="/guides" className="text-link group">
                All guides
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
            {guides.slice(0, 5).map((g) => (
              <GuideRow key={g.id} guide={g} />
            ))}
          </Reveal>
          <Reveal
            delay={0.1}
            className="flex flex-col gap-8 rounded-3xl bg-[hsl(40_20%_95%)] p-8 text-[hsl(230_20%_10%)] shadow-[0_30px_80px_-30px_hsl(352_80%_50%/0.45)] md:p-10"
          >
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[hsl(352_75%_42%)]">
                Help the directory grow
              </p>
              <h2 className="display mt-4 text-4xl md:text-5xl">
                Know a shop that does good work on Camrys?
              </h2>
              <p className="mt-4 max-w-md leading-7 text-[hsl(230_10%_35%)]">
                Send us the name, city, and what they did for your car. We check
                every submission before it goes into the directory.
              </p>
            </div>
            <ol className="grid gap-3 sm:grid-cols-3">
              {[
                ['1', 'Send the details'],
                ['2', 'We call the shop'],
                ['3', 'It goes live'],
              ].map(([n, t]) => (
                <li
                  key={n}
                  className="flex items-center gap-3 rounded-2xl border border-black/10 bg-white/70 px-4 py-3 text-sm font-semibold"
                >
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[hsl(230_20%_10%)] text-xs text-white">
                    {n}
                  </span>
                  {t}
                </li>
              ))}
            </ol>
            <div className="mt-auto flex flex-wrap gap-3">
              <Button asChild className="h-12 px-6">
                <Link href="/contact#submit-shop">Submit a shop</Link>
              </Button>
              <Link
                href="/faq"
                className="inline-flex h-12 items-center rounded-full border border-black/15 px-6 text-sm font-semibold transition-colors hover:bg-black/5"
              >
                How listings work
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </>
  );
}
