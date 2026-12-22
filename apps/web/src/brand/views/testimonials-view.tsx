"use client";

import Link from "next/link";
import { CalendarCheck, ClipboardList, Handshake, ShieldCheck, Sparkles, Wallet } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { BrandPageHero } from "@/brand/primitives/brand-hero";
import { BrandSection, BrandHeader } from "@/brand/primitives/brand-section";
import { GlassPanel } from "@/brand/primitives/glass-panel";
import { BRAND_IMAGES } from "@/brand/data/imagery";
import { BRAND_PROCESS_STEPS } from "@/brand/data/content";
import { BRAND_REPLY_HOURS } from "@/brand/data/reply-hours";

/* /why-nexyyra — the old /testimonials layout, repurposed (that path now 308s
   here). The page states commitments and process only: no quotes, no ratings,
   no client names. Every card is a policy the business controls, never a
   track-record claim. Add real, attributable reviews only if they ever exist. */

type Commitment = { icon: LucideIcon; title: string; copy: string };

const COMMITMENTS: Commitment[] = [
  { icon: CalendarCheck, title: "A Same-Day Reply", copy: BRAND_REPLY_HOURS },
  { icon: ClipboardList, title: "An Itemised Proposal in 48 Hours", copy: "Within 48 hours of your consultation, every line is priced in writing — venue, décor, production and our fee." },
  { icon: Handshake, title: "One Event Director", copy: "A single accountable lead runs your event from the first conversation to the final wrap. One number to call." },
  { icon: ShieldCheck, title: "No Hidden Fees", copy: "Each vendor cost sits on its own line, agreed before you sign — no mark-ups folded into someone else's quote." },
  { icon: Wallet, title: "30% Secures Your Date", copy: "The balance follows in agreed milestones, paid by Razorpay, bank transfer or UPI. Prices exclude 18% GST." },
  { icon: Sparkles, title: "No Payment Before We Talk", copy: "The first consultation is free and carries no obligation — a conversation about your day, not a sales call." },
];

export function WhyNexyyraView() {
  return (
    <div className="brand-root">
      <BrandPageHero
        label="Why Nexyyra"
        title="What Working With Us Is Like"
        subtitle="Our commitments and our process — not a page of reviews."
        image={BRAND_IMAGES.testimonials[0]}
      />
      <BrandSection>
        <BrandHeader
          label="Our Commitments"
          title="Promises we keep on every event"
          subtitle="Each one is a policy within our control, whatever the size of the celebration."
          center
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {COMMITMENTS.map((c) => {
            const Icon = c.icon;
            return (
              <GlassPanel key={c.title} className="h-full p-6 transition-transform duration-500 hover:-translate-y-1">
                <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--glitz-gold)]/35 bg-[var(--glitz-gold)]/10 text-[var(--glitz-gold)]">
                  <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <h3 className="font-[family-name:var(--font-cormorant)] text-xl font-semibold text-[var(--text-primary)]">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{c.copy}</p>
              </GlassPanel>
            );
          })}
        </div>
      </BrandSection>
      <BrandSection alt>
        <BrandHeader
          label="How We Work"
          title="Five steps from brief to wrap"
          subtitle="One sequence, one written schedule and one person accountable at every step."
          center
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BRAND_PROCESS_STEPS.map((s) => (
            <GlassPanel key={s.step} className="h-full p-6 transition-transform duration-500 hover:-translate-y-1">
              <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--glitz-gold)]/35 bg-[var(--glitz-gold)]/10 font-[family-name:var(--font-cormorant)] text-lg font-semibold text-[var(--glitz-gold)]">
                {s.step}
              </span>
              <h3 className="font-[family-name:var(--font-cormorant)] text-xl font-semibold text-[var(--text-primary)]">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{s.desc}</p>
            </GlassPanel>
          ))}
        </div>
        <p className="mx-auto mt-12 max-w-xl text-center text-sm leading-relaxed text-[var(--text-secondary)]">
          You will find no quotes or star ratings here. Ask for references from recent events at
          your consultation.
        </p>
        <div className="mt-6 flex justify-center">
          <Link
            href="/book-event"
            className="luxury-button luxury-button--purple tap-target"
            data-cta="book_consultation"
            data-cta-location="why_nexyyra"
          >
            Get a Free Proposal
          </Link>
        </div>
      </BrandSection>
    </div>
  );
}
