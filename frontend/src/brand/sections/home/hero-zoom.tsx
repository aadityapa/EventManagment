"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useSafeReducedMotion } from "@/lib/motion";

/** How far the backdrop has grown once the hero has fully scrolled away. */
const ZOOM_MAX = 1.1;

/**
 * Scroll-linked slow zoom for the hero backdrop. As the visitor scrolls the
 * hero away the layer scales 1 → 1.10 (transform/opacity only, GPU-friendly).
 * The wrapper server-renders at scale 1 so the LCP slide underneath is
 * byte-for-byte untouched; reduced motion pins the scale to 1 on the same
 * element, so there is never a hydration mismatch.
 */
export function HeroZoom({ children }: { children: ReactNode }) {
  const reduced = useSafeReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  // 0 while the hero rests at the top of the viewport → 1 once its bottom
  // edge reaches the viewport top.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const raw = useTransform(scrollYProgress, [0, 1], [1, ZOOM_MAX]);
  // Recomputed on every render, so flipping `reduced` immediately pins 1.
  const scale = useTransform(raw, (v) => (reduced ? 1 : v));

  return (
    <motion.div
      ref={ref}
      className="absolute inset-0 will-change-transform"
      style={{ scale }}
    >
      {children}
    </motion.div>
  );
}
