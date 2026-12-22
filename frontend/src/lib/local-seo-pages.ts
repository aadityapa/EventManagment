import { BRAND_INVESTMENTS } from "@/brand/data/content";
import { SITE_CONFIG } from "./constants";
import { UNIVERSAL_LOCAL_FAQS } from "./geo-content";
import { LOCAL_BUSINESS_ID, startingPrice } from "./location-pages";

export interface LocalSeoPage {
  slug: string;
  /** SEO title (metadata, breadcrumb, footer and sitemap label). */
  title: string;
  h1: string;
  description: string;
  keywords: string[];
  /** Internal category id; maps to `serviceLabel` for schema. */
  serviceType: string;
  /** Plain-words service name for the Service schema node ("Wedding planning"). */
  serviceLabel: string;
  /** Cover lead. */
  intro: string;
  /** Subtitle under "What you can count on" — one sentence, unique per page. */
  summary: string;
  /** The checklist under "What you can count on" — capability and process only. */
  highlights: string[];
  faqs: { question: string; answer: string }[];
  /** Fallback when wedding-internal-links has no contextual links for the page. */
  relatedLinks: { href: string; label: string }[];
  /** Schema `areaServed`, most specific first. Defaults to Pune and Maharashtra. */
  areaServed?: { type: "City" | "State" | "Country"; name: string }[];
}

/** Cover eyebrow on every Pune landing page (the registered office is never shown above a Pune H1). */
export const LOCAL_PAGE_EYEBROW = "Pune · Maharashtra";

const [BOUTIQUE, SIGNATURE, GRAND] = BRAND_INVESTMENTS;

/*
 * Copy rules (DESIGN.md §1.2): no "Premier", no awards or press, no partnerships,
 * no invented capacities or track record. Prices come from cms.ts / content.ts.
 */
