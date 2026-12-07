'use client';
import { motion, useScroll, useSpring } from 'motion/react';
/** Thin bar under the navbar that fills as the reader scrolls the page. */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-accent via-accent-soft to-amber-300"
    />
  );
}
