"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useShowReelsPlayer } from "@/contexts/show-reels-player-context";
import { useShowReelVideos } from "@/hooks/use-show-reel-videos";
import { CarouselControls } from "./carousel-controls";

type SlideVariant = "side" | "active";

const SCROLL_PLAY_DELAY_MS = 700;

function mod(index: number, length: number) {
  return ((index % length) + length) % length;
}

export function ShowReelsCarousel() {
  const reels = useShowReelVideos();
  const { isAutoplaySession, playbackRequestId, cancelAutoplay } =
    useShowReelsPlayer();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const activeVideoRef = useRef<HTMLVideoElement>(null);
  const playAfterIndexChangeRef = useRef(false);
  const slideCount = reels.length;

  const playActiveVideo = useCallback(async () => {
    const video = activeVideoRef.current;
    if (!video) return false;

    video.currentTime = 0;

    try {
      await video.play();
      setIsPlaying(true);
      return true;
    } catch {
      setIsPlaying(false);
      return false;
    }
  }, []);

  const advanceToNext = useCallback(() => {
    if (slideCount === 0) return;
    playAfterIndexChangeRef.current = true;
    setActiveIndex((current) => mod(current + 1, slideCount));
  }, [slideCount]);

  const goToPrevious = useCallback(() => {
    if (slideCount === 0) return;
    cancelAutoplay();
    playAfterIndexChangeRef.current = false;
    setActiveIndex((current) => mod(current - 1, slideCount));
  }, [slideCount, cancelAutoplay]);

  const goToNext = useCallback(() => {
    if (slideCount === 0) return;
    cancelAutoplay();
    playAfterIndexChangeRef.current = false;
    setActiveIndex((current) => mod(current + 1, slideCount));
  }, [slideCount, cancelAutoplay]);

  const handlePlay = useCallback(() => {
    void playActiveVideo();
  }, [playActiveVideo]);

  const handleVideoPause = useCallback(() => {
    setIsPlaying(false);
  }, []);

  const handleActiveVideoClick = useCallback(() => {
    const video = activeVideoRef.current;
    if (!video || !isPlaying) return;

    cancelAutoplay();
    video.pause();
    setIsPlaying(false);
  }, [isPlaying, cancelAutoplay]);

  const handleVideoPlay = useCallback(() => {
    setIsPlaying(true);
  }, []);

  const handleVideoEnded = useCallback(() => {
    if (!isAutoplaySession) return;
    advanceToNext();
  }, [isAutoplaySession, advanceToNext]);

  const primeVideoFrame = useCallback((video: HTMLVideoElement) => {
    if (video.currentTime < 0.05) {
      video.currentTime = 0.05;
    }
  }, []);

  const toggleMute = useCallback((event: React.MouseEvent) => {
    event.stopPropagation();
    setIsMuted((current) => !current);
  }, []);

  useEffect(() => {
    const video = activeVideoRef.current;
    if (video) {
      video.muted = isMuted;
    }
  }, [isMuted, activeIndex, isPlaying]);

  useEffect(() => {
    const video = activeVideoRef.current;
    if (!video) return;

    if (playAfterIndexChangeRef.current) {
      playAfterIndexChangeRef.current = false;
      void playActiveVideo();
      return;
    }

    setIsPlaying(false);
    video.pause();
    video.currentTime = 0;
  }, [activeIndex, playActiveVideo]);

  useEffect(() => {
    if (playbackRequestId === 0 || slideCount === 0) return;

    const timer = window.setTimeout(() => {
      void playActiveVideo();
    }, SCROLL_PLAY_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [playbackRequestId, slideCount, playActiveVideo]);

  if (slideCount === 0) {
    return (
      <div className="show-reels__stage">
        <div className="show-reels__slides show-reels__slides--loading">
          <div className="show-reels__card show-reels__card--active" />
        </div>
      </div>
    );
  }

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
          const isActive = variant === "active";

          return (
            <article
              key={`${reel.id}-${position}`}
              className={`show-reels__card show-reels__card--${variant}`}
            >
              <video
                ref={isActive ? activeVideoRef : undefined}
                key={reel.video}
                className="show-reels__video"
                src={reel.video}
                playsInline
                muted={isActive ? isMuted : true}
                preload="auto"
                aria-label={reel.label}
                onLoadedData={(event) => {
                  primeVideoFrame(event.currentTarget);
                }}
                onPlay={isActive ? handleVideoPlay : undefined}
                onPause={isActive ? handleVideoPause : undefined}
                onEnded={isActive ? handleVideoEnded : undefined}
                onClick={isActive ? handleActiveVideoClick : undefined}
              />
              <div className={`show-reels__overlay show-reels__overlay--${variant}`} />
              {isActive ? (
                <button
                  type="button"
                  className="show-reels__mute"
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                  aria-pressed={!isMuted}
                  onClick={toggleMute}
                >
                  {isMuted ? (
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M11 5L6 9H3V15H6L11 19V5Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M16 9L21 15M21 9L16 15"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M11 5L6 9H3V15H6L11 19V5Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M15.5 8.5C16.5 9.5 17 11 17 12C17 13 16.5 14.5 15.5 15.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                      <path
                        d="M18 6C20 8 21 10 21 12C21 14 20 16 18 18"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}
                </button>
              ) : null}
              {isActive && !isPlaying ? (
                <button
                  type="button"
                  className="show-reels__play"
                  aria-label={`Play ${reel.label}`}
                  onClick={handlePlay}
                >
                  <span className="show-reels__play-icon" />
                </button>
              ) : null}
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
