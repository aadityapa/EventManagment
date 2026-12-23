"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { HERO_FALLBACK } from "@/components/home/hero-carousel-data";
import { HeroZoom } from "@/brand/sections/home/hero-zoom";
import { BLUR_DATA_URL } from "@/lib/images";
import { useSafeReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

const FADE_S = 0.9;
const INTERVAL_MS = 5000;

function slideSrc(index: number, slides: string[], broken: Set<number>) {
  if (broken.has(index)) return HERO_FALLBACK;
  return slides[index] ?? HERO_FALLBACK;
}

function HeroCarouselSlides({
  slideList,
}: {
  slideList: string[];
}) {
  const [active, setActive] = useState(0);
  const [broken, setBroken] = useState<Set<number>>(() => new Set());
  const reducedMotion = useSafeReducedMotion();

  const markBroken = useCallback((index: number) => {
    setBroken((prev) => {
      if (prev.has(index)) return prev;
      const next = new Set(prev);
      next.add(index);
      return next;
    });
  }, []);

  useEffect(() => {
    // Respect prefers-reduced-motion: the backdrop holds on the current slide
    // instead of auto-advancing every 5 seconds. Same markup either way.
    if (reducedMotion) return;
    const tick = () => setActive((i) => (i + 1) % slideList.length);
    const id = window.setInterval(tick, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [slideList.length, reducedMotion]);

  useEffect(() => {
    const next = (active + 1) % slideList.length;
    const src = slideSrc(next, slideList, broken);
    const img = new window.Image();
    img.src = src;
  }, [active, broken, slideList]);

  const resolved = slideSrc(active, slideList, broken);

  return (
    <div className="absolute inset-0 bg-[var(--glitz-bg,#050505)]">
      {/* initial={false}: first slide SSRs at opacity 1 — the LCP image is visible
          immediately instead of waiting for hydration + a 0.9s fade. Only slide
          CHANGES animate. */}
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={`${active}-${resolved}`}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: FADE_S, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src={resolved}
            alt=""
            fill
            priority={active === 0}
            fetchPriority={active === 0 ? "high" : "auto"}
            loading={active === 0 ? "eager" : "lazy"}
            sizes="100vw"
            placeholder="blur"
            blurDataURL={BLUR_DATA_URL}
            className={cn("object-cover object-[center_28%] sm:object-[center_32%]")}
            onError={() => markBroken(active)}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

type HeroCarouselBackgroundProps = {
  slides: string[];
};

/**
 * Client hero background carousel — 5s autoplay (paused for reduced-motion
 * visitors), blur placeholders, Framer Motion fades. Wrapped in a
 * scroll-linked slow zoom (1 → 1.10 as the hero scrolls away); the zoom layer
 * SSRs at scale 1 so the LCP slide's markup and fade are untouched.
 */
export function HeroCarouselBackground({ slides }: HeroCarouselBackgroundProps) {
  const slideList = slides.length > 0 ? slides : [HERO_FALLBACK];
  const slideKey = slideList.join("|");

  return (
    <div className="absolute inset-0" aria-hidden>
      <HeroZoom>
        <HeroCarouselSlides key={slideKey} slideList={slideList} />
      </HeroZoom>
    </div>
  );
}
