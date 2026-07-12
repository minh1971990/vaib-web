import {
  getPublicMediaUrl,
  STORAGE_BUCKETS,
  STORAGE_PATHS,
} from "@/lib/storage";

/** Resolved media URLs from Supabase Storage (`images` bucket). */
export const siteMedia = {
  homepage: {
    hero: getPublicMediaUrl(
      STORAGE_BUCKETS.images,
      STORAGE_PATHS.images.homepage.hero,
    ),
    showreelMock1: getPublicMediaUrl(
      STORAGE_BUCKETS.images,
      STORAGE_PATHS.images.homepage.showreelMock1,
    ),
    seeMore: getPublicMediaUrl(
      STORAGE_BUCKETS.images,
      STORAGE_PATHS.images.homepage.seeMore,
    ),
  },
  team: {
    hero: getPublicMediaUrl(
      STORAGE_BUCKETS.images,
      STORAGE_PATHS.images.team.hero,
    ),
  },
  projects: {
    hero: getPublicMediaUrl(
      STORAGE_BUCKETS.images,
      STORAGE_PATHS.images.projects.hero,
    ),
  },
  featuredWork: {
    yamaha: getPublicMediaUrl(
      STORAGE_BUCKETS.images,
      STORAGE_PATHS.images.featuredWork.yamaha,
    ),
    heineken: getPublicMediaUrl(
      STORAGE_BUCKETS.images,
      STORAGE_PATHS.images.featuredWork.heineken,
    ),
    oishi: getPublicMediaUrl(
      STORAGE_BUCKETS.images,
      STORAGE_PATHS.images.featuredWork.oishi,
    ),
    muji: getPublicMediaUrl(
      STORAGE_BUCKETS.images,
      STORAGE_PATHS.images.featuredWork.muji,
    ),
    simple: getPublicMediaUrl(
      STORAGE_BUCKETS.images,
      STORAGE_PATHS.images.featuredWork.simple,
    ),
  },
  projectBlogs: {
    simplePureVibe: {
      cover: getPublicMediaUrl(
        STORAGE_BUCKETS.images,
        STORAGE_PATHS.images.projectBlogs.simplePureVibe.cover,
      ),
      gallery1: getPublicMediaUrl(
        STORAGE_BUCKETS.images,
        STORAGE_PATHS.images.projectBlogs.simplePureVibe.gallery1,
      ),
      gallery2: getPublicMediaUrl(
        STORAGE_BUCKETS.images,
        STORAGE_PATHS.images.projectBlogs.simplePureVibe.gallery2,
      ),
    },
  },
  contact: {
    hero: getPublicMediaUrl(
      STORAGE_BUCKETS.images,
      STORAGE_PATHS.images.contact.hero,
    ),
    background: getPublicMediaUrl(
      STORAGE_BUCKETS.images,
      STORAGE_PATHS.images.ecosystem.slide4,
    ),
  },
  services: {
    hero: getPublicMediaUrl(
      STORAGE_BUCKETS.images,
      STORAGE_PATHS.images.services.hero,
    ),
  },
  brandLogos: [
    {
      alt: "Oishi",
      src: getPublicMediaUrl(
        STORAGE_BUCKETS.images,
        STORAGE_PATHS.images.brandLogos.oishi,
      ),
    },
    {
      alt: "Yamaha",
      src: getPublicMediaUrl(
        STORAGE_BUCKETS.images,
        STORAGE_PATHS.images.brandLogos.yamaha,
      ),
    },
    {
      alt: "Heineken",
      src: getPublicMediaUrl(
        STORAGE_BUCKETS.images,
        STORAGE_PATHS.images.brandLogos.heineken,
      ),
    },
    {
      alt: "MUJI",
      src: getPublicMediaUrl(
        STORAGE_BUCKETS.images,
        STORAGE_PATHS.images.brandLogos.muji,
      ),
    },
    {
      alt: "Simple",
      src: getPublicMediaUrl(
        STORAGE_BUCKETS.images,
        STORAGE_PATHS.images.brandLogos.sample,
      ),
    },
  ],
} as const;
