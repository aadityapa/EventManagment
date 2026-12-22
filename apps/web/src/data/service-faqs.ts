/**
 * Per-service FAQ blocks for GEO / AI search — keyed by service slug.
 * Honesty pass: answers describe capability and process only. No named
 * venues, events or partners, no track record or audience figures, and no
 * prices beyond the published starting prices (`services[].basePrice` in
 * cms.ts, which exclude 18% GST).
 */
export type ServiceFaq = { question: string; answer: string };

export const SERVICE_FAQS: Record<string, ServiceFaq[]> = {
  "wedding-planning": [
    {
      question: "When should we book our wedding planner in Pune?",
      answer:
        "For weddings of 200 guests or more, start 9–12 months before the date. Peak season (November–February) fills early at hill-station resorts, lakeside venues and city hotels alike. Shorter timelines can work for intimate celebrations — ask, and we will tell you plainly what is achievable.",
    },
    {
      question: "What does full wedding planning cover?",
      answer:
        "Venue shortlisting, vendor selection and contracts (florists, caterers, photographers, entertainment), design and décor direction, a single run-of-show, rehearsals and on-ground management of every function. One event director is your point of contact from the first consultation to the farewell brunch.",
    },
    {
      question: "Can you plan every function of a Maharashtrian wedding?",
      answer:
        "Yes. Haldi, mehendi, sangeet, wedding and reception are planned as one schedule, with guest movement between venues and each ritual's customs written into the run-of-show. Invitations, menus and ceremony scripts can be written in Marathi, Hindi or English.",
    },
    {
      question: "How is a wedding budget laid out?",
      answer:
        "After your free consultation you receive an itemised proposal — décor, food and beverage, entertainment, production and our fee, each on its own line. A 30% advance secures your date; the balance is invoiced in milestones tied to vendor commitments.",
    },
    {
      question: "Can we book coordination for the wedding day alone?",
      answer:
        "Yes. If you have booked most vendors yourself, we review your timeline, brief each vendor, run the day and handle anything unexpected — without the full planning scope.",
    },
  ],
  "corporate-events": [
    {
      question: "Which corporate events do you plan in Pune?",
      answer:
        "Annual days, product launches, investor meets, award nights, team offsites, dealer meets and black-tie galas — from boardroom dinners to large-format evenings, in Pune, across Maharashtra and in other Indian cities.",
    },
    {
      question: "How do you judge whether a corporate event worked?",
      answer:
        "We agree the goals with you before planning starts — attendance, engagement, leads or media coverage. Afterwards you receive a debrief and a media hand-over: attendance records, any feedback you chose to collect, and the photos and films.",
    },
    {
      question: "Do you produce hybrid and virtual formats?",
      answer:
        "Yes. Hybrid conferences with live streaming, remote speakers and moderated Q&A. A technical director runs AV, staging and the stream so the room and the online audience follow one programme.",
    },
    {
      question: "How much lead time does a corporate gala need?",
      answer:
        "Usually 3–6 months from brief to event. Product launches can come together in 6–8 weeks, depending on venue and vendor availability. You receive a planning checklist covering venue, catering, entertainment and branding at kickoff.",
    },
    {
      question: "Who handles vendor contracts, permissions and invoicing?",
      answer:
        "We do — vendor agreements, venue and fire-safety permissions, and GST invoicing. Corporate clients receive consolidated billing and paperwork ready for procurement and audit review.",
    },
  ],
  "destination-weddings": [
    {
      question: "Where can you plan a destination wedding?",
      answer:
        "Across India — palace and heritage venues in Udaipur and Jaipur, beachfront resorts in Goa, hill stations and lakeside venues — and international destinations on request. Every venue is shortlisted for your guest count, budget and dates.",
    },
    {
      question: "Who looks after guest travel and stays?",
      answer:
        "We do. Room blocks, airport transfers, welcome kits and shuttles between venues are coordinated for you. Guests receive a shared itinerary with timings, dress codes and RSVP details, and a hospitality desk is staffed on site.",
    },
    {
      question: "What paperwork does a destination wedding in India need?",
      answer:
        "It depends on the state and the venue. We check marriage registration steps, beach and outdoor permits and heritage-property rules for your chosen venue, and set the paperwork timeline with you early.",
    },
    {
      question: "Do you plan small destination weddings for under 50 guests?",
      answer:
        "Yes — intimate weddings at smaller resorts, with private dinners and personal welcome rituals. Destination wedding planning starts from ₹15 Lakhs plus GST, and your proposal prices every line for your brief.",
    },
    {
      question: "What if the weather turns on an outdoor ceremony?",
      answer:
        "Every outdoor ceremony we plan carries a written Plan B — an indoor backup space, tenting specifications and timeline buffers agreed at contract stage. The forecast is checked daily in the run-up, and the weather call is agreed with you in advance.",
    },
  ],
  "birthday-events": [
    {
      question: "What kinds of birthday celebrations do you plan in Pune?",
      answer:
        "Milestone birthdays, themed children's parties, surprise celebrations and grown-up milestone evenings — from intimate dinners to large parties, in Pune and across Maharashtra.",
    },
    {
      question: "What does a birthday celebration cost?",
      answer:
        "Birthday events start from ₹2 Lakhs plus GST. The final figure depends on guest count, venue, décor and entertainment, and your proposal prices every line.",
    },
    {
      question: "Can you keep a surprise party secret?",
      answer:
        "Yes. Venue access, invitations and timings are planned so the guest of honour does not find out, with one planner as your contact for the reveal.",
    },
    {
      question: "Which kinds of entertainment can you arrange?",
      answer:
        "Live bands, DJs, artist performances, interactive installations, photo booths, fireworks where permitted, and themed performers chosen for your guests.",
    },
    {
      question: "How early should we book a birthday planner?",
      answer:
        "Two to four months ahead for a milestone celebration. Peak dates and in-demand artists usually need 3–6 months.",
    },
  ],
  "product-launches": [
    {
      question: "What is included in product launch planning?",
      answer:
        "Venue selection, stage and reveal design, media and influencer coordination, live streaming, guest registration, and a debrief with a media hand-over after the event.",
    },
    {
      question: "What does a product launch cost in India?",
      answer:
        "Product launches start from ₹7.5 Lakhs plus GST. Cost scales with guest count, staging and media scope, and your proposal itemises every line.",
    },
    {
      question: "Can you handle press and influencer invitations?",
      answer:
        "Yes. Press kits, media and influencer invitations, red-carpet arrivals and live social coverage are planned into the launch.",
    },
    {
      question: "Can a launch reach an online audience too?",
      answer:
        "Yes. Hybrid launches with live streaming, remote product demos and moderated Q&A for press and partners joining online.",
    },
    {
      question: "How long does it take to plan a product launch?",
      answer:
        "A standard launch needs 6–8 weeks. Launches with custom staging across several cities need 3–4 months from brief to event.",
    },
  ],
  conferences: [
    {
      question: "How large a conference can you run?",
      answer:
        "From small leadership retreats to large multi-track summits, with speaker management, breakout sessions and exhibition zones run from one schedule.",
    },
    {
      question: "Do you take care of registration and badges?",
      answer:
        "Yes. Online registration, badge printing, check-in desks and session attendance tracking for organisers.",
    },
    {
      question: "Which AV services come with conference management?",
      answer:
        "Stage design, lighting, sound, LED walls, interpretation booths, session recording and a technical director on site.",
    },
    {
      question: "What does conference management cost in Pune?",
      answer:
        "Conference management starts from ₹6 Lakhs plus GST for a single-day event and scales with delegate numbers, venue and production scope.",
    },
    {
      question: "Can you run a conference over several days?",
      answer:
        "Yes. Multi-day summits with accommodation blocks, gala dinners, networking sessions and speaker hospitality, all on one schedule.",
    },
  ],
  exhibitions: [
    {
      question: "What exhibition services do you offer in Pune?",
      answer:
        "Booth and pavilion design, floor planning, lead capture, build and dismantle, and brand staff on the stand.",
    },
    {
      question: "What does exhibition design and build cost?",
      answer:
        "Exhibition design and build starts from ₹4 Lakhs plus GST and scales with booth size, materials and interactive elements.",
    },
    {
      question: "Can you manage trade show logistics for us?",
      answer:
        "Yes. Freight, on-site assembly, electrical compliance, storage and post-show dismantling, in Pune and other Indian cities.",
    },
    {
      question: "Can you capture leads at the stand?",
      answer:
        "Yes. QR-based lead capture with an export your sales team can load into its CRM after the show.",
    },
    {
      question: "Which kinds of exhibitions can you support?",
      answer:
        "Trade shows, industry expos, consumer fairs and brand pavilions at convention centres, hotels and open grounds, in Pune and across India.",
    },
  ],
  "concert-management": [
    {
      question: "What size of concert can you produce?",
      answer:
        "From intimate club gigs to large open-ground shows — artist logistics, stage production, ticketing integration, security and crowd management.",
    },
    {
      question: "What does concert production cost in India?",
      answer:
        "Concert management starts from ₹20 Lakhs plus GST and scales with capacity, number of artists and staging. Your proposal itemises every line.",
    },
    {
      question: "Do you handle artist bookings and contracts?",
      answer:
        "Yes. We coordinate artist bookings, riders, hospitality, sound-check schedules and performance contracts with each artist's management.",
    },
    {
      question: "How do you plan for safety at a concert?",
      answer:
        "Crowd-control planning, medical standby, fire-safety compliance, structural checks on staging, and an evacuation plan submitted for local permissions.",
    },
    {
      question: "Can a concert be streamed live?",
      answer:
        "Yes. Multi-camera live streaming, IMAG screens and social streaming for audiences who cannot be there.",
    },
  ],
  "celebrity-management": [
    {
      question: "Which celebrity event services do you offer?",
      answer:
        "Artist booking coordination, red-carpet production, VIP guest handling, media coordination, security liaison and backstage hospitality for brand and private events.",
    },
    {
      question: "How do you book a celebrity for an event?",
      answer:
        "We approach the artist's management or agency on your behalf, then handle the contract, rider and appearance schedule once terms are agreed.",
    },
    {
      question: "What does a celebrity appearance cost?",
      answer:
        "Celebrity management starts from ₹10 Lakhs plus GST, excluding talent fees. Talent fees are set by the artist's management and quoted to you separately, line by line.",
    },
    {
      question: "Can you manage the press at a celebrity event?",
      answer:
        "Yes. Press accreditation, photo-op zones, interview slots and social media coverage are planned into the run-of-show.",
    },
    {
      question: "How is confidentiality handled for celebrity events?",
      answer:
        "Confidentiality terms are written into your agreement. Guest lists, locations and talent details are shared only with the team and vendors who need them.",
    },
  ],
  "brand-promotions": [
    {
      question: "Which brand activation formats do you plan?",
      answer:
        "Pop-up experiences, mall activations, sampling drives, roadshows, influencer events and brand installations, in Pune and across India.",
    },
    {
      question: "What does a brand activation cost?",
      answer:
        "Brand activations start from ₹3.5 Lakhs plus GST and scale with the number of cities, days and installations.",
    },
    {
      question: "How do you report on an activation?",
      answer:
        "We agree what to measure before launch — footfall, samples handed out, leads or social engagement — and share a debrief and media hand-over afterwards.",
    },
    {
      question: "Can social media be built into an activation?",
      answer:
        "Yes. Photo-friendly installations, influencer invitations, live social coverage and hashtag prompts can be designed in from the start.",
    },
    {
      question: "Which industries can you plan brand promotions for?",
      answer:
        "Consumer goods, automotive, pharma, fashion, technology and financial services, among others — each activation is shaped to the brand's audience and compliance rules.",
    },
  ],
  "fashion-shows": [
    {
      question: "What does fashion show production include?",
      answer:
        "Runway build, casting and model coordination, backstage management, lighting and music direction, press moments and front-row hosting.",
    },
    {
      question: "What does a fashion show cost in India?",
      answer:
        "Fashion show production starts from ₹9 Lakhs plus GST and scales with the runway build, cast size and guest count.",
    },
    {
      question: "Can you produce a complete runway show?",
      answer:
        "Yes. Runway shows with a seated front row, a media pit and a live stream, planned cue by cue with the designer.",
    },
    {
      question: "Do you manage models and designers backstage?",
      answer:
        "Yes. Fitting schedules, hair and makeup stations, quick-change teams and a designer liaison through rehearsal and show.",
    },
    {
      question: "Which venues suit a fashion show in Pune?",
      answer:
        "Heritage properties, hotel ballrooms and custom-built runway structures — chosen for the collection's look and the guest count.",
    },
  ],
  "event-production": [
    {
      question: "Which technical production services do you provide?",
      answer:
        "Stage design, lighting design, sound, LED walls, special effects, rigging and power distribution for weddings, concerts and corporate events.",
    },
    {
      question: "What does event production cost?",
      answer:
        "Technical production starts from ₹5 Lakhs plus GST and scales with venue size, effects and crew.",
    },
    {
      question: "Can you produce outdoor events?",
      answer:
        "Yes. Weather-rated staging, generator power, tenting specifications and a backup plan for outdoor weddings, concerts and corporate events.",
    },
    {
      question: "Can special effects be added safely?",
      answer:
        "Cold pyro, confetti cannons, laser shows, projection mapping and drone displays where permitted — each cleared with the venue and the required safety approvals.",
    },
    {
      question: "Can we book production without full planning?",
      answer:
        "Yes. Production can be booked on its own if you already have a planner and need technical direction and an on-ground crew.",
    },
  ],
};

