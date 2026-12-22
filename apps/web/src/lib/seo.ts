import type { Metadata } from "next";
import { services } from "@/data/cms";
import { TEAM_MEMBERS } from "@/data/team";
import { BRAND_REPLY_HOURS_SHORT } from "@/brand/data/reply-hours";
import { SITE_CONFIG, SEO_KEYWORDS, ENTITY_FACTS } from "./constants";

/* ────────────────────────────────────────────────────────────────────────────
   SEO layer — metadata, per-page titles/descriptions and JSON-LD.

   Honesty rules (DESIGN.md §1): no ratings, reviews, awards, invented venues,
   coordinates or partners in markup. Exactly one LocalBusiness node exists
   site-wide (the global graph, registered office in Telhara). Case studies are
   illustrative concepts, never CreativeWork that Nexyyra produced. Articles are
   published by the house: the author is always the Organization.
   ──────────────────────────────────────────────────────────────────────────── */

/** Static OG card (1200×630) in public/brand. */
const DEFAULT_OG_IMAGE = "/brand/nexyyra-og.png";

export interface SEOProps {
  /** Page title; " | Nexyyra Events" is appended unless that pushes it past 65 characters. */
  title?: string;
  /** Exact document title, used as-is with no brand suffix (the homepage). Wins over `title`. */
  fullTitle?: string;
  /** One or two complete sentences, 160 characters or fewer. Never cut with "…". */
  description?: string;
  keywords?: string[];
  image?: string;
  twitterImage?: string;
  path?: string;
  type?: "website" | "article";
  /**
   * Keep the page out of the index. Unless `canonicalPath` is given, the page
   * also declares no canonical or og:url: a noindex page should not point
   * search engines (or share cards) at another URL.
   */
  noIndex?: boolean;
  /** Robots `follow`; defaults to `!noIndex`. */
  follow?: boolean;
  /** Canonical (and og:url) when it differs from `path`, e.g. a filtered view pointing at its base page. */
  canonicalPath?: string;
  /**
   * The 404 page. Next.js injects `<meta name="robots" content="noindex">` on
   * every 404 response, so emit no robots tag of our own (never two) and no
   * canonical or og:url.
   */
  notFound?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
  /** Ignored for articles — articles are always credited to Nexyyra Events. */
  authors?: string[];
  tags?: string[];
  /** @deprecated Kept so older callers compile. Blog posts use the same " | Nexyyra Events" suffix. */
  blogPost?: boolean;
}

const SEO_BRAND = "Nexyyra Events";
/** Search results show about 60–65 characters of a title before cutting it. */
const MAX_TITLE = 65;
const MAX_DESCRIPTION = 160;

function warnInDev(message: string) {
  if (process.env.NODE_ENV !== "production") console.warn(`[seo] ${message}`);
}

/** "Title | Nexyyra Events", or the bare title when the suffix would push it past 65 characters. */
function composeTitle(title?: string): string {
  if (!title) return `${SEO_BRAND} | ${SITE_CONFIG.tagline}`;
  const branded = `${title} | ${SEO_BRAND}`;
  if (branded.length <= MAX_TITLE) return branded;
  return title;
}

/**
 * Descriptions are authored as complete sentences of 160 characters or fewer.
 * If one runs long, keep the whole sentences that fit — never cut mid-sentence
 * and append "…" — and warn in development so the copy gets rewritten.
 */
function fitDescription(text: string): string {
  if (text.length <= MAX_DESCRIPTION) return text;
  warnInDev(`description is over ${MAX_DESCRIPTION} characters — rewrite it: "${text}"`);
  let fitted = "";
  for (const sentence of text.match(/[^.!?]*[.!?]+(?:\s+|$)/g) ?? []) {
    if ((fitted + sentence).trimEnd().length > MAX_DESCRIPTION) break;
    fitted += sentence;
  }
  return fitted.trimEnd() || text;
}

/** Absolute URL for a site path; absolute URLs pass through unchanged. */
function absolute(src: string): string {
  return /^https?:\/\//.test(src) ? src : `${SITE_CONFIG.url}${src.startsWith("/") ? "" : "/"}${src}`;
}

/** The twelve services as published in data/cms.ts — the only topic and offer list the schema may state. */
const SERVICE_TITLES = services.map((s) => s.title);

/** The one price range in markup (LocalBusiness only), from ENTITY_FACTS in constants.ts. */
export const PRICE_RANGE = ENTITY_FACTS.priceRange;

/** Only verified profiles feed `sameAs` — today that is Instagram alone. */
const SAME_AS = [SITE_CONFIG.social.instagram].filter(Boolean);

