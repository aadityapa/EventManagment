"use client";

import { useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";
import { DUR, EASE, useSafeReducedMotion } from "@/lib/motion";

export type ChapterRailChapter = {
  /** Element id of the section this chapter points at (no leading "#"). */
  id: string;
  /** Short chapter label, e.g. "Welcome". */
  label: string;
};

type ChapterRailProps = {
  /** Page chapters in document order; ids missing from the DOM are skipped. */
  chapters: ChapterRailChapter[];
};

/**
 * Chapter indicator rail — igloo.inc-style "where you are in the journey",
 * kept luxury: a 1px hairline on the left edge whose gold fill mirrors overall
 * page scroll, with 4px gold-bordered dots per chapter. Only the active
 * chapter shows its two-digit folio and label.
 *
 * Desktop lg+ only. The <nav> itself is pointer-events-none so it never blocks
 * content; only the chapter links accept the pointer. Server-rendered static
 * with progress at 0 and the first chapter active, then an
 * IntersectionObserver promotes whichever observed section is most in view
 * (by visible height). Below-fold homepage sections mount lazily, so a
 * MutationObserver keeps looking for ids that are not in the DOM yet and
 * silently gives up on ones that never appear.
 *
 * Motion: the fill is a transform-only scaleY bound directly to
 * useScroll().scrollYProgress (no spring — it mirrors scroll position, which
 * also holds under reduced motion); label/dot swaps are opacity/transform
 * with duration 0 for reduced-motion visitors, and smooth scrolling becomes
 * instant for them.
 */
export function ChapterRail({ chapters }: ChapterRailProps) {
  const reduced = useSafeReducedMotion();
  const { scrollYProgress } = useScroll();
  const [activeId, setActiveId] = useState(chapters[0]?.id ?? "");

  // Re-run only when the set of ids changes, not on every parent render with
  // a fresh array literal. Ids are DOM ids, so "|" is a safe joiner.
  const idsKey = chapters.map((chapter) => chapter.id).join("|");

  useEffect(() => {
    const ids = idsKey ? idsKey.split("|") : [];
    if (ids.length === 0) return;

    const observed = new Map<string, HTMLElement>();
    let current = "";

    // Rank every observed section by its visible height inside the viewport;
    // the tallest visible one is the active chapter. Recomputing all rects on
    // each callback (a handful of sections) keeps the ranking accurate even
    // for sections taller than the viewport, whose own thresholds fire rarely.
    const rank = () => {
      const viewport = window.innerHeight || 1;
      let bestId = "";
      let bestVisible = 0;
      for (const id of ids) {
        const element = observed.get(id);
        if (!element) continue;
        const rect = element.getBoundingClientRect();
        const visible = Math.min(rect.bottom, viewport) - Math.max(rect.top, 0);
        if (visible > bestVisible) {
          bestVisible = visible;
          bestId = id;
        }
      }
      if (bestId && bestId !== current) {
        current = bestId;
        setActiveId(bestId);
      }
    };

    const io = new IntersectionObserver(rank, {
      threshold: [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1],
    });

    /** Observe every id present in the DOM; true while some are still missing. */
    const tryObserve = () => {
      let missing = false;
      for (const id of ids) {
        if (observed.has(id)) continue;
        const element = document.getElementById(id);
        if (element) {
          observed.set(id, element);
          io.observe(element);
        } else {
          missing = true;
        }
      }
      return missing;
    };

    let mutations: MutationObserver | undefined;
    if (tryObserve()) {
      mutations = new MutationObserver(() => {
        if (!tryObserve()) {
          mutations?.disconnect();
          mutations = undefined;
        } else {
          rank();
        }
      });
      mutations.observe(document.body, { childList: true, subtree: true });
    }
    rank();

    return () => {
      io.disconnect();
      mutations?.disconnect();
    };
  }, [idsKey]);

  if (chapters.length === 0) return null;

  // Navigation is the plain <a href="#id"> default: the hash lands in the URL
  // (deep links, back button, :target), focus moves per the spec, and the
  // global `html { scroll-behavior: smooth }` + reduced-motion override +
  // `[id] { scroll-margin-top }` already handle the scrolling itself.
  return (
    <nav
      aria-label="Page chapters"
      className="pointer-events-none fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 select-none lg:block xl:left-6"
    >
      <div className="flex items-stretch gap-4">
        {/* Hairline track with transform-only gold scroll-progress fill. */}
        <div
          aria-hidden="true"
          className="relative w-px overflow-hidden bg-[var(--glitz-border)]"
        >
          <motion.span
            className="absolute inset-0 origin-top bg-[var(--glitz-gold)]"
            style={{ scaleY: scrollYProgress }}
          />
        </div>

        <ul className="flex flex-col gap-3">
          {chapters.map((chapter, index) => {
            const isActive = chapter.id === activeId;
            const folio = String(index + 1).padStart(2, "0");
            return (
              <li key={chapter.id} className="flex h-6 items-center">
                <a
                  href={`#${chapter.id}`}
                  aria-label={`Go to ${chapter.label}`}
                  aria-current={isActive ? "true" : undefined}
                  className="group pointer-events-auto flex h-full items-center gap-3 px-1 outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[var(--glitz-gold)]"
                >
                  <span className="relative block h-1 w-1 shrink-0 rounded-full border border-[var(--glitz-gold)]/60 transition-transform duration-300 group-hover:scale-150 group-focus-visible:scale-150 motion-reduce:transition-none">
                    {/* Gold fill fades in instead of recoloring the border —
                        opacity-only, zero paint-layout churn. */}
                    <motion.span
                      className="absolute inset-0 rounded-full bg-[var(--glitz-gold)]"
                      animate={{ opacity: isActive ? 1 : 0 }}
                      transition={
                        reduced ? { duration: 0 } : { duration: DUR.fast, ease: EASE.out }
                      }
                    />
                  </span>
                  {/* Folio + label, visible for the active chapter only. The
                      link's aria-label already names the destination, so the
                      visual copy stays decorative. */}
                  <motion.span
                    aria-hidden="true"
                    className="pointer-events-none flex items-baseline gap-2 whitespace-nowrap"
                    animate={{ opacity: isActive ? 1 : 0, x: isActive ? 0 : -6 }}
                    transition={
                      reduced ? { duration: 0 } : { duration: DUR.fast, ease: EASE.luxe }
                    }
                  >
                    <span className="font-[family-name:var(--font-cinzel)] text-[0.6rem] leading-none tracking-[0.2em] text-[var(--glitz-gold)]">
                      {folio}
                    </span>
                    <span className="text-[0.6rem] uppercase leading-none tracking-[0.2em] text-secondary">
                      {chapter.label}
                    </span>
                  </motion.span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
