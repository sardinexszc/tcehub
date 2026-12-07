import { events } from '@/lib/mock-data';
import { siteUrl } from '@/components/seo';
export function generateStaticParams() {
  return events.map(({ slug }) => ({ slug }));
}
// iCalendar text must escape commas, semicolons, and backslashes.
const esc = (s: string) =>
  s.replace(/[\\,;]/g, (m) => `\\${m}`).replace(/\n/g, '\\n');
const stamp = (d: Date) =>
  d
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}/, '');
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const e = events.find((x) => x.slug === slug);
  if (!e) return new Response('Event not found', { status: 404 });
  const start = new Date(e.date);
  const end = new Date(start.getTime() + 3 * 60 * 60 * 1000);
  const body = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//TCEHub//Events//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${e.id}@tcehub`,
    `DTSTAMP:${stamp(start)}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:${esc(e.title)}`,
    `LOCATION:${esc(e.location)}`,
    `DESCRIPTION:${esc(e.description)}`,
    `URL:${siteUrl}/events/${e.slug}`,
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');
  return new Response(body, {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': `attachment; filename="${e.slug}.ics"`,
    },
  });
}
