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
