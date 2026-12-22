/** GEO/AEO content — HowTo steps, blog FAQs, universal local FAQs (capability and process only) */

import { BRAND_INVESTMENTS } from "@/brand/data/content";
import { BRAND_REPLY_HOURS } from "@/brand/data/reply-hours";
import { services } from "@/data/cms";

export type GeoFaq = { question: string; answer: string };

// Price story comes from content.ts / cms.ts only — never typed into copy.
const [BOUTIQUE, SIGNATURE, GRAND] = BRAND_INVESTMENTS;
const lakhs = (price: number) => `₹${price / 1_00_000} Lakhs`;
const SINGLE_SERVICE_FROM = lakhs(Math.min(...services.map((s) => s.basePrice)));
const WEDDING_FROM = lakhs(services.find((s) => s.slug === "wedding-planning")?.basePrice ?? 0);

/* Shared by every Pune landing page and city page. No question names a city,
   so none reads oddly on a page about somewhere else. */
export const UNIVERSAL_LOCAL_FAQS: GeoFaq[] = [
  {
    question: "How do I book a consultation with Nexyyra Events?",
    answer: `Request a free proposal at https://www.nexyyra.com/book-event, or call or WhatsApp +91 7020640157. ${BRAND_REPLY_HOURS} After a free consultation, your itemised proposal follows within 48 hours, and a 30% advance secures the date.`,
  },
  {
    question: "Which cities does Nexyyra Events serve?",
    answer:
      "Our registered office is in Telhara, Maharashtra, with a Delivery & Coordination Office in Pune. We plan events in Pune, Mumbai, Delhi, Bangalore, Hyderabad, Jaipur, Indore, Nashik, Nagpur, Ahmedabad, Surat, Goa and Udaipur, elsewhere in India and at international destinations.",
  },
  {
    question: "Which languages can we consult in?",
    answer:
      "English, Hindi and Marathi. Invitations, menus and guest communications can be prepared in other languages on request.",
  },
  {
    question: "What does an event with Nexyyra Events cost?",
    answer: `Collections start from ${BOUTIQUE.from} (${BOUTIQUE.name}, 50–150 guests), ${SIGNATURE.from} (${SIGNATURE.name}, 150–500 guests) and ${GRAND.from} (${GRAND.name}, 500+ guests). Single services start from ${SINGLE_SERVICE_FROM}. Prices exclude 18% GST, and every proposal is itemised after a free consultation.`,
  },
  {
    question: "Is the first consultation free?",
    answer:
      "Yes. Every engagement begins with a free, no-obligation consultation by phone, video call or in person. There is no fee to receive a proposal.",
  },
];

/** AEO — search-intent questions shown on /faqs under "Popular Questions". */
export const AEO_FEATURED_FAQS: GeoFaq[] = [
  {
    question: "How do I choose an event planner in Pune?",
    answer:
      "Look for one company that owns the whole event, one named person accountable on the day, and a proposal that prices every line. Nexyyra Events plans weddings, corporate events and celebrations from its Delivery & Coordination Office in Pune, with one event director for every event. Request a free proposal at https://www.nexyyra.com/book-event.",
  },
  {
    question: "Which wedding planning services does Nexyyra offer?",
    answer:
      "Venue shortlisting, décor and floral design, supplier contracts, guest hospitality, sangeet and reception production, destination travel and stays, and on-the-day management of every function — in Pune, Mumbai, Goa, Udaipur, elsewhere in India and abroad, led by one event director.",
  },
  {
    question: "What does a luxury wedding with Nexyyra Events cost?",
    answer: `Wedding planning as a single service starts from ${WEDDING_FROM}. Collections start from ${BOUTIQUE.from} for 50–150 guests, ${SIGNATURE.from} for 150–500 and ${GRAND.from} for 500+, excluding 18% GST. The final figure follows guests, venue, design and entertainment, and your itemised proposal arrives within 48 hours of a free consultation.`,
  },
  {
    question: "Which corporate events can Nexyyra produce?",
    answer:
      "Conferences, AGMs, product launches, award nights, dealer meets, brand activations, exhibitions and executive dinners. Stage design, lighting, sound and screens are designed in-house, and live streaming for hybrid sessions is added where the brief needs it.",
  },
  {
    question: "Do you manage celebrity appearances and VIP guests?",
    answer:
      "Yes. We coordinate artist and celebrity appearances, red-carpet arrivals, fashion shows, concert production, security and media management, and discreet hospitality for VIP guests across India, each scoped and priced as its own line in your proposal.",
  },
];

