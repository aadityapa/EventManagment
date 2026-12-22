import { BLOG_AUTHOR, blogReadTime } from "@/data/blog-content";
import type { BlogCategory } from "@/data/blog-topics";
import { EVENT_IMAGES } from "@/lib/images";

/**
 * House copy for /about. Facts only: the company was incorporated in 2026, so
 * nothing here describes a history, a track record or a number of events.
 */
export const companyProfile = {
  introduction:
    "Nexyyra Events plans and produces weddings, corporate evenings, celebrity appearances, concerts and brand experiences across India and abroad. One event director stays with you from the first consultation to the final farewell, while design, vendors and production are handled by one team.",
  vision:
    "To make every celebration feel personal, unhurried and beautifully run — wherever in India, or the world, it takes place.",
  mission:
    "We listen first, design with intent and plan every detail in writing, so each event tells our client's own story and the day itself feels easy for everyone in the room.",
  story:
    "Nexyyra Events and Promotions Private Limited was incorporated in 2026. Our registered office is in Telhara, Maharashtra, and our Delivery & Coordination Office in Pune serves celebrations across India and beyond.",
};

/**
 * The twelve services. Capability copy only — no track record, scale claims or
 * client names. `features[i]` is described by `featureNotes[i]`; `narrative`
 * is a longer description of how the service is planned. `basePrice` is the
 * single-service starting fee in rupees (excluding 18% GST).
 */
