import { showReelDefinitions } from "@/data/showreels";

export function getBunnyStreamLibraryId(): string | undefined {
  const libraryId = process.env.NEXT_PUBLIC_BUNNY_STREAM_LIBRARY_ID?.trim();
  return libraryId || undefined;
}

export function getBunnyStreamCdnHostname(): string | undefined {
  const hostname = process.env.NEXT_PUBLIC_BUNNY_STREAM_CDN_HOSTNAME?.trim();
  return hostname || undefined;
}

export function getBunnyVideoIds(): string[] {
  const raw = process.env.NEXT_PUBLIC_BUNNY_VIDEO_IDS ?? "";
  return raw
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);
}

export function isBunnyStreamConfigured(): boolean {
  const libraryId = getBunnyStreamLibraryId();
  const videoIds = getBunnyVideoIds();
  return Boolean(libraryId && videoIds.length >= showReelDefinitions.length);
}

type BunnyEmbedOptions = {
  autoplay?: boolean;
  muted?: boolean;
  preload?: boolean;
};

export function getBunnyStreamEmbedUrl(
  videoId: string,
  options: BunnyEmbedOptions = {},
): string | null {
  const libraryId = getBunnyStreamLibraryId();
  if (!libraryId) return null;

  const params = new URLSearchParams({
    autoplay: options.autoplay ? "true" : "false",
    muted: options.muted ? "true" : "false",
    preload: options.preload ? "true" : "false",
    playerjs: "true",
    compactControls: "true",
    playsinline: "true",
  });

  return `https://player.mediadelivery.net/embed/${libraryId}/${videoId}?${params}`;
}

export function getBunnyStreamThumbnailUrl(videoId: string): string | null {
  const hostname = getBunnyStreamCdnHostname();
  if (!hostname) return null;

  return `https://${hostname}/${videoId}/thumbnail.jpg`;
}

const BUNNY_VIDEO_ID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Accepts a raw Bunny video GUID or common Bunny URLs (embed, iframe, CDN).
 * Returns the video GUID, or null if the value cannot be parsed.
 */
export function parseBunnyVideoId(value: string | null | undefined): string | null {
  const trimmed = value?.trim();
  if (!trimmed) {
    return null;
  }

  if (BUNNY_VIDEO_ID_PATTERN.test(trimmed)) {
    return trimmed;
  }

  try {
    const url = new URL(trimmed);
    const embedMatch = url.pathname.match(
      /\/embed\/[^/]+\/([0-9a-f-]{36})/i,
    );
    if (embedMatch?.[1]) {
      return embedMatch[1];
    }

    const cdnMatch = url.pathname.match(/^\/([0-9a-f-]{36})\//i);
    if (cdnMatch?.[1]) {
      return cdnMatch[1];
    }
  } catch {
    // Not a URL — fall through.
  }

  return null;
}