export const BLOG_HOW_TO: Record<
  string,
  { steps: { name: string; text: string }[]; totalTime?: string }
> = {
  "corporate-gala-planning-checklist": {
    totalTime: "P6M",
    steps: [
      { name: "Agree the purpose and the measures", text: "Settle with stakeholders what the gala is for — thanking staff, launching a brand or hosting clients — and how success will be judged, before any venue is shortlisted." },
      { name: "Fix the budget and the lead time", text: "As a starting point, put about 40% into venue and food, 25% into production, 15% into entertainment, 10% into branding and hold 10% in reserve. Allow three to six months to plan." },
      { name: "Choose the venue and the date", text: "Compare capacity, rigging and power, loading access and an indoor fallback. Peak-season dates need holding four to six months out." },
      { name: "Book suppliers and entertainment", text: "Arrange catering tastings, an AV site survey and artist rehearsals, with every contract held by one event director." },
      { name: "Plan the guest journey", text: "Map registration, seating, the stage running order and any live stream. Send save-the-dates about eight weeks before the night." },
      { name: "Run the night, then review it", text: "Hold a full rehearsal two days before. Afterwards, share attendance, guest feedback and the photos and films with stakeholders." },
    ],
  },
  "venue-site-visit-checklist": {
    totalTime: "PT2H",
    steps: [
      { name: "Check capacity and layout", text: "Confirm seated and standing numbers with roughly 15% headroom, and measure the dance floor, the stage or mandap footprint and space for supplier prep." },
      { name: "Inspect the infrastructure", text: "Ask about power load, generator backup, acoustics, cooling and internet capacity if any session will be streamed." },
      { name: "See the catering facilities", text: "Walk the kitchen and service routes, check food and drink licences, and arrange a tasting before you sign." },
      { name: "Walk guest access and parking", text: "Check parking and valet capacity, step-free access and a sheltered drop-off point for older guests." },
      { name: "Put the fallback in writing", text: "Agree an indoor alternative for every outdoor function, photograph the loading routes and write the rain plan into the contract." },
    ],
  },
  "wedding-budget-allocation-guide": {
    totalTime: "P3M",
    steps: [
      { name: "Set one all-in figure", text: "Agree a single total that covers venue, décor, food, entertainment, photography and a 10% reserve." },
      { name: "Venue and catering: 45–50%", text: "These usually take the largest share. Ask about off-season rates and minimum guarantees early in the conversation." },
      { name: "Décor and florals: 15–20%", text: "Mandap, stage and reception florals grow with the guest count and the level of design detail." },
      { name: "Entertainment and production: 10–15%", text: "Cover sangeet production, the DJ or band and any special effects from this share." },
      { name: "Photography and guest experience: 10%", text: "Sought-after photographers and film-makers book up nine to twelve months ahead, so secure them early." },
      { name: "Keep a 10% reserve", text: "Hold money back for changes in guest numbers, overtime and late additions." },
    ],
  },
};

export const BLOG_FAQS: Record<string, GeoFaq[]> = {
  "wedding-planner-pune-guide": [
    {
      question: "What does a Pune wedding planner charge?",
      answer: `Planner fees vary with guest count, venue and design scope. With Nexyyra Events, wedding planning as a single service starts from ${WEDDING_FROM} and collections from ${BOUTIQUE.from}, excluding 18% GST; consultations are free and every proposal is itemised.`,
    },
    {
      question: "How early should we hire a wedding planner in Pune?",
      answer: "Nine to twelve months before the wedding. The November to February season needs earlier booking, both for Pune venues and for destination venues.",
    },
  ],
  "destination-wedding-trends-2026": [
    {
      question: "What formats are couples choosing for destination weddings in 2026?",
      answer: "Formats worth considering for 2026 include intimate guest lists, sustainable décor, multi-day programmes with an event for every evening, and heritage palace venues in Udaipur and Jaipur.",
    },
  ],
  "corporate-event-roi": [
    {
      question: "How should a company measure the return on an event?",
      answer: "Agree the goals before planning — leads, employee engagement or media coverage — and how each will be measured. After the event, a debrief and media hand-over covers attendance, the feedback you collected and the photos and films.",
    },
  ],
};

export function getBlogHowTo(slug: string) {
  return BLOG_HOW_TO[slug];
}

export function getBlogFaqs(slug: string): GeoFaq[] {
  return BLOG_FAQS[slug] ?? [];
}
