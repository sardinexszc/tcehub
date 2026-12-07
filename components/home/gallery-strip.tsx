'use client';
import { altFor } from '@/lib/photos';
import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { Images } from 'lucide-react';
import type { Gallery } from '@/lib/mock-data';
/** Drag (or swipe) sideways through albums. A drag never triggers the link underneath. */
export function GalleryStrip({ galleries }: { galleries: Gallery[] }) {
  const bounds = useRef<HTMLDivElement>(null);
  const dragged = useRef(false);
  return (
    <div ref={bounds} className="overflow-hidden">
      <motion.ul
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
    </div>
  );
}
