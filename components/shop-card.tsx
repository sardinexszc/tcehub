import { altFor } from '@/lib/photos';
import { CoverArt, initials } from '@/components/cover-art';
import Link from 'next/link';
import { MapPin, Star } from 'lucide-react';
import type { Shop } from '@/lib/mock-data';
import { TiltCard } from '@/components/motion/tilt-card';
export function ShopCard({ shop }: { shop: Shop }) {
  return (
    <TiltCard>
      <Link href={`/shops/${shop.slug}`} className="flex h-full flex-col">
        <div className="relative aspect-[4/3] overflow-hidden">
          <CoverArt
            src={shop.images[0]}
            alt={
              shop.images[0]
                ? altFor(shop.images[0], shop.name)
                : `${shop.name}, ${shop.city}`
            }
            label={initials(shop.name)}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          {shop.images[0] && (
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          )}
          {shop.featured && (
            <span className="glass-chip absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.06em]">
              Featured
            </span>
          )}
          {shop.rating !== undefined && (
            <span className="glass-chip absolute right-3 top-3 flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold tabular-nums">
              <Star
                size={12}
                aria-hidden="true"
                className="fill-amber-300 text-amber-300"
              />
              {shop.rating.toFixed(1)}
              <span className="sr-only">out of 5</span>
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col p-5">
          <p className="eyebrow">{shop.category.join(' · ')}</p>
          <h3 className="mt-2 text-lg font-semibold leading-snug">
            {shop.name}
          </h3>
          <p className="mt-2 flex items-center gap-1.5 text-[13px] text-muted">
            <MapPin size={13} aria-hidden="true" />
            {shop.city}, {shop.region}
          </p>
          <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
            {shop.generations.map((g) => (
              <span
                key={g}
                className="rounded-full border border-white/10 px-2 py-0.5 text-[11px] font-medium text-foreground/75"
              >
                {g}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </TiltCard>
  );
}
