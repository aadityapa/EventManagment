import type { MediaCategory, MediaImageFolder } from "./types";

/**
 * User-facing category labels. These describe what a photo set shows, never
 * who it was for — the "celebrity" folder label stays neutral because no
 * client may be named or implied.
 */
export const MEDIA_CATEGORY_LABELS: Record<MediaCategory, string> = {
  wedding: "Wedding",
  corporate: "Corporate",
  destination: "Destination",
  celebrity: "Celebration",
  "brand-activation": "Brand Promotions",
  venue: "Venue",
  "award-ceremony": "Award Functions",
  "fashion-show": "Fashion Shows",
};

export const GALLERY_FILTER_LABELS = [
  "All",
  ...Object.values(MEDIA_CATEGORY_LABELS),
] as const;

/** Default category per image folder */
export const FOLDER_DEFAULT_CATEGORY: Record<MediaImageFolder, MediaCategory> = {
  hero: "wedding",
  weddings: "wedding",
  corporate: "corporate",
  destination: "destination",
  celebrity: "celebrity",
  venues: "venue",
  portfolio: "wedding",
  stories: "wedding",
  gallery: "wedding",
};

export const FOLDER_TO_SERVICE_SLUG: Partial<Record<MediaImageFolder, string>> = {
  weddings: "wedding-planning",
  corporate: "corporate-events",
  destination: "destination-weddings",
  celebrity: "celebrity-management",
  venues: "venue-management",
  portfolio: "portfolio",
  gallery: "gallery",
};

export function categoryFromFolder(folder: MediaImageFolder): MediaCategory {
  return FOLDER_DEFAULT_CATEGORY[folder];
}

export function humanizeFilename(name: string): string {
  return name
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();
}

export function matchesCategoryFilter(
  assetCategory: MediaCategory,
  filter: string
): boolean {
  if (filter === "All") return true;
  const label = MEDIA_CATEGORY_LABELS[assetCategory];
  return label === filter;
}
