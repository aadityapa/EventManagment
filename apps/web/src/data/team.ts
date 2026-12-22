/**
 * Nexyyra leadership team — single source of truth.
 * Consumed by the About page team section and Person schema markup.
 *
 * Founded by Yash Bajaj, joined by co-founders Aaditya Padiya and Amey Korde.
 * Names and designations must match the MCA filing before launch. LinkedIn
 * links are omitted: the only URL on file pointed at a company page that does
 * not exist. Add a member's own profile URL only once it is confirmed.
 */

export interface TeamMember {
  slug: string;
  name: string;
  /** Public designation shown on the card and in schema. */
  role: string;
  /** Founders and co-founders render in the featured top row. */
  founder?: boolean;
  /** Card badge for the featured row — "Founder" or "Co-founder". */
  badge?: string;
  /** Short leadership statement — shown on founder cards only. */
  leadership?: string;
  bio: string;
  responsibilities: string[];
  /** Monogram fallback when no photo is provided. */
  initials: string;
  /** Optional profile photo (1:1). Falls back to gold monogram. */
  image?: string;
  /** Personal profile only — never the company page. */
  linkedin?: string;
  email?: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    slug: "yash-bajaj",
    name: "Yash Bajaj",
    role: "Founder & Managing Director",
    founder: true,
    badge: "Founder",
    leadership: "Sets the direction and answers for how every event is planned and delivered.",
    bio: "Yash Bajaj founded Nexyyra Events and leads it day to day — setting its direction, overseeing the delivery of every event and staying close to each client.",
    responsibilities: ["Company Direction", "Event Delivery", "Client Care", "Team Leadership"],
    initials: "YB",
    email: "Info.Events@nexyyra.com",
  },
  {
    slug: "aaditya-padiya",
    name: "Aaditya Padiya",
    role: "Co-founder & Chief Technology Officer",
    founder: true,
    badge: "Co-founder",
    leadership: "Builds the systems behind every enquiry, proposal and event-day schedule.",
    bio: "Aaditya Padiya co-founded Nexyyra Events and looks after its technology — the website, booking and payment systems, and the tools planners use to run each event.",
    responsibilities: ["Technology Direction", "Website & Booking", "Workflow Tools", "Online Payments", "Systems Support"],
    initials: "AP",
    email: "Info.Events@nexyyra.com",
  },
  {
    slug: "amey-korde",
    name: "Amey Korde",
    role: "Co-founder & Chief Marketing Officer",
    founder: true,
    badge: "Co-founder",
    leadership: "Shapes how Nexyyra speaks, and leads the first conversation with clients.",
    bio: "Amey Korde co-founded Nexyyra Events and leads its brand and marketing, along with new business and the first conversations with every client.",
    responsibilities: ["Marketing", "Brand Identity", "New Business", "Client Enquiries", "Social & Digital"],
    initials: "AK",
    email: "Info.Events@nexyyra.com",
  },
  {
    slug: "shilpa-sharma",
    name: "Shilpa Sharma",
    role: "Finance & Accounts Manager",
    bio: "Shilpa Sharma runs finance and accounts — budgets, vendor settlements, invoicing and compliance — so every proposal and payment is in order.",
    responsibilities: ["Finance", "Budgets", "Vendor Settlements", "Invoicing & Accounts", "Tax & Compliance"],
    initials: "SS",
    email: "Info.Events@nexyyra.com",
  },
  {
    slug: "radhika-bajaj",
    name: "Radhika Bajaj",
    role: "Data & Administration Manager",
    bio: "Radhika Bajaj keeps the office running — records, contracts and documents, and the scheduling that keeps each event's paperwork on track.",
    responsibilities: ["Records & Data", "Contracts & Documents", "Event Scheduling", "Office Administration"],
    initials: "RB",
    email: "Info.Events@nexyyra.com",
  },
  {
    slug: "bharti-jadhav",
    name: "Bharti Jadhav",
    role: "Head — Decoration Department",
    bio: "Bharti Jadhav leads the décor team, turning each event's theme into florals, styling and finished spaces, ready before the first guest arrives.",
    responsibilities: ["Décor Design", "Themes & Palettes", "Florals", "Space Styling", "On-site Set-up"],
    initials: "BJ",
    email: "Info.Events@nexyyra.com",
  },
];
