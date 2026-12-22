"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useSafeReducedMotion } from "./use-safe-reduced-motion";

interface ParallaxProps {
  children: ReactNode;
  /**
   * Travel distance in px across the scroll range. Positive = element moves
   * down slower than scroll (recedes); negative = moves up faster (advances).
   * Default 80.
   */
  distance?: number;
  /** Shorthand depth layer — overrides distance when set. */
  layer?: "bg" | "mid" | "fg";
  /** Parallax axis. Default `y`. */
  axis?: "x" | "y";
  className?: string;
}

const LAYER_DISTANCE: Record<NonNullable<ParallaxProps["layer"]>, number> = {
  bg: 90,
  mid: 40,
  fg: -20,
};

/**
 * V4/V5 scroll-linked parallax layer. Maps the element's scroll progress through
 * the viewport to a translate offset, smoothed with a spring. Honours
 * reduced-motion by pinning the offset to 0.
 *
 * Always renders the same motion element (server, hydration and after) so the
 * server-rendered transform is never orphaned by a hydration mismatch; for
 * reduced-motion visitors the offset motion value simply resolves to 0.
 */
export function Parallax({
  children,
  distance,
  layer,
  axis = "y",
  className,
}: ParallaxProps) {
  const reduced = useSafeReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const travel = distance ?? (layer ? LAYER_DISTANCE[layer] : 80);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const raw = useTransform(scrollYProgress, [0, 1], [-travel, travel]);
  const spring = useSpring(raw, { stiffness: 80, damping: 24, mass: 0.4 });
  // Recomputed on every render, so flipping `reduced` immediately pushes 0
  // (or the live spring value) to the element.
  const value = useTransform(spring, (v) => (reduced ? 0 : v));

  return (
    <motion.div
      ref={ref}
      className={className}
      style={axis === "y" ? { y: value } : { x: value }}
    >
      {children}
    </motion.div>
  );
}
