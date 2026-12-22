import { BRAND_INVESTMENTS } from "@/brand/data/content";
import { BUDGET_RANGES } from "@/lib/constants";
import { resolveEventType, serviceEventType } from "@/lib/inquiry";

/**
 * Data and pure helpers for the booking planner (client) and the /book-event
 * page (server). No browser or server-only imports, so both sides can use it.
 *
 * Every price here comes from the published price story: BRAND_INVESTMENTS
 * (collections) and BUDGET_RANGES (bands; its lowest floor is the ₹2 Lakhs
 * single-service floor). Nothing is invented.
 */

/** Venue TYPES only — the planner never lists named venues. */
export const VENUE_TYPES = [
  { id: "heritage-palace", label: "Heritage palace", detail: "Forts, havelis and palace hotels", fit: "Suits grand, multi-day weddings" },
  { id: "hotel-ballroom", label: "Hotel ballroom", detail: "City hotels with in-house catering", fit: "Suits receptions, galas and conferences" },
  { id: "beach-resort", label: "Beach or resort", detail: "Coastal and hill-station resorts", fit: "Suits destination weddings and offsites" },
  { id: "farmhouse-garden", label: "Farmhouse or garden", detail: "Open lawns and private estates", fit: "Suits mehendi, sangeet and day events" },
  { id: "banquet-hall", label: "Banquet hall", detail: "Dedicated halls with flexible layouts", fit: "Suits receptions, birthdays and launches" },
  { id: "undecided", label: "Not decided yet", detail: "Leave the shortlist to us", fit: "Your event director suggests options" },
] as const;

export type VenueTypeId = (typeof VENUE_TYPES)[number]["id"];

/** One plain line per add-on (ADDITIONAL_SERVICES ids). Add-ons are priced in the proposal, never here. */
export const ADD_ON_NOTES: Record<string, string> = {
  photography: "Stills of every function",
  videography: "Films and highlight reels",
  decoration: "Themes, florals and styling",
  catering: "Menus, tasting and service staff",
  dj: "Sets for the dance floor",
  live_band: "Live music on stage",
  makeup: "Hair and make-up artists",
  transport: "Pick-ups and guest transfers",
  security: "Guarding and crowd control",
};

export type BookingCollection = { name: string; from: string; guests: string };

/** What the page passes to the planner from `?service=`, `?type=` and `?collection=`. */
export type BookingPrefill = {
  eventType?: string;
  guestCount?: number;
  budgetId?: string;
  collection?: BookingCollection;
};

/** Guest band from a collection narrative ("For 150–500 guests…") — never typed by hand. */
export function collectionGuests(narrative: string): string {
  const match = narrative.match(/(\d[\d,]*\s*[–-]\s*\d[\d,]*|\d[\d,]*\+)\s*guests/i);
  return match ? match[1].replace(/\s+/g, "") : "";
}

function bandRange(band: string): { min: number; max: number } | null {
  const nums = band.match(/\d[\d,]*/g)?.map((n) => Number(n.replace(/,/g, ""))) ?? [];
  if (!nums.length) return null;
  if (band.includes("+")) return { min: nums[0], max: Number.POSITIVE_INFINITY };
  return nums.length > 1 ? { min: nums[0], max: nums[1] } : null;
}

/** "₹10 Lakhs" → 1000000; "₹1 Crore+" → 10000000. */
function floorRupees(from: string): number | null {
  const match = from.match(/([\d.]+)\s*(lakh|crore)/i);
  if (!match) return null;
  return Number(match[1]) * (match[2].toLowerCase() === "crore" ? 10_000_000 : 100_000);
}

/** 200000 → "₹2 Lakhs"; 10000000 → "₹1 Crore". */
export function rupeesInWords(amount: number): string {
  if (amount >= 10_000_000) return `₹${amount / 10_000_000} Crore`;
  return `₹${amount / 100_000} Lakhs`;
}

/** The single-service floor — the lowest published budget band. */
export const SINGLE_SERVICE_FROM = rupeesInWords(BUDGET_RANGES[0]?.min ?? 200_000);

const COLLECTIONS: (BookingCollection & { range: { min: number; max: number } | null })[] = BRAND_INVESTMENTS.map((c) => {
  const guests = collectionGuests(c.narrative);
  return { name: c.name, from: c.from, guests, range: bandRange(guests) };
});

/** The published collection whose guest band holds this count; null below the smallest band. */
export function collectionForGuests(count: number): BookingCollection | null {
  const match = COLLECTIONS.find((c) => c.range && count >= c.range.min && count <= c.range.max);
  return match ? { name: match.name, from: match.from, guests: match.guests } : null;
}

const normalise = (s: string) => s.toLowerCase().replace(/^the[\s-]+/, "").replace(/[^a-z0-9]/g, "");

/** Accepts "signature-gala", "the-signature-gala", "The Signature Gala" or "signature". */
export function findCollection(raw: string | undefined): BookingCollection | undefined {
  const key = raw ? normalise(raw) : "";
  if (key.length < 4) return undefined;
  const match = COLLECTIONS.find((c) => normalise(c.name) === key) ?? COLLECTIONS.find((c) => normalise(c.name).startsWith(key));
  return match ? { name: match.name, from: match.from, guests: match.guests } : undefined;
}

/**
 * Resolves the /book-event query string into planner defaults.
 * `?service=` (service pages) wins over `?type=` (an EVENT_TYPES id or label).
 */
export function resolveBookingPrefill(params: { service?: string; type?: string; collection?: string }): BookingPrefill {
  const prefill: BookingPrefill = {};

  const fromService = params.service ? (serviceEventType(params.service) ?? resolveEventType(params.service)) : null;
  const eventType = fromService ?? resolveEventType(params.type);
  if (eventType) prefill.eventType = eventType;

  const collection = findCollection(params.collection);
  if (collection) {
    prefill.collection = collection;
    const range = bandRange(collection.guests);
    if (range) {
      const count = Number.isFinite(range.max) ? (range.min + range.max) / 2 : range.min;
      prefill.guestCount = Math.max(10, Math.round(count / 10) * 10);
    }
    const floor = floorRupees(collection.from);
    const band = floor === null ? undefined : BUDGET_RANGES.find((b) => b.min === floor);
    if (band) prefill.budgetId = band.id;
  }

  return prefill;
}
