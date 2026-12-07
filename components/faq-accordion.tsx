'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
export type Faq = { q: string; a: React.ReactNode };
export function FaqAccordion({ items, id }: { items: Faq[]; id: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className="grid gap-2">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <li
            key={item.q}
            className={cn(
              'glass overflow-hidden rounded-2xl transition-colors',
              isOpen && 'border-white/20 bg-white/[0.07]',
            )}
          >
            <h3>
              <button
                type="button"
                id={`${id}-q-${i}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-a-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold"
              >
                {item.q}
                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  className={cn(
                    'grid size-8 shrink-0 place-items-center rounded-full border border-white/10',
                    isOpen && 'border-accent/50 bg-accent/20 text-accent-soft',
                  )}
                >
                  <Plus size={16} aria-hidden="true" />
                </motion.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${id}-a-${i}`}
                  role="region"
                  aria-labelledby={`${id}-q-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="max-w-2xl px-5 pb-5 leading-7 text-foreground/80">
                    {item.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
