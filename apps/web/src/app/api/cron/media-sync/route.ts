import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import {
  fetchLiveDriveManifestUncached,
  LIVE_DRIVE_CACHE_TAG,
  shouldUseLiveDriveSync,
} from "@/lib/media/live-drive-manifest";
import { MEDIA_CACHE_TAG } from "@/lib/media/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Vercel Cron — refresh Google Drive media cache every few minutes. */
export async function GET(request: Request) {
  // Fail closed: without CRON_SECRET anyone could trigger Drive syncs.
  // Vercel Cron sends `Authorization: Bearer $CRON_SECRET` once it is set.
  // Both refusals look identical to the caller, so the endpoint never reveals
  // whether the secret is configured; the misconfiguration goes to the logs.
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret && process.env.NODE_ENV === "production") {
    console.error("[cron/media-sync] CRON_SECRET is not configured; refusing the request.");
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (cronSecret && request.headers.get("authorization") !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!shouldUseLiveDriveSync()) {
    return NextResponse.json({
      ok: true,
      skipped: true,
      reason: "MEDIA_LIVE_SYNC disabled or Google Drive not configured",
    });
  }

  try {
    revalidateTag(LIVE_DRIVE_CACHE_TAG, "max");
    revalidateTag(MEDIA_CACHE_TAG, "max");

    const manifest = await fetchLiveDriveManifestUncached();

    return NextResponse.json({
      ok: true,
      images: manifest.assets.length,
      generatedAt: manifest.generatedAt,
      provider: manifest.provider,
    });
  } catch (err) {
    // Drive errors can carry folder ids and API responses; keep them in the logs.
    console.error("[cron/media-sync]", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "Cron media sync failed" }, { status: 500 });
  }
}
