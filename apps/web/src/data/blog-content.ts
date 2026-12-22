export type BlogArticleContent = {
  paragraphs: string[];
  relatedSlugs: string[];
};

/** Every post is published as the house; no individual bylines until a staff member is confirmed. */
export const BLOG_AUTHOR = "Nexyyra Events";

/**
 * Article bodies keyed by blog post slug (metadata lives in `blogPosts`, src/data/cms.ts).
 * The copy describes how events are planned — never track record, clients or
 * numbers about Nexyyra itself. The first sentence of each of the first four
 * paragraphs doubles as a key takeaway, so it is written to stand alone.
 */
export const BLOG_ARTICLE_CONTENT: Record<string, BlogArticleContent> = {
  "destination-wedding-trends-2026": {
    relatedSlugs: ["udaipur-palace-wedding-guide", "goa-beach-wedding-guide", "wedding-budget-allocation-guide"],
    paragraphs: [
      "Couples planning a wedding away from home are making different choices in 2026. The shift is less about spectacle and more about how guests spend their days together.",
      "Smaller guest lists are travelling further. Bhutan, AlUla and the quieter stretches of the Konkan coast give intimate weddings real privacy, away from the busiest weeks in Udaipur and Goa.",
      "Conscious choices have become part of the brief. Eco-certified properties, florals grown nearby and offset travel now sit comfortably beside a generous, celebratory feel.",
      "A full weekend is replacing the single reception. A welcome dinner, a local outing, an adventure morning and a farewell brunch give guests one connected journey rather than one long night.",
      "Technology stays in the background. Venue walk-throughs before anyone books a flight, a live stream for relatives who cannot travel and seating worked out weeks ahead keep the focus on people.",
      "If you are starting to plan, the Udaipur palace and Goa beach guides go deeper on each setting, and the wedding budget guide helps you divide the spend before you commit.",
    ],
  },
  "corporate-event-roi": {
    relatedSlugs: ["corporate-gala-planning-checklist", "annual-day-corporate-planning", "hidden-event-expenses-corporate"],
    paragraphs: [
      "A corporate event is a business decision, so it deserves a business measure. Knowing what success looks like keeps the spend tied to outcomes rather than to applause.",
      "Agree the measures before you look at venues. Leads, brand recall, employee sentiment or partner conversations each call for a different format, and without them the report becomes a collection of anecdotes.",
      "People remember what they took part in. Hands-on demos, hosted networking and brand spaces guests can walk through tend to outlast a run of slide presentations.",
      "Decide at the brief how results will be captured. Surveys, social reach and pipeline movement are easiest to read when the questions and tracking are set up before the doors open.",
      "Unplanned costs quietly reduce the return. The guide to costs that rarely make the first estimate covers overtime, production changes and late catering additions.",
      "For gala evenings in particular, the five-phase gala checklist and the annual day guide show how these measures fit into the wider plan.",
    ],
  },
  "sustainable-events-guide": {
    relatedSlugs: ["immersive-event-technology-2026", "destination-wedding-trends-2026", "pune-luxury-venues-guide"],
    paragraphs: [
      "A celebration can be generous and still tread lightly. Most lower-waste choices are invisible to guests, and none of them means giving up visual impact.",
      "The venue is the biggest single decision. Look for LEED-certified buildings, outdoor sites on renewable power, or heritage properties that already run their own sustainability programmes.",
      "Waste is easiest to cut before it exists. Digital invitations, décor designed for reuse, compostable serviceware and a plan to donate leftover flowers and food all help, and each can be written into a proposal on request.",
      "Look close to home for food, flowers and craft. Regional menus, native blooms and local artisans lower the footprint, support makers in Maharashtra and give the event a real sense of place.",
      "Let guests know what you changed and why. Corporate hosts show intent; families often find relatives borrowing the ideas for their own celebrations.",
      "Technology can help too. The event technology guide looks at how LED lighting and digital programmes replace a surprising amount of printed and powered material.",
    ],
  },
  "wedding-planner-pune-guide": {
    relatedSlugs: ["vendor-coordination-wedding-tips", "mandap-decor-trends-luxury-weddings", "pune-luxury-venues-guide"],
    paragraphs: [
      "Few choices shape a wedding year as much as the planner you hire. A good one turns months of decisions into something to look forward to; a poor fit turns them into expensive surprises.",
      "Notice who does the talking in the first meeting. A planner worth hiring asks about your families, traditions and priorities before showing a single mood board, and can connect you with couples whose weddings were a similar size.",
      "Ask about the vendors behind the planner. A conversation with a florist, caterer or photographer they have worked with recently tells you more than a page of online comments.",
      "Some warning signs are easy to spot. Vague pricing, reluctance to share a contract early, and several weddings booked on one weekend with no named backup team are all reasons to pause.",
      "Good service is specific. Look for invoices tied to milestones, one event director who stays with you throughout, a written fallback plan, and vendor payments settled for you once the celebration is over.",
      "Once you have chosen, the guides to vendor coordination and to mandap design help you work well together from the engagement to the farewell.",
    ],
  },
  "corporate-gala-planning-checklist": {
    relatedSlugs: ["corporate-event-roi", "corporate-gala-etiquette-guide", "hidden-event-expenses-corporate"],
    paragraphs: [
      "A black-tie evening runs on a dozen parallel workstreams. Grouping them into five phases makes it clear what has to be decided, and by when.",
      "Week one is the brief. Agree the purpose, who is invited, the dress code, the top budget figure and how success will be judged, and get leadership sign-off before anyone visits a venue.",
      "Weeks two to four cover the venue and suppliers. Shortlist three venues that suit the numbers and the brand, then lock in tastings, the AV specification and the entertainment shortlist in writing.",
      "Weeks four to eight are for creative work. Sign off the stage design, lighting plan, branded materials and photo and film coverage, and rehearse leadership remarks and the awards sequence.",
      "Weeks six to ten focus on guests. Send save-the-dates, track replies, plan valet and registration, finalise seating and brief the hospitality team on VIP arrivals.",
      "Event week brings it all together. Hold a full dress rehearsal, run the evening to the cue sheet, capture the agreed measures and share a short report afterwards; the gala etiquette guide covers hosting senior guests.",
    ],
  },
  "exhibition-booth-design-tips": {
    relatedSlugs: ["corporate-event-roi", "immersive-event-technology-2026", "annual-day-corporate-planning"],
    paragraphs: [
      "On a busy show floor, a stand has a few seconds to earn a visit. Most of what decides that is settled long before the build begins.",
      "Say one thing and say it clearly. A single headline readable from ten metres, one strong image and one obvious next step outperform a wall of competing graphics.",
      "Build upwards. Hanging elements, towers and overhead branding are seen from across the hall and add presence without paying for extra floor space.",
      "Give people a reason to step in. A product demo, a short VR experience or a game that records contact details starts a real conversation; a rack of brochures rarely does.",
      "Light the stand as carefully as you design it. Pin spots on products, a warm wash over the meeting area and accents in brand colours make the space look finished and photograph well.",
      "Be realistic about AV and staffing. The guide to costs that rarely make the first estimate lists the exhibition overruns that appear before the show even opens.",
    ],
  },
  "luxury-birthday-celebration-ideas": {
    relatedSlugs: ["pune-luxury-venues-guide", "immersive-event-technology-2026", "wedding-budget-allocation-guide"],
    paragraphs: [
      "A milestone birthday deserves as much thought as a wedding or a gala. Every brief starts with one question: what should guests still remember five years from now?",
      "A dinner for thirty to fifty suits people who prefer conversation to spectacle. A boutique hotel, a carefully chosen menu, acoustic music and personal place settings create warmth without the pressure of scale.",
      "A themed night suits a hundred to two hundred guests, as long as the theme runs all the way through. Gatsby glamour, retro Bollywood or a tropical evening should begin with the invitation and end with the favours.",
      "A surprise depends on careful logistics. A believable decoy plan, staggered guest arrivals and a rehearsed reveal keep the reaction of the guest of honour completely genuine.",
      "One production moment can become a family story. Recorded messages from loved ones, a drone light show or a private performance mark an 18th, 25th or 50th in a way guests talk about for years.",
      "Settle the venue early, because it shapes both budget and mood. The Pune venue guide and the wedding budget framework are useful starting points, even for a birthday.",
    ],
  },
  "concert-production-pune": {
    relatedSlugs: ["immersive-event-technology-2026", "hidden-event-expenses-corporate", "annual-day-corporate-planning"],
    paragraphs: [
      "A large concert in Pune depends on artist teams, production crews, security and civic approvals all working to one plan. That holds whether the stage is in an open-air amphitheatre or a stadium.",
      "Artist logistics start months out. Riders, backline, green rooms and travel windows are each given a single owner, so nothing falls between two teams.",
      "The stage has to look extraordinary and stand up safely. Load calculations, wind and rain contingencies and audience sightlines are modelled in CAD before any truss arrives on site.",
      "Crowd safety is planned with the authorities, not around them. Capacity approvals, medical cover and clear exit routes follow Pune Municipal Corporation requirements from the first draft.",
      "The audience extends past the gates. Ticketing, live streaming and social coverage should be coordinated with on-ground operations rather than added at the end.",
      "Live-event budgets move fast. The guide to costs that rarely make the first estimate covers the AV, overtime and contingency lines that matter most for a concert.",
    ],
  },
  "mandap-decor-trends-luxury-weddings": {
    relatedSlugs: ["wedding-planner-pune-guide", "sangeet-night-planning-guide", "vendor-coordination-wedding-tips"],
    paragraphs: [
      "The mandap holds the most important minutes of the wedding, and its design is becoming quieter and more deliberate. Each element is there because it means something.",
      "Flowers are being used as structure. Asymmetric arrangements, suspended gardens and single-colour palettes such as ivory on ivory or soft blush are taking over from dense marigold canopies.",
      "Materials are chosen for what happens after the ceremony. Bamboo frames, organic cotton drapes and potted plants that guests carry home keep the mandap grand without the waste.",
      "Evening ceremonies are designed around light. Warm pin spots, clusters of candles and soft uplighting draw everyone in and give photographers something beautiful to work with.",
      "Family heritage is finding its way into the backdrop. A Paithani border, Warli figures or a family crest gives a modern structure roots in your own story.",
      "Carry one design language from the mandap to the sangeet stage and the reception. The sangeet planning guide and the vendor coordination guide help keep every function in step.",
    ],
  },
  "wedding-budget-allocation-guide": {
    relatedSlugs: ["hidden-event-expenses-corporate", "wedding-planner-pune-guide", "destination-wedding-trends-2026"],
    paragraphs: [
      "The calmest wedding budgets are divided before anything is booked. Setting percentages first stops early, emotional decisions from squeezing everything that follows.",
      "Venue and catering are usually the largest share, often 40–45% of the total for a wedding in Pune. For a destination wedding, once guest rooms are included, expect something closer to 50–55%.",
      "The rest can follow a simple starting split. Flowers and décor 15–20%, photography and film 10–12%, entertainment including the sangeet 8–12%, and planning and coordination 8–10%.",
      "Keep 10% aside for the unexpected. Monsoon cover, extra guests and late upgrades appear in almost every plan, and without a reserve something you care about usually gets cut.",
      "Tie payments to what has been delivered rather than to the calendar. With Nexyyra, a 30% advance secures the date and the balance is paid in milestones matched to the work.",
      "Corporate hosts can use the same discipline. The guide to costs that rarely make the first estimate shows how these principles apply to galas and conferences.",
    ],
  },
  "udaipur-palace-wedding-guide": {
    relatedSlugs: ["destination-wedding-trends-2026", "goa-beach-wedding-guide", "wedding-budget-allocation-guide"],
    paragraphs: [
      "Udaipur is one of India's favourite cities for a palace wedding. Lake views, heritage courtyards and hotels used to multi-day celebrations make it a natural choice.",
      "Timing shapes everything. From October to March the best-known palace hotels can need 12–18 months' notice, while April and September usually bring better availability and gentler rates.",
      "Most Udaipur weddings move between several venues. A haveli for the mehendi, a ghat for the ceremony and a lakeside lawn for the reception need an on-ground control desk so every transfer runs to time.",
      "Guests need a plan as much as the couple does. Airport transfers, room blocks at different price points and things to do between functions make a long weekend feel easy.",
      "Heritage properties come with rules. Limits on open flames, sound and temporary structures should be written into the contract when you book, not discovered when the décor team arrives.",
      "If your vision is barefoot rather than regal, read the Goa beach wedding guide alongside this one; both settings reward careful planning in very different ways.",
    ],
  },
  "pune-luxury-venues-guide": {
    relatedSlugs: ["wedding-planner-pune-guide", "venue-site-visit-checklist", "wedding-budget-allocation-guide"],
    paragraphs: [
      "Pune and its surroundings offer very different kinds of venue. City five-star hotels, lakeside resorts near Mulshi and hill properties further out each suit a different celebration.",
      "Hotel ballrooms suit weddings and galas of roughly 300–800 guests. AV infrastructure and in-house catering are already in place, which keeps production simpler.",
      "Garden and farmhouse estates give 150–400 guests room to breathe. Around Mulshi, Tamhini and Sinhagad, plan for the monsoon and make sure tent specifications are guaranteed in the contract.",
      "Boutique hotels and heritage homes suit gatherings of 50–120 people. They work best for hosts who value character more than capacity.",
      "On a site visit, look past the photographs. Parking, vendor access, sound restrictions and backup power matter more on the day than the view, and the site visit checklist lists every point.",
      "The venue tends to set the size of the whole budget. Check the wedding budget framework before you commit to a property that would take more than its share.",
    ],
  },
  "sangeet-night-planning-guide": {
    relatedSlugs: ["mandap-decor-trends-luxury-weddings", "vendor-coordination-wedding-tips", "wedding-budget-allocation-guide"],
    paragraphs: [
      "The sangeet is often the night families remember most. How it is produced, with all its performances, dancing and laughter, sets the mood for the rest of the wedding.",
      "Start choreography eight to twelve weeks out. A rehearsal calendar, agreed tracks and early costume decisions let performers enjoy the night instead of worrying about it.",
      "Build the stage for energy rather than ceremony. Moving light, LED backdrops and a dance floor right up against the stage keep the room lively, so give it a clear share of the décor budget.",
      "The running order matters. Elders usually perform first and the couple close the night, and a written order of acts gives the host smooth links with no awkward pauses.",
      "Ask your photographers and film team to cover rehearsals and backstage too. Those unguarded moments are often the most honest pictures of the whole wedding.",
      "Coordinate everyone through one channel. The vendor coordination guide shows how to keep the choreographer, sound engineer and décor team working to the same plan.",
    ],
  },
  "hidden-event-expenses-corporate": {
    relatedSlugs: ["corporate-event-roi", "wedding-budget-allocation-guide", "corporate-gala-planning-checklist"],
    paragraphs: [
      "Most event overruns are predictable, yet they still catch hosts out. Being open about them at proposal stage protects the relationship when the final bill arrives.",
      "Running past the contracted hours is expensive at large venues. Build buffers into the running order and have overtime rates confirmed in writing before the day.",
      "Production changes add up quickly. An extra microphone, a last-minute video and a lighting upgrade can stretch the technical budget, so every change should need written approval.",
      "Guest numbers that rise in the final 72 hours hit catering, seating and favours hardest. A minimum guarantee with tiered pricing protects host and supplier alike.",
      "Travel, rooms and daily allowances for outstation crews are often missing from first quotes. Every itemised Nexyyra proposal lists them line by line.",
      "Weddings deserve the same care. The wedding budget framework explains why a contingency reserve exists for exactly these lines.",
    ],
  },
  "annual-day-corporate-planning": {
    relatedSlugs: ["corporate-gala-planning-checklist", "corporate-event-roi", "corporate-gala-etiquette-guide"],
    paragraphs: [
      "An annual day celebrates the year just finished and sets the tone for the next. It works best when planned as an experience of the brand, not a dinner with speeches.",
      "Balance the programme. Keep the leadership address to 12–15 minutes, rehearse the award cues, choose entertainment that suits the company's values and leave time simply to talk.",
      "Put your own people on stage. Internal talent, short films from each department and live polls turn employees from an audience into participants.",
      "For 500–2,000 employees, access decides the venue. Easy reach from the Pune–Mumbai expressway, plenty of parking and room for parallel activities matter more than a grand foyer.",
      "Bring remote offices in. A live stream with regional watch parties lets distributed teams take part rather than simply watch.",
      "Surveys afterwards and social sharing on the day feed the return-on-investment picture, and the guide to measuring corporate event return sets out how.",
    ],
  },
  "goa-beach-wedding-guide": {
    relatedSlugs: ["udaipur-palace-wedding-guide", "destination-wedding-trends-2026", "venue-site-visit-checklist"],
    paragraphs: [
      "Goa remains one of the easiest places in India to marry by the sea. Direct flights, resorts used to international guests and an unhurried atmosphere relax everyone.",
      "Choose your coast first. North Goa, around Candolim and Sinquerim, has the infrastructure for larger weddings, while South Goa, around Palolem and Agonda, suits celebrations of under 80 guests.",
      "Permissions take time. Beach ceremonies need approval from local authorities several weeks ahead, and sound limits and the sunset window should be treated as fixed points in the plan.",
      "Give travelling families more than a ceremony. A sundowner cruise, a spice plantation visit and a morning at the market turn a wedding into a holiday they remember.",
      "Plan for the weather from day one. An indoor or tented alternative of the same capacity should be confirmed before the invitations go to print.",
      "If a barefoot celebration does not feel like your family, compare the Udaipur palace wedding guide for a more formal setting.",
    ],
  },
  "venue-site-visit-checklist": {
    relatedSlugs: ["pune-luxury-venues-guide", "wedding-planner-pune-guide", "goa-beach-wedding-guide"],
    paragraphs: [
      "Photographs never show a narrow service lift, a corner where sound disappears or a car park that fills by eight. A structured site visit finds these before the setup crew does.",
      "Start with access. Check where vendors enter, how much the lifts can carry, when the loading bay is open and how far the kitchen is from the main room.",
      "Then look at infrastructure. Count power points and their load, ask to see the generator start, check the air conditioning at the hour your event will run and test the mobile signal.",
      "Ask about every restriction. Sound limits, curfews, open-flame rules and the rain-backup space should be confirmed with measurements, not reassurances.",
      "See the kitchen for yourself. Hygiene, tasting dates, whether outside caterers are allowed and how many service staff will cover your guest count all shape the evening.",
      "Write it all down. Photos, measurements and written confirmations make it easy to compare venues side by side, using the Pune venue guide as a framework.",
    ],
  },
  "immersive-event-technology-2026": {
    relatedSlugs: ["sustainable-events-guide", "concert-production-pune", "exhibition-booth-design-tips"],
    paragraphs: [
      "The best event technology in 2026 is felt more than seen. Used well, it deepens the emotion of a moment and carries it to people who could not be in the room.",
      "Projection mapping turns architecture into a canvas. A palace facade, a conference stage or an exhibition stand can tell a story when the content is designed around its shape.",
      "Personalisation works when it is quiet. Software-assisted seating, live translation and lighting that shifts with the programme should never ask guests to notice them.",
      "Streaming has grown up. Several camera angles, quick social clips and virtual networking spaces serve a remote audience without draining energy from the room.",
      "Lower-impact choices are now the sensible default. LED lighting, digital programmes and online registration reduce waste and give hosts cleaner data.",
      "For the largest productions, the concert planning guide covers the technical detail that weddings and corporate events increasingly borrow.",
    ],
  },
  "vendor-coordination-wedding-tips": {
    relatedSlugs: ["wedding-planner-pune-guide", "mandap-decor-trends-luxury-weddings", "sangeet-night-planning-guide"],
    paragraphs: [
      "Weddings rarely go wrong because of design; they go wrong when vendors work from different schedules. Coordination is what turns a beautiful plan into a calm day.",
      "Keep one point of contact. When your event director handles every vendor conversation, the decorator never books setup in the middle of the photographer's best light.",
      "Share one master timeline. Send it 72 hours before each function with load-in, sound-check and clear-down times, and keep a single current version so old schedules stop circulating.",
      "Agree how disagreements will be settled before the wedding week. Decisions are easier when everyone is rested, and your planner can protect your vision while keeping vendor relationships intact.",
      "Check quality early. Décor mock-ups, menu tastings and lighting rehearsals catch problems while a fix costs hours, not lakhs.",
      "For the creative side, the mandap design and sangeet planning guides pair well with this practical checklist.",
    ],
  },
  "corporate-gala-etiquette-guide": {
    relatedSlugs: ["corporate-gala-planning-checklist", "annual-day-corporate-planning", "corporate-event-roi"],
    paragraphs: [
      "A corporate gala says a great deal about the organisation hosting it. Good etiquette shows at every moment, from the first greeting to the last car leaving.",
      "Arrival sets the tone. Well-made name badges, short queues and a warm welcome at valet and registration should feel like an evening out, not a conference desk.",
      "Seating sends signals. Place leadership where they can be seen without being cut off, and mix tables wherever conversation between teams would help the night.",
      "Treat award presentations as a performance. Rehearse the timings, test the teleprompter and approve remarks in advance, so the only surprises are the ones you planned.",
      "Choose entertainment for the room in front of you. A financial-services evening and a start-up celebration call for different tones, and the choice should suit both the brand and the guests.",
      "For the logistics behind the etiquette, the five-phase gala checklist and the annual day guide cover the planning from first brief to final cue.",
    ],
  },
};

