'use client';
import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import * as Dialog from '@radix-ui/react-dialog';
import { CornerDownLeft, Search } from 'lucide-react';
import { search } from '@/lib/search';
import { cn } from '@/lib/utils';
const suggestions = ['XV40', 'detailing', 'Quezon City', 'cruise', 'buying'];
/** Site-wide quick search. Opens with Ctrl/⌘+K or "/". */
export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const results = useMemo(() => search(query, 8), [query]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing =
        e.target instanceof HTMLElement &&
        (e.target.isContentEditable ||
          ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName));
      if (
        (e.key === 'k' && (e.metaKey || e.ctrlKey)) ||
        (e.key === '/' && !typing)
      ) {
        e.preventDefault();
        onOpenChange(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onOpenChange]);
  const go = (href: string) => {
    onOpenChange(false);
    setQuery('');
    router.push(href);
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (results[active]) go(results[active].href);
      else if (query.trim())
        go(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] animate-fade-in bg-background/60 backdrop-blur-sm" />
        <Dialog.Content
          aria-describedby={undefined}
          className="glass-strong fixed left-1/2 top-[18vh] z-[60] w-[min(640px,calc(100vw-2rem))] -translate-x-1/2 animate-fade-in overflow-hidden rounded-2xl"
        >
          <Dialog.Title className="sr-only">Search TCEHub</Dialog.Title>
          <div className="flex items-center gap-3 border-b border-ink/10 px-4">
            <Search size={18} aria-hidden="true" className="text-muted" />
            <input
              autoFocus
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={onKeyDown}
              placeholder="Search shops, journals, meets, generations…"
              aria-label="Search"
              role="combobox"
              aria-expanded={results.length > 0}
              aria-controls="palette-results"
              aria-activedescendant={
                results[active] ? `palette-${active}` : undefined
              }
              className="h-14 flex-1 bg-transparent text-base outline-none placeholder:text-muted focus-visible:ring-0"
            />
            <kbd className="hidden rounded-md border border-ink/15 px-1.5 py-0.5 text-[11px] text-muted sm:block">
              Esc
            </kbd>
          </div>
          {query.trim() ? (
            <ul
              id="palette-results"
              role="listbox"
              className="max-h-[50vh] overflow-y-auto p-2"
            >
              {results.map((r, i) => (
                <li
                  key={r.href}
                  id={`palette-${i}`}
                  role="option"
                  aria-selected={i === active}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => go(r.href)}
                  className={cn(
                    'flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5',
                    i === active && 'bg-ink/10',
                  )}
                >
                  <span className="w-20 shrink-0 text-[11px] font-semibold uppercase tracking-[0.08em] text-accent-soft">
                    {r.kind}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold">
                      {r.title}
                    </span>
                    <span className="block truncate text-xs capitalize text-muted">
                      {r.detail}
                    </span>
                  </span>
                  {i === active && (
                    <CornerDownLeft
                      size={14}
                      aria-hidden="true"
                      className="text-muted"
                    />
                  )}
                </li>
              ))}
              {!results.length && (
                <li className="px-3 py-6 text-sm text-muted">
                  No matches for “{query}”.
                </li>
              )}
              <li>
                <button
                  type="button"
                  onClick={() =>
                    go(`/search?q=${encodeURIComponent(query.trim())}`)
                  }
                  className="mt-1 w-full cursor-pointer rounded-xl px-3 py-2.5 text-left text-sm text-muted hover:bg-ink/10 hover:text-foreground"
                >
                  See all results for “{query.trim()}”
                </button>
              </li>
            </ul>
          ) : (
            <div className="p-4">
              <p className="meta mb-3">Try</p>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className="chip"
                    onClick={() => setQuery(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
