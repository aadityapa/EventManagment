"use client";

import { useMemo, useState } from "react";
import type { MediaAsset } from "@/lib/media/types";
import { BrandImage } from "@/brand/primitives/brand-image";
import { GlassPanel } from "@/brand/primitives/glass-panel";
import { LuxuryMasonryGallery } from "@/components/media";
import { GENERIC_IMAGE_ALT } from "@/brand/data/image-curation";
import {
  GALLERY_FILTER_LABELS,
  matchesCategoryFilter,
} from "@/lib/media/categories";
import { ScrollReveal } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Props = {
  assets: MediaAsset[];
  heroSrc: string;
  heroAlt?: string;
};

export function GalleryView({ assets, heroSrc, heroAlt }: Props) {
  const [activeFilter, setActiveFilter] =
    useState<(typeof GALLERY_FILTER_LABELS)[number]>("All");

  /* Only categories with at least one photograph get a filter chip. */
  const availableFilters = useMemo(
    () =>
      GALLERY_FILTER_LABELS.filter(
        (label) =>
          label === "All" ||
          assets.some((a) => matchesCategoryFilter(a.category, label))
      ),
    [assets]
  );
  const filtered = useMemo(
    () => assets.filter((a) => matchesCategoryFilter(a.category, activeFilter)),
    [assets, activeFilter]
  );

  return (
    <div className="brand-root">
      <section className="relative flex min-h-[68svh] items-end overflow-hidden">
        <BrandImage
          src={heroSrc}
          alt={heroAlt ?? GENERIC_IMAGE_ALT}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/45 to-black/20" />
        <div className="brand-container relative w-full pb-16 pt-32 sm:pb-20">
          <GlassPanel textSafe className="max-w-2xl px-8 py-10 sm:px-10">
            <span className="v4-kicker mb-4">The Archive</span>
            <h1 className="v4-display text-white">
              The Photo <span className="v4-gold-text">Archive</span>
            </h1>
            <p className="v4-standfirst mt-4 text-white/80">
              Photographs of our décor, stages and venue styling — from Nexyyra productions and
              venue walkthroughs.
            </p>
          </GlassPanel>
        </div>
      </section>

      {/* Masonry archive — headline leads straight into the photo wall
          (the old duplicate hero image block created a redundant gap here) */}
      <section className="v4-section">
        <div className="brand-container">
          <ScrollReveal preset="reveal" className="mb-10 text-center">
            <span className="v4-kicker mb-4">Photographs</span>
            <h2 className="v4-title [text-wrap:balance]">Set, Styled, Staged</h2>
          </ScrollReveal>

          {availableFilters.length > 2 && (
            <div className="mb-8 flex flex-wrap justify-center gap-2 sm:mb-10">
              {availableFilters.map((label) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={activeFilter === label}
                  onClick={() => setActiveFilter(label)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:px-5 sm:py-2.5 sm:text-sm",
                    activeFilter === label
                      ? "border-[var(--glitz-gold)] bg-[var(--glitz-gold)]/10 text-[var(--glitz-gold)] shadow-[var(--v4-glow-gold)]"
                      : "border-[var(--glitz-border)] text-muted hover:border-[var(--glitz-gold)]/40"
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          )}

          <LuxuryMasonryGallery
            key={activeFilter}
            assets={filtered}
            showFilters={false}
          />
        </div>
      </section>
    </div>
  );
}
