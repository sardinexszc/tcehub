import { altFor } from '@/lib/photos';
import Link from 'next/link';
import { CoverArt } from '@/components/cover-art';
import { generationYears } from '@/lib/mock-data';
import { ArrowRight, ArrowUpRight, Images, MapPin } from 'lucide-react';
import type { Journal, Event, Gallery, Guide } from '@/lib/mock-data';
import { formatDate } from '@/lib/utils';
import { TiltCard } from '@/components/motion/tilt-card';
const tz = { timeZone: 'Asia/Manila' } as const;
export const day = (date: string) =>
  new Intl.DateTimeFormat('en-PH', { day: 'numeric', ...tz }).format(
    new Date(date),
  );
export const month = (date: string) =>
  new Intl.DateTimeFormat('en-PH', { month: 'short', ...tz }).format(
    new Date(date),
  );
export const weekday = (date: string) =>
  new Intl.DateTimeFormat('en-PH', { weekday: 'short', ...tz }).format(
    new Date(date),
  );
export const time = (date: string) =>
  new Intl.DateTimeFormat('en-PH', {
    hour: 'numeric',
    minute: '2-digit',
    ...tz,
  }).format(new Date(date));
function Cover({
  src,
  alt,
  label,
  sub,
  ratio = 'aspect-[16/10]',
  sizes = '(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw',
  children,
}: {
  src?: string;
  alt: string;
  label: string;
  sub?: string;
  ratio?: string;
  sizes?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={`relative overflow-hidden ${ratio}`}>
      <CoverArt src={src} alt={alt} label={label} sub={sub} sizes={sizes} />
      {src && (
        <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
      )}
      {children}
    </div>
  );
}
export function JournalCard({
  journal,
  lead = false,
}: {
  journal: Journal;
  lead?: boolean;
}) {
  return (
    <TiltCard max={lead ? 3 : 6}>
      <Link
        href={`/journals/${journal.slug}`}
        className={
          lead ? 'grid h-full md:grid-cols-[1.3fr_1fr]' : 'flex h-full flex-col'
        }
      >
        <Cover
          src={journal.coverImage}
          alt={altFor(journal.coverImage ?? '', journal.title)}
          label={journal.tags[0]}
          sub={generationYears[journal.tags[0]]}
          ratio={
            lead ? 'aspect-[16/10] md:aspect-auto md:min-h-[360px]' : undefined
          }
          sizes={lead ? '(max-width:768px) 100vw, 60vw' : undefined}
        />
        <div
          className={`flex flex-1 flex-col ${lead ? 'justify-center p-6 md:p-10' : 'p-5'}`}
        >
          <p className="eyebrow">{journal.tags.join(' · ')}</p>
          <h3
            className={
              lead
                ? 'display mt-3 text-3xl md:text-[2.6rem]'
                : 'mt-2 text-lg font-semibold leading-snug'
            }
          >
            {journal.title}
          </h3>
          <p
            className={`mt-3 text-muted ${lead ? 'leading-7' : 'line-clamp-2 text-sm leading-6'}`}
          >
            {journal.excerpt}
          </p>
          <p className="mt-auto flex items-center justify-between gap-3 pt-5 text-[13px] text-muted">
            <span>
              <span className="font-medium text-foreground/90">
                {journal.author}
              </span>{' '}
              · {formatDate(journal.date)}
            </span>
            {lead && (
              <span className="flex items-center gap-1.5 font-semibold text-foreground">
                Read
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                />
              </span>
            )}
          </p>
        </div>
      </Link>
    </TiltCard>
  );
}
/** Calendar row: date tile, title, type, place. */
export function EventRow({ event }: { event: Event }) {
  return (
    <Link
      href={`/events/${event.slug}`}
      className="glass glass-hover group grid grid-cols-[64px_1fr_auto] items-center gap-4 rounded-2xl p-3 pr-5 sm:grid-cols-[72px_1.4fr_1fr_auto] sm:gap-6"
    >
      <span className="flex flex-col items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] py-2.5 leading-none transition-colors group-hover:border-accent/50 group-hover:bg-accent/15">
        <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-accent-soft">
          {month(event.date)}
        </span>
        <span className="display mt-1 text-3xl tabular-nums">
          {day(event.date)}
        </span>
        <span className="mt-1 text-[11px] text-muted">
          {weekday(event.date)}
        </span>
      </span>
      <span className="min-w-0">
        <span className="meta block">
          {event.type} · {time(event.date)}
        </span>
        <span className="mt-1 block text-base font-semibold sm:text-lg">
          {event.title}
        </span>
        <span className="mt-1 flex items-center gap-1.5 text-[13px] text-muted sm:hidden">
          <MapPin size={13} aria-hidden="true" className="shrink-0" />
          {event.location}
        </span>
      </span>
      <span className="hidden items-center gap-2 text-sm text-muted sm:flex">
        <MapPin size={14} aria-hidden="true" className="shrink-0" />
        {event.location}
      </span>
      <span
        aria-hidden="true"
        className="grid size-9 place-items-center rounded-full border border-white/10 transition-all duration-300 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent"
      >
        <ArrowUpRight size={16} />
      </span>
    </Link>
  );
}
export function GalleryCard({ gallery }: { gallery: Gallery }) {
  return (
    <TiltCard>
      <Link href={`/galleries/${gallery.slug}`} className="block">
        <Cover
          src={gallery.coverImage}
          alt={altFor(gallery.coverImage, gallery.title)}
          label={gallery.tags.at(-1) ?? ''}
          ratio="aspect-[4/3]"
        >
          <span className="glass-chip absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium">
            <Images size={13} aria-hidden="true" />
            {gallery.images.length} photos
          </span>
        </Cover>
        <div className="p-5">
          <h3 className="text-lg font-semibold leading-snug">
            {gallery.title}
          </h3>
          <p className="mt-1 text-[13px] text-muted">
            {formatDate(gallery.date)}
          </p>
        </div>
      </Link>
    </TiltCard>
  );
}
export function GuideCard({ guide }: { guide: Guide }) {
  return (
    <TiltCard>
      <Link href={`/guides/${guide.slug}`} className="flex h-full flex-col">
        <Cover
          src={guide.coverImage}
          alt={altFor(guide.coverImage ?? '', guide.title)}
          label={guide.generation}
          sub={generationYears[guide.generation]}
        />
        <div className="flex flex-1 flex-col p-5">
          <p className="eyebrow">
            {guide.generation} · {guide.category}
          </p>
          <h3 className="mt-2 text-lg font-semibold leading-snug">
            {guide.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">
            {guide.excerpt}
          </p>
        </div>
      </Link>
    </TiltCard>
  );
}
/** Compact row for guide lists. */
export function GuideRow({ guide }: { guide: Guide }) {
  return (
    <Link
      href={`/guides/${guide.slug}`}
      className="group flex items-center gap-4 rounded-xl px-3 py-3.5 transition-colors hover:bg-white/[0.06]"
    >
      <span className="grid h-10 w-14 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.05] text-sm font-bold">
        {guide.generation}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-semibold">{guide.title}</span>
        <span className="block text-[13px] text-muted">{guide.category}</span>
      </span>
      <ArrowRight
        size={17}
        aria-hidden="true"
        className="text-muted transition-all group-hover:translate-x-1 group-hover:text-accent-soft"
      />
    </Link>
  );
}
