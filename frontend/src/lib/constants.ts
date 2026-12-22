import { SITE_URL } from "./site-url";

/** Official profiles. Only Instagram is verified to exist; the other keys stay
    typed (always undefined) so older consumers compile until they drop them.
    Add a network here only once its official page is live — every value here
    feeds Organization `sameAs`. */
type SocialProfiles = {
  instagram: string;
  facebook?: string;
  youtube?: string;
  linkedin?: string;
};

const SOCIAL: SocialProfiles = {
  instagram: "https://www.instagram.com/nexyyra/",
};

export const SITE_CONFIG = {
  name: process.env.NEXT_PUBLIC_COMPANY_NAME || "Nexyyra Events and Promotions Private Limited",
  legalName: process.env.NEXT_PUBLIC_COMPANY_LEGAL_NAME || "Nexyyra Events and Promotions Private Limited",
  cin: process.env.NEXT_PUBLIC_COMPANY_CIN || "U70200ME2026PTC476014",
  /** Short trade name — used where the full legal name would not fit (nav, chips). */
  shortName: "Nexyyra Events",
  tagline: "Creating Experiences That Last Forever",
  /** Default meta description and schema description — one full sentence, ≤ 160 characters. */
  description:
    "Nexyyra Events plans and produces weddings, corporate events, celebrations and destination events across India, with one event director from start to finish.",
  url: SITE_URL,
  // Hard-coded on purpose — env overrides (e.g. a stale Vercel dashboard var)
  // must never resurrect an old number. Update HERE to change it site-wide.
  phone: "+91 7020640157",
  whatsapp: "+917020640157",
  email: process.env.NEXT_PUBLIC_COMPANY_EMAIL || "Info.Events@nexyyra.com",
  address:
    "Nexyyra Events and Promotions Private Limited, Aaditya Seva Sadan, Hiwarkhed–Telhara Rd, Gajanan Nagar, Telhara, Maharashtra 444108",
  streetAddress: "Aaditya Seva Sadan, Hiwarkhed–Telhara Rd, Gajanan Nagar",
  city: "Telhara",
  region: "Maharashtra",
  postalCode: "444108",
  /** Delivery & coordination office. No street address exists — never add one. */
  branchOffice: "Delivery & Coordination Office — Pune, Maharashtra, India",
  social: SOCIAL,
};

/** Single source of truth for entity facts — SEO, GEO, AEO, llms.txt */
export const ENTITY_FACTS = {
  /* foundingYear / eventsManaged / happyClients / citiesCovered / teamSize
     removed (Phase-2): no verified source. Only the 2026 incorporation
     (CIN) is documented. Restore with audited figures only. */
  languages: ["English", "Hindi", "Marathi"],
  serviceAreas: ["Pune", "Mumbai", "Delhi", "Bangalore", "Hyderabad", "Jaipur", "Indore", "Nashik", "Nagpur", "Ahmedabad", "Surat", "Goa", "Udaipur", "Maharashtra", "India", "International destinations"],
  /* awards removed (Phase-2) — no public proof URLs; restore with citations.
     knowsAbout lists exactly the twelve services in data/cms.ts — nothing the
     site does not offer. */
  knowsAbout: [
    "Wedding Planning",
    "Destination Weddings",
    "Corporate Events",
    "Celebrity Management",
    "Birthday Events",
    "Conferences",
    "Fashion Shows",
    "Concert Management",
    "Exhibitions",
    "Brand Promotions",
    "Product Launches",
    "Event Production",
  ],
  priceRange: "₹2 Lakhs (single services) to ₹1 Crore+ (collections)",
  consultation: "Free and without obligation — in person, on video or at your venue",
  bookingAdvance: "A 30% advance secures your date",
  responseTime: "Itemised proposal within 48 hours of your consultation",
  lastUpdated: "2026-10-13",
} as const;

