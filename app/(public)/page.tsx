import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { HomeHero } from '@/components/home/hero';
import { GenerationExplorer } from '@/components/home/generation-explorer';
import { GalleryStrip } from '@/components/home/gallery-strip';
import { VideoFeature } from '@/components/home/video-feature';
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
  const [lead, ...moreJournals] = journals;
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
            kicker="Drag to browse"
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
        <div className="section-space grid gap-5 lg:grid-cols-[1.1fr_1fr]">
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
            className="glass glow-border flex flex-col justify-between gap-8 rounded-3xl p-8 md:p-10"
          >
            <div>
              <p className="eyebrow">Help the directory grow</p>
              <h2 className="display text-gradient mt-4 text-4xl md:text-5xl">
                Know a shop that does good work on Camrys?
              </h2>
              <p className="mt-4 max-w-md leading-7 text-muted">
                Send us the name, city, and what they did for your car. We check
                every submission before it goes into the directory.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild className="h-12 px-6">
                <Link href="/contact#submit-shop">Submit a shop</Link>
              </Button>
              <Button asChild variant="outline" className="h-12 px-6">
                <Link href="/faq">How listings work</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </>
  );
}
