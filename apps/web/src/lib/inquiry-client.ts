import { analytics } from "@/lib/analytics";
import {
  inquiryWhatsAppUrl,
  type InquiryFieldErrors,
  type InquiryInput,
  type InquiryResponse,
} from "@/lib/inquiry";

/**
 * Client-side lead submission — the one function every form calls.
 *
 * Client-safe: no zod, no server modules. Posts JSON to /api/inquiry and
 * returns a discriminated result. It never reports success unless the server
 * confirmed that a delivery channel accepted the lead; every failure carries a
 * wa.me link prefilled with the visitor's details so the form can offer it.
 *
 *   const result = await submitInquiry({ source: "contact", name, phone, email, eventType, message });
 *   if (result.ok) showThanks(result.reference);
 *   else { setErrors(result.fieldErrors ?? {}); showBanner(result.message, result.whatsappUrl); }
 */

export type { InquiryInput, InquiryFieldErrors, LeadInquiryInput, NewsletterInquiryInput, InquirySource } from "@/lib/inquiry";

export type SubmitInquiryResult =
  | { ok: true; reference: string }
  | {
      ok: false;
      /** Visitor-facing sentence for the form's error banner. */
      message: string;
      /** Present when the server rejected specific fields; show each beside its input. */
      fieldErrors?: InquiryFieldErrors;
      /** wa.me link with the visitor's details typed in — offer it as the fallback. */
      whatsappUrl: string;
      /** HTTP status, or 0 when the request never reached the server. */
      status: number;
    };

export type SubmitInquiryOptions = {
  signal?: AbortSignal;
};

const NETWORK_ERROR =
  "We couldn't reach our server. Please check your connection, or send your details on WhatsApp — they're already filled in.";
const GENERIC_ERROR = "Something went wrong. Please try again, or send your details on WhatsApp — they're already filled in.";

/** Trims strings, drops empty optional values, turns a guest count into text, fills in the page path. */
function toPayload(input: InquiryInput): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(input)) {
    if (value === undefined || value === null) continue;
    if (typeof value === "string") {
      const trimmed = value.trim();
      if (trimmed) out[key] = trimmed;
    } else if (typeof value === "number") {
      if (Number.isFinite(value)) out[key] = String(value);
    } else if (Array.isArray(value)) {
      const list = value.map((v) => String(v).trim()).filter(Boolean);
      if (list.length) out[key] = list;
    }
  }
  if (!out.page && typeof window !== "undefined") out.page = window.location.pathname;
  return out;
}

export async function submitInquiry(
  input: InquiryInput,
  options: SubmitInquiryOptions = {},
): Promise<SubmitInquiryResult> {
  const whatsappUrl = inquiryWhatsAppUrl(input);

  let res: Response;
  try {
    res = await fetch("/api/inquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(toPayload(input)),
      credentials: "same-origin",
      cache: "no-store",
      signal: options.signal,
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") throw err;
    return { ok: false, message: NETWORK_ERROR, whatsappUrl, status: 0 };
  }

  const data = (await res.json().catch(() => null)) as InquiryResponse | null;

  if (res.ok && data?.ok === true && typeof data.reference === "string") {
    analytics.generateLead(input.source, input.source === "newsletter" ? undefined : input.eventType);
    return { ok: true, reference: data.reference };
  }

  const failure = data && data.ok === false ? data : null;
  return {
    ok: false,
    message: failure?.error || GENERIC_ERROR,
    ...(failure?.fieldErrors && Object.keys(failure.fieldErrors).length ? { fieldErrors: failure.fieldErrors } : {}),
    whatsappUrl,
    status: res.status,
  };
}