/** The global Organization node's @id — reference it instead of emitting a second Organization. */
export const ORG_ID = `${SITE_CONFIG.url}/#organization`;
/** The single LocalBusiness node's @id (registered office). */
export const LOCAL_BUSINESS_ID = `${SITE_CONFIG.url}/#localbusiness`;
export const WEBSITE_ID = `${SITE_CONFIG.url}/#website`;
/** A team member's Person @id — the fragment is the member's slug on /about. */
export const personId = (slug: string) => `${SITE_CONFIG.url}/about#${slug}`;

const slugify = (name: string) => name.trim().toLowerCase().replace(/\s+/g, "-");

/* ────────────────────────────────────────────────────────────────────────────
   Per-page titles and descriptions — one source for every static route.
   Use: `export const metadata = generateSEO(PAGE_SEO.about);`
   Titles carry no brand (generateSEO adds " | Nexyyra Events"); descriptions
   are complete sentences of 160 characters or fewer.
   ──────────────────────────────────────────────────────────────────────────── */

export type PageSEOEntry = {
  title: string;
  description: string;
  path: string;
  fullTitle?: string;
  noIndex?: boolean;
  notFound?: boolean;
};

export const PAGE_SEO = {
  home: {
    fullTitle: "Nexyyra Events | Luxury Event Management Company in Pune",
    title: "Luxury Event Management Company in Pune",
    description:
      "Nexyyra Events is a luxury event management company in Pune, planning weddings, corporate events, celebrations and destination events across India.",
    path: "/",
  },
  about: {
    title: "About Us — Our Team and How We Plan",
    description:
      "Meet the team behind Nexyyra Events and see how we plan weddings, corporate events and celebrations, with one event director from first call to last guest.",
    path: "/about",
  },
  company: {
    title: "Company Information and CIN",
    description:
      "Company facts for Nexyyra Events and Promotions Private Limited: CIN U70200ME2026PTC476014, incorporated 2026, registered office in Telhara, Maharashtra.",
    path: "/company",
  },
  services: {
    title: "Event Services and Starting Prices",
    description:
      "Twelve event services from Nexyyra Events: weddings, destination weddings, corporate events, conferences, launches and production, each with a starting price.",
    path: "/services",
  },
  portfolio: {
    title: "Portfolio — Concepts and Event Photography",
    description:
      "Three illustrative event concepts, each labelled Concept, plus a photo archive of wedding décor, reception stages and venue interiors.",
    path: "/portfolio",
  },
  gallery: {
    title: "Gallery — Event Photography",
    description:
      "Photographs from the Nexyyra Events archive: wedding décor, reception stages, venue interiors and the small details that finish a room.",
    path: "/gallery",
  },
  whyNexyyra: {
    title: "Why Nexyyra — What Working With Us Is Like",
    description:
      "Free consultation, a same-day planner reply, an itemised proposal within 48 hours and one event director: what working with Nexyyra Events is like.",
    path: "/why-nexyyra",
  },
  pricing: {
    title: "Pricing — Collections and Single Services",
    description:
      "Boutique Experience from ₹10 Lakhs, Signature Gala from ₹35 Lakhs, Grand Masterpiece from ₹1 Crore+. Single services from ₹2 Lakhs. Prices exclude 18% GST.",
    path: "/pricing",
  },
  blog: {
    title: "Blog — Event Planning Guides",
    description:
      "Planning notes from Nexyyra Events: practical guides to weddings, corporate events and celebrations, from budgets and venues to timelines.",
    path: "/blog",
  },
  faqs: {
    title: "FAQs — Before You Enquire",
    description:
      "Answers on free consultations, starting prices, the 30% advance, milestone payments, destination weddings and how planning works at Nexyyra Events.",
    path: "/faqs",
  },
  contact: {
    title: "Contact — Talk to a Planner",
    description: `Call or WhatsApp ${SITE_CONFIG.phone} or email ${SITE_CONFIG.email} to talk to a Nexyyra Events planner. ${BRAND_REPLY_HOURS_SHORT}.`,
    path: "/contact",
  },
  bookEvent: {
    title: "Get a Free Event Proposal",
    description:
      "Tell Nexyyra Events about your wedding, corporate event or celebration: a free consultation, a same-day planner reply and an itemised proposal within 48 hours.",
    path: "/book-event",
  },
  sitemap: {
    title: "Sitemap",
    description:
      "Every public page on the Nexyyra Events website: services, cities, planning guides, illustrative concepts and policies.",
    path: "/sitemap",
  },
  privacy: {
    title: "Privacy Policy",
    description:
      "How Nexyyra Events collects, uses and protects your personal information, and how to exercise your rights.",
    path: "/privacy",
  },
  terms: {
    title: "Terms and Conditions",
    description:
      "The terms that apply when you use the Nexyyra Events website or book our event planning services.",
    path: "/terms",
  },
  refund: {
    title: "Refund and Cancellation Policy",
    description: "How refunds, cancellations and date changes work for event bookings with Nexyyra Events.",
    path: "/refund",
  },
  notFound: {
    title: "Page Not Found",
    description:
      "This page didn't make the guest list. Browse the twelve Nexyyra Events services, or talk to a planner for a same-day reply.",
    path: "",
    notFound: true,
  },
  admin: {
    title: "Admin",
    description: "Private administration area for the Nexyyra Events team.",
    path: "/admin",
    noIndex: true,
  },
  dashboard: {
    title: "Your Event Dashboard",
    description: "Follow your bookings, payments and event timeline with Nexyyra Events.",
    path: "/dashboard",
    noIndex: true,
  },
  vendorDashboard: {
    title: "Vendor Workspace",
    description: "A private workspace for vendors working with Nexyyra Events.",
    path: "/dashboard/vendor",
    noIndex: true,
  },
  login: {
    title: "Sign In to Your Account",
    description: "Sign in to see your bookings, payments and event timeline.",
    path: "/login",
    noIndex: true,
  },
  register: {
    title: "Create an Account",
    description: "Create an account to book, pay for and follow your event with Nexyyra Events.",
    path: "/register",
    noIndex: true,
  },
} as const satisfies Record<string, PageSEOEntry>;

