import Link from 'next/link';
import { cn } from '@/lib/utils';
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="TCEHub home"
      className={cn('group flex items-center gap-2.5', className)}
    >
      <span
        aria-hidden="true"
        className="relative grid size-9 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-accent to-[hsl(354_80%_30%)] shadow-[0_6px_20px_-6px_hsl(var(--accent)/0.8)] transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-105"
      >
        <span className="display text-[15px] text-white">T</span>
        <span className="absolute inset-x-0 top-0 h-1/2 bg-white/15" />
      </span>
      <span className="display text-[22px] uppercase leading-none">
        TCE<span className="text-accent-soft">Hub</span>
      </span>
    </Link>
  );
}
