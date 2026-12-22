"use client";

import { useState } from "react";
import Link from "next/link";
import { Wallet, ArrowUpRight } from "lucide-react";
import { GlassPanel } from "@/brand/primitives/glass-panel";
import { BRAND_INVESTMENTS, BRAND_PRICE_TAX_NOTE } from "@/brand/data/content";
import { BUDGET_RANGES } from "@/lib/constants";
import { GUEST_RANGES } from "@/lib/inquiry";
import { ScrollReveal } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** "The Signature Gala" → "signature-gala"; used for `/book-event?collection=`. */
export function collectionSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/^the\s+/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** "₹10 Lakhs" → 1000000, "₹1 Crore+" → 10000000 — published floors, never typed twice. */
function rupeesFromLabel(label: string): number {
  const amount = parseFloat(label.replace(/[^\d.]/g, ""));
  if (!Number.isFinite(amount)) return 0;
  if (/crore/i.test(label)) return amount * 10_000_000;
  if (/lakh/i.test(label)) return amount * 100_000;
  return amount;
}

/** Guest band from a collection narrative ("…150–500 guests…") — never typed by hand. */
function guestBand(narrative: string): string {
  const match = narrative.match(/(\d[\d,]*\s*[–-]\s*\d[\d,]*|\d[\d,]*\+)\s*guests/i);
  return match ? match[1].replace(/\s+/g, "") : "On request";
}

/** The three published collections with their price floors, derived from BRAND_INVESTMENTS. */
const TIERS = BRAND_INVESTMENTS.map((c) => ({
  name: c.name,
  slug: collectionSlug(c.name),
  from: c.from,
  floor: rupeesFromLabel(c.from),
  guests: guestBand(c.narrative),
}));

type Suggestion =
  | { kind: "collection"; tier: (typeof TIERS)[number] }
  | { kind: "single" };

/**
 * Only published numbers: BUDGET_RANGES (lib/constants) against the collection
 * floors in BRAND_INVESTMENTS. A band whose ceiling sits at or under the
 * Boutique floor (₹10 Lakhs) points to a single service, never a collection.
 * GUEST_RANGES[i + 1] lines up with collection i, so the larger of the two
 * answers decides.
 */
function suggestCollection(
  band: (typeof BUDGET_RANGES)[number],
  guestIndex: number
): Suggestion {
  if (band.max <= TIERS[0].floor) return { kind: "single" };
  let byBudget = 0;
  for (let i = TIERS.length - 1; i >= 0; i -= 1) {
    if (band.min >= TIERS[i].floor) {
      byBudget = i;
      break;
    }
  }
  const byGuests = guestIndex - 1; // GUEST_RANGES[0] is "Under 50"
  const tier = TIERS[Math.max(byBudget, byGuests, 0)];
  return { kind: "collection", tier };
}

export function InlineBudgetCalculator() {
  const [budgetId, setBudgetId] = useState("");
  const [guests, setGuests] = useState("");

  const band = BUDGET_RANGES.find((b) => b.id === budgetId);
  const guestIndex = GUEST_RANGES.findIndex((g) => g === guests);
  const suggestion = band && guestIndex >= 0 ? suggestCollection(band, guestIndex) : null;

  return (
    <section className="v4-section border-y border-[var(--glitz-border)] bg-[var(--glitz-surface)]/30">
      <div className="brand-container">
        <ScrollReveal preset="reveal" className="text-center">
          <span className="v4-kicker mb-4">Find Your Fit</span>
          <h2 className="v4-title">Which Collection Fits</h2>
          <p className="v4-body mx-auto mt-3 max-w-xl text-muted">
            Pick a budget band and a guest count to see the collection that matches.
          </p>
        </ScrollReveal>

        <ScrollReveal preset="scale" delay={0.1} className="mx-auto mt-10 max-w-2xl">
          <GlassPanel glow className="p-6 sm:p-8">
            <div className="space-y-6">
              <div>
                <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-muted">
                  <Wallet className="h-4 w-4 text-[var(--glitz-gold)]" aria-hidden="true" />
                  Budget band
                </p>
                <div className="flex flex-wrap gap-2">
                  {BUDGET_RANGES.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      aria-pressed={budgetId === b.id}
                      onClick={() => setBudgetId(b.id)}
                      className={cn(
                        "rounded-full border px-4 py-2 text-sm transition-all",
                        budgetId === b.id
                          ? "border-[var(--glitz-gold)] bg-[var(--glitz-gold)]/10 text-[var(--glitz-gold)] shadow-[var(--v4-glow-gold)]"
                          : "border-[var(--glitz-border)] text-muted hover:border-[var(--glitz-gold)]/40"
                      )}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-3 text-sm font-semibold text-muted">Number of guests</p>
                <div className="flex flex-wrap gap-2">
                  {GUEST_RANGES.map((g) => (
                    <button
                      key={g}
                      type="button"
                      aria-pressed={guests === g}
                      onClick={() => setGuests(g)}
                      className={cn(
                        "rounded-full border px-4 py-2 text-sm transition-all",
                        guests === g
                          ? "border-[var(--glitz-gold)] bg-[var(--glitz-gold)]/10 text-[var(--glitz-gold)] shadow-[var(--v4-glow-gold)]"
                          : "border-[var(--glitz-border)] text-muted hover:border-[var(--glitz-gold)]/40"
                      )}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {suggestion && (
              <div
                aria-live="polite"
                className="mt-8 rounded-[var(--v4-radius)] border border-[var(--glitz-gold)]/30 bg-[var(--glitz-gold)]/5 p-5 text-center"
              >
                {suggestion.kind === "collection" ? (
                  <>
                    <p className="text-sm text-muted">The collection that fits</p>
                    <p className="mt-1 v4-title text-xl text-[var(--glitz-gold)]">{suggestion.tier.name}</p>
                    <p className="mt-1 text-sm text-muted">
                      From {suggestion.tier.from} · {suggestion.tier.guests} guests
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-sm text-muted">The fit for this band</p>
                    <p className="mt-1 v4-title text-xl text-[var(--glitz-gold)]">A Single Service</p>
                    <p className="mt-1 text-sm text-muted">
                      Book one service on its own — décor, production or planning — from ₹2 Lakhs.
                    </p>
                  </>
                )}
                <p className="mt-3 text-xs text-muted">
                  A guide from published starting prices — your proposal prices every line. {BRAND_PRICE_TAX_NOTE}.
                </p>
                <Link
                  href={
                    suggestion.kind === "collection"
                      ? `/book-event?collection=${suggestion.tier.slug}`
                      : "/book-event"
                  }
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[var(--glitz-gold)] hover:underline"
                >
                  Get a Free Proposal
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}
          </GlassPanel>
        </ScrollReveal>
      </div>
    </section>
  );
}