export type PageSEOKey = keyof typeof PAGE_SEO;

/** The page title for a static route path ("/about" → "About Us — …"), for WebPage `name`. */
export function pageTitleFor(path: string): string | undefined {
  const entry = Object.values(PAGE_SEO).find((p) => p.path === path && !("notFound" in p));
  if (!entry) return undefined;
  return "fullTitle" in entry ? entry.fullTitle : entry.title;
}

export function generateSEO({
  title,
  fullTitle: exactTitle,
  description = SITE_CONFIG.description,
  keywords = [...SEO_KEYWORDS],
  image = DEFAULT_OG_IMAGE,
  twitterImage,
  path = "",
  type = "website",
  noIndex = false,
  follow = !noIndex,
  canonicalPath,
  notFound = false,
  publishedTime,
  modifiedTime,
  authors,
  tags,
}: SEOProps = {}): Metadata {
  const fullTitle = exactTitle ?? composeTitle(title);
  const metaDescription = fitDescription(description);
  const canonical =
    notFound || (noIndex && canonicalPath === undefined) ? null : `${SITE_CONFIG.url}${(canonicalPath ?? path) || "/"}`;
  const isArticle = type === "article";
  const authorNames = isArticle ? [SITE_CONFIG.shortName] : authors;
  const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
  const bingVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;
  const pinterestVerification = process.env.NEXT_PUBLIC_PINTEREST_SITE_VERIFICATION;
  const yandexVerification = process.env.NEXT_PUBLIC_YANDEX_SITE_VERIFICATION;

  const verificationOther: Record<string, string> = {};
  if (bingVerification) verificationOther["msvalidate.01"] = bingVerification;
  if (pinterestVerification) verificationOther["p:domain_verify"] = pinterestVerification;

  return {
    title: fullTitle,
    description: metaDescription,
    keywords: keywords.join(", "),
    authors: authorNames?.map((name) => ({ name })) ?? [{ name: SITE_CONFIG.name }],
    creator: SITE_CONFIG.name,
    publisher: SITE_CONFIG.name,
    metadataBase: new URL(SITE_CONFIG.url),
    // null (not undefined) so a noindex or 404 page does not inherit the layout's homepage canonical.
    alternates: canonical ? { canonical, languages: { "en-IN": canonical } } : null,
    openGraph: {
      title: fullTitle,
      description: metaDescription,
      ...(canonical && { url: canonical }),
      siteName: SITE_CONFIG.shortName,
      images: [{ url: image, width: 1200, height: 630, alt: fullTitle }],
      locale: "en_IN",
      type,
      ...(isArticle && {
        publishedTime,
        modifiedTime: modifiedTime ?? publishedTime,
        authors: [SITE_CONFIG.shortName],
        tags,
      }),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: metaDescription,
      images: [twitterImage ?? image],
      // creator/site handles omitted — no verified X/Twitter profile on record.
    },
    // A 404 gets exactly one robots tag: the noindex Next.js injects itself.
    robots: notFound
      ? null
      : noIndex
        ? { index: false, follow }
        : {
            index: true,
            follow: true,
            googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
          },
    ...(googleVerification || bingVerification || pinterestVerification || yandexVerification
      ? {
          verification: {
            ...(googleVerification && { google: googleVerification }),
            ...(yandexVerification && { yandex: yandexVerification }),
            ...(Object.keys(verificationOther).length > 0 && { other: verificationOther }),
          },
        }
      : {}),
  };
}

