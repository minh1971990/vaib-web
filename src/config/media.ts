import {
  getPublicMediaUrl,
  STORAGE_BUCKETS,
  STORAGE_PATHS,
} from "@/lib/storage";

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
    seeMore: getPublicMediaUrl(
      STORAGE_BUCKETS.images,
      STORAGE_PATHS.images.homepage.seeMore,
      "https://abpttmpthiixkrplolov.supabase.co/storage/v1/object/public/images/homepage/see-more.jpg",
    ),
  },
  team: {
    hero: getPublicMediaUrl(
      STORAGE_BUCKETS.images,
      STORAGE_PATHS.images.team.hero,
      "/team-hero.jpg",
    ),
  },
  projects: {
    hero: getPublicMediaUrl(
      STORAGE_BUCKETS.images,
      STORAGE_PATHS.images.projects.hero,
      "https://abpttmpthiixkrplolov.supabase.co/storage/v1/object/public/images/projects/hero.jpg",
    ),
  },
  contact: {
    background: getPublicMediaUrl(
      STORAGE_BUCKETS.images,
      STORAGE_PATHS.images.ecosystem.slide4,
      "https://abpttmpthiixkrplolov.supabase.co/storage/v1/object/public/images/ecosystem/slide-4.jpg",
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
} as const;
