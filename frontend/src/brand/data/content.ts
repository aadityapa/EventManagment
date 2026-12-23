import { BRAND_IMAGES, brandImageById } from "./imagery";
import { BRAND_REPLY_HOURS, BRAND_REPLY_HOURS_SHORT } from "./reply-hours";

export { BRAND_REPLY_HOURS, BRAND_REPLY_HOURS_SHORT };

/* BRAND_STATS and BRAND_TRUST removed (Phase-2 entity trust remediation):
   the statistics had no verified source and the "trusted by" brand names
   (Taj, Netflix, Reliance, …) were template data implying client
   relationships that are not evidenced. Restore only with verified facts
   and written authorization to display client logos/names. */

/**
 * Illustrative concepts — NOT delivered events (DESIGN.md §1.2). Wherever one
 * is shown, the word "Concept" must be visible (`concept` / `conceptLabel`).
 * - `venue` is a venue TYPE, never a named venue or city.
 * - `guests` is the guest band of the collection the concept would sit in, and
 *   `budget` is that collection's published starting price — planning scale,
 *   never a client headcount or spend.
 * - challenge / solution / result describe how we would plan it, never a
 *   track record. `testimonial` stays empty: there are no client quotes.
 */
export type BrandCaseStudy = {
  id: string;
  title: string;
  category: string;
  venue: string;
  guests: string;
  budget: string;
  /** The published collection the concept is scaled to (see BRAND_INVESTMENTS). */
  collection: string;
  timeline: string;
  story: string;
  challenge: string;
  solution: string;
  result: string;
  image: string;
  /** Always "" — kept for older views; there are no client quotes to show. */
  testimonial: string;
  /** Small-caps line under the story — always says it is an illustrative concept. */
  client: string;
  concept: true;
  conceptLabel: "Concept";
};

export const BRAND_CASE_STUDIES: BrandCaseStudy[] = [
  {
    id: "cs-1",
    title: "Heritage Palace Wedding",
    category: "Wedding",
    venue: "Heritage palace",
    guests: "500+",
    budget: "From ₹1 Crore+",
    collection: "The Grand Masterpiece",
    timeline: "Five days",
    story: "Mehendi, sangeet, ceremony and reception over five days, each staged in its own wing of a heritage palace.",
    challenge: "A large guest list moving between heritage spaces, each with its own access rules, timings and customs.",
    solution: "One event director, a single run-of-show for every space, and a cultural liaison for each ritual.",
    result: "The plan: one schedule, one accountable lead, and guest care from arrival to farewell.",
    // "Two men in a black suit and a red jacket laughing in a cream-toned hall" — pinned by Drive id.
    image: brandImageById("16RpMQBuJ6B3Qk1eq2N_LU4juvQG9wpP8", BRAND_IMAGES.weddings[2]),
    testimonial: "",
    client: "Illustrative concept · Destination wedding",
    concept: true,
    conceptLabel: "Concept",
  },
  {
    id: "cs-2",
    title: "Black-Tie Corporate Gala",
    category: "Corporate",
    venue: "Hotel ballroom",
    guests: "500+",
    budget: "From ₹1 Crore+",
    collection: "The Grand Masterpiece",
    timeline: "One evening",
    story: "A black-tie anniversary evening with a projected brand timeline and a live orchestra on stage.",
    challenge: "A senior audience and a tight running order, with no room for pauses between speeches, film and music.",
    solution: "A cue-by-cue show script, rehearsed stage management and backup AV beside the main rig.",
    result: "The plan: a scripted show, rehearsed transitions, and a fallback ready for every key cue.",
    // "Performer in navy tuxedo on a haze-lit stage with blue beams and LED wall" — pinned by Drive id.
    image: brandImageById("1xdKykEm6R_oJeS9PMa4Jq3Fg5iPKsRFK", BRAND_IMAGES.weddings[1]),
    testimonial: "",
    client: "Illustrative concept · Corporate gala",
    concept: true,
    conceptLabel: "Concept",
  },
  {
    id: "cs-3",
    title: "Golden-Hour Beach Wedding",
    category: "Destination",
    venue: "Beachfront",
    guests: "150–500",
    budget: "From ₹35 Lakhs",
    collection: "The Signature Gala",
    timeline: "Three days",
    story: "An intimate beachfront ceremony timed to sunset, streamed live for family who cannot travel.",
    challenge: "Weather and tide windows that decide whether the vows can land at sunset.",
    solution: "An indoor backup readied in parallel, daily forecast checks and a run-of-show built around sunset.",
    result: "The plan: a confirmed Plan B, a weather call agreed in advance, and a live stream for absent family.",
    // "Groom in white sherwani amid turbaned guests and a drumming band party under a pink floral canopy" — pinned by Drive id.
    image: brandImageById("19crBMzcuGs1rlilGEUVSz33OFlMFKVW6", BRAND_IMAGES.gallery[5]),
    testimonial: "",
    client: "Illustrative concept · Beach wedding",
    concept: true,
    conceptLabel: "Concept",
  },
];

