"use client";

import { useCallback, useState } from "react";
import { CarouselControls } from "./carousel-controls";

const reels = [
  { id: "reel-1", label: "Showreel 1", poster: "/homepage-bg.jpeg" },
  { id: "reel-2", label: "Showreel 2", poster: "/showreel-mock1.jpeg" },
  { id: "reel-3", label: "Showreel 3", poster: "/homepage-bg.jpeg" },
  { id: "reel-4", label: "Showreel 4", poster: "/showreel-mock1.jpeg" },
  { id: "reel-5", label: "Showreel 5", poster: "/homepage-bg.jpeg" },
] as const;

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
