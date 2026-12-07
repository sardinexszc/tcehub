'use client';
import { altFor } from '@/lib/photos';
import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { animate, motion, useMotionValue } from 'motion/react';
import { ChevronLeft, ChevronRight, Images } from 'lucide-react';
import type { Gallery } from '@/lib/mock-data';
/** Drag (or swipe) sideways through albums. A drag never triggers the link underneath. */
export function GalleryStrip({ galleries }: { galleries: Gallery[] }) {
  const bounds = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const dragged = useRef(false);
  const x = useMotionValue(0);
  /** Slide by most of a screen, never past either end. */
  const step = (dir: 1 | -1) => {
    const view = bounds.current?.clientWidth ?? 0;
    const max = Math.max(0, (list.current?.scrollWidth ?? 0) - view);
    const to = Math.min(0, Math.max(-max, x.get() - dir * view * 0.8));
    animate(x, to, { type: 'spring', stiffness: 260, damping: 34 });
  };
  return (
    <div>
      <div ref={bounds} className="relative overflow-hidden">
        <motion.ul
          ref={list}
          style={{ x }}
          drag="x"
          dragConstraints={bounds}
          dragElastic={0.08}
          onDragStart={() => (dragged.current = true)}
          onDragEnd={() => setTimeout(() => (dragged.current = false), 0)}
          className="flex w-max cursor-grab gap-4 active:cursor-grabbing"
        >
          {galleries.map((g, i) => (
            <motion.li
              key={g.id}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: i * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={
                i % 2 ? 'w-[260px] md:w-[300px]' : 'w-[300px] md:w-[380px]'
              }
            >
              <Link
                href={`/galleries/${g.slug}`}
                draggable={false}
                onClick={(e) => dragged.current && e.preventDefault()}
                className="glass group block overflow-hidden rounded-2xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={g.coverImage}
                    alt={altFor(g.coverImage, g.title)}
                    fill
                    draggable={false}
                    sizes="380px"
                    className="pointer-events-none object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="glass-chip absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium">
                    <Images size={13} aria-hidden="true" />
                    {g.images.length} photos
                  </span>
                </div>
                <p className="p-4 text-sm font-semibold">{g.title}</p>
              </Link>
            </motion.li>
          ))}
        </motion.ul>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent md:w-32"
        />
      </div>
      <div className="mt-5 flex gap-2 pr-4 sm:pr-6 md:pr-8">
        {(
          [
            [-1, 'Previous albums', ChevronLeft],
            [1, 'More albums', ChevronRight],
          ] as const
        ).map(([dir, label, Icon]) => (
          <button
            key={dir}
            type="button"
            aria-label={label}
            onClick={() => step(dir)}
            className="glass grid size-11 place-items-center rounded-full transition-colors hover:border-accent/60 hover:bg-accent/20"
          >
            <Icon size={18} aria-hidden="true" />
          </button>
        ))}
      </div>
    </div>
  );
}
