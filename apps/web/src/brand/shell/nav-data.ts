import {
  Building2,
  Cake,
  Heart,
  LayoutGrid,
  Megaphone,
  Music,
  Plane,
  Rocket,
  Star,
  Users,
  type LucideIcon,
} from "lucide-react";
import { MEGA_EXPLORE_LINKS } from "@/lib/constants";

export type ExperienceCategory = {
  label: string;
  href: string;
  icon: LucideIcon;
};

/** Mobile accordion + desktop mega menu — canonical order. Labels are the
    short forms of the canonical service names. */
export const EXPERIENCE_CATEGORIES: ExperienceCategory[] = [
  { label: "Wedding", href: "/services/wedding-planning", icon: Heart },
  { label: "Corporate", href: "/services/corporate-events", icon: Building2 },
  { label: "Destination", href: "/services/destination-weddings", icon: Plane },
  { label: "Celebrity", href: "/services/celebrity-management", icon: Star },
  { label: "Birthday", href: "/services/birthday-events", icon: Cake },
  { label: "Conference", href: "/services/conferences", icon: Users },
  { label: "Concert", href: "/services/concert-management", icon: Music },
  { label: "Product Launch", href: "/services/product-launches", icon: Rocket },
  { label: "Brand Promotion", href: "/services/brand-promotions", icon: Megaphone },
  { label: "Exhibitions", href: "/services/exhibitions", icon: LayoutGrid },
];

export type MegaColumn = {
  /** Stable key — the header switches on this, never on the visible heading. */
  id: "celebrations" | "business" | "showcases" | "explore";
  heading: string;
  items: ExperienceCategory[];
};

export const MEGA_COLUMNS: MegaColumn[] = [
  {
    id: "celebrations",
    heading: "Celebrations",
    items: EXPERIENCE_CATEGORIES.filter((c) =>
      ["Wedding", "Destination", "Birthday", "Concert"].includes(c.label)
    ),
  },
  {
    id: "business",
    heading: "Business",
    items: EXPERIENCE_CATEGORIES.filter((c) =>
      ["Corporate", "Product Launch", "Brand Promotion"].includes(c.label)
    ),
  },
  {
    id: "showcases",
    heading: "Showcases",
    items: EXPERIENCE_CATEGORIES.filter((c) =>
      ["Conference", "Exhibitions", "Celebrity"].includes(c.label)
    ),
  },
  {
    id: "explore",
    heading: "Explore",
    items: [],
  },
];

export { MEGA_EXPLORE_LINKS };

export function isNavActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