export const LOCAL_SEO_PAGES: LocalSeoPage[] = [
  {
    slug: "event-management-company-pune",
    title: "Event Management Company Pune",
    h1: "Event Management Company in Pune",
    description:
      "Nexyyra Events is an event management company in Pune: weddings, corporate events, celebrations and production, planned end-to-end by one event director.",
    keywords: [
      "Event Management Company Pune",
      "Event Planner Pune",
      "Luxury Event Management Pune",
      "Event Organiser Pune Maharashtra",
    ],
    serviceType: "EventManagementService",
    serviceLabel: "Event management",
    intro:
      "Weddings, corporate events, milestone celebrations and full production, planned from our Delivery & Coordination Office in Pune and run on the day by one event director. Concept, venue, suppliers and the day itself sit with one company, so you deal with one accountable person.",
    summary:
      "Site walks, tastings and supplier meetings happen in Pune; décor, staging, lighting and sound are designed in-house and built to a single schedule.",
    highlights: [
      "One event director, from brief to load-out",
      "A free consultation and an itemised proposal within 48 hours",
      "Décor, staging, lighting and sound designed in-house",
      "A 30% advance secures the date; the balance follows in milestones",
    ],
    faqs: [
      {
        question: "What does an event management company in Pune actually handle?",
        answer:
          "Everything between the first idea and the last load-out: concept and design, venue sourcing, supplier contracts, budget, guest logistics, production and on-site management. With Nexyyra Events, one event director owns all of it.",
      },
      {
        question: "Which events can Nexyyra plan in Pune?",
        answer:
          "Weddings, corporate events, conferences, product launches, exhibitions, birthday and milestone celebrations, concerts and fashion shows, along with destination events planned from Pune.",
      },
    ],
    relatedLinks: [
      { href: "/wedding-planner-pune", label: "Weddings in Pune" },
      { href: "/corporate-event-management-pune", label: "Corporate Events in Pune" },
      { href: "/services", label: "Browse All Services" },
      { href: "/contact", label: "Get in Touch" },
    ],
  },
  {
    slug: "wedding-planner-pune",
    title: "Luxury Wedding Planner Pune",
    h1: "Your Luxury Wedding Planner in Pune",
    description:
      "Luxury wedding planning in Pune: venues, décor, suppliers, guest hospitality and every function from mehendi to reception, led by one event director.",
    keywords: [
      "Wedding Planner Pune",
      "Luxury Wedding Planner Pune",
      "Best Wedding Planner Maharashtra",
      "Destination Wedding Planner Pune",
    ],
    serviceType: "WeddingPlanningService",
    serviceLabel: "Wedding planning",
    intro:
      "From the mehendi to the reception, one event director plans your Pune wedding: venues, décor, suppliers, guests and the running order of every function. Haldi, mehendi, ceremony and reception are planned as one sequence, so décor, catering and guest movement carry through.",
    summary: `Wedding planning starts from ${startingPrice("wedding-planning")}. November to February fills first, so we hold venues and key suppliers early; monsoon dates come with a covered plan.`,
    highlights: [
      "Every function planned as one sequence, mehendi to reception",
      "Venues shortlisted to your rituals, guest list and season",
      "Décor and production designed in-house; suppliers on one schedule",
      `Wedding planning from ${startingPrice("wedding-planning")}, itemised line by line`,
    ],
    faqs: [
      {
        question: "What does a wedding planner in Pune cost?",
        answer: `Wedding planning as a single service starts from ${startingPrice("wedding-planning")}. Full collections start from ${BOUTIQUE.from} for 50–150 guests, ${SIGNATURE.from} for 150–500 and ${GRAND.from} for 500+. Prices exclude 18% GST; your consultation is free and the proposal is itemised.`,
      },
      {
        question: "Can you plan a destination wedding from Pune?",
        answer: `Yes. We plan destination weddings across India and abroad from Pune: venue sourcing, guest travel and stays, multi-day itineraries and on-site management. Destination wedding planning starts from ${startingPrice("destination-weddings")}.`,
      },
    ],
    relatedLinks: [
      { href: "/services/wedding-planning", label: "Our Wedding Planning" },
      { href: "/blog/wedding-planner-pune-guide", label: "What to Ask a Wedding Planner in Pune" },
      { href: "/blog/pune-luxury-venues-guide", label: "A Guide to Pune Wedding Venues" },
      { href: "/contact", label: "Get in Touch" },
    ],
  },
  {
    slug: "corporate-event-management-pune",
    title: "Corporate Event Management Pune",
    h1: "Corporate Event Management Across Pune",
    description:
      "Corporate event management in Pune: conferences, annual days, offsites, product launches, award nights and dealer meets, produced end-to-end.",
    keywords: [
      "Corporate Event Management Pune",
      "Corporate Event Planner Pune",
      "Conference Organizer Pune",
      "Annual Day Event Planner Pune",
    ],
    serviceType: "CorporateEventService",
    serviceLabel: "Corporate event management",
    intro:
      "Conferences, annual days, offsites, launches and award nights for Pune companies, planned against your objectives and run on the day by one event director. Agenda, staging and the guest journey are shaped around what your audience should leave knowing, feeling or doing.",
    summary: `Stage design, lighting, sound and screens are designed in-house. Corporate events start from ${startingPrice("corporate-events")} and conferences from ${startingPrice("conferences")}.`,
    highlights: [
      "Agenda, staging and guest journey built around your objectives",
      "Budgets itemised line by line, ready for finance sign-off",
      "Registration, AV and speakers run with the venue",
      "Live streaming for hybrid sessions, scoped as its own line",
    ],
    faqs: [
      {
        question: "Which corporate events do you produce in Pune?",
        answer:
          "Conferences, annual general meetings, product launches, team offsites, award functions, dealer meets and executive galas for companies across Pune and Maharashtra.",
      },
      {
        question: "Can you produce hybrid or live-streamed corporate events?",
        answer:
          "Yes. Live streaming and hybrid production can be added to a conference or launch; it is scoped and priced as its own line in your itemised proposal.",
      },
    ],
    relatedLinks: [
      { href: "/services/corporate-events", label: "Corporate Events" },
      { href: "/services/conferences", label: "Conferences" },
      { href: "/services/product-launches", label: "Product Launches" },
      { href: "/book-event", label: "Get a Free Proposal" },
    ],
  },
  {
    slug: "luxury-wedding-planner-maharashtra",
    title: "Luxury Wedding Planner Maharashtra",
    h1: "Luxury Wedding Planner Across Maharashtra",
    description:
      "Luxury wedding planning across Maharashtra: Pune, Mumbai, Nashik, Nagpur and the hill and coastal destinations between, planned by one event director.",
    keywords: [
      "Luxury Wedding Planner Maharashtra",
      "Premium Wedding Planner India",
      "Palace Wedding Planner",
      "High End Wedding Planner Pune",
    ],
    serviceType: "WeddingPlanningService",
    serviceLabel: "Wedding planning",
    intro:
      "City ballrooms in Mumbai and Pune, vineyards near Nashik, hill resorts in the Sahyadris and the Konkan coast: weddings across Maharashtra, planned from Pune by one event director. Consultations run in Marathi, Hindi or English.",
    summary:
      "We help you choose by guest count, season and travel time rather than photographs alone, and plan every ritual with your families and priests.",
    highlights: [
      "Ballrooms, vineyards, hill resorts and coastal properties statewide",
      "Rituals planned with your families and priests, function by function",
      "Artist appearances and VIP hospitality on request",
      `Collections from ${BOUTIQUE.from}, excluding GST`,
    ],
    faqs: [
      {
        question: "Where in Maharashtra can you plan our wedding?",
        answer:
          "Pune, Mumbai, Nashik, Nagpur and across the state, including hill stations such as Lonavala and Mahabaleshwar and coastal properties on the Konkan. We also plan destination weddings in Goa, Rajasthan and abroad.",
      },
      {
        question: "What do you mean by luxury wedding planning?",
        answer:
          "Attention rather than excess: a design built for your families, every guest looked after, suppliers held to one schedule, and one event director accountable from brief to wrap. The budget follows the brief, and every line of it is itemised.",
      },
    ],
    relatedLinks: [
      { href: "/wedding-planner-pune", label: "Weddings in Pune" },
      { href: "/destination-wedding-planner-pune", label: "Destination Weddings" },
      { href: "/pricing", label: "Collections & Pricing" },
      { href: "/why-nexyyra", label: "Why Nexyyra" },
    ],
    areaServed: [{ type: "State", name: "Maharashtra" }],
  },
  {
    slug: "exhibition-management-pune",
    title: "Exhibition Management Pune",
    h1: "Exhibition Management for Pune Trade Shows",
    description:
      "Exhibition management in Pune: stand design, fabrication, floor planning, staffing, and build and dismantle for trade shows and brand expos.",
    keywords: [
      "Exhibition Management Pune",
      "Trade Show Organizer Pune",
      "Exhibition Stall Design Pune",
      "Expo Management Maharashtra",
    ],
    serviceType: "ExhibitionEventService",
    serviceLabel: "Exhibition management",
    intro:
      "Stand design, fabrication, staffing, and build and dismantle for trade shows and brand expos in Pune and across India, managed by one event director. We design for sightlines and one clear message, so visitors stop and your team has room to talk.",
    summary: `We read the exhibitor manual first, submit drawings on time and schedule fabrication so the stand arrives ready to assemble. Exhibition management starts from ${startingPrice("exhibitions")}.`,
    highlights: [
      "Stands designed around one clear message",
      "Drawings submitted to the organiser on time",
      "Staffing, AV and lead capture at the stand",
      "Fabrication, build and dismantle on one schedule",
    ],
    faqs: [
      {
        question: "Which exhibition services do you offer in Pune?",
        answer:
          "Stand design, fabrication, floor planning, staffing, lead capture, AV, and build and dismantle for exhibitions and trade shows in Pune and across India.",
      },
      {
        question: "How early should we book exhibition support?",
        answer:
          "Eight to twelve weeks before the show for a custom-built stand, so drawings can be approved and fabrication scheduled. A simpler modular stand can be arranged with four to six weeks' notice, depending on availability.",
      },
    ],
    relatedLinks: [
      { href: "/services/exhibitions", label: "Exhibitions" },
      { href: "/services/brand-promotions", label: "Brand Promotions" },
      { href: "/corporate-event-management-pune", label: "Corporate Events in Pune" },
      { href: "/contact", label: "Get in Touch" },
    ],
  },
  {
    slug: "destination-wedding-planner-pune",
    title: "Destination Wedding Planner Pune",
    h1: "Destination Weddings, Planned from Pune",
    description:
      "Destination weddings planned from Pune: Udaipur, Jaipur, Goa, Kerala and international venues, with guest travel, stays and every function managed.",
    keywords: [
      "Destination Wedding Planner Pune",
      "Destination Wedding Planner India",
      "International Wedding Planner Pune",
      "Beach Wedding Planner India",
    ],
    serviceType: "WeddingPlanningService",
    serviceLabel: "Destination wedding planning",
    intro:
      "Udaipur, Jaipur, Goa, Kerala or abroad: we plan the venue, guest travel, stays and every function from Pune, and your event director travels with the wedding. We start with your guest list and where people fly from, then match destinations to season and budget.",
    summary: `Suppliers at the destination are briefed by us and work to one schedule. Destination wedding planning starts from ${startingPrice("destination-weddings")}.`,
    highlights: [
      "Destinations matched to travel time, season and budget",
      "Room blocks, flights, transfers and RSVP tracking",
      "Heritage and beach venue rules recorded at the site visit",
      "A hospitality desk at the venue on every wedding day",
    ],
    faqs: [
      {
        question: "Where should we hold a destination wedding?",
        answer:
          "It depends on your guest list, season and budget. In India, couples often look at Udaipur, Jaipur and other Rajasthan heritage cities, Goa, Kerala, and hill stations close to Pune such as Lonavala; abroad, destinations such as Dubai, Bali and Thailand are easy for most guests to reach. We shortlist venues after the consultation.",
      },
      {
        question: "How are guests looked after at a destination wedding?",
        answer:
          "We plan group travel, room blocks, RSVP tracking, welcome desks and transfers, and keep a hospitality desk at the venue so every guest knows the plan for each day.",
      },
    ],
    relatedLinks: [
      { href: "/services/destination-weddings", label: "Destination Weddings" },
      { href: "/blog/udaipur-palace-wedding-guide", label: "Planning a Palace Wedding in Udaipur" },
      { href: "/blog/goa-beach-wedding-guide", label: "Planning a Beach Wedding in Goa" },
      { href: "/book-event", label: "Get a Free Proposal" },
    ],
    areaServed: [
      { type: "City", name: "Pune" },
      { type: "Country", name: "India" },
    ],
  },
];

