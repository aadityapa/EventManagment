import { BRAND_INVESTMENTS } from "@/brand/data/content";
import { services } from "@/data/cms";
import { SITE_CONFIG } from "./constants";
import { UNIVERSAL_LOCAL_FAQS } from "./geo-content";

export interface LocationPage {
  slug: string;
  city: string;
  state: string;
  /** SEO title (metadata, footer and sitemap label). */
  title: string;
  h1: string;
  description: string;
  keywords: string[];
  /** Cover lead — unique to the city: logistics, travel from Pune, venue types. */
  intro: string;
  /** Subtitle under "How we work in {city}" — one sentence, unique per city. */
  summary: string;
  /** The checklist under "How we work in {city}" — capability and process only. */
  highlights: string[];
  faqs: { question: string; answer: string }[];
}

/**
 * The site-wide LocalBusiness node (registered office, Telhara) emitted by
 * `globalGraphSchema()` in seo.ts. Local and city pages reference it as the
 * provider instead of declaring a per-page business.
 */
export const LOCAL_BUSINESS_ID = `${SITE_CONFIG.url}/#localbusiness`;

/** "₹8 Lakhs" from the service's `basePrice` in cms.ts — prices are never typed into copy. */
export function startingPrice(slug: string): string {
  const price = services.find((s) => s.slug === slug)?.basePrice ?? 0;
  return price >= 1_00_00_000 ? `₹${price / 1_00_00_000} Crore` : `₹${price / 1_00_000} Lakhs`;
}

const [, SIGNATURE, GRAND] = BRAND_INVESTMENTS;

/** "The Signature Gala" → "the Signature Gala", for collection names mid-sentence. */
const inSentence = (name: string) => name.replace(/^The\s+/, "the ");

/*
 * Copy rules (DESIGN.md §1.2): capability and process only — no partnerships,
 * no track record, no named venues, no offices outside Telhara and the Pune
 * Delivery & Coordination Office. Travel times are approximate and stated as such.
 */
