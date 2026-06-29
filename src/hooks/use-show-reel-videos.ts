"use client";

import { useMemo } from "react";
import { siteMedia } from "@/config/media";
import { showReelDefinitions } from "@/data/showreels";
import {
  getBunnyStreamThumbnailUrl,
  getBunnyVideoIds,
  isBunnyStreamConfigured,
} from "@/lib/bunny-stream";

export type ShowReel = {
  id: string;
  label: string;
  bunnyVideoId: string | null;
  posterUrl: string;
};

export function useShowReelVideos(): ShowReel[] {
  return useMemo(() => {
    const bunnyIds = getBunnyVideoIds();
    const useBunny = isBunnyStreamConfigured();
    const fallbackPoster = siteMedia.homepage.showreelMock1;

    return showReelDefinitions.map((reel, index) => {
      const bunnyVideoId = useBunny ? (bunnyIds[index] ?? null) : null;
      const bunnyPoster = bunnyVideoId
        ? getBunnyStreamThumbnailUrl(bunnyVideoId)
        : null;

      return {
        id: reel.id,
        label: reel.label,
        bunnyVideoId,
        posterUrl: bunnyPoster ?? fallbackPoster,
      };
    });
  }, []);
}