export function getLocalSeoPage(slug: string): LocalSeoPage | undefined {
  return LOCAL_SEO_PAGES.find((p) => p.slug === slug);
}

/** For the six static routes: a missing entry is a build error, not a 404. */
export function requireLocalSeoPage(slug: string): LocalSeoPage {
  const page = getLocalSeoPage(slug);
  if (!page) throw new Error(`Missing local SEO page: ${slug}`);
  return page;
}

/** Merge page-specific + universal FAQs for AEO/GEO depth */
export function getExpandedLocalFaqs(page: LocalSeoPage) {
  const seen = new Set<string>();
  return [...page.faqs, ...UNIVERSAL_LOCAL_FAQS].filter((faq) => {
    if (seen.has(faq.question)) return false;
    seen.add(faq.question);
    return true;
  });
}

const DEFAULT_AREA_SERVED: NonNullable<LocalSeoPage["areaServed"]> = [
  { type: "City", name: "Pune" },
  { type: "State", name: "Maharashtra" },
];

/**
 * A Service node per landing page, provided by the site-wide LocalBusiness
 * (registered office, Telhara). The Pune office has no published street
 * address (DESIGN.md §1.1), so Pune appears only as `areaServed`: no
 * PostalAddress or GeoCoordinates that would pin the business to a Pune map point.
 */
export function localServiceSchemaForPage(page: LocalSeoPage) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_CONFIG.url}/${page.slug}#service`,
    name: page.h1,
    serviceType: page.serviceLabel,
    description: page.description,
    url: `${SITE_CONFIG.url}/${page.slug}`,
    image: `${SITE_CONFIG.url}/brand/nexyyra-og.png`,
    provider: { "@id": LOCAL_BUSINESS_ID },
    areaServed: (page.areaServed ?? DEFAULT_AREA_SERVED).map((area) => ({ "@type": area.type, name: area.name })),
  };
}

/** @deprecated Kept for importers of the August name; returns the Service node above. */
export const localBusinessSchemaForPage = localServiceSchemaForPage;
