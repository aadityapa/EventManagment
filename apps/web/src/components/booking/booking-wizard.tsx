"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  Check,
  MapPin,
  PartyPopper,
  Send,
  Users,
  Wallet,
} from "lucide-react";
import { ADDITIONAL_SERVICES, BUDGET_RANGES, EVENT_TYPES } from "@/lib/constants";
import { BRAND_PRICE_TAX_NOTE } from "@/brand/data/content";
import { BRAND_REPLY_HOURS } from "@/brand/data/reply-hours";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GlassPanel } from "@/brand/primitives/glass-panel";
import { submitInquiry } from "@/lib/inquiry-client";
import {
  INQUIRY_LIMITS,
  isValidEmail,
  isValidPhone,
  EMAIL_ERROR,
  NAME_ERROR,
  PHONE_ERROR,
  type InquiryFieldErrors,
} from "@/lib/inquiry";
import { cn } from "@/lib/utils";
import {
  ADD_ON_NOTES,
  collectionForGuests,
  SINGLE_SERVICE_FROM,
  VENUE_TYPES,
  type BookingPrefill,
} from "./booking-data";

/**
 * The step-by-step event planner. It ends in an inquiry — no account, no
 * payment: the choices become a brief that goes to /api/inquiry, and the
 * visitor gets a reference plus the reply-hours promise.
 */

const STEPS = [
  "Occasion",
  "Date",
  "Venue Style",
  "Guests",
  "Budget",
  "Add-ons",
  "Your Brief",
  "Brief Sent",
];

interface BookingState {
  eventType: string;
  date: string;
  venueTypeId: string;
  guestCount: number;
  budgetId: string;
  services: string[];
  name: string;
  phone: string;
  email: string;
  /** Honeypot — hidden from real visitors, sent as company_website. */
  website: string;
}

type SubmitStatus =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "failed"; message: string; whatsappUrl: string };

const initialState: BookingState = {
  eventType: "",
  date: "",
  venueTypeId: "",
  guestCount: 100,
  budgetId: "",
  services: [],
  name: "",
  phone: "",
  email: "",
  website: "",
};