export const services = [
  {
    slug: "corporate-events",
    title: "Corporate Events",
    description: "Annual days, award nights, offsites and client evenings — planned around your agenda by one team.",
    narrative:
      "A corporate event carries two briefs at once: the programme on paper and the impression your guests take home. We plan both. One event director owns the run of show, the venue, the vendors and the stage, so your team can host rather than troubleshoot. Formats range from an intimate board dinner to a company-wide annual day, across India or abroad.",
    icon: "Building2",
    image: EVENT_IMAGES.corporate,
    features: ["Conference Programmes", "Company Annual Days", "Team Offsites", "Award Nights"],
    featureNotes: [
      "Agenda, speaker schedule, registration desk and breakout rooms planned as one timeline.",
      "Programme, stage, rehearsals and hospitality for a company-wide celebration.",
      "Facilitated formats chosen for your group, your venue and what the day should achieve.",
      "Nomination flow, stage cues, trophies and seating handled down to the walk-up music.",
    ],
    basePrice: 500000,
  },
  {
    slug: "wedding-planning",
    title: "Wedding Planning",
    description: "Full-service wedding planning — venues, vendors, design direction and on-the-day coordination for every function, haldi to reception.",
    narrative:
      "A wedding is several events in one week: haldi, mehendi, sangeet, the ceremony and the reception, each with its own mood, guest list and timing. We plan them as one story. Your event director builds the timeline, shortlists venues and vendors, sets the design direction and runs every function on the day, in English, Hindi or Marathi.",
    icon: "Heart",
    image: EVENT_IMAGES.wedding,
    features: ["Complete Planning", "Wedding-Day Management", "Vendor Curation", "Design Direction"],
    featureNotes: [
      "From the first consultation to the farewell brunch: venues, vendors, design, budget and timeline.",
      "For couples who have booked their vendors: we take over the timeline and run the day.",
      "Shortlists, quotes, contracts and schedules for décor, catering, photography and entertainment.",
      "A design direction for each function — palette, florals, lighting and stage — agreed before anything is booked.",
    ],
    basePrice: 800000,
  },
  {
    slug: "destination-weddings",
    title: "Destination Weddings",
    description: "Palaces, beaches and hill retreats in India and abroad — with guest travel, room blocks and on-ground coordination planned end to end.",
    narrative:
      "Distance multiplies every detail. Flights, room blocks, transfers, welcome kits and local permissions all have to land before the first function does. We plan the destination around your guests: venues that suit the guest count and the season, a travel plan for every arrival, and the whole team on site ahead of the first car from the airport.",
    icon: "Plane",
    image: EVENT_IMAGES.destinationWedding,
    features: ["Overseas Venue Search", "Guest Travel Desk", "Permits & Paperwork", "Rituals Away From Home"],
    featureNotes: [
      "Venue shortlists abroad, matched to your guest count, season and budget band.",
      "Travel desk, room blocks, airport transfers and a day-by-day itinerary for every guest.",
      "Guidance on permits and marriage paperwork, coordinated with local authorities and your own legal adviser.",
      "Rituals, menus and music planned so your traditions travel well and local customs are respected.",
    ],
    basePrice: 1500000,
  },
  {
    slug: "birthday-events",
    title: "Birthday Events",
    description: "Milestone birthdays, kids' parties and surprises, styled and hosted.",
    narrative:
      "A birthday should feel personal, not packaged. We start with the person being celebrated: their tastes, their people, the memory you want the night to leave. From there we plan the venue, theme, food, entertainment and the small surprises, then host the evening so you can stay with your guests.",
    icon: "Cake",
    image: EVENT_IMAGES.birthday,
    features: ["Themed Evenings", "Kids' Parties", "Milestone Birthdays", "Surprise Reveals"],
    featureNotes: [
      "A theme carried through invitations, décor, menu and music, not just the backdrop.",
      "Age-appropriate entertainment, safe layouts and a timeline built around little guests.",
      "Fortieths, sixtieths and anniversaries planned around the guest of honour.",
      "Discreet coordination with family and friends so the reveal lands as planned.",
    ],
    basePrice: 200000,
  },
  {
    slug: "product-launches",
    title: "Product Launches",
    description: "Launch events built around the reveal, from the stage to the live stream.",
    narrative:
      "A launch has one moment that matters: the reveal. Everything else exists to set it up and to carry it beyond the room. We plan the venue, stage, guest list, media desk and stream around that moment, then rehearse it until the cue lands on time.",
    icon: "Rocket",
    image: EVENT_IMAGES.productLaunch,
    features: ["Press & Media Desk", "Creator Invitations", "Reveal Staging", "Launch Live Stream"],
    featureNotes: [
      "Press invitations, a media desk, interview slots and press kits on the day.",
      "Guest lists and invitations for creators who suit your brand, coordinated with your agency.",
      "Set, screens and lighting designed around the moment the product is revealed.",
      "Multi-camera streaming to your channels, with a tested backup connection.",
    ],
    basePrice: 750000,
  },
  {
    slug: "conferences",
    title: "Conferences",
    description: "Conferences and summits — speakers, registration, AV and the evenings.",
    narrative:
      "A good conference feels easy to attend because its logistics stay out of sight. We plan the agenda flow, speaker travel and briefings, delegate registration, session rooms and AV, then the dinners and networking that make the trip worthwhile. One event director owns the timeline from the first speaker invitation to the closing remarks.",
    icon: "Users",
    image: EVENT_IMAGES.conference,
    features: ["Speaker Coordination", "Check-in Desk", "Session AV", "Evening Programme"],
    featureNotes: [
      "Invitations, travel, briefings, green room and on-stage timing for every speaker.",
      "Online sign-up, badges and a quick check-in desk on the day.",
      "Sound, screens, recording and stage management for plenary and breakout sessions.",
      "Dinners, receptions and structured meet-ups between sessions.",
    ],
    basePrice: 600000,
  },
  {
    slug: "exhibitions",
    title: "Exhibitions",
    description: "Exhibition stands designed, built and staffed to win visits.",
    narrative:
      "On a busy show floor you have seconds to earn a visit. We design the stand around what a visitor should see, touch and remember, then manage fabrication, organiser approvals, build, staffing and dismantling. You arrive to a finished stand and leave with a list of the people you met.",
    icon: "LayoutGrid",
    image: EVENT_IMAGES.exhibition,
    features: ["Stand Design", "Visitor Flow", "Lead Tracking", "Build & Dismantle"],
    featureNotes: [
      "Stand layout, graphics and lighting designed for sightlines from the aisle.",
      "Visitor flow, demo zones and meeting space planned within the organiser's rules.",
      "Simple systems for recording visitor details, ready for your sales team.",
      "Fabrication, delivery, build and dismantling scheduled around the venue's move-in and move-out windows.",
    ],
    basePrice: 400000,
  },
  {
    slug: "concert-management",
    title: "Concert Management",
    description: "Live music planned end to end — artists, staging, sound and crowd safety.",
    narrative:
      "Live music runs on timing and safety. We coordinate with artist management on riders and schedules, plan the stage, sound and lighting with production crews, set up ticketing and entry, and agree a crowd and safety plan with the venue and local authorities. Scale follows your brief, from a private performance to an open-air show.",
    icon: "Music",
    image: EVENT_IMAGES.concert,
    features: ["Artist Liaison", "Stage, Sound & Light", "Ticketing & Entry", "Crowd Safety"],
    featureNotes: [
      "Bookings through artists' official management, with riders, travel and green rooms handled.",
      "Stage, sound and lighting designed and run with experienced production crews.",
      "Ticketing partner set-up, guest lists and entry gates planned for a smooth arrival.",
      "Crowd-management and security plans agreed with the venue and local authorities.",
    ],
    basePrice: 2000000,
  },
  {
    slug: "celebrity-management",
    title: "Celebrity Management",
    description: "Celebrity appearances and VIP guests, arranged through official channels.",
    narrative:
      "Inviting a well-known name means working to their schedule, contract and comfort. We approach artists and personalities through their official management, agree the brief, and plan travel, security, hospitality and media moments so the appearance runs to time. Availability and fees are confirmed in writing before anything is promised to you or your guests.",
    icon: "Star",
    image: EVENT_IMAGES.celebrity,
    features: ["Talent Enquiries", "Red-Carpet Arrivals", "Press Coordination", "VIP Hospitality"],
    featureNotes: [
      "Enquiries through official management, subject to availability, fees and contract.",
      "Arrivals, step-and-repeat, photographers and timing planned for a calm walk-in.",
      "Press lists, interview windows and approvals agreed with the talent's team.",
      "Transfers, green rooms, security and hosting for your most important guests.",
    ],
    basePrice: 1000000,
  },
  {
    slug: "brand-promotions",
    title: "Brand Promotions",
    description: "Activations, pop-ups and sampling that put your product in people's hands.",
    narrative:
      "An activation works when people choose to stop. We find the right location, design an experience worth stopping for, staff it with a briefed team and plan the content that carries it online. Permissions, logistics and reporting are part of the plan from the first meeting.",
    icon: "Megaphone",
    image: EVENT_IMAGES.brandPromotion,
    features: ["Live Activations", "Pop-up Spaces", "Product Sampling", "Social Moments"],
    featureNotes: [
      "Hands-on brand experiences in malls, campuses, offices and public spaces.",
      "Short-run spaces designed, built, staffed and cleared within your window.",
      "Sampling routes, staffing and stock planning, with daily reporting.",
      "Shareable moments and on-site content planned with your social team.",
    ],
    basePrice: 350000,
  },
  {
    slug: "fashion-shows",
    title: "Fashion Shows",
    description: "Runway shows with set, light, music and backstage run to time.",
    narrative:
      "A runway show lasts minutes and takes weeks. We design the set and lighting around the collection, schedule models with your styling team, run fittings and rehearsals, and manage a backstage that keeps every look on time. Front-row seating, guest arrival and press are planned alongside.",
    icon: "Shirt",
    image: EVENT_IMAGES.fashionShow,
    features: ["Runway & Set", "Model Scheduling", "Backstage Running", "Press & Seating"],
    featureNotes: [
      "Runway, set and lighting designed to show the collection true to colour.",
      "Casting support, fittings and call times managed with your styling team.",
      "Dressers, hair and make-up, line-up and cue calling behind the curtain.",
      "Front-row seating, press access and post-show interviews arranged.",
    ],
    basePrice: 900000,
  },
  {
    slug: "event-production",
    title: "Event Production",
    description: "Staging, lighting, sound, screens and effects from one production team.",
    narrative:
      "Production is what guests feel without noticing: the light that finds the stage, sound that reaches the back row, a cue that lands on time. We design staging, lighting, sound and screens for your venue, schedule load-in and rehearsals, and call the show on the day. Book it with full planning, or on its own for an event you are already running.",
    icon: "Clapperboard",
    image: EVENT_IMAGES.concert,
    features: ["Staging & Sets", "Lighting Design", "Sound & Mixing", "Stage Effects"],
    featureNotes: [
      "Stages, sets and backdrops drawn to scale for your venue and its sightlines.",
      "Lighting designed for mood, faces and photography, programmed before doors open.",
      "Speaker plans, microphones and mixing tuned to the room.",
      "Cold pyro, haze and confetti cues, used where the venue allows them.",
    ],
    basePrice: 500000,
  },
];

