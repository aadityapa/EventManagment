"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { useSafeReducedMotion } from "./use-safe-reduced-motion";

/** Total decode time and cadence — short enough to read as a shimmer, not a gimmick. */
const DURATION_MS = 650;
const STEP_MS = 30;

interface DecodeTextProps {
  /** Final label text; also the stable accessible name. */
  text: string;
  className?: string;
}

/**
 * V5 decoding label. Server-renders the real text (crawler- and no-JS-safe),
 * then — once the element is well inside the viewport — plays a short decode
 * pass where positions resolve left to right. Unresolved positions draw from
 * the label's OWN characters (plus "·") so the width stays near-constant and
 * nothing in the layout shifts; spaces always stay spaces.
 *
 * Reduced-motion visitors always see the plain, final text instantly, and
 * assistive tech only ever reads the stable text in the sr-only node (an
 * aria-label would be prohibited on a generic span and is ignored by some
 * screen readers).
 */
export function DecodeText({ text, className }: DecodeTextProps) {
  const reduced = useSafeReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const played = useRef(false);
  // Initial state is the real text on the server AND the first client render,
  // so hydration matches and no-JS visitors never see a scrambled label.
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    // Reduced-motion visitors render the plain text directly (see JSX below);
    // if the preference interrupts a run, the cleanup stops the interval and
    // `played` stays false, so a later run simply resolves to the text again.
    if (reduced || !inView || played.current) return;

    const glyphs = Array.from(text);
    if (glyphs.length === 0) return;
    const pool = Array.from(new Set(glyphs.filter((c) => c !== " ")));
    pool.push("·");
    const steps = Math.max(1, Math.round(DURATION_MS / STEP_MS));

    let tick = 0;
    const interval = window.setInterval(() => {
      tick += 1;
      if (tick >= steps) {
        window.clearInterval(interval);
        played.current = true;
        // Final tick: exactly the original string, verbatim.
        setDisplay(text);
        return;
      }
      const resolved = Math.floor((tick / steps) * glyphs.length);
      setDisplay(
        glyphs
          .map((c, i) => {
            if (i < resolved) return c;
            if (c === " ") return " ";
            return pool[Math.floor(Math.random() * pool.length)];
          })
          .join("")
      );
    }, STEP_MS);

    return () => window.clearInterval(interval);
  }, [inView, reduced, text]);

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{reduced ? text : display}</span>
    </span>
  );
}
