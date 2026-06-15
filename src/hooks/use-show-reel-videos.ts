"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import {
  getPublicMediaUrl,
  isSupabaseConfigured,
  STORAGE_BUCKETS,
  STORAGE_PATHS,
} from "@/lib/storage";

const SHOW_REEL_DATA = [
  { id: "reel-1", label: "Showreel 1", path: STORAGE_PATHS.videos.showReels.vid1 },
  { id: "reel-2", label: "Showreel 2", path: STORAGE_PATHS.videos.showReels.vid2 },
  { id: "reel-3", label: "Showreel 3", path: STORAGE_PATHS.videos.showReels.vid3 },
] as const;

export type ShowReel = {
  id: string;
  label: string;
  video: string;
};

function getPublicVideoUrl(path: string): string {
  return getPublicMediaUrl(STORAGE_BUCKETS.videos, path);
}

async function resolveShowReelVideos(): Promise<ShowReel[]> {
  if (!isSupabaseConfigured()) {
    return [];
  }

  try {
    const supabase = createClient();
    const paths = SHOW_REEL_DATA.map((reel) => reel.path);

    const { data, error } = await supabase.storage
      .from(STORAGE_BUCKETS.videos)
      .createSignedUrls(paths, 60 * 60);

    if (!error && data?.length) {
      const signedByPath = new Map(
        data
          .filter((item) => item.path && item.signedUrl)
          .map((item) => [item.path!, item.signedUrl!]),
      );

      return SHOW_REEL_DATA.map((reel) => ({
        id: reel.id,
        label: reel.label,
        video: signedByPath.get(reel.path) ?? getPublicVideoUrl(reel.path),
      }));
    }
  } catch {
    // Fall back to public URLs below.
  }

  return SHOW_REEL_DATA.map((reel) => ({
    id: reel.id,
    label: reel.label,
    video: getPublicVideoUrl(reel.path),
  }));
}

export function useShowReelVideos() {
  const [reels, setReels] = useState<ShowReel[]>([]);

  useEffect(() => {
    let cancelled = false;

    void resolveShowReelVideos().then((nextReels) => {
      if (!cancelled) {
        setReels(nextReels);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return reels;
}