export function getBlogArticleContent(slug: string): BlogArticleContent | undefined {
  return BLOG_ARTICLE_CONTENT[slug];
}

/** Word count of the article body as the post page renders it. */
export function blogWordCount(content: BlogArticleContent): number {
  return content.paragraphs.join(" ").split(/\s+/).filter(Boolean).length;
}

/** Reading speed used for `readTime`. */
export const BLOG_WORDS_PER_MINUTE = 200;

/** "2 min" — computed from the real body word count at 200 words a minute (minimum 1 min). */
export function blogReadTime(slug: string): string {
  const content = BLOG_ARTICLE_CONTENT[slug];
  const words = content ? blogWordCount(content) : 0;
  return `${Math.max(1, Math.ceil(words / BLOG_WORDS_PER_MINUTE))} min`;
}

/** Key takeaways — the opening sentence of each of the first four paragraphs. */
export function getBlogKeyTakeaways(slug: string, excerpt: string): string[] {
  const content = BLOG_ARTICLE_CONTENT[slug];
  if (!content?.paragraphs?.length) return [excerpt];

  return content.paragraphs.slice(0, 4).map((p) => {
    const sentence = p.match(/^[^.!?]+[.!?]/)?.[0]?.trim();
    if (sentence && sentence.length <= 160) return sentence;
    return p.length > 140 ? `${p.slice(0, 137)}…` : p;
  });
}