/** Default meta keywords — the twelve services and the cities on record. */
export const SEO_KEYWORDS = [
  "Event Management Company Pune",
  "Wedding Planner Pune",
  "Destination Wedding Planner India",
  "Corporate Event Management Pune",
  "Conference Management Pune",
  "Exhibition Management Pune",
  "Product Launch Event Planner",
  "Brand Promotion Events India",
  "Concert Management India",
  "Fashion Show Production",
  "Birthday Event Planner Pune",
  "Event Production Company Maharashtra",
];

/**
 * Inquiry / booking event types: one per service in src/data/cms.ts (labels
 * are the service titles). Ids are Prisma `EventType` values so leads reach
 * the API unchanged — Event Production has no enum value of its own and is
 * sent as OTHER.
 */
export const EVENT_TYPES = [
  { id: "WEDDING", label: "Wedding Planning", icon: "Heart" },
  { id: "DESTINATION_WEDDING", label: "Destination Weddings", icon: "Plane" },
  { id: "CORPORATE", label: "Corporate Events", icon: "Building2" },
  { id: "CELEBRITY", label: "Celebrity Management", icon: "Star" },
  { id: "BIRTHDAY", label: "Birthday Events", icon: "Cake" },
  { id: "CONFERENCE", label: "Conferences", icon: "Users" },
  { id: "FASHION_SHOW", label: "Fashion Shows", icon: "Shirt" },
  { id: "CONCERT", label: "Concert Management", icon: "Music" },
  { id: "EXHIBITION", label: "Exhibitions", icon: "LayoutGrid" },
  { id: "BRAND_PROMOTION", label: "Brand Promotions", icon: "Megaphone" },
  { id: "PRODUCT_LAUNCH", label: "Product Launches", icon: "Rocket" },
  { id: "OTHER", label: "Event Production", icon: "Clapperboard" },
] as const;

/* Add-on estimates used by the booking wizard's running total. These figures
   are not part of the published price story (BRAND_INVESTMENTS / services
   basePrice) — the owner must confirm them before they are shown. */
export const ADDITIONAL_SERVICES = [
  { id: "photography", label: "Photography", price: 50000 },
  { id: "videography", label: "Film & video", price: 75000 },
  { id: "decoration", label: "Décor & styling", price: 100000 },
  { id: "catering", label: "Food & beverage", pricePerGuest: 800 },
  { id: "dj", label: "DJ & music", price: 30000 },
  { id: "live_band", label: "Live band", price: 150000 },
  { id: "makeup", label: "Hair & makeup", price: 25000 },
  { id: "transport", label: "Guest transport", price: 20000 },
  { id: "security", label: "Event security", price: 15000 },
];

/* One price story site-wide (see brand/data/content.ts BRAND_INVESTMENTS):
   Boutique from ₹10L · Signature from ₹35L · Grand Masterpiece from ₹1Cr.
   Single-service production starts at the ₹2 Lakhs service floor
   (services[].basePrice in data/cms.ts). Prices exclude 18% GST. */
export const BUDGET_RANGES = [
  { id: "budget-1", label: "₹2 – 10 Lakhs", min: 200000, max: 1000000 },
  { id: "budget-2", label: "₹10 – 35 Lakhs", min: 1000000, max: 3500000 },
  { id: "budget-3", label: "₹35 Lakhs – 1 Crore", min: 3500000, max: 10000000 },
  { id: "budget-4", label: "₹1 Crore+", min: 10000000, max: 50000000 },
];

export const VENDOR_CATEGORIES = [
  "Photographers", "Decorators", "Caterers", "DJs", "Bands",
  "Anchors", "Makeup Artists", "Security Teams", "Transportation",
];

/** Primary nav — seven items; secondary routes live in the Services mega-menu + footer. */
export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;

/** Secondary routes surfaced in the Services mega-menu "Explore" column + footer. */
export const MEGA_EXPLORE_LINKS = [
  { href: "/portfolio", label: "Portfolio" },
  { href: "/gallery", label: "Gallery" },
  { href: "/pricing", label: "Pricing" },
  { href: "/why-nexyyra", label: "Why Nexyyra" },
  { href: "/faqs", label: "FAQs" },
] as const;

export const FOOTER_LEGAL = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/refund", label: "Refund Policy" },
];