/** Metadata for a static route from PAGE_SEO, with optional overrides. */
export function pageSEO(key: PageSEOKey, overrides: SEOProps = {}): Metadata {
  return generateSEO({ ...PAGE_SEO[key], ...overrides });
}

/**
 * Metadata for an illustrative case-study page. The title always says
 * "Illustrative Concept"; the description never states venue names, guest
 * counts or budgets.
 */
export function conceptSEO(study: { id: string; title: string; image?: string }): Metadata {
  return generateSEO({
    title: `${study.title} · Illustrative Concept`,
    description: `${study.title} is an illustrative concept, not a delivered event. See the brief, the planning challenge and how Nexyyra Events would approach it.`,
    path: `/portfolio/${study.id}`,
    ...(study.image && { image: study.image }),
  });
}

/* ────────────────────────────────────────────────────────────────────────────
   JSON-LD
   ──────────────────────────────────────────────────────────────────────────── */

const postalAddress = () => ({
  "@type": "PostalAddress",
  streetAddress: SITE_CONFIG.streetAddress,
  addressLocality: SITE_CONFIG.city,
  addressRegion: SITE_CONFIG.region,
  postalCode: SITE_CONFIG.postalCode,
  addressCountry: "IN",
});

const serviceAreas = () => ENTITY_FACTS.serviceAreas.map((name) => ({ "@type": "Place", name }));

/** The one LocalBusiness node on the site: the registered office. No coordinates — none are verified. */
function localBusinessNode() {
  return {
    "@type": "LocalBusiness",
    "@id": LOCAL_BUSINESS_ID,
    name: SITE_CONFIG.shortName,
    legalName: SITE_CONFIG.legalName,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    telephone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
    image: absolute(DEFAULT_OG_IMAGE),
    priceRange: PRICE_RANGE,
    address: postalAddress(),
    areaServed: serviceAreas(),
    knowsLanguage: ENTITY_FACTS.languages,
    parentOrganization: { "@id": ORG_ID },
  };
}

/** Consolidated global JSON-LD — one @graph in the layout: Organization, LocalBusiness, Service, WebSite. */
export function globalGraphSchema() {
  const { "@context": _epsCtx, ...eventPlanningNode } = eventPlanningServiceSchema();
  void _epsCtx;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        // Trade name as name; the legal entity is carried by legalName.
        name: SITE_CONFIG.shortName,
        legalName: SITE_CONFIG.legalName,
        alternateName: [SITE_CONFIG.legalName, "Nexyyra"],
        identifier: {
          "@type": "PropertyValue",
          propertyID: "CIN",
          value: SITE_CONFIG.cin,
        },
        foundingDate: "2026",
        description: SITE_CONFIG.description,
        url: SITE_CONFIG.url,
        telephone: SITE_CONFIG.phone,
        email: SITE_CONFIG.email,
        address: postalAddress(),
        image: absolute(DEFAULT_OG_IMAGE),
        logo: absolute("/brand/nexyyra-logo-dark.svg"),
        slogan: SITE_CONFIG.tagline,
        sameAs: SAME_AS,
        knowsAbout: SERVICE_TITLES,
        knowsLanguage: ENTITY_FACTS.languages,
        // Founders as listed in data/team.ts; the /about page emits the full Person nodes under the same @ids.
        founder: TEAM_MEMBERS.filter((m) => m.founder).map((m) => ({
          "@type": "Person",
          "@id": personId(m.slug),
          name: m.name,
          jobTitle: m.role,
        })),
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: SITE_CONFIG.phone,
            contactType: "customer service",
            email: SITE_CONFIG.email,
            areaServed: "IN",
            availableLanguage: ENTITY_FACTS.languages,
          },
          {
            "@type": "ContactPoint",
            telephone: SITE_CONFIG.whatsapp,
            contactType: "sales",
            contactOption: "https://schema.org/WhatsApp",
            areaServed: "IN",
            availableLanguage: ENTITY_FACTS.languages,
          },
        ],
        // The twelve published services, each with its page. Prices live on /pricing and the service pages.
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Event services",
          itemListElement: services.map((s, i) => ({
            "@type": "Offer",
            position: i + 1,
            itemOffered: {
              "@type": "Service",
              name: s.title,
              url: `${SITE_CONFIG.url}/services/${s.slug}`,
              provider: { "@id": ORG_ID },
            },
          })),
        },
      },
      localBusinessNode(),
      eventPlanningNode,
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: SITE_CONFIG.shortName,
        alternateName: [SITE_CONFIG.legalName, "Nexyyra"],
        url: SITE_CONFIG.url,
        description: SITE_CONFIG.description,
        inLanguage: "en-IN",
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_CONFIG.shortName,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.description,
    publisher: { "@id": ORG_ID },
    inLanguage: "en-IN",
  };
}

