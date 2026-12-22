"use client";

import { useState } from "react";
import { Phone, Loader2, CheckCircle2 } from "lucide-react";
import { BrandSection, BrandHeader } from "@/brand/primitives/brand-section";
import { SITE_CONFIG } from "@/lib/constants";
import { BRAND_REPLY_HOURS } from "@/brand/data/reply-hours";
import { submitInquiry } from "@/lib/inquiry-client";
import { INQUIRY_LIMITS, isValidPhone, NAME_ERROR, PHONE_ERROR } from "@/lib/inquiry";
import { getWhatsAppUrl } from "@/lib/utils";

type CallbackStatus =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "failed"; message: string; whatsappUrl: string };

export function CallbackRequestForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<CallbackStatus>({ kind: "idle" });
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next: { name?: string; phone?: string } = {};
    if (name.trim().length < 2) next.name = NAME_ERROR;
    if (!isValidPhone(phone)) next.phone = PHONE_ERROR;
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus({ kind: "sending" });
    const result = await submitInquiry({
      source: "callback",
      name,
      phone,
      company_website: website || undefined,
    });

    if (result.ok) {
      setStatus({ kind: "sent" });
      return;
    }
    if (result.fieldErrors) {
      setErrors({
        ...(result.fieldErrors.name ? { name: result.fieldErrors.name } : {}),
        ...(result.fieldErrors.phone ? { phone: result.fieldErrors.phone } : {}),
      });
    }
    setStatus({ kind: "failed", message: result.message, whatsappUrl: result.whatsappUrl });
  };

  if (status.kind === "sent") {
    return (
      <div className="flex flex-col items-center gap-3 py-6 text-center">
        <CheckCircle2 className="h-10 w-10 text-[var(--glitz-gold)]" aria-hidden="true" />
        <p className="font-semibold">Thank you — we have your number.</p>
        <p className="text-sm text-muted">{BRAND_REPLY_HOURS}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <label htmlFor="callback-name" className="mb-1 block text-sm font-medium text-primary">
          Name
        </label>
        <input
          id="callback-name"
          type="text"
          required
          maxLength={INQUIRY_LIMITS.name}
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "callback-name-error" : undefined}
          className="w-full rounded-lg border border-[var(--glitz-border)] bg-[var(--glitz-card)] px-4 py-3 text-sm aria-[invalid]:border-red-400"
          placeholder="Your full name"
          autoComplete="name"
        />
        {errors.name && (
          <p id="callback-name-error" role="alert" className="mt-1 text-xs text-red-400">
            {errors.name}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="callback-phone" className="mb-1 block text-sm font-medium text-primary">
          Phone or WhatsApp
        </label>
        <input
          id="callback-phone"
          type="tel"
          required
          maxLength={24}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={errors.phone ? "callback-phone-error" : undefined}
          className="w-full rounded-lg border border-[var(--glitz-border)] bg-[var(--glitz-card)] px-4 py-3 text-sm aria-[invalid]:border-red-400"
          placeholder="+91 98xxx xxxxx"
          autoComplete="tel"
        />
        {errors.phone && (
          <p id="callback-phone-error" role="alert" className="mt-1 text-xs text-red-400">
            {errors.phone}
          </p>
        )}
      </div>
      <div aria-hidden="true" className="sr-only">
        <label htmlFor="callback-website">Leave this field empty</label>
        <input
          id="callback-website"
          type="text"
          name="company_website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>
      {status.kind === "failed" && (
        <div role="alert" className="rounded-lg border border-red-400/40 bg-red-400/10 p-3 text-sm">
          <p>{status.message}</p>
          <a
            href={status.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-block font-semibold text-[var(--glitz-gold)] hover:underline"
          >
            Send your details on WhatsApp instead →
          </a>
        </div>
      )}
      <button
        type="submit"
        disabled={status.kind === "sending"}
        className="luxury-button luxury-button--gold luxury-button--full tap-target"
      >
        {status.kind === "sending" ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Phone className="h-4 w-4" />
        )}
        Ask for a Callback
      </button>
      <p className="text-center text-xs text-muted">Or call us now on {SITE_CONFIG.phone}</p>
    </form>
  );
}

export function LeadMagnetsSection() {
  const magnets = [
    {
      title: "Wedding Planning Checklist",
      desc: "A function-by-function list covering décor, vendors, hospitality and timings.",
      tag: "On WhatsApp",
      ask: "Hello Nexyyra Events, please send me your wedding planning checklist.",
    },
    {
      title: "Corporate Event Brief Template",
      desc: "The questions to settle before you brief any planner, venue or agency.",
      tag: "On WhatsApp",
      ask: "Hello Nexyyra Events, please send me your corporate event brief template.",
    },
    {
      title: "Venue Shortlist Questions",
      desc: "What to ask every venue about capacity, catering, power and costs.",
      tag: "On WhatsApp",
      ask: "Hello Nexyyra Events, please send me your venue shortlist questions.",
    },
  ];

  return (
    <BrandSection alt>
      <BrandHeader
        label="Planning Help"
        title="Checklists From Our Planners"
        subtitle="Ask on WhatsApp and a planner sends one over — no obligation."
        center
      />
      <div className="grid gap-6 md:grid-cols-3">
        {magnets.map((m) => (
          <div key={m.title} className="brand-surface flex flex-col p-6">
            <span className="w-fit rounded-full border border-[var(--glitz-gold)]/40 px-3 py-1 text-xs font-semibold text-[var(--glitz-gold)]">{m.tag}</span>
            <h3 className="mt-4 font-semibold">{m.title}</h3>
            <p className="mt-2 flex-1 text-sm text-muted">{m.desc}</p>
            <a
              href={getWhatsAppUrl(m.ask)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 text-sm font-semibold text-[var(--glitz-gold)] hover:underline"
            >
              Ask for it on WhatsApp →
            </a>
          </div>
        ))}
      </div>
    </BrandSection>
  );
}
