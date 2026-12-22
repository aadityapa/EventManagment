import { BRAND_REPLY_HOURS } from "./reply-hours";

export type GlitzFaq = {
  question: string;
  answer: string;
  category: string;
};

/** The /faqs groups, in page order. */
export const FAQ_CATEGORIES = ["Getting started", "Collections", "Payments", "Our services", "Trust & privacy", "Planning ahead"] as const;
export type FaqCategory = (typeof FAQ_CATEGORIES)[number];

/* Honesty pass: answers state policies the business controls and the
   published price story only — no track record, no partner networks, no
   client dashboard or SMS, no promises beyond the reply-hours constant. */
export const GLITZ_FAQS: GlitzFaq[] = [
  {
    question: "Is the first consultation really free?",
    answer:
      "Yes. Every event begins with a free, no-obligation consultation — in person, on video or at your venue. We talk through your vision, guest count, budget band and dates before you commit to anything, and your itemised proposal follows within 48 hours of that conversation.",
    category: "Getting started",
  },
  {
    question: "How soon will a planner get back to me?",
    answer:
      `The same day. ${BRAND_REPLY_HOURS} We reply by phone, WhatsApp or email — whichever you prefer.`,
    category: "Getting started",
  },
  {
    question: "What happens after the consultation?",
    answer:
      "You receive an itemised proposal and an agreement. A 30% advance secures your date, paid through Razorpay, bank transfer or UPI. You get written confirmation, and your event director shares timelines, vendor updates and documents with you throughout the planning.",
    category: "Getting started",
  },
  {
    question: "Where do the collections start?",
    answer:
      "The Boutique Experience starts from ₹10 Lakhs for 50–150 guests, the Signature Gala from ₹35 Lakhs for 150–500 guests, and the Grand Masterpiece from ₹1 Crore+ for 500 guests or more. Single services start from ₹2 Lakhs. Prices exclude 18% GST, and your proposal prices every line for your brief.",
    category: "Collections",
  },
  {
    question: "Can a collection be shaped around my event?",
    answer:
      "Yes. The Boutique Experience, Signature Gala and Grand Masterpiece are starting points, not fixed templates. Scope, vendors and creative direction follow your brief — a palace wedding, a black-tie corporate evening or an intimate anniversary dinner.",
    category: "Collections",
  },
  {
    question: "What if I need to cancel or move the date?",
    answer:
      "Our Refund Policy sets a fixed schedule. Cancel more than 90 days before the event and 80% of the advance is refundable; 61–90 days before, 50%; 30–60 days before, 25%; under 30 days, the advance is not refunded and vendor costs may apply. One complimentary date change is allowed if requested at least 45 days before the event, subject to venue and vendor availability. The full schedule is in your agreement before you sign.",
    category: "Collections",
  },
  {
    question: "Which payment methods can I use?",
    answer:
      "Razorpay (cards, net banking, UPI and wallets), direct bank transfer and UPI. A 30% advance secures your date; the balance is invoiced in milestones that follow your planning timeline.",
    category: "Payments",
  },
  {
    question: "Will there be any hidden fees?",
    answer:
      "No. Venue, décor, production, hospitality and our fee each sit on their own line in your proposal before you sign, with no vendor mark-up tucked into the quote. Published prices exclude 18% GST, which applies as set out in our Terms.",
    category: "Payments",
  },
  {
    question: "Do you plan destination weddings in India and abroad?",
    answer:
      "Yes. We plan destination weddings across India — Udaipur, Jaipur and Goa among them — and international destinations on request. Venue shortlisting, guest travel and stays, local vendor coordination and on-ground management sit with one team, led by your event director.",
    category: "Our services",
  },
  {
    question: "Who manages the vendors?",
    answer:
      "Your event director is your single point of contact. We shortlist florists, caterers, photographers, AV and décor teams for your brief, manage contracts and timelines, check quality and run the day, so you never chase a vendor. Each vendor cost appears as its own line in your proposal.",
    category: "Our services",
  },
  {
    question: "Are design and production handled in-house?",
    answer:
      "Yes. Décor, staging, lighting and production are designed and run by the same team that plans your event, so nothing is lost in a hand-off between planner, designer and crew.",
    category: "Our services",
  },
  {
    question: "Can I book just one part of the event, like production?",
    answer:
      "Yes. Any of our twelve services can be booked on its own — Event Production, Exhibitions or Fashion Shows, for example. Single services start from ₹2 Lakhs, and your proposal quotes exactly the scope you need.",
    category: "Our services",
  },
  {
    question: "How do you protect my personal and payment details?",
    answer:
      "Online payments are processed by Razorpay; card details are never stored on our servers. Documents, guest lists and contracts are shared only with your planning team and the vendors who need them, under confidentiality terms.",
    category: "Trust & privacy",
  },
  {
    question: "Which company is behind Nexyyra Events?",
    answer:
      "Nexyyra Events is the trade name of Nexyyra Events and Promotions Private Limited (CIN U70200ME2026PTC476014), incorporated in 2026, with its registered office in Telhara, Maharashtra and a Delivery & Coordination Office in Pune.",
    category: "Trust & privacy",
  },
  {
    question: "When should I start planning?",
    answer:
      "For weddings and destination celebrations, 9–12 months gives the widest choice of venues and dates. Corporate evenings and product launches usually need 3–6 months. Shorter timelines can work depending on availability — ask, and we will tell you plainly what is achievable.",
    category: "Planning ahead",
  },
  {
    question: "Which languages can we plan in?",
    answer:
      "English, Hindi and Marathi. We can also write menus, invitations and guest messages in whichever of these your family and guests are most at home with.",
    category: "Planning ahead",
  },
];

export function faqsInCategory(category: FaqCategory): GlitzFaq[] {
  return GLITZ_FAQS.filter((f) => f.category === category);
}

/** Eight for the home page — the questions a first-time visitor asks before reaching out. */
export const HOME_FAQ_ITEMS: GlitzFaq[] = [
  GLITZ_FAQS[0], // free consultation
  GLITZ_FAQS[1], // reply time
  GLITZ_FAQS[2], // what happens next
  GLITZ_FAQS[3], // starting prices
  GLITZ_FAQS[6], // payment methods
  GLITZ_FAQS[7], // hidden fees
  GLITZ_FAQS[8], // destination weddings
  GLITZ_FAQS[14], // lead time
];