/*
 * Venues, vendors and portfolio items: the earlier entries were invented
 * (names, ratings, guest counts, clients). The exports and their shapes stay
 * so existing importers compile, but nothing is listed until the owner
 * supplies verified entries.
 */
export type CmsVenue = {
  id: string;
  name: string;
  slug: string;
  city: string;
  capacity: number;
  pricePerDay: number;
  rating: number;
  images: string[];
  amenities: string[];
  description: string;
};

export type CmsVendor = {
  id: string;
  businessName: string;
  slug: string;
  category: string;
  city: string;
  rating: number;
  priceRange: string;
  verified: boolean;
  images: string[];
};

export type CmsPortfolioItem = {
  id: string;
  title: string;
  slug: string;
  eventType: string;
  image: string;
  location: string;
  guestCount: number;
  description: string;
};

export const venues: CmsVenue[] = [];

export const vendors: CmsVendor[] = [];

export const portfolioItems: CmsPortfolioItem[] = [];

export { GLITZ_FAQS as faqs } from "@/brand/data/faq";

type BlogPostSeed = {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  author: string;
  tags: string[];
  category: BlogCategory;
  /** The date the post first appeared in this repository (git history), not a schedule. */
  publishedAt: string;
};

const BLOG_POSTS: BlogPostSeed[] = [
  { slug: "destination-wedding-trends-2026", title: "Destination Weddings in 2026: What Is Changing", excerpt: "Smaller guest lists, further-flung settings and full weekends: how celebrations are shifting this year.", image: EVENT_IMAGES.destinationWedding, author: BLOG_AUTHOR, tags: ["Destinations", "2026", "Weddings"], category: "Destination Weddings", publishedAt: "2026-06-07" },
  { slug: "corporate-event-roi", title: "Measuring the Return on a Corporate Event", excerpt: "Set the measures before the venue, design for participation and report on what actually changed.", image: EVENT_IMAGES.corporate, author: BLOG_AUTHOR, tags: ["Corporate", "Return", "Planning"], category: "Budgets & Costs", publishedAt: "2026-06-07" },
  { slug: "sustainable-events-guide", title: "Sustainable Events That Still Feel Generous", excerpt: "Venues, waste and local sourcing: conscious choices that keep the full sense of occasion.", image: EVENT_IMAGES.conference, author: BLOG_AUTHOR, tags: ["Sustainability", "Sourcing", "Ideas"], category: "Ideas & Trends", publishedAt: "2026-06-07" },
  { slug: "wedding-planner-pune-guide", title: "What to Ask a Wedding Planner in Pune", excerpt: "The questions worth asking, the warning signs to notice and what good service looks like before you sign with a planner in Pune.", image: EVENT_IMAGES.wedding, author: BLOG_AUTHOR, tags: ["Weddings", "Pune", "Planners"], category: "Wedding Planning", publishedAt: "2026-06-12" },
  { slug: "corporate-gala-planning-checklist", title: "A Five-Phase Checklist for Your Corporate Gala", excerpt: "From the first brief to the post-event report: the workstreams behind a well-run black-tie evening, phase by phase.", image: EVENT_IMAGES.corporate, author: BLOG_AUTHOR, tags: ["Corporate", "Galas", "Checklist"], category: "Corporate Events", publishedAt: "2026-06-12" },
  { slug: "exhibition-booth-design-tips", title: "Designing an Exhibition Stand Visitors Stop At", excerpt: "One clear message, height, hands-on moments and honest budgets: how a stand earns visits on a crowded show floor.", image: EVENT_IMAGES.exhibition, author: BLOG_AUTHOR, tags: ["Exhibitions", "Stand Design", "Corporate"], category: "Corporate Events", publishedAt: "2026-06-12" },
  { slug: "luxury-birthday-celebration-ideas", title: "Five Ways to Celebrate a Milestone Birthday", excerpt: "From a quiet dinner for thirty to a themed night or a perfectly kept surprise — ideas for birthdays worth remembering.", image: EVENT_IMAGES.birthday, author: BLOG_AUTHOR, tags: ["Birthdays", "Celebrations", "Ideas"], category: "Ideas & Trends", publishedAt: "2026-06-12" },
  { slug: "concert-production-pune", title: "Behind a Large Concert in Pune: The Planning Nobody Sees", excerpt: "Artist riders, stage engineering, crowd safety and permissions — the workstreams that sit behind a big live show.", image: EVENT_IMAGES.concert, author: BLOG_AUTHOR, tags: ["Concerts", "Live Music", "Pune"], category: "Ideas & Trends", publishedAt: "2026-06-12" },
  { slug: "mandap-decor-trends-luxury-weddings", title: "The Mandap in 2026: Lighter, Personal, Meaningful", excerpt: "Sculpted florals, materials with a second life and family motifs — how the ceremony space is being reimagined this year.", image: EVENT_IMAGES.wedding, author: BLOG_AUTHOR, tags: ["Weddings", "Mandap", "Décor"], category: "Wedding Planning", publishedAt: "2026-06-12" },
  { slug: "wedding-budget-allocation-guide", title: "How to Divide a Wedding Budget Before You Book", excerpt: "A simple percentage framework for venue, décor, photography, entertainment and contingency — set before the first vendor is chosen.", image: EVENT_IMAGES.wedding, author: BLOG_AUTHOR, tags: ["Budgets", "Weddings", "Payments"], category: "Budgets & Costs", publishedAt: "2026-06-12" },
  { slug: "udaipur-palace-wedding-guide", title: "Planning a Palace Wedding in Udaipur", excerpt: "Booking windows, moving between venues, guest travel and heritage rules — what to settle early for a lakeside celebration.", image: EVENT_IMAGES.destinationWedding, author: BLOG_AUTHOR, tags: ["Destinations", "Udaipur", "Heritage"], category: "Destination Weddings", publishedAt: "2026-06-12" },
  { slug: "pune-luxury-venues-guide", title: "Pune Venue Types for Weddings and Galas, Compared", excerpt: "Hotel ballrooms, garden estates and heritage properties — how each suits a different guest count and season.", image: EVENT_IMAGES.venue1, author: BLOG_AUTHOR, tags: ["Venues", "Pune", "Planning"], category: "Choosing a Venue", publishedAt: "2026-06-12" },
  { slug: "sangeet-night-planning-guide", title: "Planning the Sangeet: Rehearsals, Stage and Running Order", excerpt: "How to give the liveliest night of the wedding a polished stage, a calm rehearsal plan and a running order with no gaps.", image: EVENT_IMAGES.wedding, author: BLOG_AUTHOR, tags: ["Sangeet", "Weddings", "Performances"], category: "Wedding Planning", publishedAt: "2026-06-12" },
  { slug: "hidden-event-expenses-corporate", title: "The Event Costs That Rarely Make the First Estimate", excerpt: "Venue overtime, late production changes, headcount swings and vendor travel — the lines to agree in writing upfront.", image: EVENT_IMAGES.corporate, author: BLOG_AUTHOR, tags: ["Budgets", "Corporate", "Proposals"], category: "Budgets & Costs", publishedAt: "2026-06-12" },
  { slug: "annual-day-corporate-planning", title: "Planning a Company Annual Day People Remember", excerpt: "A balanced programme, teams on stage, an accessible venue and a live stream for remote offices — the annual day, planned well.", image: EVENT_IMAGES.corporate, author: BLOG_AUTHOR, tags: ["Corporate", "Annual Day", "Teams"], category: "Corporate Events", publishedAt: "2026-06-12" },
  { slug: "goa-beach-wedding-guide", title: "Planning a Beach Wedding in Goa", excerpt: "North or South, permissions, sunset timing and a weather plan — the essentials for a celebration by the sea.", image: EVENT_IMAGES.destinationWedding, author: BLOG_AUTHOR, tags: ["Destinations", "Goa", "Coast"], category: "Destination Weddings", publishedAt: "2026-06-12" },
  { slug: "venue-site-visit-checklist", title: "What to Check When You Visit a Venue", excerpt: "Access, power, sound limits, kitchens and rain plans — the checks a photograph never shows, for weddings and corporate events.", image: EVENT_IMAGES.venue2, author: BLOG_AUTHOR, tags: ["Venues", "Site Visits", "Checklist"], category: "Choosing a Venue", publishedAt: "2026-06-12" },
  { slug: "immersive-event-technology-2026", title: "Event Technology in 2026: Felt More Than Seen", excerpt: "Projection mapping, quiet personalisation, hybrid streaming and lower-impact kit — technology that serves the moment.", image: EVENT_IMAGES.concert, author: BLOG_AUTHOR, tags: ["Technology", "Production", "2026"], category: "Ideas & Trends", publishedAt: "2026-06-12" },
  { slug: "vendor-coordination-wedding-tips", title: "Keeping Every Wedding Vendor on the Same Timeline", excerpt: "One point of contact, one shared schedule and early quality checks keep a wedding week calm for everyone.", image: EVENT_IMAGES.wedding, author: BLOG_AUTHOR, tags: ["Weddings", "Vendors", "Timelines"], category: "Wedding Planning", publishedAt: "2026-06-12" },
  { slug: "corporate-gala-etiquette-guide", title: "Hosting a Corporate Gala: Etiquette Guests Notice", excerpt: "Arrival, seating, award presentations and entertainment — the hosting details that shape how leadership guests feel.", image: EVENT_IMAGES.corporate, author: BLOG_AUTHOR, tags: ["Corporate", "Galas", "Hosting"], category: "Corporate Events", publishedAt: "2026-06-12" },
];

