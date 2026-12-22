"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { motion, useInView, type TargetAndTransition, type Variants } from "framer-motion";
import {
  reveal,
  revealLeft,
  revealRight,
  fade,
  scaleIn,
} from "./variants";
import { useSafeReducedMotion } from "./use-safe-reduced-motion";

const PRESETS = {
  reveal,
  left: revealLeft,
  right: revealRight,
  fade,
  scale: scaleIn,
} satisfies Record<string, Variants>;

const TAGS = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  li: motion.li,
  span: motion.span,
  p: motion.p,
} as const;

export type RevealPreset = keyof typeof PRESETS;
export type RevealTag = keyof typeof TAGS;

interface ScrollRevealProps {
  children: ReactNode;
  /** Reveal grammar preset. Default `reveal`. */
  preset?: RevealPreset;
  /** Extra delay in seconds applied to this element's transition. */
  delay?: number;
  /** Render element. Default `div`. */
  as?: RevealTag;
  className?: string;
  /** Re-trigger on every entry. Default once. */
  once?: boolean;
  /** Visibility amount [0..1] before triggering. Default 0.08. */
  amount?: number;
}

// Eager reveal: trigger slightly BEFORE the element enters the viewport so
// fast scrollers never see blank sections; short fallback self-heals the rest.
const VIEWPORT_MARGIN = "0px 0px 120px 0px";
const FALLBACK_MS = 1200;

/** Resting (fully visible) state, applied instantly for reduced-motion visitors. */
const REDUCED_VISIBLE: TargetAndTransition = {
  opacity: 1,
  x: 0,
  y: 0,
  scale: 1,
  transition: { duration: 0 },
};

/**
 * V4 scroll reveal wrapper. Plays a shared reveal preset when scrolled into
 * view. Falls back to visible after timeout so sections never stay blank.
 *
 * The same motion element is rendered on the server, during hydration and
 * afterwards, so the server's `opacity:0` style is always driven to the visible
 * state by framer-motion — reduced-motion visitors get it instantly.
 */
export function ScrollReveal({
  children,
  preset = "reveal",
  delay = 0,
  as = "div",
  className,
  once = true,
  amount = 0.08,
}: ScrollRevealProps) {
  const reduced = useSafeReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once, amount, margin: VIEWPORT_MARGIN });
  const [fallbackVisible, setFallbackVisible] = useState(false);

  useEffect(() => {
    if (reduced || inView) return;
    const timer = window.setTimeout(() => setFallbackVisible(true), FALLBACK_MS);
    return () => window.clearTimeout(timer);
  }, [reduced, inView]);

  const visible = inView || fallbackVisible;
  const MotionTag = TAGS[as];

  return (
    <MotionTag
      ref={ref as never}
      className={className}
      variants={PRESETS[preset]}
      initial="hidden"
      animate={reduced ? REDUCED_VISIBLE : visible ? "visible" : "hidden"}
      transition={delay ? { delay } : undefined}
    >
      {children}
    </MotionTag>
  );
}
