"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useSafeReducedMotion } from "@/lib/motion";

/**
 * Quiet "Scroll to discover" cue at the hero's bottom edge. Purely decorative
 * (aria-hidden): tracked uppercase text over a thin gold line that gently
 * pulses (transform-only, 2.4s loop). The whole cue fades out as scrolling
 * begins, driven by the same hero scroll progress the backdrop zoom uses —
 * the inset-0 tracker shares the hero section's rect. It lives inside the
 * hero's bottom padding zone (pointer-events-none, so CTAs stay tappable) and
 * hides entirely on short viewports.
 */
export function HeroScrollCue() {
  const reduced = useSafeReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  // Same progress definition as the backdrop zoom: 0 while the hero rests at
  // the viewport top → 1 once it has scrolled away.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.18], [1, 0]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 [@media(max-height:640px)]:hidden"
    >
      <motion.div
        style={{ opacity }}
        className="absolute inset-x-0 bottom-3 flex flex-col items-center gap-1.5 sm:bottom-6"
      >
        <span className="text-[0.7rem] uppercase leading-none tracking-[0.18em] text-white/45">
          Scroll to discover
        </span>
        <motion.span
          className="h-7 w-px origin-top bg-[var(--glitz-gold)]/60"
          animate={reduced ? { y: 0, scaleY: 1 } : { y: [0, 6, 0], scaleY: [1, 0.65, 1] }}
          transition={
            reduced
              ? { duration: 0 }
              : { duration: 2.4, ease: "easeInOut", repeat: Infinity }
          }
        />
      </motion.div>
    </div>
  );
}
