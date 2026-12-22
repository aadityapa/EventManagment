import { SITE_CONFIG } from "./constants";
import { services, blogPosts } from "@/data/cms";
import { LOCAL_SEO_PAGES } from "./local-seo-pages";
import { LOCATION_PAGES } from "./location-pages";
import { BRAND_CASE_STUDIES, BRAND_SERVICE_CATEGORIES } from "@/brand/data/content";
import { BRAND_IMAGES } from "@/brand/data/imagery";
import mediaManifest from "../../public/media-manifest.json";
import {
  staticPageLastMod,
  staticPageChangeFreq,
  localPageLastMod,
  servicePageLastMod,
  portfolioCaseLastMod,
  blogPostLastMod,
} from "./sitemap-lastmod";
import type { SitemapEntry } from "./sitemap-xml";

/**
 * Indexable routes only. /ai, /venues, /vendors and /testimonials no longer
 * exist (308 redirects); /why-nexyyra replaces the testimonials page.
 */
const STATIC_PATHS = [
  "",
  "/about",
  "/company",
  "/services",
  "/portfolio",
  "/gallery",
  "/why-nexyyra",
  "/pricing",
  "/blog",
  "/faqs",
  "/contact",
  "/book-event",
  "/sitemap",
  "/privacy",
  "/terms",
  "/refund",
] as const;

const LOW_PRIORITY = new Set<string>(["/privacy", "/terms", "/refund", "/sitemap"]);

/** Absolute URL; the homepage is "/" so it matches the canonical URL exactly. */
function absUrl(path: string): string {
  return `${SITE_CONFIG.url}${path || "/"}`;
}

/**
 * Real photographs only: absolute URLs pass through, site paths are made
 * absolute, placeholders and empty values are dropped, duplicates removed.
 * There is no logo or OG-card fallback — a page without photos lists none.
 */
function photos(...sources: Array<string | undefined | null>): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const src of sources) {
    if (!src || src.includes("/placeholders/")) continue;
    const url = /^https?:\/\//.test(src) ? src : src.startsWith("/") ? absUrl(src) : "";
    if (!url || seen.has(url)) continue;
    seen.add(url);
    out.push(url);
  }
  return out;
}

/** Every photograph in the media archive that /gallery renders (public/media-manifest.json). */
function archivePhotos(): string[] {
  const assets = (mediaManifest as { assets?: Array<{ type?: string; src?: string }> }).assets ?? [];
  return photos(...assets.filter((asset) => asset.type === "image").map((asset) => asset.src));
}

function withImages(entries: SitemapEntry[]): SitemapEntry[] {
  return entries.filter((entry) => entry.images && entry.images.length > 0);
}

