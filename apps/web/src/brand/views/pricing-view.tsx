"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Gem, Crown, Sparkles, Check } from "lucide-react";
import { BrandImage } from "@/brand/primitives/brand-image";
import { GlassPanel } from "@/brand/primitives/glass-panel";
import { BRAND_IMAGES } from "@/brand/data/imagery";
import {
  BRAND_COLLECTION_ESSENTIALS,
  BRAND_INVESTMENTS,
  BRAND_PRICE_TAX_NOTE,
} from "@/brand/data/content";
import { faqsInCategory } from "@/brand/data/faq";
import { BrandFaqAccordion } from "@/brand/primitives/brand-faq-accordion";
import { InlineBudgetCalculator, collectionSlug } from "@/components/cro/budget-calculator";
import { ScrollReveal, staggerParent, staggerItem } from "@/lib/motion";
import { analytics } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/** Guest band from a collection narrative ("…150–500 guests…") — never typed by hand. */
function guestBand(narrative: string): string {
  const match = narrative.match(/(\d[\d,]*\s*[–-]\s*\d[\d,]*|\d[\d,]*\+)\s*guests/i);
  return match ? match[1].replace(/\s+/g, "") : "On request";
}

/* The questions the pricing page answers — the same set the page's FAQ
   JSON-LD lists (app/pricing/page.tsx mirrors this selection). */
const PRICING_FAQS = [
  ...faqsInCategory("Getting started"),
  ...faqsInCategory("Collections"),
  ...faqsInCategory("Payments"),
];

/* Explicit per-tier booleans, consistent with the cumulative includes lists in
   content.ts. Every collection has a dedicated event director — that is a
   site-wide commitment, never a paid upgrade. */
const COMPARISON_ROWS: { label: string; tiers: [boolean, boolean, boolean] }[] = [
  { label: "One dedicated event director", tiers: [true, true, true] },
  { label: "Design concept and mood boards", tiers: [true, true, true] },
  { label: "Vendor contracts and management", tiers: [true, true, true] },
  { label: "Lighting, sound and staging", tiers: [false, true, true] },
  { label: "Full rehearsals before the day", tiers: [false, true, true] },
  { label: "Travel and multi-city coordination", tiers: [false, false, true] },
];

const ESSENTIALS_LINE = BRAND_COLLECTION_ESSENTIALS.map((item) => item.term.toLowerCase()).join(" · ");

