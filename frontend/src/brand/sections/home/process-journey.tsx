"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { BrandImage } from "@/brand/primitives/brand-image";
import { BRAND_PROCESS_STEPS } from "@/brand/data/content";
import { BRAND_IMAGES, brandImageById, imageAlt } from "@/brand/data/imagery";
import { DecodeText, ScrollReveal, useSafeReducedMotion } from "@/lib/motion";

/* One photo per chapter, pinned by stable Drive id (re-syncs reshuffle the
   array positions, never the ids) — the ritual detail → the décor concept →
   the technical build → the evening itself → the keepsake portrait, echoing
   Consultation → Wrap-up. Comments quote each frame's manifest alt. */
const CHAPTER_IMAGES = [
  // Consultation — "Three pairs of outstretched arms showing intricate mehndi designs"
  brandImageById("1gPjYLh5nG39vdxbIp8g6ippQwAOsFiEP", BRAND_IMAGES.weddings[5]),
  // Proposal — "Colourful fabric umbrella with garlands beside a red telephone-booth photo prop"
  brandImageById("1Lre8QEM1XfO56HuhSAbtVTv8IMfISOI0", BRAND_IMAGES.venues[7]),
  // Preparation — "Man in blue embroidered kurta and turban beneath a red speaker truss in daylight"
  brandImageById("1KQeemHAZE4FTuPr5CCmDplnxlTDIVSwJ", BRAND_IMAGES.gallery[2]),
  // Event Day — "Women dancing in a warm gold ballroom with sparkling ceiling lights"
  brandImageById("1fZhXmq8-0BqPxt6OdZw0VTBgqAAOE6gP", BRAND_IMAGES.weddings[4]),
  // Wrap-up — "Smiling man in floral kurta holding pink balloons against a pastel backdrop"
  brandImageById("1Z4EC3l425F-Bm6-uZTQ7EcIyMNv8HElK", BRAND_IMAGES.gallery[9]),
] as const;

type Chapter = {
  step: string;
  title: string;
  desc: string;
  image: string;
};

/** Copy verbatim from BRAND_PROCESS_STEPS; only the photo is added. */
const CHAPTERS: Chapter[] = BRAND_PROCESS_STEPS.map((s, i) => ({
  step: s.step,
  title: s.title,
  desc: s.desc,
  image: CHAPTER_IMAGES[i] ?? BRAND_IMAGES.hero.poster,
}));

const TOTAL = CHAPTERS.length;
/** Each chapter owns an equal slice of the pinned scroll. */
const SEG = 1 / TOTAL;
/** How much of a slice is spent crossfading in/out. */
const FADE = SEG * 0.35;

/* Without JavaScript the enhanced stage can never run (and the root layout's
   noscript reveal CSS would un-hide all five overlapping layers), so on
   desktop we hide the stage and lift the canonical stacked list back out of
   sr-only. Scoped to this section; applies only when scripting is off. */
const NOSCRIPT_CSS = [
  "@media (min-width: 64rem){",
  "#how-we-plan [data-journey-stage]{display:none !important}",
  "#how-we-plan [data-journey-stack]{position:static !important;width:auto !important;height:auto !important;padding:0 !important;margin:0 !important;overflow:visible !important;clip:auto !important;clip-path:none !important;white-space:normal !important}",
  "}",
].join("");

/**
 * "How We Plan" — the five-step process told as a scroll journey.
 *
 * SEO / reduced motion / mobile: all five steps are server-rendered as normal
 * stacked articles (the canonical, screen-reader-read content). On lg+ that
 * list collapses to sr-only and an aria-hidden sticky stage takes over: the
 * section grows to 5×100vh, a full-screen stage pins, and scroll scrubs one
 * chapter at a time — oversized Cinzel folio numeral, Playfair title, the
 * one-line description and the chapter photo in a gold hairline frame — all
 * transform/opacity only, so nothing ever shifts layout.
 *
 * Reduced-motion visitors get the stacked list at every width with the stage
 * unmounted; no-JS desktop visitors get it via the scoped noscript CSS above.
 */
