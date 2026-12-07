import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SEO } from '@/components/seo';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { SectionHeading } from '@/components/section-heading';
import { ShopCard } from '@/components/shop-card';
import { GuideCard, JournalCard } from '@/components/content-cards';
import { InfoPanel } from '@/components/info-panel';
import { Button } from '@/components/ui/button';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/reveal';
import Image from 'next/image';
import { findGeneration, generationInfo } from '@/lib/generations';
import { stxncedArt } from '@/lib/photos';
import { shops, guides, journals } from '@/lib/mock-data';
export function generateStaticParams() {
  return generationInfo.map((g) => ({ code: g.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const g = findGeneration((await params).code);
  if (!g) return {};
  return SEO(
    `Camry ${g.code} (${g.years})`,
    g.summary,
    `/generations/${g.slug}`,
  );
}
export default async function GenerationPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const g = findGeneration((await params).code);
  if (!g) notFound();
  const i = generationInfo.indexOf(g);
  const prev = generationInfo[i - 1];
  const next = generationInfo[i + 1];
  const genShops = shops
    .filter((s) => s.generations.includes(g.code))
    .slice(0, 3);
  const genGuides = guides.filter((x) => x.generation === g.code).slice(0, 3);
  const genJournals = journals
    .filter((j) => j.tags.some((t) => t.toUpperCase() === g.code))
    .slice(0, 3);
  return (
    <div className="container-shell pb-8 pt-4">
      <Breadcrumbs
        items={[
          { label: 'Generations', href: '/generations' },
          { label: g.code },
        ]}
      />
      <Reveal as="header" className="relative">
        <p className="eyebrow">
          Generation {g.number} · {g.years}
        </p>
        <h1 className="display text-gradient mt-2 text-[6rem] leading-none md:text-[11rem]">
          {g.code}
        </h1>
      </Reveal>
      <div className="mt-6 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="glass rounded-3xl p-6 md:p-8">
          <p className="text-lg leading-8 text-foreground/90 md:text-xl">
            {g.summary}
          </p>
          <h2 className="meta mt-8">What owners should know</h2>
          <ul className="mt-4 grid gap-3">
            {g.ownerNotes.map((n) => (
              <li key={n} className="flex gap-3 leading-7 text-foreground/80">
                <span
                  aria-hidden="true"
                  className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent"
                />
                {n}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs text-muted">
            General reference only. Specifications vary by market; check the
            car’s own documents.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="h-fit lg:sticky lg:top-24">
          <InfoPanel
            title="At a glance"
            rows={[
              ['Years', g.years],
              ['Body styles', g.bodies],
              [
                'Engines',
                <ul key="e" className="grid gap-1">
                  {g.engines.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>,
              ],
            ]}
          >
            <Button asChild className="w-full">
              <Link href={`/shops?generation=${g.code}`}>
                Shops that work on the {g.code}
              </Link>
            </Button>
          </InfoPanel>
        </Reveal>
      </div>
      {g.code === 'XV40' && (
        <Reveal
          as="figure"
          className="glass mt-8 grid items-center gap-6 overflow-hidden rounded-3xl p-4 md:grid-cols-[1.1fr_1fr] md:gap-10 md:p-6"
        >
          <div className="overflow-hidden rounded-2xl border border-white/10">
            <Image
              src={stxncedArt.src}
              alt={stxncedArt.alt}
              width={stxncedArt.width}
              height={stxncedArt.height}
              sizes="(max-width: 768px) 100vw, 55vw"
              className="h-auto w-full"
            />
          </div>
          <figcaption className="px-2 pb-2 md:px-0">
            <p className="eyebrow">Member’s car, illustrated</p>
            <p className="display text-gradient mt-3 text-4xl md:text-5xl">
              The 3.5Q, drawn by hand
            </p>
            <p className="mt-4 max-w-md leading-7 text-foreground/80">
              A commissioned illustration of a member’s XV40, the same car you
              see across the galleries.
            </p>
            <p className="mt-4 text-sm text-muted">
              Art by {stxncedArt.credit}. Used with the owner’s permission.
            </p>
          </figcaption>
        </Reveal>
      )}
      {genShops.length > 0 && (
        <section className="section-space">
          <SectionHeading
            title={`${g.code} shops`}
            href={`/shops?generation=${g.code}`}
            linkLabel="All matching shops"
          />
          <Stagger className="content-grid">
            {genShops.map((s) => (
              <StaggerItem key={s.id}>
                <ShopCard shop={s} />
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      )}
      {genGuides.length > 0 && (
        <section className="section-space pt-0">
          <SectionHeading
            title="Guides"
            href="/guides"
            linkLabel="All guides"
          />
          <Stagger className="content-grid">
            {genGuides.map((x) => (
              <StaggerItem key={x.id}>
                <GuideCard guide={x} />
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      )}
      {genJournals.length > 0 && (
        <section className="section-space pt-0">
          <SectionHeading
            title="Build journals"
            href="/journals"
            linkLabel="All journals"
          />
          <Stagger className="content-grid">
            {genJournals.map((j) => (
              <StaggerItem key={j.id}>
                <JournalCard journal={j} />
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      )}
      <nav
        aria-label="Other generations"
        className="mt-6 grid gap-3 sm:grid-cols-2"
      >
        {prev ? (
          <Link
            href={`/generations/${prev.slug}`}
            className="glass glass-hover group flex items-center gap-4 rounded-3xl p-5"
          >
            <ArrowLeft
              size={18}
              aria-hidden="true"
              className="transition-transform group-hover:-translate-x-1"
            />
            <span>
              <span className="meta block">Previous</span>
              <span className="display text-2xl">{prev.code}</span>
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={`/generations/${next.slug}`}
            className="glass glass-hover group flex items-center justify-end gap-4 rounded-3xl p-5 text-right"
          >
            <span>
              <span className="meta block">Next</span>
              <span className="display text-2xl">{next.code}</span>
            </span>
            <ArrowRight
              size={18}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        )}
      </nav>
    </div>
  );
}
