"use client";

import { useState } from "react";
import { toast } from "sonner";
import { EVENT_TYPES } from "@/lib/constants";
import { FormInput, FormTextarea } from "@/components/ui/form-input";
import { submitInquiry } from "@/lib/inquiry-client";
import {
  EMAIL_ERROR,
  INQUIRY_LIMITS,
  NAME_ERROR,
  PHONE_ERROR,
  isValidEmail,
  isValidPhone,
} from "@/lib/inquiry";
import { BRAND_REPLY_HOURS } from "@/brand/data/reply-hours";

type ContactErrors = Partial<Record<"name" | "email" | "phone" | "eventType" | "message", string>>;

export function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [failure, setFailure] = useState<{ message: string; whatsappUrl: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    const next: ContactErrors = {};
    if (!get("name")) next.name = NAME_ERROR;
    if (!isValidEmail(get("email"))) next.email = EMAIL_ERROR;
    if (!isValidPhone(get("phone"))) next.phone = PHONE_ERROR;
    if (!get("eventType")) next.eventType = "Please choose an event type.";
    if (get("message").length < 10) next.message = "A line or two about your event helps us reply well.";
    setErrors(next);
    setFailure(null);
    if (Object.keys(next).length > 0) return;

    setLoading(true);
    const result = await submitInquiry({
      source: "contact",
      name: get("name"),
      phone: get("phone"),
      email: get("email"),
      eventType: get("eventType"),
      message: get("message"),
      company_website: get("company_website"),
    });
    setLoading(false);

    if (result.ok) {
      toast.success(`Inquiry received — your reference is ${result.reference}.`, {
        description: BRAND_REPLY_HOURS,
      });
      form.reset();
      return;
    }

    const fe = result.fieldErrors ?? {};
    setErrors({
      name: fe.name,
      email: fe.email,
      phone: fe.phone,
      eventType: fe.eventType,
      message: fe.message,
    });
    setFailure({ message: result.message, whatsappUrl: result.whatsappUrl });
  };

  return (
    <form onSubmit={handleSubmit} className="glass-card space-y-4 p-6 md:p-8" aria-label="Event inquiry form">
      <div className="grid gap-4 sm:grid-cols-2">
        <FormInput id="name" name="name" label="Your Name" required placeholder="First and last name" autoComplete="name" maxLength={INQUIRY_LIMITS.name} error={errors.name} />
        <FormInput id="email" name="email" label="Email" type="email" required placeholder="name@email.com" autoComplete="email" maxLength={INQUIRY_LIMITS.email} error={errors.email} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormInput id="phone" name="phone" label="Phone" type="tel" required placeholder="e.g. 98765 43210" autoComplete="tel" error={errors.phone} />
        <div className="space-y-1.5">
          <label htmlFor="eventType" className="block text-sm font-medium text-primary">
            Event Type <span className="text-[var(--color-error,#ef4444)]" aria-hidden="true">*</span>
          </label>
          <select
            id="eventType"
            name="eventType"
            required
            aria-invalid={errors.eventType ? true : undefined}
            aria-describedby={errors.eventType ? "eventType-error" : undefined}
            style={{ colorScheme: "dark" }}
            className="flex h-11 w-full rounded-lg border border-[var(--glitz-border)] bg-[var(--glitz-surface-elevated,var(--glitz-card))] px-4 py-2 text-sm text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--glitz-gold)] aria-[invalid]:border-red-400"
          >
            <option value="" className="bg-[var(--glitz-card,#15151c)] text-primary">Choose an event type</option>
            {EVENT_TYPES.map((t) => (
              <option key={t.id} value={t.id} className="bg-[var(--glitz-card,#15151c)] text-primary">{t.label}</option>
            ))}
          </select>
          {errors.eventType && (
            <p id="eventType-error" role="alert" className="text-xs text-red-400">
              {errors.eventType}
            </p>
          )}
        </div>
      </div>
      <FormTextarea id="message" name="message" label="Message" required placeholder="Date, city, guest count — whatever you know so far." rows={5} maxLength={INQUIRY_LIMITS.message} error={errors.message} />
      {/* Honeypot — hidden from people and screen readers; bots that fill it are dropped. */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="company_website">Company website</label>
        <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {failure && (
        <div role="alert" className="rounded-lg border border-[var(--color-error,#ef4444)]/40 bg-[var(--color-error,#ef4444)]/10 p-4 text-sm text-primary">
          <p>{failure.message}</p>
          <a
            href={failure.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block font-semibold text-[var(--glitz-gold)] underline underline-offset-4"
          >
            Send your details on WhatsApp instead
          </a>
        </div>
      )}
      <button type="submit" disabled={loading} className="luxury-button luxury-button--gold luxury-button--compact w-full sm:w-auto tap-target">
        {loading ? "Sending your inquiry…" : "Send Your Inquiry"}
      </button>
    </form>
  );
}
