'use client';
import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowRight, CalendarDays, ChevronDown, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CountUp } from '@/components/motion/count-up';
import type { Event } from '@/lib/mock-data';
import { photo } from '@/lib/photos';
const ease = [0.22, 1, 0.36, 1] as const;
const headline = ['The', 'Camry', 'owners’', 'hub'];
export function HomeHero({
  next,
  daysToNext,
  nextLabel,
  stats,
}: {
  next?: Event;
  daysToNext: number;
  nextLabel: string;
  stats: { label: string; value: number; href: string }[];
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.18]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  // Pointer parallax: background drifts with the cursor, the glass card drifts against it.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 18 });
  const sy = useSpring(py, { stiffness: 60, damping: 18 });
  const bgX = useTransform(sx, (v) => v * -18);
  const bgYp = useTransform(sy, (v) => v * -12);
  const cardX = useTransform(sx, (v) => v * 14);
  const cardY = useTransform(sy, (v) => v * 10);
  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== 'mouse') return;
    px.set(e.clientX / window.innerWidth - 0.5);
    py.set(e.clientY / window.innerHeight - 0.5);
  };
  return (
    <section
      ref={ref}
      onPointerMove={onMove}
      aria-labelledby="hero-title"
      className="theme-dark relative -mt-24 flex min-h-[100svh] items-end overflow-hidden pb-16 pt-32 md:items-center md:pb-24"
    >
      <motion.div
        aria-hidden="true"
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 -z-10"
      >
        <motion.div style={{ x: bgX, y: bgYp }} className="absolute -inset-8">
          <Image
            src={photo.sunsetPink.src}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[70%_60%]"
          />
        </motion.div>
      </motion.div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,hsl(var(--background))_0%,hsl(var(--background)/0.55)_35%,hsl(var(--background)/0.2)_70%,hsl(var(--background)/0.6)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_60%,hsl(var(--background)/0.85),transparent_60%)]"
      />
      <motion.div
        style={{ opacity: fade }}
        className="container-shell grid items-end gap-10 lg:grid-cols-[1.35fr_1fr]"
      >
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            Toyota Camry owners · Philippines
          </motion.p>
          <h1
            id="hero-title"
            className="display mt-6 text-[3.4rem] uppercase sm:text-7xl lg:text-[6.5rem]"
          >
            {headline.map((word, i) => (
              <span
                key={word}
                className="inline-block overflow-hidden pb-1 pr-[0.22em] align-bottom"
              >
                <motion.span
                  className={
                    i === 2
                      ? 'inline-block text-accent-soft'
                      : 'text-gradient inline-block'
                  }
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, ease, delay: 0.15 + i * 0.09 }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.55 }}
            className="mt-6 max-w-lg text-base leading-7 text-foreground/80 md:text-lg"
          >
            Find shops that know your generation, read owners’ build journals,
            and meet other Camry drivers around Luzon.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.7 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Button asChild className="group h-12 px-6">
              <Link href="/shops">
                Find a shop
                <ArrowRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-12 px-6">
              <Link href="/generations">Explore generations</Link>
            </Button>
          </motion.div>
        </div>
        <motion.div
          style={{ x: cardX, y: cardY }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease, delay: 0.45 }}
          className="lg:justify-self-end"
        >
          {next && (
            <Link
              href={`/events/${next.slug}`}
              className="glass glass-hover group block w-full max-w-sm rounded-3xl p-5"
            >
              <span className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                  <CalendarDays size={14} aria-hidden="true" />
                  Next meet
                </span>
                <span className="rounded-full bg-accent/20 px-2.5 py-1 text-xs font-semibold text-accent-soft">
                  {daysToNext === 0 ? 'Today' : `In ${daysToNext} days`}
                </span>
              </span>
              <span className="display mt-4 block text-3xl">{next.title}</span>
              <span className="mt-2 block text-sm text-foreground/80">
                {nextLabel}
              </span>
              <span className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                <MapPin size={13} aria-hidden="true" />
                {next.location}
              </span>
              <span className="mt-5 flex items-center gap-1.5 text-sm font-semibold">
                Event details
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                />
              </span>
            </Link>
          )}
          <div className="mt-3 grid max-w-sm grid-cols-3 gap-3">
            {stats.map((s) => (
              <Link
                key={s.label}
                href={s.href}
                className="glass glass-hover rounded-2xl px-3 py-3 text-center"
              >
                <CountUp
                  value={s.value}
                  className="display block text-3xl tabular-nums"
                />
                <span className="mt-1 block text-[11px] text-muted">
                  {s.label}
                </span>
              </Link>
            ))}
          </div>
        </motion.div>
      </motion.div>
      <motion.a
        href="#generations"
        aria-label="Scroll to generations"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{
          opacity: { delay: 1.2 },
          y: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute inset-x-0 bottom-5 mx-auto hidden w-fit rounded-full p-2 text-muted hover:text-foreground md:block"
      >
        <ChevronDown size={22} aria-hidden="true" />
      </motion.a>
    </section>
  );
}