/**
 * The site's LocalBusiness node — identical to the one in globalGraphSchema()
 * (same @id, same content), so it can never become a second business.
 * Prefer referencing LOCAL_BUSINESS_ID over emitting it again.
 */
export function organizationSchema() {
  return { "@context": "https://schema.org", ...localBusinessNode() };
}

export function entityDefinitionSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_CONFIG.shortName,
    legalName: SITE_CONFIG.legalName,
    alternateName: [SITE_CONFIG.legalName, "Nexyyra"],
    identifier: {
      "@type": "PropertyValue",
      propertyID: "CIN",
      value: SITE_CONFIG.cin,
    },
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    knowsAbout: SERVICE_TITLES,
    slogan: SITE_CONFIG.tagline,
  };
}

/** BreadcrumbList. Emit it only for trails of two or more items — never on the homepage. */
export function breadcrumbSchema(items: { name: string; url: string }[]) {
  if (items.length < 2) warnInDev("breadcrumbSchema() needs at least two items — omit it on the homepage");
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absolute(item.url),
    })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function qaPageSchema(qa: { question: string; answer: string; url: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "QAPage",
    mainEntity: {
      "@type": "Question",
      name: qa.question,
      text: qa.question,
      answerCount: 1,
      acceptedAnswer: {
        "@type": "Answer",
        text: qa.answer,
        url: absolute(qa.url),
      },
    },
  };
}

export function howToSchema(howTo: {
  name: string;
  description: string;
  slug: string;
  steps: { name: string; text: string }[];
  totalTime?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: howTo.name,
    description: howTo.description,
    url: `${SITE_CONFIG.url}/blog/${howTo.slug}`,
    inLanguage: "en-IN",
    step: howTo.steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.name,
      text: s.text,
    })),
    ...(howTo.totalTime && { totalTime: howTo.totalTime }),
    publisher: { "@id": ORG_ID },
  };
}

/**
 * WebPage + speakable. `name` is the page's own title (its H1 or its meta
 * title without the brand) — never the company name. When omitted, the title
 * of a static route comes from PAGE_SEO; otherwise no name is emitted.
 */
export function speakableWebPageSchema(path: string, cssSelectors: string[], name?: string) {
  const pageName = name ?? pageTitleFor(path);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_CONFIG.url}${path}#webpage`,
    url: `${SITE_CONFIG.url}${path}`,
    ...(pageName && { name: pageName }),
    isPartOf: { "@id": WEBSITE_ID },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: cssSelectors,
    },
    inLanguage: "en-IN",
  };
}

export function contactPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${SITE_CONFIG.url}/contact#webpage`,
    url: `${SITE_CONFIG.url}/contact`,
    name: PAGE_SEO.contact.title,
    description: PAGE_SEO.contact.description,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": ORG_ID },
    inLanguage: "en-IN",
  };
}

type CollectionPageInput = { name: string; description: string; path: string };

/** CollectionPage node — object form `({ name, description, path })` or the positional `(name, path, description)`. */
export function collectionPageSchema(page: CollectionPageInput): Record<string, unknown>;
export function collectionPageSchema(name: string, path: string, description: string): Record<string, unknown>;
export function collectionPageSchema(nameOrPage: string | CollectionPageInput, path = "", description = "") {
  const page: CollectionPageInput =
    typeof nameOrPage === "string" ? { name: nameOrPage, path, description } : nameOrPage;
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_CONFIG.url}${page.path}#webpage`,
    url: `${SITE_CONFIG.url}${page.path}`,
    name: page.name,
    description: page.description,
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
    inLanguage: "en-IN",
  };
}

/** Event node for a real, dated, public event only. Never use it for concepts or past work. */
export function eventSchema(event: {
  name: string;
  description: string;
  startDate: string;
  location: string;
  image: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.name,
    description: event.description,
    startDate: event.startDate,
    location: { "@type": "Place", name: event.location },
    image: absolute(event.image),
    organizer: { "@id": ORG_ID },
  };
}

