"use client";

import { useCallback, useState } from "react";
import { siteMedia } from "@/config/media";
import { CarouselControls } from "./carousel-controls";

const reels = siteMedia.showReels;

type SlideVariant = "side" | "active";

function mod(index: number, length: number) {
  return ((index % length) + length) % length;
}

export function ShowReelsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const slideCount = reels.length;

  const goToPrevious = useCallback(() => {
    setActiveIndex((current) => mod(current - 1, slideCount));
  }, [slideCount]);

  const goToNext = useCallback(() => {
    setActiveIndex((current) => mod(current + 1, slideCount));
  }, [slideCount]);

  const visibleIndexes = [
    mod(activeIndex - 1, slideCount),
    activeIndex,
    mod(activeIndex + 1, slideCount),
  ] as const;

  const variants: SlideVariant[] = ["side", "active", "side"];

  return (
    <div className="show-reels__stage">
      <div className="show-reels__slides">
        {visibleIndexes.map((reelIndex, position) => {
          const reel = reels[reelIndex];
          const variant = variants[position];

          return (
            <article
              key={`${reel.id}-${position}`}
              className={`show-reels__card show-reels__card--${variant}`}
            >
              <video
                key={reel.poster}
                className="show-reels__video"
                poster={reel.poster}
                {...(reel.video ? { src: reel.video } : {})}
                playsInline
                muted
                preload="none"
                aria-label={reel.label}
              />
              <div className={`show-reels__overlay show-reels__overlay--${variant}`} />
              {variant === "active" && (
                <button type="button" className="show-reels__play" aria-label={`Play ${reel.label}`}>
                  <span className="show-reels__play-icon" />
                </button>
              )}
            </article>
          );
        })}

        <CarouselControls
          className="carousel-controls--show-reels"
          showDots={false}
          filledOnHover
          slideCount={slideCount}
          activeIndex={activeIndex}
          onPrevious={goToPrevious}
          onNext={goToNext}
        />
      </div>
    </div>
  );
}