export function PricingView() {
  useEffect(() => {
    analytics.pricingView();
  }, []);

  return (
    <div className="brand-root">
      {/* Hero */}
      <section className="relative flex min-h-[68svh] items-end overflow-hidden">
        <BrandImage
          src={BRAND_IMAGES.hero.wedding}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/45 to-black/20" />
        <div className="brand-container relative w-full pb-16 pt-32 sm:pb-20">
          <GlassPanel textSafe className="max-w-2xl px-8 py-10 sm:px-10">
            <span className="v4-kicker mb-4">Investment</span>
            <h1 className="v4-display text-white">
              Collections, <span className="v4-gold-text">Openly Priced</span>
            </h1>
            <p className="v4-standfirst mt-4 text-white/80">
              Three collections and twelve single services, each from a published starting price —
              itemised line by line.
            </p>
          </GlassPanel>
        </div>
      </section>

      <section className="v4-section">
        <div className="brand-container">
          <ScrollReveal preset="reveal" className="text-center">
            <span className="v4-kicker mb-4">Collections</span>
            <h2 className="v4-title">Where Each Collection Starts</h2>
            <p className="v4-body mx-auto mt-3 max-w-2xl text-muted">
              Each collection starts from a published price and scales with your guest list and brief.
            </p>
          </ScrollReveal>

          {/* Price note */}
          <div className="mx-auto mb-12 mt-10 flex flex-col items-center gap-3">
            <p className="text-sm text-muted">
              {BRAND_PRICE_TAX_NOTE} · Your proposal itemises every line
            </p>
          </div>

          {/* Tier cards */}
          <motion.div
            className="grid gap-8 lg:grid-cols-3"
            variants={staggerParent}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            {BRAND_INVESTMENTS.map((col) => {
              const Icon = col.name.includes("Boutique")
                ? Gem
                : col.name.includes("Signature")
                  ? Crown
                  : Sparkles;
              return (
                <motion.div key={col.name} variants={staggerItem}>
                  <GlassPanel
                    glow={col.featured}
                    className={cn(
                      "relative flex h-full flex-col p-8 transition-all duration-500 hover:-translate-y-1",
                      col.featured && "lux-panel--overflow-visible ring-2 ring-[var(--glitz-gold)] shadow-[var(--v4-glow-gold)] lg:-mt-4 lg:mb-4 lg:pt-10"
                    )}
                  >
                    {col.featured && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[var(--glitz-gold)] px-4 py-1 text-xs font-bold text-[var(--primary-foreground)]">
                        For {guestBand(col.narrative)} Guests
                      </span>
                    )}
                    <Icon className="mb-4 h-10 w-10 text-[var(--glitz-gold)]" aria-hidden="true" />
                    <h3 className="v4-title text-2xl">{col.name}</h3>
                    <p className="mt-1 text-sm italic text-secondary">{col.tagline}</p>
                    <p className="mt-4 v4-display text-3xl font-bold v4-gold-text">From {col.from}</p>
                    <p className="mt-4 text-sm text-muted">{col.narrative}</p>
                    <ul className="mt-6 flex-1 space-y-2">
                      {col.includes.map((item) => (
                        <li key={item} className="flex gap-2 text-sm">
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--glitz-gold)]"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/book-event?collection=${collectionSlug(col.name)}`}
                      onClick={() => analytics.demoRequest(`pricing_${collectionSlug(col.name)}`)}
                      className={cn(
                        "luxury-button luxury-button--full mt-8 tap-target",
                        col.featured
                          ? "luxury-button--gold"
                          : "luxury-button--ghost"
                      )}
                    >
                      Get a Free Proposal{" "}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </GlassPanel>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Comparison spine */}
          <ScrollReveal preset="reveal" className="mt-16">
            <div className="v4-hairline mx-auto mb-8 max-w-xs" />
            <h3 className="v4-title text-center text-xl">Compare the Collections</h3>
            <p className="mt-3 text-center text-sm text-muted">
              Every collection includes: {ESSENTIALS_LINE}.
            </p>
            <GlassPanel className="mt-8 p-0">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] text-left text-sm">
                  <caption className="sr-only">
                    What each collection includes, compared side by side
                  </caption>
                  <thead>
                    <tr className="border-b border-[var(--glitz-border)]">
                      <th scope="col" className="p-4 font-semibold text-muted">
                        What&apos;s included
                      </th>
                      {BRAND_INVESTMENTS.map((col) => (
                        <th key={col.name} scope="col" className="p-4 font-display font-semibold">
                          {col.name.replace("The ", "")}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARISON_ROWS.map((row, ri) => (
                      <tr key={row.label} className={ri % 2 === 0 ? "bg-[var(--glitz-surface)]/40" : ""}>
                        <th scope="row" className="p-4 text-left font-normal text-muted">
                          {row.label}
                        </th>
                        {row.tiers.map((included, ci) => (
                          <td key={BRAND_INVESTMENTS[ci].name} className="p-4 text-center">
                            {included ? (
                              <>
                                <Check className="mx-auto h-4 w-4 text-[var(--glitz-gold)]" aria-hidden="true" />
                                <span className="sr-only">Included</span>
                              </>
                            ) : (
                              <>
                                <span className="text-muted" aria-hidden="true">—</span>
                                <span className="sr-only">Not included</span>
                              </>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlassPanel>
          </ScrollReveal>
        </div>
      </section>

      <InlineBudgetCalculator />

      <section id="faq" className="v4-section-lg v4-dune-glow border-t border-[var(--glitz-border)]">
        <div className="brand-container">
          <ScrollReveal preset="reveal" className="text-center">
            <span className="v4-kicker mb-4">Questions</span>
            <h2 className="v4-title">Packages, Payments & Booking</h2>
            <p className="v4-body mx-auto mt-3 max-w-2xl text-muted">
              Straight answers on starting prices, the 30% advance and milestone payments.
            </p>
          </ScrollReveal>
          <div className="mx-auto mt-10 max-w-3xl">
            <BrandFaqAccordion items={PRICING_FAQS} location="pricing_faq" />
          </div>
        </div>
      </section>
    </div>
  );
}
