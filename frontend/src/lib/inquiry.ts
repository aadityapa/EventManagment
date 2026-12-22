import { EVENT_TYPES, SITE_CONFIG } from "@/lib/constants";

/**
 * Event inquiry — shared between the client forms, lib/inquiry-client.ts and
 * /api/inquiry.
 *
 * Client-safe (no zod) — the validation schema lives in lib/inquiry-schema.ts
 * so it stays out of the browser bundle.
 *
 * Every lead form on the site posts this shape. The server never pretends a
 * lead was saved: if no delivery channel accepted it, the client offers a
 * prefilled WhatsApp hand-off instead of a fake "message sent" toast.
 */

/** Which form sent the inquiry. `newsletter` needs only an email address. */
export const INQUIRY_SOURCES = [
  "home",
  "contact",
  "book_event",
  "booking_wizard",
  "callback",
  "service",
  "pricing",
  "location",
  "footer",
  "ai_planner",
  "newsletter",
] as const;

export type InquirySource = (typeof INQUIRY_SOURCES)[number];
export type LeadInquirySource = Exclude<InquirySource, "newsletter">;

export const LEAD_INQUIRY_SOURCES = INQUIRY_SOURCES.filter(
  (s): s is LeadInquirySource => s !== "newsletter",
) as [LeadInquirySource, ...LeadInquirySource[]];

export const BUDGET_RANGES = [
  "Under ₹10 Lakhs",
  "₹10 – 35 Lakhs",
  "₹35 Lakhs – 1 Crore",
  "₹1 Crore+",
  "Not sure yet",
] as const;

/**
 * Guest bands line up with the collections (BRAND_INVESTMENTS: 50–150,
 * 150–500, 500+). Kept literal here because content.ts must stay out of the
 * client bundle.
 */
export const GUEST_RANGES = ["Under 50", "50–150", "150–500", "500+"] as const;

/** Optional details any lead form may send. */
type InquiryDetails = {
  email?: string;
  /** An id from EVENT_TYPES (lib/constants). Labels are accepted and mapped to the id. */
  eventType?: string;
  eventDate?: string;
  /** City, region or venue type — never required. */
  city?: string;
  guests?: string;
  budget?: string;
  message?: string;
  /** The collection chosen on /pricing (`/book-event?collection=`), by name. */
  collection?: string;
  /** Selected add-on services, by label. */
  services?: string[];
  /** Page path the form sat on; filled in by submitInquiry when omitted. */
  page?: string;
  /** Honeypot — render it hidden; real visitors never fill it. */
  company_website?: string;
};

/** What a lead form sends (every source except `newsletter`): name and phone are required. */
export type LeadInquiryInput = Omit<InquiryDetails, "guests"> & {
  source: LeadInquirySource;
  name: string;
  phone: string;
  /** A band ("50–150") or a count; numbers are sent as text. */
  guests?: string | number;
};

/** What the newsletter form sends: only a valid email is required. */
export type NewsletterInquiryInput = {
  source: "newsletter";
  email: string;
  name?: string;
  page?: string;
  company_website?: string;
};

/** Input accepted by submitInquiry() in lib/inquiry-client.ts. */
export type InquiryInput = LeadInquiryInput | NewsletterInquiryInput;

/** An inquiry after server-side validation (lib/inquiry-schema.ts). */
export type Inquiry = InquiryDetails & {
  source: InquirySource;
  name?: string;
  phone?: string;
};

export type InquiryField =
  | "name"
  | "phone"
  | "email"
  | "eventType"
  | "eventDate"
  | "city"
  | "guests"
  | "budget"
  | "message"
  | "collection"
  | "services";

export type InquiryFieldErrors = Partial<Record<InquiryField, string>>;

export const INQUIRY_FIELDS: readonly InquiryField[] = [
  "name",
  "phone",
  "email",
  "eventType",
  "eventDate",
  "city",
  "guests",
  "budget",
  "message",
  "collection",
  "services",
];

/** Text-field caps — shared by the schema and the inputs' `maxLength`. */
export const INQUIRY_LIMITS = {
  name: 80,
  email: 120,
  eventType: 60,
  eventDate: 80,
  city: 80,
  guests: 30,
  budget: 40,
  message: 2000,
  collection: 80,
  /** Max number of add-on services, and the max length of each label. */
  services: 15,
  serviceLabel: 60,
} as const;

export const NAME_ERROR = "Please enter your name.";
export const EMAIL_ERROR = "Please enter a valid email address.";
export const PHONE_ERROR = "Please enter a 10-digit mobile number, or an international number starting with +.";