export function buildPagesSitemapEntries(): SitemapEntry[] {
  const staticPages: SitemapEntry[] = STATIC_PATHS.map((path) => ({
    url: absUrl(path),
    lastModified: staticPageLastMod(path || "/"),
    changeFrequency: staticPageChangeFreq(path || "/"),
    priority: path === "" ? 1 : path === "/blog" ? 0.7 : LOW_PRIORITY.has(path) ? 0.3 : 0.8,
  }));

  const localPages: SitemapEntry[] = LOCAL_SEO_PAGES.map((p) => ({
    url: absUrl(`/${p.slug}`),
    lastModified: localPageLastMod(p.slug),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const conceptPages: SitemapEntry[] = BRAND_CASE_STUDIES.map((cs) => ({
    url: absUrl(`/portfolio/${cs.id}`),
    lastModified: portfolioCaseLastMod(cs.id),
    changeFrequency: "monthly",
    priority: 0.65,
  }));

  return [...staticPages, ...localPages, ...conceptPages];
}

export function buildBlogSitemapEntries(): SitemapEntry[] {
  // The /blog listing lives in sitemap-pages.xml — only posts here (no duplicate URLs).
  return blogPosts.map((p) => ({
    url: absUrl(`/blog/${p.slug}`),
    lastModified: blogPostLastMod(p.publishedAt),
    changeFrequency: "monthly",
    priority: 0.6,
  }));
}

export function buildServicesSitemapEntries(): SitemapEntry[] {
  // The /services listing lives in sitemap-pages.xml — only detail pages here.
  return services.map((s) => ({
    url: absUrl(`/services/${s.slug}`),
    lastModified: servicePageLastMod(s.slug),
    changeFrequency: "monthly",
    priority: 0.7,
  }));
}

export function buildVenuesSitemapEntries(): SitemapEntry[] {
  // Historical feed name (sitemap-venues.xml); it lists the city pages (/locations/[city]).
  return LOCATION_PAGES.map((p) => ({
    url: absUrl(`/locations/${p.slug}`),
    lastModified: localPageLastMod(`locations-${p.slug}`),
    changeFrequency: "monthly",
    priority: 0.82,
  }));
}

/**
 * Image sitemap: distinct real photographs, each listed once, under the most
 * specific page that renders it. Pages are visited from specific to general
 * and /gallery (the whole archive) comes last, so it lists every archive photo
 * not already claimed by another page. Entries left without photos are dropped.
 */
export function buildImagesSitemapEntries(): SitemapEntry[] {
  const claimed = new Set<string>();
  const claim = (sources: string[]) =>
    sources.filter((url) => {
      if (claimed.has(url)) return false;
      claimed.add(url);
      return true;
    });

  const page = (path: string, images: string[], priority = 0.5): SitemapEntry => ({
    url: absUrl(path),
    lastModified: staticPageLastMod(path || "/"),
    changeFrequency: staticPageChangeFreq(path || "/"),
    priority,
    images: claim(images),
  });

  const conceptEntries = (): SitemapEntry[] =>
    BRAND_CASE_STUDIES.map((cs) => ({
      url: absUrl(`/portfolio/${cs.id}`),
      lastModified: portfolioCaseLastMod(cs.id),
      changeFrequency: "monthly",
      priority: 0.55,
      images: claim(photos(cs.image)),
    }));

  const serviceEntries = (): SitemapEntry[] =>
    services.map((s) => ({
      url: absUrl(`/services/${s.slug}`),
      lastModified: servicePageLastMod(s.slug),
      changeFrequency: "monthly",
      priority: 0.5,
      images: claim(photos(s.image)),
    }));

  const blogEntries = (): SitemapEntry[] =>
    blogPosts.map((p) => ({
      url: absUrl(`/blog/${p.slug}`),
      lastModified: blogPostLastMod(p.publishedAt),
      changeFrequency: "monthly",
      priority: 0.5,
      images: claim(photos(p.image)),
    }));

  // Order matters: each photo goes to the first page below that renders it.
  const entries: SitemapEntry[] = [
    page("", photos(BRAND_IMAGES.weddings[0], BRAND_IMAGES.weddings[1], BRAND_IMAGES.corporate[1])),
    page("/about", photos(BRAND_IMAGES.about, BRAND_IMAGES.hero.palace, BRAND_IMAGES.hero.corporate)),
    ...conceptEntries(),
    page("/portfolio", photos(BRAND_IMAGES.hero.corporate, ...BRAND_CASE_STUDIES.map((cs) => cs.image)), 0.6),
    ...serviceEntries(),
    page("/services", photos(BRAND_IMAGES.hero.wedding, ...BRAND_SERVICE_CATEGORIES.map((c) => c.image))),
    page("/pricing", photos(BRAND_IMAGES.hero.wedding)),
    page("/book-event", photos(BRAND_IMAGES.hero.wedding)),
    page("/faqs", photos(BRAND_IMAGES.corporate[1])),
    ...blogEntries(),
    page("/gallery", archivePhotos(), 0.6),
  ];

  return withImages(entries);
}

export const SITEMAP_CHILDREN = [
  { id: "pages", label: "Pages", path: "/sitemap-pages.xml", build: buildPagesSitemapEntries },
  { id: "blog", label: "Planning guides", path: "/sitemap-blog.xml", build: buildBlogSitemapEntries },
  { id: "services", label: "Services", path: "/sitemap-services.xml", build: buildServicesSitemapEntries },
  { id: "venues", label: "Cities", path: "/sitemap-venues.xml", build: buildVenuesSitemapEntries },
  { id: "images", label: "Photographs", path: "/sitemap-images.xml", build: buildImagesSitemapEntries },
] as const;