export const LOCATION_PAGES: LocationPage[] = [
  {
    slug: "pune",
    city: "Pune",
    state: "Maharashtra",
    title: "Luxury Event Planner Pune",
    h1: "Event Planning in Pune",
    description:
      "Weddings, corporate events and celebrations in Pune, planned from our Delivery & Coordination Office in the city by one event director.",
    keywords: ["Event Planner Pune", "Wedding Planner Pune", "Luxury Events Pune"],
    intro:
      "Pune is where our Delivery & Coordination Office sits, so site walks, tastings and supplier meetings fit around your week rather than a travel plan. Your event director can meet you at the venue itself.",
    summary:
      "Ballrooms, lawns, heritage bungalows and farm estates, chosen with the season in mind and run on the day by your event director.",
    highlights: [
      "Site walks, tastings and supplier meetings in the same week",
      "Ballrooms, open lawns, heritage bungalows and farm estates",
      "Guest transfers timed around cross-city traffic",
    ],
    faqs: [
      {
        question: "Can we meet a planner in person in Pune?",
        answer:
          "Yes. Consultations run by phone or video call, and in person in Pune by appointment, usually at your shortlisted venue, since that is where most decisions get made. Call or WhatsApp +91 7020640157 to fix a time.",
      },
      {
        question: "When is wedding season in Pune?",
        answer:
          "November to February is the busiest stretch, with cooler evenings that suit outdoor ceremonies. Popular dates go early, so start nine to twelve months ahead. Monsoon dates from June to September are easier to secure with a covered or indoor setting.",
      },
    ],
  },
  {
    slug: "mumbai",
    city: "Mumbai",
    state: "Maharashtra",
    title: "Luxury Event Planner Mumbai",
    h1: "Event Planning in Mumbai",
    description:
      "Weddings, corporate events, launches and brand activations in Mumbai, planned from Pune around hotel load-in windows, monsoon and city traffic.",
    keywords: ["Event Planner Mumbai", "Wedding Planner Mumbai", "Corporate Events Mumbai"],
    intro:
      "Mumbai events run on tight load-in windows, sea air and city traffic. We plan them from Pune, three to four hours away on the Expressway, with a schedule that respects all three.",
    summary:
      "Set-up plans built around hotel load-in windows, a booked monsoon alternative and transfers timed for peak traffic.",
    highlights: [
      "Set-up plans built around hotel load-in windows",
      "Supplier arrival slots confirmed with banqueting in writing",
      "A covered alternative booked for every monsoon date",
      "Running orders that respect the 10pm outdoor music cut-off",
    ],
    faqs: [
      {
        question: "Do you plan events in Mumbai from Pune?",
        answer:
          "Yes. Planning, design and supplier coordination run from our Pune office, and your event director and core crew travel to Mumbai for site visits, set-up and the event itself. The drive is roughly three to four hours on the Expressway, so a site visit fits in a day.",
      },
      {
        question: "Can you work with a Mumbai hotel's in-house suppliers?",
        answer:
          "Yes. Many city hotels require their own caterers or AV suppliers. We coordinate with them rather than around them, and your itemised proposal shows which lines the hotel supplies and which we produce.",
      },
    ],
  },
  {
    slug: "nashik",
    city: "Nashik",
    state: "Maharashtra",
    title: "Wedding & Event Planner Nashik",
    h1: "Event Planning in Nashik",
    description:
      "Vineyard, resort and lakeside weddings and company off-sites in Nashik, planned from Pune with guest stays and transfers arranged.",
    keywords: ["Wedding Planner Nashik", "Event Management Nashik", "Vineyard Wedding Nashik"],
    intro:
      "Nashik pairs vineyard estates and lakeside resorts with a cooler, slower pace. About five hours by road from Pune, it suits weekend weddings and company off-sites.",
    summary:
      "Room blocks, check-in times and transfers planned for a two-night stay, with each estate's rules on music and catering checked early.",
    highlights: [
      "Vineyard estates, riverside lawns and resorts",
      "Room blocks and transfers for a two-night stay",
      "Dates checked against pilgrimage calendars",
      "Retreat sessions and team dinners on one plan",
    ],
    faqs: [
      {
        question: "Can you plan a vineyard wedding in Nashik?",
        answer:
          "Yes. We plan estate and vineyard weddings around each property's rules on music, catering and capacity, and arrange guest stays and transfers. Your proposal lists the estate's costs separately from décor, production and hospitality.",
      },
      {
        question: "How far ahead should we book a Nashik weekend?",
        answer:
          "Nine to twelve months for peak November to February weekends, and earlier if your dates overlap a festival or pilgrimage period, when hotel rooms in the city become scarce.",
      },
    ],
  },
  {
    slug: "nagpur",
    city: "Nagpur",
    state: "Maharashtra",
    title: "Event Management Nagpur",
    h1: "Event Planning in Nagpur",
    description:
      "Weddings, conferences and family celebrations in Nagpur and Vidarbha, planned around the region's summer heat and short winter season.",
    keywords: ["Event Management Nagpur", "Wedding Planner Nagpur", "Corporate Events Nagpur"],
    intro:
      "Nagpur sits at the centre of Vidarbha, the region that is home to our registered office. We plan weddings, conferences and family celebrations here around fierce summers and a short, festive winter.",
    summary:
      "Evening or indoor plans for the summer months, lawns in the cool season, and seating and catering counts worked out on paper.",
    highlights: [
      "Site visits and tastings in a single trip",
      "Summer functions moved to evening or indoors",
      "Seating and catering counts planned on paper",
      "Supplier briefings in Marathi, Hindi or English",
    ],
    faqs: [
      {
        question: "Do you plan events in Nagpur and the wider Vidarbha region?",
        answer:
          "Yes. We plan weddings, corporate meetings and celebrations in Nagpur and across Vidarbha. Planning runs from our Pune office, and the event director and core crew travel for site visits and the event.",
      },
      {
        question: "What is the best time of year for an outdoor event in Nagpur?",
        answer:
          "November to February. Summer heat makes daytime outdoor events hard work from April to June, and the monsoon follows. If your date falls in summer, hold the main function in the evening or indoors.",
      },
    ],
  },
  {
    slug: "ahmedabad",
    city: "Ahmedabad",
    state: "Gujarat",
    title: "Luxury Wedding Planner Ahmedabad",
    h1: "Event Planning in Ahmedabad",
    description:
      "Weddings and corporate events in Ahmedabad, planned around Navratri, Gujarat's catering and bar rules, and the city's party plots and havelis.",
    keywords: ["Wedding Planner Ahmedabad", "Event Planner Gujarat", "Corporate Events Ahmedabad"],
    intro:
      "Ahmedabad events follow Gujarat's own rhythm: Navratri in autumn, warm winters on the lawns, and catering and bar rules that differ from Maharashtra's.",
    summary:
      "Bar permissions settled at the first meeting, Jain and vegetarian menus briefed early, and suppliers held well ahead of Navratri.",
    highlights: [
      "Bar permissions settled at the first consultation",
      "Jain and vegetarian menus briefed early",
      "Party plots, farm lawns, banquets and havelis",
      "Tents and sound held early around Navratri",
    ],
    faqs: [
      {
        question: "Can you plan a wedding with a bar in Ahmedabad?",
        answer:
          "Yes, within Gujarat's rules. Alcohol service needs the applicable permits and a licensed venue. We confirm what is possible for your venue and guest list before design begins, and plan a non-alcoholic bar where permits do not apply.",
      },
      {
        question: "Do you work with Jain and vegetarian caterers?",
        answer:
          "Yes. We brief caterers on menu restrictions, kitchen separation and service timing at the planning stage, and your proposal itemises catering so you can compare options.",
      },
    ],
  },
  {
    slug: "surat",
    city: "Surat",
    state: "Gujarat",
    title: "Event Planner Surat",
    h1: "Event Planning in Surat",
    description:
      "Large weddings, corporate galas and dealer meets in Surat, with guest flow, catering counts and production planned for long guest lists.",
    keywords: ["Event Planner Surat", "Wedding Planner Surat", "Corporate Events Surat"],
    intro:
      "Surat weddings often run across several days with guest lists in the hundreds. We plan arrivals, seating, food service and production for that scale, from Pune, about eight hours away by road.",
    summary:
      "Entry points, seating charts and service counters are planned before the venue is dressed, so long guest lists move without queues.",
    highlights: [
      "Seating and service counters planned in advance",
      "Cover and generator backup for monsoon dates",
      "Staging trucked in or hired locally",
      "Local caterers and florists on one schedule",
    ],
    faqs: [
      {
        question: "Can you manage a wedding with more than 1,000 guests in Surat?",
        answer: `Yes. Large guest counts are planned through registration, seating, catering service points and transfers worked out in advance. Celebrations of 500+ guests sit in ${inSentence(GRAND.name)} collection, from ${GRAND.from}, and every proposal is itemised.`,
      },
      {
        question: "Do you travel to Surat for site visits?",
        answer:
          "Yes. Your event director visits the shortlisted venues with you and meets local suppliers before the proposal is finalised.",
      },
    ],
  },
  {
    slug: "goa",
    city: "Goa",
    state: "Goa",
    title: "Destination Wedding Planner Goa",
    h1: "Event Planning in North and South Goa",
    description:
      "Beach, villa and riverside weddings in Goa, planned from Pune around the coastal season, beach permissions, sound rules and guest flights.",
    keywords: ["Destination Wedding Goa", "Beach Wedding Planner Goa", "Resort Wedding Goa"],
    intro:
      "In Goa, guests fly in, stay several nights and expect the setting to do some of the work. We plan beach, villa and riverside weddings around the coast's season, permissions and sound rules.",
    summary:
      "Beach permissions applied for, sound rules built into the running order, and room blocks matched to each guest's airport.",
    highlights: [
      "Beach, villa, riverside and estate settings",
      "Beach permissions handled with the authorities",
      "Transfers matched to Mopa or Dabolim flights",
      "Sangeets planned around the 10pm sound rule",
    ],
    faqs: [
      {
        question: "When is the best time for a beach wedding in Goa?",
        answer:
          "November to February offers the most reliable weather. The monsoon from June to September rules out most beach ceremonies; a resort or villa setting works better then.",
      },
      {
        question: "Do beach weddings in Goa need permission?",
        answer:
          "Yes. Beach events generally need permission from the local authorities, and sound rules apply outdoors after 10pm. We handle the applications and plan the timeline around any conditions attached.",
      },
    ],
  },
  {
    slug: "delhi",
    city: "Delhi",
    state: "Delhi NCR",
    title: "Luxury Event Planner Delhi",
    h1: "Event Planning in Delhi NCR",
    description:
      "Weddings, corporate events and launches across Delhi, Gurugram and Noida, planned from Pune for distance, winter fog and peak-season demand.",
    keywords: ["Event Planner Delhi", "Wedding Planner Delhi NCR", "Corporate Events Delhi"],
    intro:
      "Delhi NCR is three cities in one: Delhi, Gurugram and Noida. We plan weddings and corporate events here for distance, winter fog and peak-season demand from the very first call.",
    summary:
      "Fog buffers for guest and crew travel, rooms clustered near the venue, and suppliers hired in NCR on one production schedule.",
    highlights: [
      "Arrival buffers for winter fog on flights",
      "Rooms clustered near the venue across NCR",
      "Heating plans for open-air winter set-ups",
      "Venue AV and speaker travel coordinated for conferences",
    ],
    faqs: [
      {
        question: "Do you plan events in Delhi NCR from Pune?",
        answer:
          "Yes. Design, budgeting and supplier coordination run from our Pune office, and your event director and core crew travel to Delhi NCR for site visits, set-up and the event.",
      },
      {
        question: "How do you plan around winter fog in Delhi?",
        answer:
          "We build buffers into travel for guests, crew and artists: arriving a day before the first function, avoiding early-morning flights on event days, and keeping room in the running order for late arrivals.",
      },
    ],
  },
  {
    slug: "jaipur",
    city: "Jaipur",
    state: "Rajasthan",
    title: "Palace Wedding Planner Jaipur",
    h1: "Event Planning in Jaipur",
    description:
      "Heritage hotel, haveli and fort-setting weddings in Jaipur, with décor, sound and guest stays planned within each property's rules.",
    keywords: ["Palace Wedding Jaipur", "Wedding Planner Jaipur", "Destination Wedding Rajasthan"],
    intro:
      "Jaipur weddings are built around heritage hotels, haveli courtyards and fort settings, each with rules that protect the building. We plan décor, sound and guest stays to fit those rules from the start.",
    summary:
      "We walk each heritage property with its events team, write its rules down and design within them, so nothing is refused on set-up day.",
    highlights: [
      "Heritage hotels, haveli courtyards and fort settings",
      "Rules on fixings, flame and sound put in writing",
      "Shuttles planned when guests stay across several hotels",
      "Folk musicians and local artisans briefed into the design",
    ],
    faqs: [
      {
        question: "Can you plan a palace or heritage hotel wedding in Jaipur?",
        answer:
          "Yes. We plan within each heritage property's rules on décor, sound, flame and capacity, and arrange room blocks and shuttles when guests stay across several hotels.",
      },
      {
        question: "How early should we book a Jaipur winter wedding?",
        answer:
          "Nine to twelve months ahead for November to February dates. Heritage properties have limited availability on popular dates, and holding the venue first lets design and travel follow.",
      },
    ],
  },
  {
    slug: "hyderabad",
    city: "Hyderabad",
    state: "Telangana",
    title: "Luxury Event Planner Hyderabad",
    h1: "Event Planning in Hyderabad",
    description:
      "Weddings, conferences and launches in Hyderabad, at palace hotels, convention centres and resorts, planned from Pune with local suppliers.",
    keywords: ["Event Planner Hyderabad", "Wedding Planner Hyderabad", "Corporate Events Hyderabad"],
    intro:
      "Hyderabad offers palace hotels, large convention centres and resort estates on the city's edge. We plan weddings, conferences and launches here with crew from Pune and suppliers hired in the city.",
    summary:
      "Staging trucked from Pune or hired in the city, transfers planned by time of day, and caterers who know Hyderabadi and Telugu menus.",
    highlights: [
      "Palace hotels, convention centres and resort estates",
      "Staging from Pune or hired locally, compared on cost",
      "Transfers planned around long city distances",
      "Registration, AV and speakers run with the venue",
    ],
    faqs: [
      {
        question: "Do you plan corporate conferences in Hyderabad?",
        answer: `Yes. We plan conferences, offsites and launches in Hyderabad, coordinating venue AV, registration, staging and speaker travel. Conference production starts from ${startingPrice("conferences")}, scoped in an itemised proposal.`,
      },
      {
        question: "Can you plan a Hyderabad wedding with a Telugu ceremony?",
        answer:
          "Yes. We work with your family's priest and local suppliers on ritual requirements, timings and set-up, and plan décor and hospitality around the ceremony.",
      },
    ],
  },
  {
    slug: "bangalore",
    city: "Bangalore",
    state: "Karnataka",
    title: "Luxury Event Planner Bangalore",
    h1: "Event Planning in Bangalore",
    description:
      "Conferences, offsites, product launches and weddings in Bangalore, planned from Pune around the city's rain, traffic and airport distance.",
    keywords: ["Event Planner Bangalore", "Wedding Planner Bangalore", "Corporate Events Bangalore"],
    intro:
      "Bangalore's mild weather makes it a year-round events city, but its traffic and two rainy seasons need planning. We produce conferences, launches and weddings here with crew from Pune and local suppliers.",
    summary:
      "A covered fallback written into every venue contract, guests placed near the venue, and AV sourced locally when it saves freight.",
    highlights: [
      "A covered fallback for every open-air function",
      "Conferences and offsites at hotels and resorts",
      "Guests placed near the venue, away from traffic",
      "Show-calling and guest management from Pune",
    ],
    faqs: [
      {
        question: "Do you plan company offsites near Bangalore?",
        answer:
          "Yes. We plan offsites at resorts around Bangalore — sessions, team activities, dinners, rooms and transfers — on one itemised proposal.",
      },
      {
        question: "How do you handle rain at Bangalore events?",
        answer:
          "Every open-air plan has a covered alternative confirmed in writing with the venue, and we watch the forecast in the final week so the call on the fallback is made in good time.",
      },
    ],
  },
  {
    slug: "indore",
    city: "Indore",
    state: "Madhya Pradesh",
    title: "Event Management Indore",
    h1: "Event Planning in Indore",
    description:
      "Weddings, dealer meets and celebrations in Indore, plus destination functions at Maheshwar and Mandu, planned from Pune.",
    keywords: ["Event Management Indore", "Wedding Planner Indore", "Corporate Events Indore"],
    intro:
      "Indore celebrates with food at the centre, and the city's lawns and banquet halls are built for it. We plan weddings and corporate events here, and smaller destination functions at Maheshwar and Mandu.",
    summary:
      "Site visits paired with catering tastings, live counters planned for the guest list, and halls, AV and stays arranged for delegates.",
    highlights: [
      "Catering tastings paired with every site visit",
      "Garden lawns, banquet halls and resorts",
      "Smaller destination weddings at Maheshwar and Mandu",
      "Halls, AV and delegate stays for dealer conferences",
    ],
    faqs: [
      {
        question: "Can you plan a destination wedding at Maheshwar or Mandu?",
        answer:
          "Yes. Both are roughly two to three hours by road from Indore. Rooms there are limited, so we plan stays across properties, transfers from Indore airport, and a production plan that respects heritage rules.",
      },
      {
        question: "Do you plan dealer meets and conferences in Indore?",
        answer:
          "Yes. We coordinate the venue, stage, AV, registration and delegate stays, with an itemised proposal after a free consultation.",
      },
    ],
  },
  {
    slug: "udaipur",
    city: "Udaipur",
    state: "Rajasthan",
    title: "Palace Wedding Planner Udaipur",
    h1: "Event Planning in Udaipur",
    description:
      "Lake and palace-hotel weddings in Udaipur, with boat transfers, multi-hotel guest stays and heritage rules planned from Pune.",
    keywords: ["Palace Wedding Udaipur", "Destination Wedding Udaipur", "Luxury Wedding Rajasthan"],
    intro:
      "Udaipur weddings happen on and around the lakes: palace hotels, island settings, ghats and hill-view resorts. We plan the boats, shuttles and heritage rules that come with them.",
    summary:
      "Every boat crossing scheduled, guests spread across hotels with a welcome desk at each, and heritage rules recorded at the site walk.",
    highlights: [
      "Boat transfers for guests, crew and equipment",
      "Room blocks across hotels, shuttles between",
      "Arrivals planned around flights into Udaipur",
      "Heritage rules on sound and flame designed in",
    ],
    faqs: [
      {
        question: "What does a palace wedding in Udaipur cost?",
        answer: `It depends on the property, guest count, number of functions and design. As a guide, ${inSentence(SIGNATURE.name)} collection starts from ${SIGNATURE.from} for 150–500 guests and ${inSentence(GRAND.name)} from ${GRAND.from} for 500+; destination wedding planning as a single service starts from ${startingPrice("destination-weddings")}. Prices exclude 18% GST, and your itemised proposal follows within 48 hours of a free consultation.`,
      },
      {
        question: "Do guests need boat transfers for Udaipur lake venues?",
        answer:
          "For island and some lakeside venues, yes. We schedule the crossings, staff each jetty and plan access for older guests and children.",
      },
    ],
  },
];