/** Published collection prices exclude GST (terms: "All prices are subject to 18% GST"). */
export const BRAND_PRICE_TAX_NOTE = "Prices exclude 18% GST";

/* Each collection builds on the one below it. What every client gets whatever
   the collection (free consultation, one event director, itemised proposal)
   is in BRAND_COLLECTION_ESSENTIALS. */
export const BRAND_INVESTMENTS = [
  {
    name: "The Boutique Experience",
    tagline: "Small guest lists, full attention",
    from: "₹10 Lakhs",
    narrative: "For 50–150 guests, planned and styled down to the last place card.",
    includes: ["Free consultation", "Vendor shortlist and contracts", "Design concept and mood boards", "Coordination on the day"],
  },
  {
    name: "The Signature Gala",
    tagline: "Complete planning for the bigger evening",
    from: "₹35 Lakhs",
    featured: true,
    narrative: "For 150–500 guests: full planning, bespoke design and complete technical production.",
    includes: ["One dedicated event director", "Vendor management end to end", "Lighting, sound and staging", "VIP and guest hospitality", "Full rehearsals before the day"],
  },
  {
    name: "The Grand Masterpiece",
    tagline: "For celebrations at their largest",
    from: "₹1 Crore+",
    narrative: "For 500+ guests: destination weddings, corporate galas and multi-day celebrations.",
    includes: ["A creative director on your event", "Travel and multi-city coordination", "Artist booking coordination", "Guest hospitality desks", "Production across several days"],
  },
];

/* BRAND_TIMELINE removed (Phase-2): every milestone before 2026 was
   unverified template data. The one verifiable fact — incorporation as
   Nexyyra Events and Promotions Private Limited in 2026 (CIN
   U70200ME2026PTC476014) — lives on the /company page. Restore a timeline
   only with verified dates. */

export const BRAND_PROCESS_STEPS = [
  { step: "01", title: "Consultation", desc: "A free conversation about your vision, traditions, guest list and budget band." },
  { step: "02", title: "Proposal", desc: "A creative concept, mood boards and venue shortlist, itemised within 48 hours." },
  { step: "03", title: "Preparation", desc: "Vendor contracts, a single run-of-show, and technical rehearsals before the day." },
  { step: "04", title: "Event Day", desc: "Your event director and on-ground team run every cue, vendor and guest desk." },
  { step: "05", title: "Wrap-up", desc: "A debrief, vendor settlement, and the hand-over of your photos and films." },
] as const;

/** Qualitative proof points — policies and scope, no statistics. */
export const BRAND_SERVICE_STATS = [
  { value: "Full-Scope", suffix: "", label: "Planning & Delivery" },
  { value: "One Team", suffix: "", label: "Design to Production" },
  { value: "Pan-India", suffix: "", label: "& International" },
  { value: "One Director", suffix: "", label: "For Every Event" },
] as const;

