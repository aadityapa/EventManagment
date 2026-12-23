"use client";

import { useCallback, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BrandImage } from "@/brand/primitives/brand-image";
import { HudCaption } from "@/components/effects/hud-caption";
import { TiltCard } from "@/components/effects/tilt-card";
import { BRAND_CASE_STUDIES } from "@/brand/data/content";
import { BRAND_IMAGES, brandImageById, imageAlt } from "@/brand/data/imagery";
import { analytics } from "@/lib/analytics";
import { DecodeText } from "@/lib/motion";

type FeaturedItem = { title: string; category: string; image: string; href: string; hud: string };

/* Three illustrative concepts (each card wears its "Concept" tag — they are
   briefs, not delivered events) followed by three frames from our own photo
   archive, titled by what is in frame — never by client, venue or city.
   Gallery frames are pinned by stable Drive id (re-syncs reshuffle array
   positions, never ids); each comment quotes the frame's manifest alt.
   HUD captions quote only the case study's own guests/venue fields. */
const FEATURED: FeaturedItem[] = [
  ...BRAND_CASE_STUDIES.map((cs, i) => ({
    title: cs.title,
    category: `${cs.conceptLabel} · ${cs.category}`,
    image: cs.image,
    href: `/portfolio/${cs.id}`,
    hud: `${cs.conceptLabel} ${String(i + 1).padStart(2, "0")} · ${cs.guests} guests · ${cs.venue}`.toUpperCase(),
  })),
  {
    title: "Dance Floor in Blue Haze",
    category: "From the Gallery",
    // "Two men in a black suit and a red blazer dancing on a chequered floor under blue stage haze"
    image: brandImageById("14olXTN-QcacQSSq1zELaNJlTODM-lxZR", BRAND_IMAGES.weddings[3]),
    href: "/gallery",
    hud: "FROM THE GALLERY",
  },
  {
    title: "Blossom-Strand Canopy",
    category: "From the Gallery",
    // "Guests in pink and mauve outfits dancing beneath pink blossom strands at a daytime celebration"
    image: brandImageById("1C7GenQpCkyJjkL2lo-BlnjAuMKSobSNp", BRAND_IMAGES.gallery[0]),
    href: "/gallery",
    hud: "FROM THE GALLERY",
  },
  {
    title: "Pop-Art Photo Corner",
    category: "From the Gallery",
    // "Group of women in bright silk sarees posing before round pop-art painted backdrops"
    image: brandImageById("13k2vfjcw1gkE3_Oy-VzalisSoHi63pxi", BRAND_IMAGES.gallery[8]),
    href: "/gallery",
    hud: "FROM THE GALLERY",
  },
];

export function HomeFeaturedWork() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCards = useCallback((dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const amount = Math.min(track.clientWidth * 0.8, 520) * dir;
    track.scrollBy({ left: amount, behavior: "smooth" });
  }, []);

  return (
    <section id="featured-work" className="lux-section" aria-labelledby="featured-heading">
      <div className="brand-container">
        <div className="lux-section__head lux-section__head--with-nav">
          <div className="flex flex-col items-start gap-3 text-left">
            {/* The id stays on the outer span: DecodeText's sr-only node keeps
                aria-labelledby resolving to the real, stable text. */}
            <span className="lux-label" id="featured-heading"><DecodeText text="Concepts & Gallery" /></span>
            <h2 className="lux-heading">The Scale We Plan For</h2>
          </div>
          <div className="lux-gallery-nav">
            <button type="button" className="lux-arrow" aria-label="Show earlier cards" onClick={() => scrollByCards(-1)}>
              <ChevronLeft className="h-5 w-5" aria-hidden />
            </button>
            <button type="button" className="lux-arrow" aria-label="Show later cards" onClick={() => scrollByCards(1)}>
              <ChevronRight className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>

        <div ref={trackRef} className="lux-gallery-track">
          {FEATURED.map((item, i) => (
            <motion.div
              key={`${item.title}-${i}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: (i % 4) * 0.06 }}
              className="lux-gallery-card"
            >
              <TiltCard max={7}>
              <Link
                href={item.href}
                onClick={() => analytics.featureClick(item.title, "home_featured_work")}
                className="lux-gallery-card__link"
              >
                <BrandImage
                  src={item.image}
                  alt={imageAlt(item.image)}
                  fill
                  sizes="(max-width: 768px) 80vw, 360px"
                  className="lux-gallery-card__img object-cover"
                />
                <span className="lux-gallery-card__overlay" aria-hidden />
                <span className="lux-gallery-card__meta">
                  <span className="lux-gallery-card__cat">{item.category}</span>
                  <span className="lux-gallery-card__title">{item.title}</span>
                </span>
              </Link>
              </TiltCard>
              {/* Gallery frames repeat the card's visible category, so their
                  caption is decorative for assistive tech. */}
              <HudCaption text={item.hud} index={i} decorative={item.category === "From the Gallery"} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
