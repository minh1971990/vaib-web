import { getSupabasePublicEnv, isSupabaseConfigured } from "@/lib/supabase/env";

export const STORAGE_BUCKETS = {
  images: "images",
} as const;

export type StorageBucket =
  (typeof STORAGE_BUCKETS)[keyof typeof STORAGE_BUCKETS];

/** Canonical storage paths — keep in sync with files in the Supabase bucket. */
export const STORAGE_PATHS = {
  images: {
    homepage: {
      hero: "homepage/hero.jpeg",
      showreelMock1: "homepage/showreel-mock-1.jpeg",
      seeMore: "homepage/see-more.jpg",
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
    team: {
      hero: "team/hero.jpg",
    },
    projects: {
      hero: "projects/hero.jpg",
    },
    contact: {
      hero: "contact/hero.jpg",
    },
    services: {
      hero: "services/hero.jpg",
    },
    projectBlogs: {
      simplePureVibe: {
        cover: "project-blogs/simple-x-duong-domic-pure-vibe/cover.jpg",
        gallery1: "project-blogs/simple-x-duong-domic-pure-vibe/gallery-1.jpg",
        gallery2: "project-blogs/simple-x-duong-domic-pure-vibe/gallery-2.jpg",
      },
      yamaha: {
        cover: "project-blogs/yamaha/cover.jpg",
        gallery1: "project-blogs/yamaha/gallery-1.jpg",
        gallery2: "project-blogs/yamaha/gallery-2.jpg",
      },
      heineken: {
        cover: "project-blogs/heineken/cover.jpg",
        gallery1: "project-blogs/heineken/gallery-1.jpg",
        gallery2: "project-blogs/heineken/gallery-2.jpg",
      },
      oishi: {
        cover: "project-blogs/oishi/cover.jpg",
        gallery1: "project-blogs/oishi/gallery-1.jpg",
        gallery2: "project-blogs/oishi/gallery-2.jpg",
      },
      muji: {
        cover: "project-blogs/muji/cover.jpg",
        gallery1: "project-blogs/muji/gallery-1.jpg",
        gallery2: "project-blogs/muji/gallery-2.jpg",
      },
    },
  },
} as const;

const SIMPLE_PURE_VIBE_BLOG = STORAGE_PATHS.images.projectBlogs.simplePureVibe;

export function getProjectBlogStoragePath(slug: string, filename: string): string {
  return `project-blogs/${slug}/${filename}`;
}

export { SIMPLE_PURE_VIBE_BLOG };

export function getPublicMediaUrl(
  bucket: StorageBucket,
  storagePath: string,
  cacheKey?: string,
): string {
  const env = getSupabasePublicEnv();

  if (!env) {
    throw new Error(
      "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL to resolve media URLs.",
    );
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
