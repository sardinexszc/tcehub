import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Star } from 'lucide-react';
import { InfoPanel } from '@/components/info-panel';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/reveal';
import { shops } from '@/lib/mock-data';
import { SEO } from '@/components/seo';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { ImageGallery } from '@/components/image-gallery';
import { CoverArt, initials } from '@/components/cover-art';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPlaceholder } from '@/components/map-placeholder';
import { ShopCard } from '@/components/shop-card';
import { SectionHeading } from '@/components/section-heading';
export function generateStaticParams() {
  return shops.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = shops.find((s) => s.slug === slug);
  return s
    ? SEO(s.name, s.description, `/shops/${slug}`)
    : { title: 'Shop not found' };
}
export default async function ShopDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const shop = shops.find((s) => s.slug === slug);
  if (!shop) notFound();
  const related = shops
    .filter(
      (s) =>
        s.id !== shop.id && s.category.some((c) => shop.category.includes(c)),
    )
    .slice(0, 3);
  return (
    <div className="container-shell pb-8 pt-4">
      <Breadcrumbs
        items={[{ label: 'Shops', href: '/shops' }, { label: shop.name }]}
      />
      <Reveal
        as="header"
        className="mb-8 flex flex-wrap items-end justify-between gap-4"
      >
        <div>
          <p className="eyebrow">{shop.category.join(' · ')}</p>
          <h1 className="page-title mt-3">{shop.name}</h1>
        </div>
        {shop.rating !== undefined && (
          <p className="glass flex items-center gap-1.5 rounded-full px-4 py-2 text-sm">
            <Star
              size={14}
              aria-hidden="true"
              className="fill-amber-300 text-amber-300"
            />
            <span className="font-semibold tabular-nums">
              {shop.rating.toFixed(1)}
            </span>
            <span className="text-muted">owner rating</span>
          </p>
        )}
      </Reveal>
      <Reveal delay={0.1}>
        {shop.images.length > 0 ? (
          <ImageGallery title={shop.name} images={shop.images} />
        ) : (
          <div className="relative aspect-[16/7] overflow-hidden rounded-3xl border border-white/10 md:aspect-[21/5]">
            <CoverArt
              alt={`${shop.name}, ${shop.city}`}
              label={initials(shop.name)}
              sub={`${shop.city} · ${shop.region}`}
              sizes="100vw"
              zoom={false}
            />
            <p className="glass-chip absolute bottom-4 left-4 rounded-full px-3 py-1.5 text-xs text-foreground/80">
              Photos are added once the shop confirms its listing.
            </p>
          </div>
        )}
      </Reveal>
      <div className="grid gap-8 py-12 lg:grid-cols-[1fr_360px]">
        <div className="space-y-8">
          <Reveal className="glass rounded-3xl p-6 md:p-8">
            <h2 className="section-title text-2xl md:text-3xl">
              About the shop
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-foreground/85">
              {shop.description}
            </p>
            <h3 className="meta mb-3 mt-8">Generations serviced</h3>
            <div className="flex flex-wrap gap-2">
              {shop.generations.map((g) => (
                <Link key={g} href={`/generations/${g.toLowerCase()}`}>
                  <Badge className="transition-colors hover:border-accent-soft/60 hover:bg-accent/15">
                    {g}
                  </Badge>
                </Link>
              ))}
            </div>
          </Reveal>
          <Reveal>
            <MapPlaceholder
              label="Shop map coming soon"
              address={shop.address}
            />
          </Reveal>
        </div>
        <Reveal delay={0.15} className="h-fit lg:sticky lg:top-24">
          <InfoPanel
            title="Plan your visit"
            rows={[
              ['Area', shop.address],
              ['Hours', shop.hours],
              ...(shop.phone
                ? [['Phone', shop.phone] as [string, string]]
                : []),
              ...(shop.email
                ? [['Email', shop.email] as [string, string]]
                : []),
            ]}
          >
            {shop.phone ? (
              <Button asChild>
                <a href={`tel:${shop.phone.replaceAll(' ', '')}`}>Call shop</a>
              </Button>
            ) : (
              <p className="text-sm leading-6 text-muted">
                Contact details are added once the shop confirms its listing.
              </p>
            )}
            <Button asChild variant="outline">
              <Link href="/contact">Suggest an edit</Link>
            </Button>
            {shop.website && (
              <Button asChild variant="outline">
                <a
                  href={shop.website}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit website
                </a>
              </Button>
            )}
          </InfoPanel>
        </Reveal>
      </div>
      {related.length > 0 && (
        <section className="section-space">
          <SectionHeading
            title="Similar shops"
            href="/shops"
            linkLabel="All shops"
          />
          <Stagger className="content-grid">
            {related.map((s) => (
              <StaggerItem key={s.id}>
                <ShopCard shop={s} />
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      )}
    </div>
  );
}