const GENERIC_SERVICE_FAQS: ServiceFaq[] = [
  {
    question: "How do I book this service?",
    answer:
      "Ask for a free proposal at https://www.nexyyra.com/book-event or call +91 7020640157. Your itemised proposal follows within 48 hours of the consultation.",
  },
  {
    question: "Where is this service available?",
    answer:
      "Pune, Mumbai, Delhi, Bangalore, Hyderabad, Jaipur, Indore, Nashik, Nagpur, Ahmedabad, Surat, Goa and Udaipur, other cities across India, and international destinations on request — coordinated from our Delivery & Coordination Office in Pune.",
  },
  {
    question: "What does every engagement include?",
    answer:
      "One dedicated event director, vendor selection and contracts, timeline management, design direction and on-ground management on the day.",
  },
  {
    question: "How do payments work?",
    answer:
      "A 30% advance secures your date. The balance is invoiced in milestones tied to vendor commitments, payable by Razorpay, bank transfer or UPI.",
  },
  {
    question: "Is the first consultation free?",
    answer:
      "Yes. Every service begins with a free, no-obligation consultation — in person, on video or at your venue.",
  },
];

export function getServiceFaqs(slug: string): ServiceFaq[] {
  return SERVICE_FAQS[slug]?.length ? SERVICE_FAQS[slug] : GENERIC_SERVICE_FAQS;
}
