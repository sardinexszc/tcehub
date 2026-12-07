'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { EmptyState } from '@/components/empty-state';
import { search, type SearchKind } from '@/lib/search';
const kinds: SearchKind[] = [
  'Shop',
  'Generation',
  'Journal',
  'Event',
  'Guide',
  'Gallery',
  'Page',
];
const suggestions = ['XV40', 'aircon', 'Quezon City', 'timing belt', 'meet'];
export function SearchResults({ initial = '' }: { initial?: string }) {
  const [q, setQ] = useState(initial);
  const [kind, setKind] = useState<SearchKind | 'All'>('All');
  const router = useRouter();
  const path = usePathname();
  const all = useMemo(() => search(q), [q]);
  const results = kind === 'All' ? all : all.filter((r) => r.kind === kind);
  const update = (v: string) => {
    setQ(v);
    router.replace(v ? `${path}?q=${encodeURIComponent(v)}` : path, {
      scroll: false,
    });
  };
  return (
    <div>
      <div className="glass rounded-3xl p-3 md:p-4">
        <div className="relative">
          <Search
            size={18}
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-3.5 text-muted"
          />
          <Input
            type="search"
            autoFocus
            aria-label="Search TCEHub"
            placeholder="Shops, generations, guides, events…"
            className="pl-11"
            value={q}
            onChange={(e) => update(e.target.value)}
          />
        </div>
        <div
          role="group"
          aria-label="Filter by type"
          className="mt-3 flex flex-wrap gap-2 border-t border-white/10 pt-3"
        >
          {(['All', ...kinds] as const).map((k) => {
            const n =
              k === 'All' ? all.length : all.filter((r) => r.kind === k).length;
            return (
              <button
                key={k}
                type="button"
                aria-pressed={kind === k}
                onClick={() => setKind(k)}
                className="chip"
              >
                {k === 'All' ? 'All' : k === 'Gallery' ? 'Galleries' : `${k}s`}
                {q && (
                  <span className="ml-1.5 tabular-nums opacity-60">{n}</span>
                )}
              </button>
            );
          })}
        </div>
      </div>
      {!q.trim() ? (
        <div className="mt-10 text-center">
          <p className="text-muted">Try one of these:</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {suggestions.map((s) => (
              <button
                key={s}
                type="button"
                className="chip"
                onClick={() => update(s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      ) : results.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title={`No results for “${q}”`}
            description="Check the spelling, or try a generation code like XV30."
          />
        </div>
      ) : (
        <>
          <p className="meta mb-4 mt-8" aria-live="polite">
            {results.length} result{results.length === 1 ? '' : 's'}
          </p>
          <ul className="grid gap-2">
            <AnimatePresence initial={false} mode="popLayout">
              {results.map((r) => (
                <motion.li
                  key={r.href}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25 }}
                >
                  <Link
                    href={r.href}
                    className="glass glass-hover group flex items-center gap-4 rounded-2xl px-5 py-4"
                  >
                    <span className="w-24 shrink-0 text-xs font-semibold uppercase tracking-[0.08em] text-accent-soft">
                      {r.kind}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold">
                        {r.title}
                      </span>
                      <span className="block truncate text-sm text-muted">
                        {r.detail}
                      </span>
                    </span>
                    <ArrowRight
                      size={16}
                      aria-hidden="true"
                      className="shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-foreground"
                    />
                  </Link>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </>
      )}
    </div>
  );
}
export function SearchResultsFromURL() {
  const q = useSearchParams().get('q') ?? '';
  return <SearchResults initial={q} />;
}
