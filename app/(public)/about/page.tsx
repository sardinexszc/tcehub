import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { SEO } from '@/components/seo';
import { photo } from '@/lib/photos';
import { PageHeader } from '@/components/page-header';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/reveal';
export const metadata = SEO(
  'About',
  'What TCEHub is, what you’ll find here, and how shops are listed.',
  '/about',
);
const sections = [
  [
    'Shop directory',
    'Independent workshops, parts suppliers, and detailers that Camry owners have used and would recommend. Filter by service, region, and generation.',
    '/shops',
  ],
  [
    'Build journals',
    'Owners’ write-ups of repairs, restorations, and long-term ownership, with costs where they’re willing to share them.',
    '/journals',
  ],
  [
    'Events',
    'Meets, cruises, shows, and the occasional track day, mostly around Metro Manila and Central Luzon.',
    '/events',
  ],
  [
    'Ownership guides',
    'Buying advice and maintenance basics for each generation, from the XV10 to the XV80.',
    '/guides',
  ],
] as const;
export default function About() {
  return (
    <div className="container-shell pb-8 pt-10 md:pt-14">
      <PageHeader title="About TCEHub" />
      <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
        <div className="max-w-xl">
          <p className="text-xl leading-8 md:text-2xl md:leading-9">
            TCEHub (Toyota Camry Elite Hub) is a directory and community site
            for people who own, maintain, and enjoy Camrys in the Philippines.
          </p>
          <p className="mt-6 leading-7 text-muted">
            It started from a simple problem: finding a mechanic who knows an
            older Camry usually means asking around in group chats. TCEHub
            collects those recommendations in one place, alongside owners’ build
            stories and a calendar of meets.
          </p>
          <h2 className="meta mt-10">How shops are listed</h2>
          <p className="mt-3 leading-7 text-muted">
            Shops are added from owner submissions. Each listing notes the
            services offered and the generations the shop works on.
          </p>
        </div>
        <Reveal
          delay={0.1}
          className="glass relative aspect-[4/3] overflow-hidden rounded-3xl"
        >
          <Image
            src={photo.sunset.src}
            alt={photo.sunset.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </Reveal>
      </div>
      <section aria-labelledby="whats-here" className="section-space mt-6">
        <Reveal>
          <h2 id="whats-here" className="section-title">
            What’s on the site
          </h2>
        </Reveal>
        <Stagger className="mt-8 grid gap-4 md:grid-cols-2">
          {sections.map(([title, body, href], i) => (
            <StaggerItem key={title}>
              <Link
                href={href}
                className="glass glass-hover group flex h-full gap-5 rounded-3xl p-6"
              >
                <span className="display text-3xl text-accent-soft">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span>
                  <span className="flex items-center gap-1 text-lg font-semibold">
                    {title}
                    <ChevronRight
                      size={17}
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </span>
                  <span className="mt-2 block max-w-md leading-7 text-muted">
                    {body}
                  </span>
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </section>
      <p className="border-t border-white/10 pt-6 text-xs leading-5 text-muted">
        TCEHub is an independent community project, not affiliated with or
        endorsed by Toyota Motor Corporation or Toyota Motor Philippines. This
        preview contains fictional demo content.
      </p>
    </div>
  );
}