type VideoObjectSchemaInput = {
  hasDedicatedVideo: boolean;
  name: string;
  description: string;
  path: `/videos/${string}` | `/stories/${string}` | `/portfolio/video/${string}` | `/gallery/video/${string}`;
  thumbnailUrl: string;
  uploadDate: string;
  contentUrl?: string;
  embedUrl?: string;
  duration?: string;
};

/**
 * Guarded VideoObject helper: only real watch pages, whose main purpose is one
 * specific video, may emit VideoObject. Background or decorative video never does.
 */
export function videoObjectSchema(video: VideoObjectSchemaInput) {
  if (!video.hasDedicatedVideo) return null;

  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.name,
    description: video.description,
    url: `${SITE_CONFIG.url}${video.path}`,
    thumbnailUrl: absolute(video.thumbnailUrl),
    uploadDate: video.uploadDate,
    ...(video.duration && { duration: video.duration }),
    ...(video.contentUrl && { contentUrl: video.contentUrl }),
    ...(video.embedUrl && { embedUrl: video.embedUrl }),
    publisher: { "@id": ORG_ID },
  };
}

/** The company's core service — event planning and production — provided by the Organization. */
export function eventPlanningServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_CONFIG.url}/#eventplanning`,
    name: "Event planning and production",
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    image: absolute(DEFAULT_OG_IMAGE),
    provider: { "@id": ORG_ID },
    areaServed: serviceAreas(),
    serviceType: SERVICE_TITLES,
  };
}

/**
 * Service node for a local landing page or a city page. Use it instead of a
 * page-level LocalBusiness: the site has exactly one LocalBusiness (the
 * registered office), and city pages describe where we work, not an office.
 */
export function localServiceSchema(page: {
  /** Site path, e.g. "/wedding-planner-pune" or "/locations/goa". */
  path: string;
  /** The page's title (its H1 or meta title without the brand). */
  name: string;
  description: string;
  /** e.g. "Wedding planning"; defaults to "Event planning". */
  serviceType?: string;
  /** The city or region the page is about, e.g. "Pune". */
  areaServed?: string;
  /** The state, when known, e.g. "Maharashtra". */
  region?: string;
}) {
  const area = page.areaServed
    ? page.region && page.region !== page.areaServed
      ? { "@type": "City", name: page.areaServed, containedInPlace: { "@type": "State", name: page.region } }
      : { "@type": "Place", name: page.areaServed }
    : { "@type": "Country", name: "India" };
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_CONFIG.url}${page.path}#service`,
    name: page.name,
    serviceType: page.serviceType ?? "Event planning",
    description: page.description,
    url: `${SITE_CONFIG.url}${page.path}`,
    provider: { "@id": ORG_ID },
    areaServed: area,
  };
}

/**
 * A published "From ₹…" price. Every price on the site is a starting point and
 * excludes 18% GST, so the amount is a minimum (minPrice), never an exact price.
 */
export function startingPriceSpecification(minPrice: number) {
  return { "@type": "PriceSpecification", minPrice, priceCurrency: "INR", valueAddedTaxIncluded: false };
}

/** "₹10 Lakhs" → 1000000, "₹1 Crore+" → 10000000, "₹35,00,000" → 3500000. */
function rupeesFromLabel(label: string): number | undefined {
  const match = /₹\s*([\d.,]+)\s*(lakhs?|l\b|crores?|cr\b)?/i.exec(label);
  if (!match) return undefined;
  const amount = Number(match[1].replace(/,/g, ""));
  if (!Number.isFinite(amount) || amount <= 0) return undefined;
  const unit = match[2]?.toLowerCase() ?? "";
  if (unit.startsWith("c")) return amount * 1_00_00_000;
  if (unit.startsWith("l")) return amount * 1_00_000;
  return amount;
}

export function serviceSchema(service: {
  name: string;
  description: string;
  slug: string;
  image?: string;
  /** The published "From ₹…" price (cms basePrice) — emitted as a minimum, not an exact price. */
  startingPrice?: number;
  /** @deprecated Use `startingPrice`. Treated the same way: a starting price. */
  price?: number;
}) {
  const from = service.startingPrice ?? service.price;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_CONFIG.url}/services/${service.slug}#service`,
    name: service.name,
    description: service.description,
    url: `${SITE_CONFIG.url}/services/${service.slug}`,
    ...(service.image && { image: absolute(service.image) }),
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "India" },
    ...(from && {
      offers: {
        "@type": "Offer",
        priceSpecification: startingPriceSpecification(from),
        availability: "https://schema.org/InStock",
        seller: { "@id": ORG_ID },
      },
    }),
  };
}

/* reviewSchema / aggregateRatingSchema removed: the site publishes no reviews
   or ratings, so Review/AggregateRating markup would be self-serving spam. */

