"use client";

import { useMemo } from "react";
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
  localSrc: string;
  posterUrl: string | null;
};

export function useShowReelVideos(): ShowReel[] {
  return useMemo(() => {
    const bunnyIds = getBunnyVideoIds();
    const useBunny = isBunnyStreamConfigured();

    return showReelDefinitions.map((reel, index) => {
      const bunnyVideoId = useBunny ? (bunnyIds[index] ?? null) : null;

      return {
        id: reel.id,
        label: reel.label,
        bunnyVideoId,
        localSrc: `/videos/${reel.localFile}`,
        posterUrl: bunnyVideoId
          ? getBunnyStreamThumbnailUrl(bunnyVideoId)
          : null,
      };
    });
  }, []);
}
