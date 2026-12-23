import { Fragment } from "react";
import { BRAND_COMMITMENTS, BRAND_INVESTMENTS } from "@/brand/data/content";
import { ENTITY_FACTS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export type SpecStripItem = { label: string; value: string };

type SpecStripProps = {
  items: SpecStripItem[];
  className?: string;
};

/* ---------------------------------------------------------------------------
   Fact derivation — every number below is computed from the site's own data
   modules (BRAND_INVESTMENTS, BRAND_COMMITMENTS, ENTITY_FACTS), never typed
   in by hand, so the strip can never drift from the published facts.
--------------------------------------------------------------------------- */

/** Entries in ENTITY_FACTS.serviceAreas that are a region, country or scope
    rather than a city, excluded from the city count. */
const NON_CITY_AREAS = new Set<string>(["Maharashtra", "India", "International destinations"]);

/**
 * Overall guest band across the published collections. Each collection's
 * narrative states its band ("For 50–150 guests…", "For 500+ guests…"); we
 * take the smallest lower bound and the largest upper bound across all of
 * them, keeping the trailing "+" when the largest band is open-ended —
 * e.g. "50 – 500+". Returns null if no band can be read from the data.
 */
function deriveGuestBand(): string | null {
  let min = Number.POSITIVE_INFINITY;
  let max = 0;
  let openEnded = false;
  for (const collection of BRAND_INVESTMENTS) {
    const match = collection.narrative.match(/(\d+)(?:–(\d+))?(\+)?\s+guests/i);
    if (!match) continue;
    const lower = Number(match[1]);
    const upper = match[2] ? Number(match[2]) : lower;
    if (lower < min) min = lower;
    if (upper > max) {
      max = upper;
      openEnded = Boolean(match[3]);
    } else if (upper === max && match[3]) {
      openEnded = true;
    }
  }
  if (!Number.isFinite(min) || max <= 0) return null;
  return `${min} – ${max}${openEnded ? "+" : ""}`;
}

/**
 * "Itemised proposal in 48 hours" (the published commitment) with the word
 * "proposal" lifted out, since the strip's label already says PROPOSAL —
 * e.g. "Itemised in 48 hours". Returns null if the commitment is retired.
 */
function deriveProposalLine(): string | null {
  const term = BRAND_COMMITMENTS.find((commitment) => commitment.id === "proposal")?.term;
  if (!term) return null;
  return term.replace(/\s+proposal\s+/i, " ").trim();
}

/** Default dossier facts for the service chapters, derived once at module load. */
export const SERVICE_SPEC_ITEMS: SpecStripItem[] = (() => {
  const items: SpecStripItem[] = [];

  const guestBand = deriveGuestBand();
  if (guestBand) items.push({ label: "Guests", value: guestBand });

  const cityCount = ENTITY_FACTS.serviceAreas.filter((area) => !NON_CITY_AREAS.has(area)).length;
  if (cityCount > 0) items.push({ label: "Cities", value: `${cityCount} cities · Pan-India` });

  if (ENTITY_FACTS.languages.length > 0) {
    items.push({ label: "Languages", value: ENTITY_FACTS.languages.join(" · ") });
  }

  const proposalLine = deriveProposalLine();
  if (proposalLine) items.push({ label: "Proposal", value: proposalLine });

  return items;
})();

/**
 * "Dossier" spec strip — an igloo.inc-style annotation row kept luxury-gold
 * rather than techy: published facts as tiny tracked labels over small gold
 * capitals, separated by vertical hairlines and framed by a hairline above
 * and below. Server-renderable (no hooks, all text in the initial HTML);
 * animate it at the call site with the existing ScrollReveal wrapper.
 */
export function SpecStrip({ items, className }: SpecStripProps) {
  if (items.length === 0) return null;
  return (
    <div className={cn("border-y border-[var(--glitz-border)]", className)}>
      <div className="grid gap-y-5 py-5 sm:grid-cols-2 sm:gap-x-10 lg:flex lg:items-stretch lg:gap-x-8">
        {items.map((item, index) => (
          <Fragment key={item.label}>
            {index > 0 && (
              <span aria-hidden className="hidden w-px shrink-0 self-stretch bg-[var(--glitz-border)] lg:block" />
            )}
            <div>
              <p className="text-[0.65rem] uppercase tracking-[0.2em] text-muted">{item.label}</p>
              <p className="mt-1.5 text-sm uppercase tracking-[0.14em] text-[var(--glitz-gold)]">{item.value}</p>
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
