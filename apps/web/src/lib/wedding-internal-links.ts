/** Contextual internal links — wedding keyword cannibalization fix */

import { BRAND_REPLY_HOURS_SHORT } from "@/brand/data/reply-hours";

export type ContextualLink = {
  href: string;
  label: string;
  description: string;
};

const SERVICE_LINKS: Record<string, ContextualLink[]> = {
  "wedding-planning": [
    {
      href: "/wedding-planner-pune",
      label: "Wedding Planning in Pune",
      description: "Venue shortlisting, supplier contracts and on-the-day management of every function, led by one event director.",
    },
    {
      href: "/destination-wedding-planner-pune",
      label: "Destination Weddings from Pune",
      description: "Udaipur, Goa and other destination weddings, planned from our Pune coordination office; international destinations on request.",
    },
  ],
  "destination-weddings": [
    {
      href: "/destination-wedding-planner-pune",
      label: "Destination Weddings, Planned from Pune",
      description: "Guest flights, room blocks, multi-day itineraries and a hospitality desk at the venue, handled by one team.",
    },
  ],
};

const LOCAL_PAGE_LINKS: Record<string, ContextualLink[]> = {
  "wedding-planner-pune": [
    {
      href: "/services/wedding-planning",
      label: "Our Wedding Planning",
      description: "What full-service planning covers, function by function, from the haldi to the reception.",
    },
    {
      href: "/blog/wedding-planner-pune-guide",
      label: "What to Ask a Wedding Planner in Pune",
      description: "The questions worth asking, the warning signs, and what full-service planning should include.",
    },
    {
      href: "/blog/pune-luxury-venues-guide",
      label: "A Guide to Pune Wedding Venues",
      description: "Hotel ballrooms, lawns and farm estates, matched to your guest count and season.",
    },
    {
      href: "/contact",
      label: "Speak to a Planner",
      description: `Book a free consultation. ${BRAND_REPLY_HOURS_SHORT}.`,
    },
  ],
  "destination-wedding-planner-pune": [
    {
      href: "/services/destination-weddings",
      label: "Our Destination Wedding Service",
      description: "Venue shortlisting, guest travel and stays, permissions and every function on site.",
    },
    {
      href: "/blog/udaipur-palace-wedding-guide",
      label: "Planning a Palace Wedding in Udaipur",
      description: "Lake venues, boat transfers, heritage rules and guest stays across several hotels.",
    },
    {
      href: "/blog/goa-beach-wedding-guide",
      label: "Planning a Beach Wedding in Goa",
      description: "The coastal season, beach permissions, sound rules and a covered fallback.",
    },
  ],
};

const BLOG_PAGE_LINKS: Record<string, ContextualLink[]> = {
  "wedding-planner-pune-guide": [
    {
      href: "/wedding-planner-pune",
      label: "Wedding Planning in Pune with Nexyyra",
      description: "One event director for every function, and an itemised proposal within 48 hours of a free consultation.",
    },
  ],
  "destination-wedding-trends-2026": [
    {
      href: "/services/destination-weddings",
      label: "Destination Wedding Planning",
      description: "Udaipur, Jaipur, Goa and other Indian destinations, with international destinations on request.",
    },
    {
      href: "/destination-wedding-planner-pune",
      label: "Destination Weddings, Planned from Pune",
      description: "One event director coordinating venue, travel and every function from our Pune office.",
    },
  ],
  "udaipur-palace-wedding-guide": [
    {
      href: "/destination-wedding-planner-pune",
      label: "Destination Weddings, Planned from Pune",
      description: "Palace and lake venues in Udaipur, with boats, shuttles and heritage rules planned in advance.",
    },
  ],
  "goa-beach-wedding-guide": [
    {
      href: "/destination-wedding-planner-pune",
      label: "Destination Weddings, Planned from Pune",
      description: "Beach permissions, guest flights and a covered fallback for every open-air function.",
    },
  ],
};

/** AEO opening copy — answers "what is this page about?" in 1–2 sentences */
export const SERVICE_PAGE_INTROS: Record<string, string> = {
  "wedding-planning":
    "We plan your wedding end to end — venue shortlisting, vendor contracts, design direction and on-ground management of every function, in Pune and across India, with one event director from first consultation to farewell.",
  "destination-weddings":
    "Take your wedding to a palace, a beach or the hills. We shortlist the venue, move and host your guests, build the multi-day itinerary and run every function on the ground — across India, and international destinations on request.",
};

export function getServiceContextualLinks(slug: string): ContextualLink[] {
  return SERVICE_LINKS[slug] ?? [];
}

export function getLocalPageContextualLinks(slug: string): ContextualLink[] {
  return LOCAL_PAGE_LINKS[slug] ?? [];
}

export function getBlogContextualLinks(slug: string): ContextualLink[] {
  return BLOG_PAGE_LINKS[slug] ?? [];
}

/** SEO titles/descriptions for high-intent service pages */
export const SERVICE_SEO: Record<string, { title: string; description: string }> = {
  "wedding-planning": {
    title: "Luxury Wedding Planning Pune",
    description:
      "Full-service wedding planning in Pune — venue shortlisting, vendor contracts, multi-day coordination and on-ground management by Nexyyra Events.",
  },
  "destination-weddings": {
    title: "Destination Wedding Planning India",
    description:
      "Destination wedding planning from Pune — Udaipur palaces, Goa beaches and international destinations on request, with guest travel and on-ground management.",
  },
};

export function getServiceSeo(slug: string) {
  return SERVICE_SEO[slug];
}

export function getServicePageIntro(slug: string): string | undefined {
  return SERVICE_PAGE_INTROS[slug];
}
