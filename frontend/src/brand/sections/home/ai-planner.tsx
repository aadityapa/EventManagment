"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, Calendar, Wallet, Users, MapPin, MessageCircle } from "lucide-react";
import { BrandSection, BrandHeader } from "@/brand/primitives/brand-section";
import { BRAND_PRICE_TAX_NOTE, BRAND_PROCESS_STEPS } from "@/brand/data/content";
import { collectionForGuests, SINGLE_SERVICE_FROM } from "@/components/booking/booking-data";
import { GUEST_RANGES } from "@/lib/inquiry";
import { BUDGET_RANGES } from "@/lib/constants";
import { cn, getWhatsAppUrl } from "@/lib/utils";

/**
 * Quick event outline — no network call, no invented vendors. The outline is
 * assembled on the page from the visitor's own choices and the published
 * process and price story, then handed to a planner via the CTAs.
 */

const EVENTS = [
  "Wedding Planning",
  "Destination Weddings",
  "Corporate Events",
  "Birthday Events",
  "Product Launches",
  "Concert Management",
];
const BUDGETS = BUDGET_RANGES.map((b) => b.label);
const LOCS = ["Pune", "Mumbai", "Goa", "Jaipur", "Udaipur", "Another city"];

/** A representative count inside each published guest band. */
const GUEST_MIDPOINTS: Record<(typeof GUEST_RANGES)[number], number> = {
  "Under 50": 40,
  "50–150": 100,
  "150–500": 300,
  "500+": 600,
};

function OptionChips({ options, val, onSelect }: { options: readonly string[]; val: string; onSelect: (v: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          onClick={() => onSelect(o)}
          aria-pressed={val === o}
          className={cn(
            "rounded-full border px-4 py-2 text-sm",
            val === o ? "border-[var(--glitz-gold)] bg-[var(--glitz-gold)]/10 text-[var(--glitz-gold)]" : "border-[var(--glitz-border)] text-muted"
          )}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

function buildOutline(guests: string) {
  const count = GUEST_MIDPOINTS[guests as keyof typeof GUEST_MIDPOINTS] ?? 100;
  const fit = collectionForGuests(count);
  return {
    steps: BRAND_PROCESS_STEPS.map((s) => `${s.title} — ${s.desc}`),
    startingPoint: fit
      ? `${fit.name} — from ${fit.from}, for ${fit.guests} guests`
      : `Single services from ${SINGLE_SERVICE_FROM}`,
    pointers: [
      "Dates six to twelve months out give you the widest venue choice.",
      "A budget band is enough to begin — the proposal prices every line.",
      "Lead with your must-haves; everything else can flex around them.",
    ],
  };
}

export function HomeAiPlanner() {
  const [type, setType] = useState("");
  const [budget, setBudget] = useState("");
  const [guests, setGuests] = useState("");
  const [loc, setLoc] = useState("");
  const [outline, setOutline] = useState<ReturnType<typeof buildOutline> | null>(null);

  const generate = () => {
    if (!type || !budget || !guests || !loc) return;
    setOutline(buildOutline(guests));
  };

  const whatsappText = [
    "Hello Nexyyra Events, here is my event outline:",
    `Occasion: ${type}`,
    `City: ${loc}`,
    `Guests: ${guests}`,
    `Budget band: ${budget}`,
    "Please send me a free proposal.",
  ].join("\n");

  return (
    <BrandSection id="event-outline">
      <BrandHeader
        label="Starting Point"
        title="Quick Event Outline"
        subtitle="Four quick choices sketch a first outline of process and price."
        center
      />
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="brand-surface space-y-5 p-6 sm:p-8">
          <div><label className="mb-2 flex items-center gap-2 text-sm text-muted"><Sparkles className="h-4 w-4 text-[var(--glitz-gold)]" /> Occasion</label><OptionChips options={EVENTS} val={type} onSelect={setType} /></div>
          <div><label className="mb-2 flex items-center gap-2 text-sm text-muted"><Wallet className="h-4 w-4 text-[var(--glitz-gold)]" /> Budget band</label><OptionChips options={BUDGETS} val={budget} onSelect={setBudget} /></div>
          <div><label className="mb-2 flex items-center gap-2 text-sm text-muted"><Users className="h-4 w-4 text-[var(--glitz-gold)]" /> Guests</label><OptionChips options={GUEST_RANGES} val={guests} onSelect={setGuests} /></div>
          <div><label className="mb-2 flex items-center gap-2 text-sm text-muted"><MapPin className="h-4 w-4 text-[var(--glitz-gold)]" /> City</label><OptionChips options={LOCS} val={loc} onSelect={setLoc} /></div>
          <button type="button" onClick={generate} disabled={!type || !budget || !guests || !loc} className="luxury-button luxury-button--gold luxury-button--full tap-target">Build My Outline</button>
        </div>
        <div className="brand-surface p-6 sm:p-8">
          {outline ? (
            <div className="space-y-5">
              <h3 className="brand-display text-xl font-semibold brand-gold-text">Your Starting Outline</h3>
              <p className="text-sm text-muted">{type} · {loc} · {guests} guests · {budget}</p>
              <div><h4 className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--glitz-gold)]"><Calendar className="h-4 w-4" /> How We&apos;d Plan It</h4><ol className="space-y-1">{outline.steps.map((s, i) => <li key={s} className="text-sm text-muted">{i + 1}. {s}</li>)}</ol></div>
              <div>
                <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--glitz-gold)]">Where You&apos;d Likely Start</h4>
                <p className="text-sm text-muted">{outline.startingPoint}</p>
                <p className="mt-1 text-xs text-muted">{BRAND_PRICE_TAX_NOTE}.</p>
              </div>
              <div>
                <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--glitz-gold)]">Worth Knowing</h4>
                <ul className="space-y-1">
                  {outline.pointers.map((t) => (
                    <li key={t} className="text-sm text-muted">• {t}</li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link href="/book-event" className="luxury-button luxury-button--gold luxury-button--compact tap-target">
                  Get a Free Proposal
                </Link>
                <a
                  href={getWhatsAppUrl(whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm font-semibold text-[var(--glitz-gold)] hover:underline"
                >
                  <MessageCircle className="h-4 w-4" /> Send this outline on WhatsApp
                </a>
              </div>
            </div>
          ) : (
            <div className="flex min-h-[280px] flex-col items-center justify-center text-center text-muted"><Sparkles className="mb-4 h-12 w-12 text-[var(--glitz-gold)]/30" /><p>Pick the four details to see your outline.</p></div>
          )}
        </div>
      </div>
    </BrandSection>
  );
}