/**
 * Shared by the forms and /api/inquiry. Accepts an Indian number — 10 digits,
 * optionally prefixed +91, 91 or 0 — or an international number written with
 * a leading + (8–15 digits, E.164). Spaces, dashes, dots and brackets are
 * ignored. Obvious placeholders (one digit repeated, 1234567890) fail.
 */
export function isValidPhone(raw: string): boolean {
  const value = raw.trim();
  if (!/^\+?[\d\s().-]+$/.test(value)) return false;
  const digits = value.replace(/\D/g, "");
  const international = value.startsWith("+");
  let national: string;
  if (international && !digits.startsWith("91")) {
    if (digits.length < 8 || digits.length > 15) return false;
    national = digits;
  } else {
    const match = digits.match(/^(?:91|0)?(\d{10})$/);
    if (!match) return false;
    national = match[1];
  }
  if (/^(\d)\1+$/.test(national)) return false;
  return !["1234567890", "0123456789", "9876543210"].includes(national);
}

/** Same rule the server applies; use it for instant client-side feedback. */
export function isValidEmail(raw: string): boolean {
  const value = raw.trim();
  return value.length <= INQUIRY_LIMITS.email && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

const normaliseKey = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

/**
 * Maps an EVENT_TYPES id or label (any case, any punctuation) to its id —
 * "WEDDING", "wedding", "Luxury Weddings" and "product launch" all resolve.
 * Returns null when nothing matches.
 */
export function resolveEventType(raw: string | undefined | null): string | null {
  if (!raw) return null;
  const key = normaliseKey(raw);
  if (!key) return null;
  const match = EVENT_TYPES.find((t) => normaliseKey(t.id) === key || normaliseKey(t.label) === key);
  return match ? match.id : null;
}

/** Service page slug → inquiry event type wish list (only ids present in EVENT_TYPES are used). */
export const SERVICE_EVENT_TYPE: Record<string, string> = {
  "wedding-planning": "WEDDING",
  "destination-weddings": "DESTINATION_WEDDING",
  "corporate-events": "CORPORATE",
  "celebrity-management": "CELEBRITY",
  "birthday-events": "BIRTHDAY",
  "product-launches": "PRODUCT_LAUNCH",
  conferences: "CONFERENCE",
  exhibitions: "EXHIBITION",
  "brand-promotions": "BRAND_PROMOTION",
  "concert-management": "CONCERT",
  "fashion-shows": "FASHION_SHOW",
  "event-production": "EVENT_PRODUCTION",
};

/** The EVENT_TYPES id for a service slug, so service-page forms arrive pre-selected; undefined when none fits. */
export function serviceEventType(slug: string): string | undefined {
  return resolveEventType(SERVICE_EVENT_TYPE[slug]) ?? undefined;
}

export function eventTypeLabel(id?: string) {
  return EVENT_TYPES.find((t) => t.id === id)?.label ?? id;
}

/** Human-readable summary — used for the email body and the WhatsApp hand-off. */
export function inquirySummary(inquiry: Partial<Inquiry> | Partial<InquiryInput>): string {
  const i = inquiry as Partial<Inquiry> & { guests?: string | number };
  const lines = [
    ["Name", i.name],
    ["Phone", i.phone],
    ["Email", i.email],
    ["Event", eventTypeLabel(i.eventType)],
    ["Collection", i.collection],
    ["Date", i.eventDate],
    ["City / venue", i.city],
    ["Guests", i.guests === undefined ? undefined : String(i.guests)],
    ["Budget", i.budget],
    ["Services", i.services?.length ? i.services.join(", ") : undefined],
    ["Details", i.message],
  ] as const;
  return lines
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");
}

/** wa.me link with the visitor's details already typed in — the fallback for every form. */
export function inquiryWhatsAppUrl(inquiry: Partial<Inquiry> | Partial<InquiryInput>): string {
  const summary = inquirySummary(inquiry);
  const opener =
    inquiry.source === "newsletter"
      ? `Hello ${SITE_CONFIG.shortName}, please add me to your updates.`
      : `Hello ${SITE_CONFIG.shortName}, I'd like to plan an event.`;
  const text = summary ? `${opener}\n\n${summary}` : opener;
  return `https://wa.me/${SITE_CONFIG.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}

/** JSON body returned by POST /api/inquiry. */
export type InquiryResponse =
  | { ok: true; reference: string }
  | { ok: false; error: string; fieldErrors?: InquiryFieldErrors; fallback?: "whatsapp" };
