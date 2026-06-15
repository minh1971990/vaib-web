import { getSupabasePublicEnv, isSupabaseConfigured } from "@/lib/supabase/env";

export const STORAGE_BUCKETS = {
  images: "images",
  videos: "videos",
} as const;

export type StorageBucket =
  (typeof STORAGE_BUCKETS)[keyof typeof STORAGE_BUCKETS];

/** Canonical storage paths — keep in sync with files in the Supabase bucket. */
export const STORAGE_PATHS = {
  images: {
    homepage: {
      hero: "homepage/hero.jpeg",
      showreelMock1: "homepage/showreel-mock-1.jpeg",
    },
    brandLogos: {
      oishi: "brand-logos/oishi.png",
      yamaha: "brand-logos/yamaha.png",
      heineken: "brand-logos/heineken.png",
      muji: "brand-logos/muji.png",
      sample: "brand-logos/sample.png",
    },
    featuredWork: {
      yamaha: "featured-work/yamaha.jpg",
      heineken: "featured-work/heineken.jpg",
      oishi: "featured-work/oishi.jpg",
      muji: "featured-work/muji.jpg",
      simple: "featured-work/simple.jpg",
    },
    ecosystem: {
      slide1: "ecosystem/slide-1.jpg",
      slide2: "ecosystem/slide-2.jpg",
      slide3: "ecosystem/slide-3.jpg",
      slide4: "ecosystem/slide-4.jpg",
      slide5: "ecosystem/slide-5.jpg",
    },
  },
  videos: {
    showReels: {
      reel1: "show-reels/reel-1.mp4",
      reel2: "show-reels/reel-2.mp4",
      reel3: "show-reels/reel-3.mp4",
      reel4: "show-reels/reel-4.mp4",
      reel5: "show-reels/reel-5.mp4",
    },
  },
} as const;

export function getPublicMediaUrl(
  bucket: StorageBucket,
  storagePath: string,
  localFallback?: string,
  cacheKey?: string,
): string {
  const env = getSupabasePublicEnv();

  if (!env) {
    return localFallback ?? `/${storagePath}`;
  }

  const normalizedPath = storagePath.replace(/^\/+/, "");
  const base = `${env.url}/storage/v1/object/public/${bucket}/${normalizedPath}`;

  if (!cacheKey) {
    return base;
  }

  return `${base}?v=${encodeURIComponent(cacheKey)}`;
}

export function getStorageHostname(): string | undefined {
  const env = getSupabasePublicEnv();
  if (!env) return undefined;

  try {
    return new URL(env.url).hostname;
  } catch {
    return undefined;
  }
}

export { isSupabaseConfigured };
