import { IMAGES } from "@/lib/images";

export type HeroSlide = {
  src: string;
  alt: string;
  category: string;
  query: string;
};

/**
 * Backdrop pool for the hero carousel — our own event photography only.
 * `alt` describes what is in frame (never a client, venue or city); the
 * carousel itself renders decoratively, so these strings stay internal.
 */
export const HERO_CATEGORIES: HeroSlide[] = [
  {
    category: "Reception Ballroom",
    query: "ballroom dancing warm gold lights",
    alt: "Guests dancing in a warm gold ballroom under sparkling ceiling lights",
    src: IMAGES.weddings[0],
  },
  {
    category: "Venue Entrance",
    query: "columned entrance chandelier garland",
    alt: "Columned banquet hall entrance with a crystal chandelier and floral garland",
    src: IMAGES.corporate[0],
  },
  {
    category: "Baraat Procession",
    query: "groom white horse canopy florals",
    alt: "Groom on a decorated white horse beneath a canopy of pink florals",
    src: IMAGES.gallery[2],
  },
  {
    category: "Open-Air Stage",
    query: "daylight stage truss celebration",
    alt: "Guest in an embroidered kurta beneath a red speaker truss in daylight",
    src: IMAGES.concerts[0],
  },
  {
    category: "Dhol Celebration",
    query: "dhol drummers floral canopy",
    alt: "Groom among turbaned guests and a drumming band beneath a floral canopy",
    src: IMAGES.hero.drone,
  },
  {
    category: "Show Rigging",
    query: "stage rigging lighting daylight",
    alt: "Daylight stage set-up with speaker truss and rigging",
    src: IMAGES.gallery[3],
  },
  {
    category: "Styled Photo Corner",
    query: "garlanded umbrella photo props",
    alt: "Garlanded fabric umbrella beside a flower-crowned photo-booth prop",
    src: IMAGES.venues[1],
  },
  {
    category: "Pastel Décor",
    query: "pastel backdrop painted windows balloons",
    alt: "Blue balloons held before a pastel backdrop of painted windows",
    src: IMAGES.gallery[6],
  },
  {
    category: "Ritual Detail",
    query: "deity statue glass case detail",
    alt: "Painted deity statue displayed in a glass case",
    src: IMAGES.gallery[8],
  },
];

export const HERO_FALLBACK = IMAGES.hero.wedding;

export function heroCarouselFirstSlide(): string {
  return HERO_CATEGORIES[0]?.src ?? HERO_FALLBACK;
}
