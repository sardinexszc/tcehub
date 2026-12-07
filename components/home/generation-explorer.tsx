'use client';
import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { GenerationInfo } from '@/lib/generations';
import { Button } from '@/components/ui/button';
import { CountUp } from '@/components/motion/count-up';
import { cn } from '@/lib/utils';
export function GenerationExplorer({
  items,
  counts,
}: {
  items: GenerationInfo[];
  counts: Record<string, { shops: number; guides: number }>;
}) {
  const [code, setCode] = useState(items[3].code);
  const g = items.find((x) => x.code === code)!;
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const next =
      e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
    if (next === null) return;
    e.preventDefault();
    const target = items[(next + items.length) % items.length];
    setCode(target.code);
    document.getElementById(`gen-tab-${target.code}`)?.focus();
  };
  return (
    <div className="glass overflow-hidden rounded-3xl">
      <div
        role="tablist"
        aria-label="Camry generations"
        className="flex gap-1 overflow-x-auto border-b border-white/10 p-2 [scrollbar-width:none]"
      >
        {items.map((x, i) => (
          <button
            key={x.code}
            id={`gen-tab-${x.code}`}
            role="tab"
            type="button"
            aria-selected={code === x.code}
            aria-controls="gen-panel"
            tabIndex={code === x.code ? 0 : -1}
            onClick={() => setCode(x.code)}
            onKeyDown={(e) => onKey(e, i)}
            className={cn(
              'relative isolate flex-1 shrink-0 cursor-pointer rounded-2xl px-4 py-3 text-left transition-colors',
              code === x.code
                ? 'text-foreground'
                : 'text-foreground/60 hover:text-foreground',
            )}
          >
            {code === x.code && (
              <motion.span
                layoutId="gen-pill"
                className="absolute inset-0 -z-10 rounded-2xl border border-white/15 bg-gradient-to-b from-white/[0.14] to-white/[0.04]"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              />
            )}
            <span className="display block text-xl md:text-2xl">{x.code}</span>
            <span className="block whitespace-nowrap text-[11px] text-muted">
              {x.years}
            </span>
          </button>
        ))}
      </div>
      <div
        id="gen-panel"
        role="tabpanel"
        aria-labelledby={`gen-tab-${code}`}
        className="relative min-h-[300px] p-6 md:p-10"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={code}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-8 md:grid-cols-[1.4fr_1fr]"
          >
            <div>
              <p className="eyebrow">
                Generation {g.number} · {g.years}
              </p>
              <h3 className="display text-gradient mt-3 text-6xl md:text-8xl">
                {g.code}
              </h3>
              <p className="mt-4 max-w-lg leading-7 text-foreground/80">
                {g.summary}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.engines.map((e) => (
                  <li
                    key={e}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs"
                  >
                    {e}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col justify-between gap-6">
              <dl className="grid grid-cols-2 gap-3">
                {(
                  [
                    ['Shops', counts[code].shops],
                    ['Guides', counts[code].guides],
                  ] as const
                ).map(([label, n]) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                  >
                    <dt className="text-xs text-muted">{label}</dt>
                    <dd>
                      <CountUp
                        key={`${code}-${label}`}
                        value={n}
                        className="display text-5xl tabular-nums"
                      />
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="flex flex-wrap gap-3">
                <Button asChild>
                  <Link href={`/shops?generation=${code}`}>
                    Shops for {code}
                  </Link>
                </Button>
                <Button asChild variant="outline" className="group">
                  <Link href={`/generations/${g.slug}`}>
                    {code} overview
                    <ArrowRight
                      size={15}
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