export function getLocationPage(slug: string): LocationPage | undefined {
  return LOCATION_PAGES.find((p) => p.slug === slug);
}

export function getExpandedLocationFaqs(page: LocationPage) {
  const seen = new Set<string>();
  return [...page.faqs, ...UNIVERSAL_LOCAL_FAQS].filter((faq) => {
    if (seen.has(faq.question)) return false;
    seen.add(faq.question);
    return true;
  });
}

/** Cover eyebrow: "Pune · Maharashtra"; Goa is a state, so "Goa · India". */
export function locationEyebrow(page: LocationPage): string {
  return page.city === page.state ? `${page.city} · India` : `${page.city} · ${page.state}`;
}

/**
 * A Service node per city page, not a LocalBusiness: the company has one
 * registered office (Telhara) and a Pune coordination office, so a city page
 * names the city as `areaServed` only — no PostalAddress or geo that would
 * imply an office there. The provider is the site-wide LocalBusiness node.
 */
export function locationServiceSchema(page: LocationPage) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_CONFIG.url}/locations/${page.slug}#service`,
    name: page.h1,
    serviceType: "Event planning",
    description: page.description,
    url: `${SITE_CONFIG.url}/locations/${page.slug}`,
    provider: { "@id": LOCAL_BUSINESS_ID },
    /* Goa is a state, not a city: when the page's place is the state itself,
       type it as a State in India instead of a City inside itself. */
    areaServed:
      page.city === page.state
        ? { "@type": "State", name: page.state, containedInPlace: { "@type": "Country", name: "India" } }
        : { "@type": "City", name: page.city, containedInPlace: { "@type": "AdministrativeArea", name: page.state } },
  };
}

/** @deprecated Kept for importers of the August name; returns the Service node above. */
export const locationBusinessSchema = locationServiceSchema;
