/**
 * Sitemap lastmod values — the date each URL's content last changed, never the
 * build clock. Bump the matching date whenever a page's copy changes.
 */

/** The day every page's copy was rewritten for the current site (August design, new text). */
export const SITE_COPY_UPDATED = "2026-10-13";

/**
 * "Last updated" date of the Privacy Policy, Terms and Conditions and Refund
 * Policy — all three were rewritten on this day. The legal pages print this
 * date and the sitemap uses it, so the two can never disagree.
 */
export const LEGAL_UPDATED = "2026-10-13";

/** LEGAL_UPDATED as visitors read it, e.g. "13 October 2026" (en-IN, IST). */
export const LEGAL_UPDATED_LABEL = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Kolkata",
}).format(new Date(`${LEGAL_UPDATED}T12:00:00+05:30`));

const LEGAL_PATHS = ["/privacy", "/terms", "/refund"] as const;

/** Per-route overrides; anything not listed was last changed on SITE_COPY_UPDATED. */
const STATIC_LASTMOD: Record<string, string> = {
  "/privacy": LEGAL_UPDATED,
  "/terms": LEGAL_UPDATED,
  "/refund": LEGAL_UPDATED,
};

/** Local landing pages ("wedding-planner-pune") and city pages ("locations-goa"). */
const LOCAL_LASTMOD: Record<string, string> = {};

/** Service detail pages by slug. */
const SERVICE_LASTMOD: Record<string, string> = {};

/** Illustrative concept pages by case-study id. */
const CONCEPT_LASTMOD: Record<string, string> = {};

export type ChangeFrequency = "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";

function toDate(iso: string): Date {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? new Date(SITE_COPY_UPDATED) : d;
}

function latest(...isoDates: Array<string | undefined>): string {
  return isoDates
    .filter((d): d is string => Boolean(d) && !Number.isNaN(new Date(d as string).getTime()))
    .reduce((a, b) => (new Date(b) > new Date(a) ? b : a), SITE_COPY_UPDATED);
}

export function staticPageLastMod(pathname: string): Date {
  const key = pathname || "/";
  return toDate(STATIC_LASTMOD[key] ?? SITE_COPY_UPDATED);
}

export function localPageLastMod(slug: string): Date {
  return toDate(LOCAL_LASTMOD[slug] ?? SITE_COPY_UPDATED);
}

export function servicePageLastMod(slug: string): Date {
  return toDate(SERVICE_LASTMOD[slug] ?? SITE_COPY_UPDATED);
}

export function portfolioCaseLastMod(id: string): Date {
  return toDate(CONCEPT_LASTMOD[id] ?? SITE_COPY_UPDATED);
}

/**
 * A post changes when it is published, edited, or when the site copy was
 * rewritten — whichever is latest.
 */
export function blogPostLastMod(publishedAt: string, modifiedAt?: string): Date {
  return toDate(latest(publishedAt, modifiedAt));
}

export function staticPageChangeFreq(pathname: string): ChangeFrequency {
  if ((LEGAL_PATHS as readonly string[]).includes(pathname)) return "yearly";
  if (pathname === "" || pathname === "/") return "weekly";
  if (["/blog", "/gallery", "/portfolio"].includes(pathname)) return "weekly";
  return "monthly";
}
