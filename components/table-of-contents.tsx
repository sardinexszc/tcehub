'use client';
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
/** Scroll-spy table of contents: highlights the section currently being read. */
export function TableOfContents({
  sections,
  title = 'In this guide',
}: {
  sections: { id: string; title: string }[];
  title?: string;
}) {
  const [active, setActive] = useState(sections[0]?.id);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-20% 0px -65% 0px' },
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [sections]);
  return (
    <nav aria-label="Table of contents" className="glass rounded-3xl p-5">
      <h2 className="meta mb-3">{title}</h2>
      <ul className="grid gap-1 text-sm">
        {sections.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              aria-current={active === s.id ? 'location' : undefined}
              className={cn(
                'relative isolate block rounded-xl px-3 py-2 transition-colors',
                active === s.id
                  ? 'text-foreground'
                  : 'text-muted hover:text-foreground',
              )}
            >
              {active === s.id && (
                <motion.span
                  layoutId="toc-pill"
                  className="absolute inset-0 -z-10 rounded-xl border-l-2 border-accent bg-white/[0.07]"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              {s.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