/** `readTime` is computed from the article body in blog-content.ts, never typed by hand. */
export const blogPosts = BLOG_POSTS.map((post) => ({ ...post, readTime: blogReadTime(post.slug) }));

export { BLOG_CATEGORIES, BLOG_TOPIC_TEMPLATES } from "@/data/blog-topics";

/**
 * Not rendered anywhere at present. Mirrors BRAND_INVESTMENTS in
 * src/brand/data/content.ts (from-prices excluding 18% GST); no tier is
 * badged as "popular".
 */
export const pricingPlans = [
  { name: "Boutique Experience", price: 1000000, description: "Intimate celebrations for 50–150 guests", features: ["Free, no-obligation consultation", "Itemised proposal within 48 hours", "One dedicated event director", "Design direction", "Vendor shortlists"], popular: false },
  { name: "Signature Gala", price: 3500000, description: "Full planning for 150–500 guests", features: ["Everything in Boutique", "Full vendor management", "Technical production", "Rehearsals and run of show", "VIP guest hosting", "On-ground team on the day"], popular: false },
  { name: "Grand Masterpiece", price: 10000000, description: "Landmark events for 500+ guests", features: ["Everything in Signature", "Multi-day production", "Destination and international coordination", "Guest travel desk", "Artist and celebrity enquiries", "Milestone payment plan"], popular: false },
];