export function HomeProcessJourney() {
  const reduced = useSafeReducedMotion();

  return (
    <section id="how-we-plan" className="lux-section" aria-labelledby="how-we-plan-heading">
      <noscript>
        <style>{NOSCRIPT_CSS}</style>
      </noscript>

      <div className="brand-container">
        <div className="lux-section__head flex-col items-center gap-4">
          <span className="lux-label">
            <DecodeText text="How We Plan" />
          </span>
          <h2 id="how-we-plan-heading" className="lux-heading">
            Five Chapters, One Accountable Team
          </h2>
        </div>
      </div>

      {/* Canonical stacked chapters — real content, read exactly once. */}
      <div data-journey-stack className={reduced ? undefined : "lg:sr-only"}>
        <div className="brand-container flex flex-col gap-14">
          {CHAPTERS.map((c, i) => (
            <ScrollReveal as="article" key={c.step} delay={(i % 3) * 0.06}>
              <div className="flex items-baseline gap-4">
                <span className="font-[family-name:var(--font-cinzel)] text-4xl leading-none text-[var(--glitz-gold)]">
                  {c.step}
                </span>
                <span className="h-px flex-1 bg-gradient-to-r from-[var(--glitz-gold)]/40 to-transparent" aria-hidden />
              </div>
              <h3 className="mt-5 font-[family-name:var(--font-playfair)] text-2xl leading-snug text-[var(--text-primary)] sm:text-3xl">
                {c.title}
              </h3>
              <p className="mt-3 max-w-prose text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {c.desc}
              </p>
              <div className="mt-6 border border-[var(--glitz-gold)]/30 p-2 sm:p-3">
                <div className="relative aspect-[3/2] w-full overflow-hidden">
                  <BrandImage
                    src={c.image}
                    alt={imageAlt(c.image)}
                    fill
                    sizes="(max-width: 1023px) 92vw, 34vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Desktop-only enhanced stage — decorative duplicate, hidden from AT. */}
      {!reduced && <JourneyStage />}
    </section>
  );
}

/**
 * The pinned chapter stage. A 5×100vh wrapper hosts a sticky h-screen scene;
 * useScroll on the wrapper scrubs the chapters. Server-rendered with chapter
 * one visible (progress 0), so hydration never swaps the layout.
 */
function JourneyStage() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end end"],
  });

  return (
    <div
      ref={wrapRef}
      data-journey-stage
      aria-hidden="true"
      className="relative hidden lg:block"
      style={{ height: `${TOTAL * 100}vh` }}
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        {CHAPTERS.map((c, i) => (
          <JourneyChapter key={c.step} chapter={c} index={i} progress={scrollYProgress} />
        ))}
      </div>
    </div>
  );
}

/**
 * One full-screen chapter. Opacity/y are scrubbed from the shared progress:
 * each chapter fades up through its slice of the pinned scroll, holds, then
 * hands over to the next — first and last chapters hold at the edges so the
 * stage never sits empty.
 */
function JourneyChapter({
  chapter,
  index,
  progress,
}: {
  chapter: Chapter;
  index: number;
  progress: MotionValue<number>;
}) {
  const start = index * SEG;
  const end = start + SEG;
  const first = index === 0;
  const last = index === TOTAL - 1;

  const opacity = useTransform(
    progress,
    first ? [0, end - FADE, end] : last ? [start, start + FADE, 1] : [start, start + FADE, end - FADE, end],
    first ? [1, 1, 0] : last ? [0, 1, 1] : [0, 1, 1, 0]
  );
  const y = useTransform(progress, [start, end], first ? [0, -40] : last ? [40, 0] : [40, -40]);
  const imgScale = useTransform(progress, [start, end], [1.05, 1]);

  return (
    <motion.div
      style={{ opacity, y }}
      className="pointer-events-none absolute inset-0 flex select-none items-center"
    >
      <div className="brand-container grid w-full grid-cols-12 items-center gap-10">
        <div className="col-span-6 col-start-2 max-w-xl">
          <span className="block font-[family-name:var(--font-cinzel)] text-[clamp(5.5rem,10vw,9rem)] leading-none text-[var(--glitz-gold)]/90">
            {chapter.step}
          </span>
          <p className="mt-6 font-[family-name:var(--font-playfair)] text-4xl leading-tight text-[var(--text-primary)] xl:text-5xl">
            {chapter.title}
          </p>
          <p className="mt-4 max-w-md text-base leading-relaxed text-[var(--text-secondary)] xl:text-lg">
            {chapter.desc}
          </p>
        </div>

        <div className="col-span-4">
          <div className="border border-[var(--glitz-gold)]/35 p-3">
            <div className="relative h-[58vh] w-full overflow-hidden">
              <motion.div className="absolute inset-0" style={{ scale: imgScale }}>
                <BrandImage
                  src={chapter.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 34vw, 92vw"
                  className="object-cover"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
