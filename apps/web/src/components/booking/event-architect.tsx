"use client";

import { Sparkles } from "lucide-react";
import { GlassPanel } from "@/brand/primitives/glass-panel";
import { BRAND_REPLY_HOURS_SHORT } from "@/brand/data/reply-hours";
import { BookingWizard } from "./booking-wizard";
import type { BookingPrefill } from "./booking-data";

const PLANNER_PHASES = [
  { label: "Occasion", desc: "Event type & date" },
  { label: "Setting", desc: "Venue style" },
  { label: "Scale", desc: "Guests & budget band" },
  { label: "Details", desc: "Add-on services" },
  { label: "Send", desc: "Your brief to a planner" },
];

/** Experiential shell over the step-by-step planner — it ends in a brief, not a payment. */
export function EventArchitect({ prefill }: { prefill?: BookingPrefill }) {
  return (
    <div className="space-y-8">
      <GlassPanel variant="commission" glow className="px-6 py-5">
        <div className="flex items-center gap-3">
          <Sparkles className="h-5 w-5 text-[var(--glitz-gold)]" aria-hidden />
          <p className="text-sm text-[var(--text-secondary)]">
            A few quick choices, then your contact details — no account, no payment.{" "}
            {BRAND_REPLY_HOURS_SHORT}.
          </p>
        </div>
        <ol className="mt-4 grid gap-2 sm:grid-cols-5" aria-label="Planning steps at a glance">
          {PLANNER_PHASES.map((p) => (
            <li key={p.label} className="rounded-lg border border-[var(--v4-glass-border)] px-3 py-2 text-center">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--glitz-gold)]">{p.label}</p>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">{p.desc}</p>
            </li>
          ))}
        </ol>
      </GlassPanel>
      <BookingWizard variant="architect" prefill={prefill} />
    </div>
  );
}