/** The twelve services for the services page, in display order. */
export const BRAND_SERVICE_CATEGORIES = [
  { slug: "wedding-planning", title: "Wedding Planning", narrative: "Ceremonies planned ritual by ritual — florals, lighting, hospitality and one run-of-show for every function.", image: BRAND_IMAGES.weddings[0], caseStudy: "Multi-day weddings with décor, guest hospitality and a timed running order." },
  { slug: "destination-weddings", title: "Destination Weddings", narrative: "Palace, beach and hill-station weddings, with guest travel, stays and on-ground logistics in one plan.", image: BRAND_IMAGES.destinations[0], caseStudy: "Palace and beachfront ceremonies with travel, stays and hospitality desks." },
  { slug: "corporate-events", title: "Corporate Events", narrative: "Black-tie galas, leadership offsites and annual days, scripted cue by cue for a senior room.", image: BRAND_IMAGES.corporate[0], caseStudy: "Galas and leadership evenings with a scripted show and backup AV." },
  { slug: "celebrity-management", title: "Celebrity Management", narrative: "Artist booking coordination, red-carpet arrivals and VIP hospitality, handled through one lead.", image: BRAND_IMAGES.hero.palace, caseStudy: "Artist riders, red-carpet flow and VIP hospitality, managed end to end." },
  { slug: "birthday-events", title: "Birthday Events", narrative: "Milestone birthdays and private parties with themed styling, entertainment and warm guest hospitality.", image: BRAND_IMAGES.weddings[3], caseStudy: "Themed birthday evenings with styling, entertainment and guest care." },
  { slug: "conferences", title: "Conferences", narrative: "Speaker logistics, registration, AV production and delegate flow, run from a single schedule.", image: BRAND_IMAGES.corporate[1], caseStudy: "Multi-track programmes with speaker, delegate and session logistics." },
  { slug: "fashion-shows", title: "Fashion Shows", narrative: "Runway builds with lighting design, backstage management and a front row seated to plan.", image: BRAND_IMAGES.gallery[7], caseStudy: "Runway shows with lighting, music cues and front-row hosting." },
  { slug: "concert-management", title: "Concert Management", narrative: "Live music production with stage design, artist hospitality and crowd-safety planning.", image: BRAND_IMAGES.gallery[3], caseStudy: "Stage, sound and crowd-safety planning for live music nights." },
  { slug: "exhibitions", title: "Exhibitions", narrative: "Booths and pavilions for trade shows and brand expos, designed around how visitors move.", image: BRAND_IMAGES.gallery[11], caseStudy: "Pavilions planned for footfall, demos and lead capture." },
  { slug: "brand-promotions", title: "Brand Promotions", narrative: "Experiential activations in malls, campuses and public spaces, built around your brief.", image: BRAND_IMAGES.gallery[11], caseStudy: "Pop-ups and roadshows designed for engagement and recall." },
  { slug: "product-launches", title: "Product Launches", narrative: "Launch evenings with a staged reveal, media and influencer coordination, and a live stream.", image: BRAND_IMAGES.corporate[1], caseStudy: "Reveal moments with staging, press coordination and live streaming." },
  { slug: "event-production", title: "Event Production", narrative: "Lighting, sound, staging, special effects and show calling, bookable on their own.", image: BRAND_IMAGES.gallery[3], caseStudy: "Staging, AV and show control with backup systems for larger events." },
] as const;

/* BRAND_AWARDS and BRAND_MEDIA removed (Phase-2): no public proof URLs
   exist for these award and press claims. Restore individual entries only
   with a verifiable citation for each. */

/** A business-controlled commitment — a policy, never a statistic. */
export type BrandCommitment = { id: string; term: string; detail: string };

/** The four commitments — the site's trust block. */
export const BRAND_COMMITMENTS: BrandCommitment[] = [
  { id: "reply", term: "Same-day reply", detail: BRAND_REPLY_HOURS },
  { id: "proposal", term: "Itemised proposal in 48 hours", detail: "Every line priced after your free consultation." },
  { id: "director", term: "One event director", detail: "A single accountable lead from brief to wrap." },
  { id: "advance", term: "30% secures your date", detail: "Balance in milestones via Razorpay, bank transfer or UPI." },
];

/** What every collection includes, whatever its size. */
export const BRAND_COLLECTION_ESSENTIALS = [
  { id: "consultation", term: "Free consultation", detail: "In person, on video or at your venue, with no obligation." },
  { id: "director", term: "One event director", detail: "A single accountable lead from brief to wrap." },
  { id: "proposal", term: "Itemised proposal", detail: "Every line priced within 48 hours of your consultation." },
] as const;
