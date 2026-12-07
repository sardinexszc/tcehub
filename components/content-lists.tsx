'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  journals,
  events,
  galleries,
  guides,
  generations,
  demoToday,
} from '@/lib/mock-data';
import {
  JournalCard,
  EventRow,
  GalleryCard,
  GuideCard,
} from '@/components/content-cards';
import { FilterSelect } from '@/components/filter-bar';
import { EmptyState } from '@/components/empty-state';
import { cn } from '@/lib/utils';
const ease = [0.22, 1, 0.36, 1] as const;
/** Grid whose items animate in, out, and into their new positions when a filter changes. */
function AnimatedGrid({
  items,
  className = 'content-grid',
  empty,
}: {
  items: { key: string; node: React.ReactNode }[];
  className?: string;
  empty: React.ReactNode;
}) {
  return (
    <motion.div layout className={className}>
      <AnimatePresence mode="popLayout">
        {items.map(({ key, node }, i) => (
          <motion.div
            key={key}
            layout
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.45, ease, delay: i * 0.04 }}
          >
            {node}
          </motion.div>
        ))}
      </AnimatePresence>
      {!items.length && empty}
    </motion.div>
  );
}
export function JournalList() {
  const [tag, setTag] = useState('all');
  const list = journals.filter((j) => tag === 'all' || j.tags.includes(tag));
  return (
    <>
      <div
        role="group"
        aria-label="Filter by tag"
        className="mb-8 flex flex-wrap gap-2"
      >
        {['all', ...new Set(journals.flatMap((j) => j.tags))].map((t) => (
          <button
            key={t}
            type="button"
            className="chip"
            aria-pressed={tag === t}
            onClick={() => setTag(t)}
          >
            {t === 'all' ? 'All stories' : t}
          </button>
        ))}
      </div>
      <AnimatedGrid
        items={list.map((j) => ({
          key: j.id,
          node: <JournalCard journal={j} />,
        }))}
        empty={<EmptyState />}
      />
    </>
  );
}
export function EventList() {
  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming');
  const list = events
    .filter((e) =>
      tab === 'upcoming' ? e.date >= demoToday : e.date < demoToday,
    )
    .sort((a, b) =>
      tab === 'upcoming'
        ? a.date.localeCompare(b.date)
        : b.date.localeCompare(a.date),
    );
  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div
          className="glass inline-flex rounded-full p-1"
          role="tablist"
          aria-label="Event timeline"
        >
          {(['upcoming', 'past'] as const).map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              id={`tab-${t}`}
              aria-controls="event-panel"
              aria-selected={tab === t}
              tabIndex={tab === t ? 0 : -1}
              onClick={() => setTab(t)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                  const next = t === 'past' ? 'upcoming' : 'past';
                  setTab(next);
                  document.getElementById(`tab-${next}`)?.focus();
                }
              }}
              className={cn(
                'relative isolate h-10 min-w-28 cursor-pointer rounded-full px-5 text-sm font-semibold capitalize transition-colors',
                tab === t ? 'text-white' : 'text-muted hover:text-foreground',
              )}
            >
              {tab === t && (
                <motion.span
                  layoutId="event-tab"
                  className="absolute inset-0 -z-10 rounded-full bg-accent shadow-[0_6px_24px_-6px_hsl(var(--accent)/0.8)]"
                  transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                />
              )}
              {t}
            </button>
          ))}
        </div>
        <p className="text-[13px] text-muted">
          Dates relative to Oct 13, 2026 (demo calendar). All events are
          fictional.
        </p>
      </div>
      <div id="event-panel" role="tabpanel" aria-labelledby={`tab-${tab}`}>
        <AnimatedGrid
          className="grid gap-3"
          items={list.map((e) => ({ key: e.id, node: <EventRow event={e} /> }))}
          empty={<EmptyState title="No events yet" />}
        />
      </div>
    </>
  );
}
export function GalleryList() {
  return (
    <AnimatedGrid
      items={galleries.map((g) => ({
        key: g.id,
        node: <GalleryCard gallery={g} />,
      }))}
      empty={<EmptyState />}
    />
  );
}
export function GuideList() {
  const [generation, setGeneration] = useState('all');
  const list = guides.filter(
    (g) => generation === 'all' || g.generation === generation,
  );
  return (
    <>
      <div className="mb-8 max-w-xs">
        <FilterSelect
          label="Generations"
          options={generations}
          value={generation}
          onChange={setGeneration}
        />
      </div>
      <AnimatedGrid
        items={list.map((g) => ({ key: g.id, node: <GuideCard guide={g} /> }))}
        empty={<EmptyState title="No guides for this generation yet" />}
      />
    </>
  );
}
