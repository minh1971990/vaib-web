"use client";

import type { ReactNode } from "react";
import { useShowReelsPlayer } from "@/contexts/show-reels-player-context";

export function HomePageShell({ children }: { children: ReactNode }) {
  const { isReelPlaying } = useShowReelsPlayer();

  return (
    <main
      className={`home-page${isReelPlaying ? " home-page--showreel-focus" : ""}`}
    >
      {children}
    </main>
  );
}
