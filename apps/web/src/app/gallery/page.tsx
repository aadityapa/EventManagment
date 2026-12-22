import { generateSEO, PAGE_SEO } from "@/lib/seo";
import { GalleryView } from "@/brand";
import { getGalleryMedia } from "@/lib/media/server";

export const metadata = generateSEO(PAGE_SEO.gallery);

export const revalidate = 3600;

export default async function GalleryPage() {
  const galleryAssets = await getGalleryMedia();
  const heroAsset = galleryAssets[0];

  return (
    <GalleryView
      assets={galleryAssets}
      heroSrc={heroAsset?.src ?? ""}
      heroAlt={heroAsset?.alt}
    />
  );
}
