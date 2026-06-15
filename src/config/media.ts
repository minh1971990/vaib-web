import {
  getPublicMediaUrl,
  isSupabaseConfigured,
  STORAGE_BUCKETS,
  STORAGE_PATHS,
} from "@/lib/storage";

function getVideoUrl(storagePath: string): string | undefined {
  if (!isSupabaseConfigured()) {
    return undefined;
  }

  return getPublicMediaUrl(STORAGE_BUCKETS.videos, storagePath);
}

/**
 * Resolved media URLs for the site.
 * Uses Supabase when env vars are set; otherwise falls back to /public assets.
 */
export const siteMedia = {
  homepage: {
    hero: getPublicMediaUrl(
      STORAGE_BUCKETS.images,
      STORAGE_PATHS.images.homepage.hero,
      "/homepage-bg.jpeg",
    ),
    showreelMock1: getPublicMediaUrl(
      STORAGE_BUCKETS.images,
      STORAGE_PATHS.images.homepage.showreelMock1,
      "/showreel-mock1.jpeg",
    ),
  },
  brandLogos: [
    {
      alt: "Oishi",
      src: getPublicMediaUrl(
        STORAGE_BUCKETS.images,
        STORAGE_PATHS.images.brandLogos.oishi,
        "/brand-logo/logo oishi.png",
      ),
    },
    {
      alt: "Yamaha",
      src: getPublicMediaUrl(
        STORAGE_BUCKETS.images,
        STORAGE_PATHS.images.brandLogos.yamaha,
        "/brand-logo/logo yamaha.png",
      ),
    },
    {
      alt: "Heineken",
      src: getPublicMediaUrl(
        STORAGE_BUCKETS.images,
        STORAGE_PATHS.images.brandLogos.heineken,
        "/brand-logo/logo heniken.png",
      ),
    },
    {
      alt: "MUJI",
      src: getPublicMediaUrl(
        STORAGE_BUCKETS.images,
        STORAGE_PATHS.images.brandLogos.muji,
        "/brand-logo/logo muji.png",
      ),
    },
    {
      alt: "Simple",
      src: getPublicMediaUrl(
        STORAGE_BUCKETS.images,
        STORAGE_PATHS.images.brandLogos.sample,
        "/brand-logo/logo sample.png",
      ),
    },
  ],
  showReels: [
    {
      id: "reel-1",
      label: "Showreel 1",
      poster: getPublicMediaUrl(
        STORAGE_BUCKETS.images,
        STORAGE_PATHS.images.homepage.hero,
        "/homepage-bg.jpeg",
      ),
      video: getVideoUrl(STORAGE_PATHS.videos.showReels.reel1),
    },
    {
      id: "reel-2",
      label: "Showreel 2",
      poster: getPublicMediaUrl(
        STORAGE_BUCKETS.images,
        STORAGE_PATHS.images.homepage.showreelMock1,
        "/showreel-mock1.jpeg",
      ),
      video: getVideoUrl(STORAGE_PATHS.videos.showReels.reel2),
    },
    {
      id: "reel-3",
      label: "Showreel 3",
      poster: getPublicMediaUrl(
        STORAGE_BUCKETS.images,
        STORAGE_PATHS.images.homepage.hero,
        "/homepage-bg.jpeg",
      ),
      video: getVideoUrl(STORAGE_PATHS.videos.showReels.reel3),
    },
    {
      id: "reel-4",
      label: "Showreel 4",
      poster: getPublicMediaUrl(
        STORAGE_BUCKETS.images,
        STORAGE_PATHS.images.homepage.showreelMock1,
        "/showreel-mock1.jpeg",
      ),
      video: getVideoUrl(STORAGE_PATHS.videos.showReels.reel4),
    },
    {
      id: "reel-5",
      label: "Showreel 5",
      poster: getPublicMediaUrl(
        STORAGE_BUCKETS.images,
        STORAGE_PATHS.images.homepage.hero,
        "/homepage-bg.jpeg",
      ),
      video: getVideoUrl(STORAGE_PATHS.videos.showReels.reel5),
    },
  ],
} as const;
