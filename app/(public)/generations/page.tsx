import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SEO } from '@/components/seo';
import { PageHeader } from '@/components/page-header';
import { TiltCard } from '@/components/motion/tilt-card';
import { Stagger, StaggerItem } from '@/components/motion/reveal';
import { generationInfo } from '@/lib/generations';
import { shops, guides } from '@/lib/mock-data';
export const metadata = SEO(
  'Camry generations',
  'Every Camry generation from the XV10 to the XV80: years, engines, and what owners should know.',
  '/generations',
);
export default function Generations() {
  return (
    <div className="container-shell pb-12 pt-10 md:pt-14">
      <PageHeader
        kicker="XV10 to XV80"
        title="Camry generations"
        description="Seven generations, three decades. Pick yours to see engines, owner notes, and the shops and guides that cover it."
      />
      <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {generationInfo.map((g) => {
          const shopCount = shops.filter((s) =>
            s.generations.includes(g.code),
          ).length;
          const guideCount = guides.filter(
            (x) => x.generation === g.code,
          ).length;
          return (
            <StaggerItem key={g.code}>
              <TiltCard>
                <Link
                  href={`/generations/${g.slug}`}
                  className="flex h-full flex-col p-6"
                >
                  <span className="eyebrow">Generation {g.number}</span>
                  <span className="display text-gradient mt-3 text-6xl">
                    {g.code}
                  </span>
                  <span className="mt-1 text-sm text-muted">{g.years}</span>
                  <span className="mt-4 line-clamp-3 text-sm leading-6 text-foreground/80">
                    {g.summary}
                  </span>
                  <span className="mt-auto flex items-center justify-between pt-6 text-xs text-muted">
                    <span>
                      {shopCount} shops · {guideCount} guides
                    </span>
                    <ArrowRight
                      size={16}
                      aria-hidden="true"
                      className="text-foreground transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </TiltCard>
            </StaggerItem>
          );
        })}
      </Stagger>
    </div>
  );
}
