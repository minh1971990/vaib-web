"use client";

import { useShowReelsPlayer } from "@/contexts/show-reels-player-context";
import { SectionTitle } from "./section-title";
import { ShowReelsCarousel } from "./show-reels-carousel";

export function ShowReelsSection() {
  const { isReelPlaying } = useShowReelsPlayer();

  return (
    <section
      id="showreel"
      className={`home-section show-reels${isReelPlaying ? " show-reels--playing" : ""}`}
    >
      <SectionTitle className="section-title-frame--show-reels">
        Show Reels
      </SectionTitle>
      <ShowReelsCarousel />
    </section>
  );
}
