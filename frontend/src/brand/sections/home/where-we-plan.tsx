"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { BrandImage } from "@/brand/primitives/brand-image";
import { HudCaption } from "@/components/effects/hud-caption";
import { BRAND_CASE_STUDIES } from "@/brand/data/content";
import { BRAND_IMAGES, brandImageById, imageAlt } from "@/brand/data/imagery";
import { analytics } from "@/lib/analytics";
import { DecodeText, useSafeReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

type VenueCard = {
  /** Venue TYPE only — never a named venue, hotel or city (DESIGN.md §1.2). */
  name: string;
  /** One-line capability note — how we would plan there, never a track record. */
  note: string;
  image: string;
  href: string;
  /** Kicker above the name; concept cards wear their visible "Concept" tag here. */
  kicker: string;
  /** Short CTA line revealed with the note. */
  cta: string;
};

/**
 * Venue-type card backed by an illustrative concept: the href and the visible
 * "Concept · Category" kicker (same shape as featured-work's category tag) are
 * derived from BRAND_CASE_STUDIES, matched on its `venue` type, so the card
 * always lands on — and is labelled by — the concept it previews.
 */
function conceptCard(venueType: string, note: string, image: string): VenueCard {
  const cs = BRAND_CASE_STUDIES.find((c) => c.venue.toLowerCase() === venueType.toLowerCase());
  return {
    name: venueType,
    note,
    image,
    href: cs ? `/portfolio/${cs.id}` : "/portfolio",
    kicker: cs ? `${cs.conceptLabel} · ${cs.category}` : "Portfolio",
    cta: "View concept",
  };
}

/* Five settings we design for — venue TYPES, never named venues or cities.
   Notes are process wording lifted from the concepts' own stories and the
   destination-weddings service copy; no new factual claims. Images are pinned
   by stable Drive id (re-syncs reshuffle array positions, never ids); each
   comment quotes the frame's manifest alt, and no frame repeats elsewhere on
   the homepage. */
const VENUES: VenueCard[] = [
  // "Sky-blue entrance gate with a coral layered arch and tall floral pillars
  // opening onto a pastel geometric pathway" — a grand gateway for the palace card.
  conceptCard(
    "Heritage palace",
    "Multi-day ceremonies across heritage wings.",
    brandImageById("1FMEA0jCZXKEfSl7QRzbslrjYDW50Kn3i", BRAND_IMAGES.hero.palace),
  ),
  // "Open-air walkway of coral-pink wavy arches with hanging white beads and
  // flower urns" — the airiest open-sky frame in the library.
  conceptCard(
    "Beachfront",
    "Sunset ceremonies with an indoor Plan B readied in parallel.",
    brandImageById("1AVFFp6b52g44XQBKAfl6NOFJEgs376JF", BRAND_IMAGES.venues[4]),
  ),
  // "Ivory ballroom stage with white floral arches, chandeliers and a pink
  // loveseat" — a ballroom distinct from the journey's gold-ballroom frame.
  conceptCard(
    "Hotel ballroom",
    "Black-tie evenings scripted cue by cue.",
    brandImageById("1lJbfeSwmJtcckYFyav_XCLban-GILGHX", BRAND_IMAGES.venues[2]),
  ),
  {
    name: "Garden & lawn",
    note: "Open-air functions styled from canopy to dance floor.",
    // "Red scalloped archway walkway with hanging tassels and flower planters on a lawn"
    image: brandImageById("1zeuLostJ9lEvQXgaYzTPOeuPsbbN3CSd", BRAND_IMAGES.venues[6]),
    href: "/gallery",
    kicker: "From the Gallery",
    cta: "View gallery",
  },
  {
    name: "Hill station",
    note: "Guest travel, stays and on-ground logistics in one plan.",
    // "Guests in yellow and red outfits dancing at a daytime outdoor celebration"
    image: brandImageById("1HB7jXfFqtqIQmepN6DXbpUDHVdBtXw4t", BRAND_IMAGES.gallery[11]),
    href: "/services/destination-weddings",
    kicker: "Destination Weddings",
    cta: "Explore the service",
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/**
 * "Where We Plan" — an explorable strip of venue-type cards (igloo.inc's
 * clickable-artifact idea, kept luxury). Desktop: a fixed-height row where the
 * hovered or focused card gently widens (flex-grow transition only — the row's
 * height is constant, so surrounding sections never move) and its note + arrow
 * sweep in. Touch and mobile: a snap-scroll strip with notes always visible.
 * Reduced motion: equal, static cards with every line fully visible.
 *
 * All copy is server-rendered in the initial HTML; the hover-hidden state is
 * CSS-only and exists solely for mouse users at lg (pointer-fine), so the
 * fallback on any other device is "everything visible".
 */
export function HomeWhereWePlan() {
  const reduced = useSafeReducedMotion();

  /* The note + arrow stay in flow at a reserved two-line height, so revealing
     them never changes the card's or the section's layout. */
  const revealOnHover =
    !reduced &&
    "lg:pointer-fine:translate-y-2 lg:pointer-fine:opacity-0 lg:pointer-fine:group-hover:translate-y-0 lg:pointer-fine:group-hover:opacity-100 lg:pointer-fine:group-focus-within:translate-y-0 lg:pointer-fine:group-focus-within:opacity-100";

  return (
    <section id="where-we-plan" className="lux-section" aria-labelledby="where-we-plan-heading">
      <div className="brand-container">
        {/* --with-nav left-aligns the head column (featured-work's pattern),
            which lets the HudCaption's measuring line sit cleanly beneath it. */}
        <div className="lux-section__head lux-section__head--with-nav">
          <div className="flex flex-col items-start gap-3 text-left">
            <span className="lux-label"><DecodeText text="Where We Plan" /></span>
            <h2 id="where-we-plan-heading" className="lux-heading">Settings We Design For</h2>
            <HudCaption text="VENUE TYPES WE PLAN FOR" decorative className="w-64 max-w-full" />
          </div>
        </div>

        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none] lg:h-[26rem] lg:snap-none lg:gap-3 lg:overflow-visible lg:pb-0">
          {VENUES.map((card, i) => (
            <motion.div
              key={card.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              animate={reduced ? { opacity: 1, y: 0, transition: { duration: 0 } } : undefined}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: EASE_OUT, delay: (i % 5) * 0.06 }}
              className={cn(
                "group w-[74vw] max-w-[20rem] shrink-0 snap-start sm:w-80 lg:h-full lg:w-auto lg:min-w-0 lg:max-w-none lg:flex-1 lg:shrink",
                !reduced &&
                  "lg:transition-[flex-grow] lg:duration-500 lg:ease-[cubic-bezier(0.22,1,0.36,1)] lg:hover:flex-[1.9] lg:focus-within:flex-[1.9]",
              )}
            >
              <Link
                href={card.href}
                onClick={() => analytics.featureClick(card.name, "home_where_we_plan")}
                className="relative flex h-96 flex-col justify-end overflow-hidden rounded-2xl border border-[var(--glitz-border)] bg-[var(--glitz-surface)] p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--glitz-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--glitz-bg)] lg:h-full"
              >
                <BrandImage
                  src={card.image}
                  alt={imageAlt(card.image)}
                  fill
                  sizes="(max-width: 1024px) 74vw, 32vw"
                  className={cn(
                    "object-cover",
                    !reduced && "transition-transform duration-700 ease-out group-hover:scale-105",
                  )}
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/5" aria-hidden />
                <span className="relative flex flex-col gap-2">
                  <span className="text-[0.65rem] uppercase tracking-[0.2em] text-[var(--glitz-gold)]">{card.kicker}</span>
                  <span className="font-[family-name:var(--font-playfair)] text-2xl leading-snug text-white">{card.name}</span>
                  <span className={cn("flex flex-col gap-2 transition-[opacity,transform] duration-500 ease-out", revealOnHover)}>
                    <span className="line-clamp-2 min-h-10 text-sm leading-5 text-white/80">{card.note}</span>
                    <span className="inline-flex items-center gap-1.5 text-[0.7rem] uppercase tracking-[0.18em] text-[var(--glitz-gold)]">
                      {card.cta}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                    </span>
                  </span>
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
