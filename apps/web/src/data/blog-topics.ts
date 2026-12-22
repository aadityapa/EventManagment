import { EVENT_IMAGES } from "@/lib/images";

/** Journal categories — every `blogPosts[].category` in src/data/cms.ts is one of these. */
export const BLOG_CATEGORIES = [
  "Wedding Planning",
  "Budgets & Costs",
  "Corporate Events",
  "Destination Weddings",
  "Choosing a Venue",
  "Ideas & Trends",
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export type BlogTopicTemplate = {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  tags: string[];
  readTime: string;
};

const CATEGORY_IMAGES: Record<BlogCategory, string> = {
  "Wedding Planning": EVENT_IMAGES.wedding,
  "Budgets & Costs": EVENT_IMAGES.corporate,
  "Corporate Events": EVENT_IMAGES.corporate,
  "Destination Weddings": EVENT_IMAGES.destinationWedding,
  "Choosing a Venue": EVENT_IMAGES.venue1,
  "Ideas & Trends": EVENT_IMAGES.concert,
};

/**
 * The earlier list of unpublished "editorial briefs" was generated filler, not
 * articles anyone can read, so nothing is listed. Only published posts
 * (`blogPosts` in src/data/cms.ts) should appear on /blog.
 */
export function generateBlogTopicTemplates(): BlogTopicTemplate[] {
  return [];
}

export const BLOG_TOPIC_TEMPLATES: BlogTopicTemplate[] = generateBlogTopicTemplates();

export function getBlogTopicsByCategory(category: BlogCategory | "All"): BlogTopicTemplate[] {
  if (category === "All") return BLOG_TOPIC_TEMPLATES;
  return BLOG_TOPIC_TEMPLATES.filter((t) => t.category === category);
}

export function getCategoryImage(category: BlogCategory): string {
  return CATEGORY_IMAGES[category];
}
