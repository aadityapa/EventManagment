"use client";

import { type ReactNode } from "react";
import { motion, type TargetAndTransition } from "framer-motion";
import { DUR, EASE, reveal, useSafeReducedMotion } from "@/lib/motion";

const HIDDEN = reveal.hidden as TargetAndTransition;
const VISIBLE = reveal.visible as TargetAndTransition;

/** Resting state, applied instantly for reduced-motion visitors. */
const REDUCED_VISIBLE: TargetAndTransition = {
  opacity: 1,
  y: 0,
  transition: { duration: 0, delay: 0 },
};

interface HeroRevealProps {
  children: ReactNode;
  /** Seconds before this block starts revealing — stagger the hero stages. */
  delay?: number;
  className?: string;
}

/**
 * First-load staged reveal for the hero copy (not scroll-triggered — the hero
 * is above the fold). Server-rendered children pass through untouched so the
 * real text stays in the HTML; the wrapper animates opacity/transform only
 * (zero layout shift), and the root layout's noscript CSS force-reveals the
 * inline `opacity:0` for no-JS visitors. The variant transition would
 * override a `transition` prop, so the delay is merged into the target here.
 */
export function HeroReveal({ children, delay = 0, className }: HeroRevealProps) {
  const reduced = useSafeReducedMotion();

  return (
    <motion.div
      className={className}
      initial={HIDDEN}
      animate={
        reduced
          ? REDUCED_VISIBLE
          : { ...VISIBLE, transition: { duration: DUR.slow, ease: EASE.luxe, delay } }
      }
    >
      {children}
    </motion.div>
  );
}
