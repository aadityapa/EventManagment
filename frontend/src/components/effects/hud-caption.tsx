"use client";

import { motion, type Transition } from "framer-motion";
import { useSafeReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

type HudCaptionProps = {
  /** Caption line, rendered uppercase with wide tracking. */
  text: string;
  /** Optional stagger index; each step nudges the entrance delay. */
  index?: number;
  /** Hide the caption from assistive tech when it repeats visible card text. */
  decorative?: boolean;
  className?: string;
};

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const VIEWPORT = { once: true, amount: 0.4 } as const;
const INSTANT: Transition = { duration: 0 };

/**
 * Measuring-line annotation under a gallery card — a thin gold hairline that
 * draws in from the left with a tiny diamond marker, then a small tracked
 * caption fading in just after. Inspired by igloo.inc's ice-block labels,
 * kept luxury rather than techy.
 *
 * Transform/opacity only: the hairline row and caption line always occupy
 * their full layout space, so there is zero layout shift. Reduced-motion
 * visitors get the final state instantly via an `animate` override.
 */
export function HudCaption({ text, index = 0, decorative, className }: HudCaptionProps) {
  const reduced = useSafeReducedMotion();
  const delay = (index % 6) * 0.07;

  return (
    <div className={cn("mt-3 select-none", className)}>
      <div className="flex h-1 items-center" aria-hidden>
        <motion.span
          className="h-1 w-1 shrink-0 rotate-45 bg-[var(--glitz-gold)]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          animate={reduced ? { opacity: 1, transition: INSTANT } : undefined}
          viewport={VIEWPORT}
          transition={{ duration: 0.35, delay, ease: EASE_OUT }}
        />
        {/* Opacity keyframe included so the root layout's noscript reveal CSS
            (keyed on inline `opacity:0`) also un-hides the hairline without JS. */}
        <motion.span
          className="ml-1.5 h-px flex-1 origin-left bg-[var(--glitz-gold)]/40"
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          animate={reduced ? { scaleX: 1, opacity: 1, transition: INSTANT } : undefined}
          viewport={VIEWPORT}
          transition={{ duration: 0.7, delay, ease: EASE_OUT }}
        />
      </div>
      <motion.span
        className="mt-2 block text-[0.65rem] uppercase tracking-[0.2em] text-muted"
        aria-hidden={decorative || undefined}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        animate={reduced ? { opacity: 1, transition: INSTANT } : undefined}
        viewport={VIEWPORT}
        transition={{ duration: 0.5, delay: delay + 0.15, ease: EASE_OUT }}
      >
        {text}
      </motion.span>
    </div>
  );
}