export function BookingWizard({
  variant = "default",
  prefill,
}: {
  variant?: "default" | "architect";
  prefill?: BookingPrefill;
}) {
  const uid = useId();
  const [step, setStep] = useState(1);
  const [state, setState] = useState<BookingState>(() => ({
    ...initialState,
    ...(prefill?.eventType ? { eventType: prefill.eventType } : {}),
    ...(prefill?.guestCount ? { guestCount: prefill.guestCount } : {}),
    ...(prefill?.budgetId ? { budgetId: prefill.budgetId } : {}),
  }));
  const [status, setStatus] = useState<SubmitStatus>({ kind: "idle" });
  const [fieldErrors, setFieldErrors] = useState<InquiryFieldErrors>({});
  const [reference, setReference] = useState("");

  const selectedEvent = EVENT_TYPES.find((e) => e.id === state.eventType);
  const selectedVenueType = VENUE_TYPES.find((v) => v.id === state.venueTypeId);
  const selectedBudget = BUDGET_RANGES.find((b) => b.id === state.budgetId);
  const selectedAddOns = state.services
    .map((id) => ADDITIONAL_SERVICES.find((s) => s.id === id)?.label)
    .filter((label): label is string => Boolean(label));

  const collectionFit = prefill?.collection ?? collectionForGuests(state.guestCount);
  const isSending = status.kind === "sending";

  const progress = (step / STEPS.length) * 100;

  const canProceed = () => {
    switch (step) {
      case 1:
        return !!state.eventType;
      case 2:
        return !!state.date;
      case 3:
        return !!state.venueTypeId;
      case 4:
        return state.guestCount >= 10;
      case 5:
        return !!state.budgetId;
      case 6:
        return true;
      case 7:
        return !!state.name.trim() && !!state.phone.trim() && !isSending;
      default:
        return true;
    }
  };

  const sendBrief = async () => {
    const nextErrors: InquiryFieldErrors = {};
    if (state.name.trim().length < 2) nextErrors.name = NAME_ERROR;
    if (!isValidPhone(state.phone)) nextErrors.phone = PHONE_ERROR;
    if (state.email.trim() && !isValidEmail(state.email)) nextErrors.email = EMAIL_ERROR;
    setFieldErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setStatus({ kind: "sending" });

    const summaryLines = [
      `Occasion: ${selectedEvent?.label ?? "Not chosen"}`,
      `Date: ${state.date || "Not fixed"}`,
      `Venue style: ${selectedVenueType?.label ?? "Not chosen"}`,
      `Guests: ${state.guestCount}`,
      `Budget band: ${selectedBudget?.label ?? "Not chosen"}`,
      selectedAddOns.length ? `Add-on services: ${selectedAddOns.join(", ")}` : null,
      prefill?.collection ? `Collection: ${prefill.collection.name} (from ${prefill.collection.from})` : null,
    ].filter((line): line is string => Boolean(line));

    const result = await submitInquiry({
      source: "booking_wizard",
      name: state.name,
      phone: state.phone,
      email: state.email || undefined,
      eventType: state.eventType || undefined,
      eventDate: state.date || undefined,
      guests: state.guestCount,
      budget: selectedBudget?.label,
      city: selectedVenueType?.label,
      services: selectedAddOns.length ? selectedAddOns : undefined,
      collection: prefill?.collection?.name,
      message: summaryLines.join("\n"),
      company_website: state.website || undefined,
    });

    if (result.ok) {
      setReference(result.reference);
      setStatus({ kind: "idle" });
      setStep(8);
      return;
    }

    if (result.fieldErrors) {
      setFieldErrors({
        ...(result.fieldErrors.name ? { name: result.fieldErrors.name } : {}),
        ...(result.fieldErrors.phone ? { phone: result.fieldErrors.phone } : {}),
        ...(result.fieldErrors.email ? { email: result.fieldErrors.email } : {}),
      });
    }
    setStatus({ kind: "failed", message: result.message, whatsappUrl: result.whatsappUrl });
  };

  const next = async () => {
    if (step === 7) {
      await sendBrief();
      return;
    }
    if (step < STEPS.length) setStep((s) => s + 1);
  };

  const back = () => {
    if (step > 1) setStep((s) => s - 1);
  };

  const toggleService = (id: string) => {
    setState((s) => ({
      ...s,
      services: s.services.includes(id)
        ? s.services.filter((x) => x !== id)
        : [...s.services, id],
    }));
  };

  const fid = (name: string) => `${uid}-${name}`;

  const stepCardClass =
    "v4-glass rounded-[var(--v4-radius-lg)] p-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--v4-glow-gold-sm)]";
  const stepCardActive = "ring-2 ring-[var(--glitz-gold)]/60 shadow-[var(--v4-glow-gold-sm)]";

  return (
    <div className="mx-auto max-w-4xl px-0 sm:px-2">
      <div className="mb-6 sm:mb-8">
        <div className="mb-3 flex justify-between text-xs text-[var(--text-secondary)] sm:text-sm">
          <span className="truncate pr-2">
            Step {step}/{STEPS.length}:{" "}
            <span className="text-[var(--glitz-gold)]">{STEPS[step - 1]}</span>
          </span>
          <span className="shrink-0 font-semibold text-[var(--glitz-gold)]">{Math.round(progress)}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-[var(--glitz-border)]">
          <motion.div
            className="h-full bg-gradient-to-r from-[var(--glitz-gold-dark)] via-[var(--glitz-gold)] to-[var(--glitz-gold-light)]"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>

        {/* Desktop step rail */}
        {variant !== "architect" && (
        <ol className="mt-5 hidden gap-1 md:grid md:grid-cols-8" aria-label="Planner progress">
          {STEPS.map((label, i) => {
            const stepNum = i + 1;
            const done = step > stepNum;
            const current = step === stepNum;
            return (
              <li
                key={label}
                className={cn(
                  "rounded-lg border px-1 py-2 text-center text-[10px] font-medium leading-tight transition-colors",
                  current
                    ? "border-[var(--glitz-gold)]/50 bg-[var(--glitz-gold)]/10 text-[var(--glitz-gold)]"
                    : done
                      ? "border-[var(--glitz-gold)]/25 text-[var(--glitz-gold)]/70"
                      : "border-[var(--glitz-border)] text-[var(--text-secondary)]"
                )}
              >
                <span className="block font-[family-name:var(--font-cinzel)] text-xs">{stepNum}</span>
                {label}
              </li>
            );
          })}
        </ol>
        )}

        <div className={cn("scroll-nav mt-3 gap-2 pb-1", variant === "architect" ? "flex flex-wrap" : "md:hidden")}>
          {STEPS.map((label, i) => (
            <span
              key={label}
              className={cn(
                "rounded-full px-2.5 py-1 text-[10px] font-medium",
                i + 1 === step
                  ? "bg-[var(--glitz-gold)]/15 text-[var(--glitz-gold)] ring-1 ring-[var(--glitz-gold)]/40"
                  : "bg-[var(--glitz-border)] text-muted"
              )}
            >
              {i + 1}. {label}
            </span>
          ))}
        </div>
      </div>

      <GlassPanel glow className="overflow-hidden">
        <div className="border-b border-[var(--glitz-border)] px-4 py-5 sm:px-8">
          <h2 className="flex items-center gap-2 font-[family-name:var(--font-playfair)] text-xl font-semibold">
            {step === 1 && <PartyPopper className="h-5 w-5 text-primary" />}
            {step === 2 && <Calendar className="h-5 w-5 text-primary" />}
            {step === 3 && <MapPin className="h-5 w-5 text-primary" />}
            {step === 4 && <Users className="h-5 w-5 text-primary" />}
            {step === 5 && <Wallet className="h-5 w-5 text-primary" />}
            {step === 6 && <Building2 className="h-5 w-5 text-primary" />}
            {step === 7 && <Send className="h-5 w-5 text-primary" />}
            {step === 8 && <Check className="h-5 w-5 text-primary" />}
            {STEPS[step - 1]}
          </h2>
        </div>
        <div className="px-4 py-6 sm:px-8 sm:py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              {step === 1 && (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {EVENT_TYPES.map((type) => (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setState((s) => ({ ...s, eventType: type.id }))}
                      aria-pressed={state.eventType === type.id}
                      className={cn(
                        stepCardClass,
                        "flex flex-col items-center gap-2 text-center",
                        state.eventType === type.id && stepCardActive
                      )}
                    >
                      <DynamicIcon name={type.icon} className="h-8 w-8 text-primary" />
                      <span className="text-xs font-medium sm:text-sm">{type.label}</span>
                    </button>
                  ))}
                </div>
              )}

              {step === 2 && (
                <div className="mx-auto max-w-sm">
                  <label htmlFor={fid("date")} className="mb-2 block text-sm font-medium">
                    Date of the event
                  </label>
                  <Input
                    id={fid("date")}
                    type="date"
                    value={state.date}
                    min={new Date().toISOString().split("T")[0]}
                    onChange={(e) => setState((s) => ({ ...s, date: e.target.value }))}
                    className="text-base"
                  />
                  <p className="mt-3 text-sm text-muted">
                    An estimate is fine — dates can move once planning begins.
                  </p>
                </div>
              )}

              {step === 3 && (
                <div className="grid gap-4 sm:grid-cols-2">
                  {VENUE_TYPES.map((venue) => (
                    <button
                      key={venue.id}
                      type="button"
                      onClick={() => setState((s) => ({ ...s, venueTypeId: venue.id }))}
                      aria-pressed={state.venueTypeId === venue.id}
                      className={cn(stepCardClass, state.venueTypeId === venue.id && stepCardActive)}
                    >
                      <h4 className="font-semibold">{venue.label}</h4>
                      <p className="text-sm text-muted">{venue.detail}</p>
                      <p className="mt-2 text-sm font-medium text-primary">{venue.fit}</p>
                    </button>
                  ))}
                </div>
              )}

              {step === 4 && (
                <div className="mx-auto max-w-md space-y-6">
                  <div>
                    <label htmlFor={fid("guest-range")} className="mb-2 block text-sm font-medium">
                      How many guests: {state.guestCount}
                    </label>
                    <input
                      id={fid("guest-range")}
                      type="range"
                      min={10}
                      max={5000}
                      step={10}
                      value={state.guestCount}
                      onChange={(e) =>
                        setState((s) => ({ ...s, guestCount: Number(e.target.value) }))
                      }
                      className="w-full accent-primary"
                    />
                    <div className="mt-1 flex justify-between text-xs text-muted">
                      <span>10</span>
                      <span>5,000</span>
                    </div>
                  </div>
                  <div>
                    <label htmlFor={fid("guest-count")} className="mb-2 block text-sm font-medium">
                      Exact number, if you know it
                    </label>
                    <Input
                      id={fid("guest-count")}
                      type="number"
                      min={10}
                      max={5000}
                      value={state.guestCount}
                      onChange={(e) =>
                        setState((s) => ({
                          ...s,
                          guestCount: Math.max(10, Number(e.target.value)),
                        }))
                      }
                    />
                  </div>
                </div>
              )}

              {step === 5 && (
                <div className="grid gap-3 sm:grid-cols-2">
                  {BUDGET_RANGES.map((range) => (
                    <button
                      key={range.id}
                      type="button"
                      onClick={() => setState((s) => ({ ...s, budgetId: range.id }))}
                      aria-pressed={state.budgetId === range.id}
                      className={cn(stepCardClass, state.budgetId === range.id && stepCardActive)}
                    >
                      <span className="font-medium">{range.label}</span>
                    </button>
                  ))}
                  <p className="col-span-full text-sm text-muted">
                    A band is enough for now. {BRAND_PRICE_TAX_NOTE}.
                  </p>
                </div>
              )}

              {step === 6 && (
                <div className="grid gap-3 sm:grid-cols-2">
                  {ADDITIONAL_SERVICES.map((service) => (
                    <label
                      key={service.id}
                      className={cn(
                        stepCardClass,
                        "flex cursor-pointer items-center gap-3",
                        state.services.includes(service.id) && stepCardActive
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={state.services.includes(service.id)}
                        onChange={() => toggleService(service.id)}
                        className="h-4 w-4 accent-primary"
                      />
                      <div className="flex-1">
                        <p className="font-medium">{service.label}</p>
                        <p className="text-sm text-muted">
                          {ADD_ON_NOTES[service.id] ?? "Arranged through your event director"}
                        </p>
                      </div>
                    </label>
                  ))}
                  <p className="col-span-full text-sm text-muted">
                    Add-ons are priced line by line in your itemised proposal.
                  </p>
                </div>
              )}

              {step === 7 && (
                <div className="space-y-4">
                  {prefill?.collection && (
                    <p className="text-sm text-muted" role="note">
                      You are asking about <strong>{prefill.collection.name}</strong> — from{" "}
                      {prefill.collection.from}, {prefill.collection.guests} guests.
                    </p>
                  )}
                  <div className="v4-glass divide-y divide-[var(--glitz-border)] rounded-[var(--v4-radius-lg)]">
                    <SummaryRow label="Occasion" value={selectedEvent?.label ?? "—"} />
                    <SummaryRow label="Date" value={state.date || "—"} />
                    <SummaryRow label="Venue style" value={selectedVenueType?.label ?? "—"} />
                    <SummaryRow label="Guests" value={state.guestCount.toString()} />
                    <SummaryRow label="Budget band" value={selectedBudget?.label ?? "—"} />
                    <SummaryRow
                      label="Add-on services"
                      value={selectedAddOns.length ? selectedAddOns.join(", ") : "None yet"}
                    />
                  </div>
                  <GlassPanel liquid={false} className="p-4">
                    <p className="text-sm font-medium">Where briefs like this usually begin</p>
                    <p className="mt-1 text-sm text-primary">
                      {collectionFit
                        ? `${collectionFit.name} — from ${collectionFit.from}`
                        : `Single services from ${SINGLE_SERVICE_FROM}`}
                    </p>
                    <p className="mt-2 text-xs text-muted">
                      {BRAND_PRICE_TAX_NOTE}. Your itemised proposal prices every line within 48
                      hours of your free consultation.
                    </p>
                  </GlassPanel>

                  <div className="space-y-4 pt-2">
                    <p className="text-sm font-medium">Who should the planner reply to?</p>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor={fid("name")} className="mb-2 block text-sm font-medium">
                          Name
                        </label>
                        <Input
                          id={fid("name")}
                          type="text"
                          autoComplete="name"
                          maxLength={INQUIRY_LIMITS.name}
                          value={state.name}
                          onChange={(e) => setState((s) => ({ ...s, name: e.target.value }))}
                          placeholder="Your full name"
                          aria-invalid={fieldErrors.name ? true : undefined}
                          aria-describedby={fieldErrors.name ? fid("name-error") : undefined}
                        />
                        {fieldErrors.name && (
                          <p id={fid("name-error")} role="alert" className="mt-1 text-xs text-red-400">
                            {fieldErrors.name}
                          </p>
                        )}
                      </div>
                      <div>
                        <label htmlFor={fid("phone")} className="mb-2 block text-sm font-medium">
                          Phone or WhatsApp
                        </label>
                        <Input
                          id={fid("phone")}
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          maxLength={24}
                          value={state.phone}
                          onChange={(e) => setState((s) => ({ ...s, phone: e.target.value }))}
                          placeholder="+91 98xxx xxxxx"
                          aria-invalid={fieldErrors.phone ? true : undefined}
                          aria-describedby={fieldErrors.phone ? fid("phone-error") : undefined}
                        />
                        {fieldErrors.phone && (
                          <p id={fid("phone-error")} role="alert" className="mt-1 text-xs text-red-400">
                            {fieldErrors.phone}
                          </p>
                        )}
                      </div>
                    </div>
                    <div>
                      <label htmlFor={fid("email")} className="mb-2 block text-sm font-medium">
                        Email (optional)
                      </label>
                      <Input
                        id={fid("email")}
                        type="email"
                        autoComplete="email"
                        maxLength={INQUIRY_LIMITS.email}
                        value={state.email}
                        onChange={(e) => setState((s) => ({ ...s, email: e.target.value }))}
                        placeholder="you@example.com"
                        aria-invalid={fieldErrors.email ? true : undefined}
                        aria-describedby={fieldErrors.email ? fid("email-error") : undefined}
                      />
                      {fieldErrors.email && (
                        <p id={fid("email-error")} role="alert" className="mt-1 text-xs text-red-400">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>
                    <div aria-hidden="true" className="sr-only">
                      <label htmlFor={fid("website")}>Leave this field empty</label>
                      <input
                        id={fid("website")}
                        type="text"
                        name="company_website"
                        tabIndex={-1}
                        autoComplete="off"
                        value={state.website}
                        onChange={(e) => setState((s) => ({ ...s, website: e.target.value }))}
                      />
                    </div>
                  </div>

                  {status.kind === "failed" && (
                    <div
                      role="alert"
                      className="rounded-[var(--v4-radius-lg)] border border-red-400/40 bg-red-400/10 p-4 text-sm"
                    >
                      <p>{status.message}</p>
                      <a
                        href={status.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-block font-semibold text-[var(--glitz-gold)] underline-offset-4 hover:underline"
                      >
                        Send your brief on WhatsApp instead →
                      </a>
                    </div>
                  )}
                </div>
              )}

              {step === 8 && (
                <div className="py-8 text-center">
                  <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border-2 border-[var(--glitz-gold)] bg-[var(--glitz-gold)]/15">
                    <Check className="h-10 w-10 text-[var(--glitz-gold)]" />
                  </div>
                  <h3 className="v4-display text-2xl">Your brief is with our planners.</h3>
                  <p className="mt-2 text-muted">
                    Your reference is{" "}
                    <span className="font-mono font-semibold text-primary">{reference}</span>
                  </p>
                  <p className="mt-4 text-sm text-muted">
                    {BRAND_REPLY_HOURS} A free consultation comes next, then your itemised
                    proposal within 48 hours of it.
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {step < 8 && (
            <div className="mt-6 flex flex-col-reverse gap-3 sm:mt-8 sm:flex-row sm:justify-between">
              <Button
                variant="outline"
                onClick={back}
                disabled={step === 1 || isSending}
                className="w-full border-[var(--glitz-border)] sm:w-auto"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <button
                type="button"
                onClick={() => void next()}
                disabled={!canProceed()}
                className="luxury-button luxury-button--gold luxury-button--compact w-full sm:w-auto tap-target"
              >
                {step === 7 ? (isSending ? "Sending…" : "Send My Brief") : "Continue"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </GlassPanel>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 px-4 py-3 text-sm sm:flex-row sm:justify-between sm:gap-4">
      <span className="shrink-0 text-muted">{label}</span>
      <span className="font-medium sm:text-right">{value}</span>
    </div>
  );
}
