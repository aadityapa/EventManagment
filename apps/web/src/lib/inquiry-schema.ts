import { z } from "zod";
import {
  EMAIL_ERROR,
  INQUIRY_LIMITS,
  LEAD_INQUIRY_SOURCES,
  NAME_ERROR,
  PHONE_ERROR,
  isValidPhone,
  resolveEventType,
  type Inquiry,
} from "@/lib/inquiry";

/**
 * Server-side validation for /api/inquiry. Mirrors the types in lib/inquiry.ts.
 *
 * Every check carries its own visitor-facing message: zod's defaults ("Invalid
 * input: expected string…") must never reach a form. The max lengths match
 * INQUIRY_LIMITS, which the forms use for `maxLength`, so a visitor is stopped
 * while typing rather than by a 400.
 *
 * Two shapes: a lead (every source except `newsletter`) needs a name and a
 * valid phone; a newsletter sign-up needs only a valid email.
 */

const CHECK = "Please check this field.";
const tooLong = (max: number) => `Please keep this under ${max.toLocaleString("en-IN")} characters.`;

/** One-line fields: control characters (newlines included) collapse to a space. */
const oneLine = (v: string) => v.replace(/[\u0000-\u001f\u007f]+/g, " ").trim();
/** Multi-line fields keep line breaks and tabs, drop other control characters. */
const multiLine = (v: string) => v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").trim();

const optionalText = (max: number, clean: (v: string) => string = oneLine) =>
  z
    .string({ error: CHECK })
    .transform(clean)
    .pipe(z.string().max(max, tooLong(max)))
    .optional()
    .transform((v) => (v ? v : undefined));

const name = z
  .string({ error: NAME_ERROR })
  .transform(oneLine)
  .pipe(z.string().min(2, NAME_ERROR).max(INQUIRY_LIMITS.name, tooLong(INQUIRY_LIMITS.name)));

const phone = z
  .string({ error: PHONE_ERROR })
  .trim()
  .max(24, PHONE_ERROR)
  .refine(isValidPhone, PHONE_ERROR);

const requiredEmail = z
  .string({ error: EMAIL_ERROR })
  .trim()
  .max(INQUIRY_LIMITS.email, tooLong(INQUIRY_LIMITS.email))
  .pipe(z.email(EMAIL_ERROR));

const optionalEmail = z
  .string({ error: EMAIL_ERROR })
  .trim()
  .max(INQUIRY_LIMITS.email, tooLong(INQUIRY_LIMITS.email))
  .optional()
  .transform((v) => (v ? v : undefined))
  .pipe(z.email(EMAIL_ERROR).optional());

/**
 * An EVENT_TYPES id or label resolves to the id. Anything else is kept as
 * plain text rather than rejected: a visitor cannot fix a stale option list,
 * and a lead must never be lost over it.
 */
const eventType = optionalText(INQUIRY_LIMITS.eventType).transform((v) => (v ? (resolveEventType(v) ?? v) : undefined));

const services = z
  .array(optionalText(INQUIRY_LIMITS.serviceLabel), { error: CHECK })
  .max(INQUIRY_LIMITS.services, `Please choose up to ${INQUIRY_LIMITS.services} services.`)
  .optional()
  .transform((list) => {
    const cleaned = (list ?? []).filter((s): s is string => Boolean(s));
    return cleaned.length ? cleaned : undefined;
  });

// Context only (the page path) — trimmed rather than rejected: the visitor cannot fix it.
const page = z
  .string({ error: CHECK })
  .optional()
  .transform((v) => (v ? oneLine(v).slice(0, 200) : undefined) || undefined);

/** Honeypot — real visitors never see or fill this field. */
const companyWebsite = z.string({ error: CHECK }).max(500, CHECK).optional();

export const leadInquirySchema = z
  .object({
    name,
    phone,
    email: optionalEmail,
    eventType,
    eventDate: optionalText(INQUIRY_LIMITS.eventDate),
    city: optionalText(INQUIRY_LIMITS.city),
    guests: optionalText(INQUIRY_LIMITS.guests),
    budget: optionalText(INQUIRY_LIMITS.budget),
    message: optionalText(INQUIRY_LIMITS.message, multiLine),
    collection: optionalText(INQUIRY_LIMITS.collection),
    services,
    source: z.enum(LEAD_INQUIRY_SOURCES, { error: "Unknown form." }).default("contact"),
    page,
    company_website: companyWebsite,
  })
  .strict();

export const newsletterSchema = z
  .object({
    source: z.literal("newsletter"),
    email: requiredEmail,
    name: optionalText(INQUIRY_LIMITS.name),
    page,
    company_website: companyWebsite,
  })
  .strict();

type ParseResult = { success: true; data: Inquiry } | { success: false; error: z.ZodError };

/** Picks the schema by `source` and validates. */
export function parseInquiry(body: unknown): ParseResult {
  const isNewsletter =
    typeof body === "object" && body !== null && (body as Record<string, unknown>).source === "newsletter";
  const result = isNewsletter ? newsletterSchema.safeParse(body) : leadInquirySchema.safeParse(body);
  return result.success ? { success: true, data: result.data } : { success: false, error: result.error };
}
