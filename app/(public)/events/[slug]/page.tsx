import { altFor } from '@/lib/photos';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { CalendarPlus } from 'lucide-react';
import { events, demoToday } from '@/lib/mock-data';
import { formatDate } from '@/lib/utils';
import { SEO } from '@/components/seo';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { Button } from '@/components/ui/button';
import { MapPlaceholder } from '@/components/map-placeholder';
import { SectionHeading } from '@/components/section-heading';
import { InfoPanel } from '@/components/info-panel';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/reveal';
import { EventRow, time, weekday } from '@/components/content-cards';
export function generateStaticParams() {
  return events.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const e = events.find((e) => e.slug === slug);
  return e
    ? SEO(e.title, e.description, '/events/' + slug)
    : { title: 'Event not found' };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const e = events.find((e) => e.slug === slug);
  if (!e) notFound();
  const past = e.date < demoToday;
  const others = events
    .filter((x) => x.id !== e.id && x.date >= demoToday)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 3);
  return (
    <div className="container-shell pb-8 pt-4">
      <Breadcrumbs
        items={[{ label: 'Events', href: '/events' }, { label: e.title }]}
      />
      <Reveal className="theme-dark relative overflow-hidden rounded-3xl border border-ink/10 bg-background">
        <div className="relative aspect-[4/3] sm:aspect-[16/9] md:aspect-[21/9]">
          <Image
            src={e.coverImage}
            alt={altFor(e.coverImage, e.title)}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        </div>
        <div className="absolute inset-x-0 bottom-0 p-5 md:p-8">
          <p className="eyebrow">
            {e.type}
            {past && ' · Past event'}
          </p>
          <h1 className="page-title mt-3">{e.title}</h1>
          <p className="mt-3 text-base text-foreground/85 md:text-lg">
            {weekday(e.date)}, {formatDate(e.date)} · {time(e.date)} ·{' '}
            {e.location}
          </p>
        </div>
      </Reveal>
      <div className="grid gap-8 py-10 lg:grid-cols-[1fr_360px]">
        <div className="space-y-8">
          <Reveal className="glass rounded-3xl p-6 md:p-8">
            <h2 className="section-title text-2xl md:text-3xl">
              What to expect
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-foreground/85">
              {e.description}
            </p>
          </Reveal>
          <Reveal>
            <MapPlaceholder
              label="Exact meeting point posted the week before"
              address={e.location}
            />
          </Reveal>
        </div>
        <Reveal delay={0.15} className="h-fit lg:sticky lg:top-24">
          <InfoPanel
            title="Event details"
            rows={[
              ['Date', `${weekday(e.date)}, ${formatDate(e.date)}`],
              ['Time', `${time(e.date)} PHT`],
              ['Venue', e.location],
              [
                'Type',
                <span key="t" className="capitalize">
                  {e.type}
                </span>,
              ],
              ['Cost', 'Free'],
            ]}
          >
            <Button asChild>
              <a href={`/events/${e.slug}/calendar.ics`} download>
                <CalendarPlus size={17} aria-hidden="true" />
                Add to calendar
              </a>
            </Button>
            <p className="text-xs text-muted">
              Downloads an .ics file for Google Calendar, Apple Calendar, or
              Outlook.
            </p>
          </InfoPanel>
        </Reveal>
      </div>
      {others.length > 0 && (
        <section className="section-space">
          <SectionHeading
            title="Other upcoming meets"
            href="/events"
            linkLabel="Full calendar"
          />
          <Stagger className="grid gap-3">
            {others.map((x) => (
              <StaggerItem key={x.id}>
                <EventRow event={x} />
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      )}
    </div>
  );
}
