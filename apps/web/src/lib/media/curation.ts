/**
 * Caption/alt overrides for media assets.
 *
 * The manifest builders derive `title` and `alt` from camera filenames
 * ("4F1A8526", "SMB 6785 — Nexyyra Events"). This layer replaces those with
 * the hand-written notes in src/brand/data/image-curation.ts, keyed by the
 * photo's Google Drive file id, so the gallery grid, the portfolio archive
 * and the lightbox all describe what is actually in frame. Photos without a
 * curated note get a neutral description — never a filename, and never a
 * client, guest, venue or city name.
 *
 * Applied wherever assets are created or read (manifest read, Drive sync,
 * filesystem scan); applying it twice is a no-op.
 */
import {
  curationForSrc,
  GENERIC_IMAGE_ALT,
} from "../../brand/data/image-curation";
import { humanizeFilename } from "./categories";
import type {
  MediaAsset,
  MediaCategory,
  MediaManifest,
  MediaVideoAsset,
} from "./types";

/** Neutral per-category fallbacks for photos with no curated note. */
const NEUTRAL_NOTES: Record<MediaCategory, { title: string; alt: string }> = {
  wedding: {
    title: "Wedding décor and styling",
    alt: "Wedding décor, floral styling and staging by Nexyyra Events",
  },
  corporate: {
    title: "Corporate event staging",
    alt: "Corporate event staging, seating and production by Nexyyra Events",
  },
  destination: {
    title: "Destination event setting",
    alt: "Destination event styling and open-air staging by Nexyyra Events",
  },
  celebrity: {
    title: "Celebration moments",
    alt: "Guests celebrating at an event staged by Nexyyra Events",
  },
  "brand-activation": {
    title: "Brand event production",
    alt: "Brand event staging and production design by Nexyyra Events",
  },
  venue: {
    title: "Venue styling",
    alt: "Venue interior dressed and styled by Nexyyra Events",
  },
  "award-ceremony": {
    title: "Stage and production",
    alt: "Stage set, lighting and production design by Nexyyra Events",
  },
  "fashion-show": {
    title: "Runway and staging",
    alt: "Runway staging and lighting design by Nexyyra Events",
  },
};

/**
 * True when a title is a camera filename ("4F1A8526", "SMB 6785",
 * "IMG 20240511") rather than written text.
 */
export function isCameraTitle(title: string | null | undefined): boolean {
  if (!title) return true;
  const compact = title.replace(/[\s_-]+/g, "");
  if (!/^[A-Za-z0-9]+$/.test(compact)) return false;
  const digits = compact.replace(/\D/g, "").length;
  const letters = compact.length - digits;
  return digits >= 3 && (letters <= 4 || !/[aeiou]/i.test(compact));
}

function filenameTitle(asset: Pick<MediaAsset, "filename" | "title">): string {
  const base = asset.filename.replace(/\.[^.]+$/, "");
  return humanizeFilename(base);
}

/** Replace a filename-derived title/alt with curated or neutral text. */
export function curateMediaAsset(asset: MediaAsset): MediaAsset {
  const note = curationForSrc(asset.src);
  if (note) {
    const title = note.caption.split(" · ")[0] || note.caption;
    if (asset.title === title && asset.alt === note.alt) return asset;
    return { ...asset, title, alt: note.alt };
  }

  const derived = filenameTitle(asset);
  const titleIsFilename = asset.title === derived || isCameraTitle(asset.title);
  const altIsFilename =
    !asset.alt ||
    asset.alt === `${asset.title} — Nexyyra Events` ||
    asset.alt === `${derived} — Nexyyra Events` ||
    asset.alt.includes(derived);
  if (!titleIsFilename && !altIsFilename) return asset;

  const neutral = NEUTRAL_NOTES[asset.category] ?? {
    title: "Event styling",
    alt: GENERIC_IMAGE_ALT,
  };
  return {
    ...asset,
    title: titleIsFilename ? neutral.title : asset.title,
    alt: altIsFilename ? neutral.alt : asset.alt,
  };
}

export function curateMediaAssets(assets: MediaAsset[]): MediaAsset[] {
  return assets.map(curateMediaAsset);
}

/** Videos only carry a title — swap camera names for a neutral label. */
export function curateVideoAsset(video: MediaVideoAsset): MediaVideoAsset {
  if (!isCameraTitle(video.title)) return video;
  const neutral = NEUTRAL_NOTES[video.category] ?? { title: "Event film" };
  return { ...video, title: neutral.title };
}

/** Curate every asset and video in a manifest (idempotent). */
export function curateManifest(manifest: MediaManifest): MediaManifest {
  return {
    ...manifest,
    assets: curateMediaAssets(manifest.assets),
    videos: manifest.videos.map(curateVideoAsset),
  };
}
