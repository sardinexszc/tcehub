'use client';
import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { photo } from '@/lib/photos';
/** Full-bleed photo break between sections, with a slow parallax drift. */
export function PhotoBand() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  return (
    <section ref={ref} aria-label="At the meet" className="container-shell">
      <div className="theme-dark relative isolate flex min-h-[420px] items-end overflow-hidden rounded-3xl bg-background md:min-h-[560px]">
        <motion.div
          style={{ y }}
          className="absolute -inset-y-[10%] inset-x-0 -z-10"
        >
          <Image
            src={photo.nightMeet.src}
            alt={photo.nightMeet.alt}
            fill
            sizes="100vw"
            className="object-cover object-[50%_60%]"
          />
        </motion.div>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/50 to-transparent"
        />
        <div className="w-full px-6 pb-10 md:px-12 md:pb-14">
          <p className="eyebrow">At the meet</p>
          <p className="display mt-4 max-w-3xl text-4xl leading-[1.02] md:text-6xl">
            Every generation parks together.
          </p>
          <p className="mt-4 max-w-md leading-7 text-foreground/80">
            From a 1990s XV10 to a brand-new XV80, owners share one car park,
            one coffee line, and a lot of advice.
          </p>
          <Link
            href="/events"
            className="group mt-6 inline-flex items-center gap-2 font-semibold"
          >
            See the next meet
            <ArrowRight
              size={16}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
