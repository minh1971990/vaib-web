"use client";

import { useCallback, useEffect, useState } from "react";
import { visualEcosystemSlides } from "@/data/visual-ecosystem-slides";
import { createClient } from "@/lib/supabase/client";
import { STORAGE_BUCKETS } from "@/lib/storage";

export type EcosystemSlide = (typeof visualEcosystemSlides)[number];

const SIGNED_URL_TTL_SEC = 60 * 60;

async function resolveEcosystemPosters(): Promise<EcosystemSlide[]> {
  try {
    const supabase = createClient();
    const paths = visualEcosystemSlides.map((slide) => slide.imagePath);

    const { data, error } = await supabase.storage
      .from(STORAGE_BUCKETS.images)
      .createSignedUrls(paths, SIGNED_URL_TTL_SEC);

    if (error || !data?.length) {
      return visualEcosystemSlides;
    }

    const signedUrlByPath = new Map(
      data
        .filter((item) => item.path && item.signedUrl)
        .map((item) => [item.path!, item.signedUrl!]),
    );

    return visualEcosystemSlides.map((slide) => ({
      ...slide,
      poster: signedUrlByPath.get(slide.imagePath) ?? slide.poster,
    }));
  } catch {
    return visualEcosystemSlides;
  }
}

/**
 * Loads fresh signed URLs from Supabase on each visit/focus so manual
 * dashboard uploads and renames are not masked by the public CDN cache.
 */
export function useEcosystemPosters() {
  const [slides, setSlides] = useState<EcosystemSlide[]>(visualEcosystemSlides);

  const refreshPosters = useCallback(async () => {
    const nextSlides = await resolveEcosystemPosters();
    setSlides(nextSlides);
  }, []);

  useEffect(() => {
    void refreshPosters();

    const onFocus = () => {
      void refreshPosters();
    };

    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, [refreshPosters]);

  return slides;
}