/**
 * @deprecated The venue directory is gone and the site names no venues. Kept so
 * old callers compile; it emits nothing.
 */
export function venueSchema(venue: {
  name: string;
  description: string;
  slug: string;
  city: string;
  capacity: number;
  image?: string;
}): null {
  void venue;
  return null;
}

export function articleSchema(article: {
  title: string;
  description: string;
  slug: string;
  image: string;
  /** Ignored: articles are published by the house, so the author is always the Organization. */
  author?: string;
  /** From the post's `publishedAt` in data/cms.ts. */
  publishedAt: string;
  modifiedAt?: string;
  tags?: string[];
  section?: string;
  wordCount?: number;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    image: absolute(article.image),
    author: {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE_CONFIG.shortName,
      url: SITE_CONFIG.url,
    },
    publisher: { "@id": ORG_ID },
    datePublished: article.publishedAt,
    dateModified: article.modifiedAt ?? article.publishedAt,
    mainEntityOfPage: `${SITE_CONFIG.url}/blog/${article.slug}`,
    url: `${SITE_CONFIG.url}/blog/${article.slug}`,
    ...(article.tags?.length && { keywords: article.tags.join(", ") }),
    ...(article.section && { articleSection: article.section }),
    ...(article.wordCount && { wordCount: article.wordCount }),
    inLanguage: "en-IN",
    isAccessibleForFree: true,
  };
}

type ListItemInput = { name: string; url: string; image?: string };
/** The `services` rows from data/cms.ts (and anything shaped like them). */
type ServiceListInput = { title: string; slug: string; image?: string };

function toListItem(item: ListItemInput | ServiceListInput): ListItemInput {
  if ("slug" in item) {
    return { name: item.title, url: `/services/${item.slug}`, image: item.image };
  }
  return item;
}

/** ItemList node — pass `services` straight from cms.ts, or `{ name, url, image? }` rows. */
export function itemListSchema(items: readonly (ListItemInput | ServiceListInput)[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map(toListItem).map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      url: absolute(item.url),
      ...(item.image && { image: absolute(item.image) }),
    })),
  };
}

/**
 * WebPage node for an illustrative case-study page. The concepts are not
 * delivered events, so this never claims Nexyyra created or produced them:
 * no CreativeWork, no creator, no venue or location.
 */
export function conceptPageSchema(work: {
  name: string;
  description: string;
  slug: string;
  image?: string;
  /** Event category, e.g. "Wedding". */
  genre?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_CONFIG.url}/portfolio/${work.slug}#webpage`,
    url: `${SITE_CONFIG.url}/portfolio/${work.slug}`,
    name: `${work.name} · Illustrative Concept`,
    description: work.description,
    ...(work.image && { primaryImageOfPage: { "@type": "ImageObject", url: absolute(work.image) } }),
    ...(work.genre && { about: { "@type": "Thing", name: `${work.genre} planning concept` } }),
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
    inLanguage: "en-IN",
  };
}

/**
 * @deprecated Use conceptPageSchema. Case studies are illustrative concepts, so
 * this now returns the same WebPage node; `location` is ignored (venue names
 * are not stated).
 */
export function creativeWorkSchema(work: {
  name: string;
  description: string;
  slug: string;
  image: string;
  location?: string;
  genre?: string;
}) {
  return conceptPageSchema({
    name: work.name,
    description: work.description,
    slug: work.slug,
    image: work.image,
    genre: work.genre,
  });
}

/** A pre-shaped offer, or a BRAND_INVESTMENTS collection (`from` is the "₹10 Lakhs" string). */
type CollectionOfferInput =
  | { name: string; description: string; price: string }
  | { name: string; from: string; narrative: string };
/** A `services` row from data/cms.ts — basePrice is the published starting price in INR. */
type ServiceOfferInput = { title: string; slug: string; description: string; basePrice: number };

/**
 * OfferCatalog for /pricing: the three collections plus, when `services` is
 * passed, the twelve single-service offers. Every price is a published
 * starting price, so each carries a machine-readable minPrice. Emit only what
 * the page renders.
 */
