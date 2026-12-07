'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useReducedMotion } from 'motion/react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/motion/reveal';
import { wheelPanVideo } from '@/lib/photos';
/** Muted, looping clip that plays only while on screen. Paused by default for reduced-motion users. */
export function VideoFeature() {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v || reduce || userPaused) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduce, userPaused]);
  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      setUserPaused(false);
      v.play().catch(() => {});
    } else {
      setUserPaused(true);
      v.pause();
    }
  };
  return (
    <div className="glass grid items-center gap-8 overflow-hidden rounded-3xl p-4 md:grid-cols-[minmax(0,340px)_1fr] md:gap-12 md:p-6">
      <Reveal className="relative mx-auto aspect-[9/16] w-full max-w-[340px] overflow-hidden rounded-2xl border border-white/10">
        <video
          ref={ref}
          src={wheelPanVideo.src}
          poster={wheelPanVideo.poster}
          muted
          loop
          playsInline
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          aria-label="Slow pan along the side of a silver Camry XV40 on white six-spoke wheels"
          className="size-full object-cover"
        />
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? 'Pause video' : 'Play video'}
          className="glass-chip absolute bottom-3 right-3 grid size-10 place-items-center rounded-full transition-transform active:scale-95"
        >
          {playing ? (
            <Pause size={16} aria-hidden="true" />
          ) : (
            <Play size={16} aria-hidden="true" />
          )}
        </button>
      </Reveal>
      <Reveal delay={0.1} className="px-2 pb-4 md:px-0 md:pb-0">
        <p className="eyebrow">Member’s car · XV40 3.5Q V6</p>
        <h2 className="display text-gradient mt-3 text-4xl md:text-6xl">
          Lowered, refitted, still a daily
        </h2>
        <p className="mt-4 max-w-md leading-7 text-foreground/80">
          A 2GR-FE V6 Camry, lowered on white six-spoke wheels. See more of it
          in the galleries, from rainy car parks to night meets.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild className="group">
            <Link href="/galleries">
              Browse galleries
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/generations/xv40">About the XV40</Link>
          </Button>
        </div>
      </Reveal>
    </div>
  );
}
