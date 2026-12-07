import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/motion/reveal';
export function SectionHeading({
  title,
  kicker,
  href,
  linkLabel = 'View all',
}: {
  title: string;
  kicker?: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
      <div>
        {kicker && <p className="eyebrow mb-3">{kicker}</p>}
        <h2 className="section-title">{title}</h2>
      </div>
      {href && (
        <Link className="text-link group" href={href}>
          {linkLabel}
          <ArrowRight
            size={16}
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      )}
    </Reveal>
  );
}