export function offerCatalogSchema(
  collections: readonly CollectionOfferInput[],
  serviceRows: readonly ServiceOfferInput[] = [],
) {
  const collectionOffers = collections.map((c, i) => {
    const description = "narrative" in c ? c.narrative : c.description;
    const label = "from" in c ? `From ${c.from}` : c.price;
    const minPrice = rupeesFromLabel(label);
    return {
      "@type": "Offer",
      position: i + 1,
      name: c.name,
      description,
      priceSpecification: minPrice
        ? { ...startingPriceSpecification(minPrice), description: label }
        : { "@type": "PriceSpecification", priceCurrency: "INR", description: label },
      seller: { "@id": ORG_ID },
    };
  });

  const serviceOffers = serviceRows.map((s, i) => ({
    "@type": "Offer",
    position: collectionOffers.length + i + 1,
    name: s.title,
    description: s.description,
    priceSpecification: startingPriceSpecification(s.basePrice),
    availability: "https://schema.org/InStock",
    itemOffered: {
      "@type": "Service",
      name: s.title,
      url: `${SITE_CONFIG.url}/services/${s.slug}`,
      provider: { "@id": ORG_ID },
    },
    seller: { "@id": ORG_ID },
  }));

  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Event collections and single services",
    itemListElement: [...collectionOffers, ...serviceOffers],
  };
}

/** A team member as rendered on /about (the shape of data/team.ts rows). */
export type PersonInput = {
  slug: string;
  name: string;
  /** Public designation, as shown on the card. */
  role: string;
  bio: string;
  image?: string;
  email?: string;
};

/** The older positional shape — still accepted. */
type LegacyPersonInput = {
  name: string;
  jobTitle: string;
  description: string;
  image?: string;
  url?: string;
  sameAs?: string[];
};

function toPersonInput(person: PersonInput | LegacyPersonInput): PersonInput {
  if ("role" in person) return person;
  return { slug: slugify(person.name), name: person.name, role: person.jobTitle, bio: person.description, image: person.image };
}

/** One team member; @id matches the Organization's `founder` references. */
export function personSchema(person: PersonInput | LegacyPersonInput) {
  const p = toPersonInput(person);
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId(p.slug),
    name: p.name,
    jobTitle: p.role,
    ...(p.bio && { description: p.bio }),
    url: personId(p.slug),
    ...(p.image && { image: absolute(p.image) }),
    ...(p.email && { email: p.email }),
    worksFor: { "@id": ORG_ID },
  };
}

type LegacyTeamInput = { name: string; role: string; bio: string; image?: string; slug?: string };

/**
 * AboutPage + one Person node for every member rendered on the page. The
 * company is referenced by ORG_ID (the global Organization node), never
 * re-declared. Accepts `({ description?, people })` or the older
 * `(team, founderName)` form; the founder argument is no longer needed.
 */
export function aboutPageSchema(input: { description?: string; people?: readonly PersonInput[] }): Record<string, unknown>;
export function aboutPageSchema(team: readonly LegacyTeamInput[], founderName?: string): Record<string, unknown>;
export function aboutPageSchema(
  input: { description?: string; people?: readonly PersonInput[] } | readonly LegacyTeamInput[],
  founderName?: string,
) {
  void founderName;
  const isLegacy = Array.isArray(input);
  const people: PersonInput[] = isLegacy
    ? (input as readonly LegacyTeamInput[]).map((m) => ({ ...m, slug: m.slug ?? slugify(m.name) }))
    : [...((input as { people?: readonly PersonInput[] }).people ?? [])];
  const description = isLegacy
    ? PAGE_SEO.about.description
    : ((input as { description?: string }).description ?? PAGE_SEO.about.description);

  const page = {
    "@type": "AboutPage",
    "@id": `${SITE_CONFIG.url}/about#webpage`,
    url: `${SITE_CONFIG.url}/about`,
    name: PAGE_SEO.about.title,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": ORG_ID },
    ...(people.length > 0 && { mentions: people.map((p) => ({ "@id": personId(p.slug) })) }),
    inLanguage: "en-IN",
  };
  const persons = people.map((p) => {
    const { "@context": _ctx, ...node } = personSchema(p);
    void _ctx;
    return node;
  });
  return { "@context": "https://schema.org", "@graph": [page, ...persons] };
}

/** Merge page-level schemas into one @graph block (no duplicate @context nodes). */
export function pageGraphSchema(...schemas: object[]) {
  const nodes = schemas.flatMap((schema) => {
    if ("@graph" in schema && Array.isArray((schema as { "@graph": unknown[] })["@graph"])) {
      return (schema as { "@graph": object[] })["@graph"];
    }
    const { "@context": _ctx, ...node } = schema as { "@context"?: string } & Record<string, unknown>;
    void _ctx;
    return [node];
  });
  return { "@context": "https://schema.org", "@graph": nodes };
}

/** Inject multiple JSON-LD blocks as React-safe script elements */
export function jsonLdScripts(...schemas: Array<object | null | undefined | false>) {
  return schemas.filter((schema): schema is object => Boolean(schema)).map((schema, i) => ({
    key: `jsonld-${i}`,
    html: JSON.stringify(schema),
  }));
}
