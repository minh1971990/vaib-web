"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useShowReelsPlayer } from "@/contexts/show-reels-player-context";
import { useInView } from "@/hooks/use-in-view";
import { useShowReelVideos } from "@/hooks/use-show-reel-videos";
import {
  ShowReelBunnyPlayer,
  type ShowReelBunnyPlayerHandle,
} from "./show-reel-bunny-player";
import { CarouselControls } from "./carousel-controls";

type SlideVariant = "side" | "active";

type StreamRequest = {
  videoId: string;
  autoplay: boolean;
};

const SCROLL_PLAY_DELAY_MS = 700;

function mod(index: number, length: number) {
  return ((index % length) + length) % length;
}

export function ShowReelsCarousel() {
  const reels = useShowReelVideos();
  const { isAutoplaySession, playbackRequestId, cancelAutoplay, setReelPlaying } =
    useShowReelsPlayer();
  const stageRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(stageRef, { rootMargin: "120px" });
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [streamRequest, setStreamRequest] = useState<StreamRequest | null>(
    null,
  );
  const activeVideoRef = useRef<HTMLVideoElement>(null);
  const activeBunnyRef = useRef<ShowReelBunnyPlayerHandle>(null);
  const playAfterIndexChangeRef = useRef(false);
  const slideCount = reels.length;
  const activeReel = reels[activeIndex];
  const useBunnyPlayer = Boolean(activeReel?.bunnyVideoId);
  const shouldShowStream =
    isInView &&
    Boolean(activeReel?.bunnyVideoId) &&
    streamRequest?.videoId === activeReel.bunnyVideoId;

  const releaseStream = useCallback(() => {
    setStreamRequest(null);
    setIsPlaying(false);
    setReelPlaying(false);
  }, [setReelPlaying]);

  const requestStream = useCallback((videoId: string, autoplay: boolean) => {
    setStreamRequest({ videoId, autoplay });
  }, []);

  const playActiveVideo = useCallback(async () => {
    if (useBunnyPlayer) {
      activeBunnyRef.current?.play();
      return true;
    }

    const video = activeVideoRef.current;
    if (!video) return false;

    video.currentTime = 0;

    try {
      await video.play();
      setIsPlaying(true);
      setReelPlaying(true);
      return true;
    } catch {
      setIsPlaying(false);
      setReelPlaying(false);
      return false;
    }
  }, [useBunnyPlayer, setReelPlaying]);

  const pauseActiveVideo = useCallback(() => {
    if (useBunnyPlayer) {
      activeBunnyRef.current?.pause();
      setIsPlaying(false);
      setReelPlaying(false);
      return;
    }

    const video = activeVideoRef.current;
    if (!video) return;

    video.pause();
    video.currentTime = 0;
    setIsPlaying(false);
    setReelPlaying(false);
  }, [useBunnyPlayer, setReelPlaying]);

  const advanceToNext = useCallback(() => {
    if (slideCount === 0) return;

    const nextIndex = mod(activeIndex + 1, slideCount);
    const nextReel = reels[nextIndex];
    if (!nextReel?.bunnyVideoId) return;

    playAfterIndexChangeRef.current = true;
    setStreamRequest({ videoId: nextReel.bunnyVideoId, autoplay: true });
    setActiveIndex(nextIndex);
  }, [slideCount, activeIndex, reels]);

  const goToPrevious = useCallback(() => {
    if (slideCount === 0) return;
    cancelAutoplay();
    playAfterIndexChangeRef.current = false;
    releaseStream();
    setActiveIndex((current) => mod(current - 1, slideCount));
  }, [slideCount, cancelAutoplay, releaseStream]);

  const goToNext = useCallback(() => {
    if (slideCount === 0) return;
    cancelAutoplay();
    playAfterIndexChangeRef.current = false;
    releaseStream();
    setActiveIndex((current) => mod(current + 1, slideCount));
  }, [slideCount, cancelAutoplay, releaseStream]);

  const handlePlay = useCallback(() => {
    if (activeReel?.bunnyVideoId) {
      requestStream(activeReel.bunnyVideoId, true);
      return;
    }

    void playActiveVideo();
  }, [activeReel?.bunnyVideoId, requestStream, playActiveVideo]);

  const handleVideoPause = useCallback(() => {
    setIsPlaying(false);
    setReelPlaying(false);
  }, [setReelPlaying]);

  const handleActiveVideoClick = useCallback(() => {
    if (!isPlaying) return;

    cancelAutoplay();
    pauseActiveVideo();
  }, [isPlaying, cancelAutoplay, pauseActiveVideo]);

  const handleVideoPlay = useCallback(() => {
    setIsPlaying(true);
    setReelPlaying(true);
  }, [setReelPlaying]);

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
    if (!isInView) {
      releaseStream();
    }
  }, [isInView, releaseStream]);

  useEffect(() => {
    const video = activeVideoRef.current;
    if (video) {
      video.muted = isMuted;
    }

    activeBunnyRef.current?.setMuted(isMuted);
  }, [isMuted, activeIndex, isPlaying]);

  useEffect(() => {
    if (!activeReel?.bunnyVideoId) {
      releaseStream();
    }
  }, [activeReel?.bunnyVideoId, releaseStream]);

  useEffect(() => {
    if (!playAfterIndexChangeRef.current) {
      setIsPlaying(false);
      pauseActiveVideo();
      return;
    }

    playAfterIndexChangeRef.current = false;
    void playActiveVideo();
  }, [activeIndex, playActiveVideo, pauseActiveVideo]);

  useEffect(() => {
    if (playbackRequestId === 0 || slideCount === 0 || !isInView) return;
    if (!activeReel?.bunnyVideoId) return;

    requestStream(activeReel.bunnyVideoId, true);

    const timer = window.setTimeout(() => {
      void playActiveVideo();
    }, SCROLL_PLAY_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [
    playbackRequestId,
    slideCount,
    isInView,
    activeReel?.bunnyVideoId,
    requestStream,
    playActiveVideo,
  ]);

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
    <div
      className={`show-reels__stage${isPlaying ? " show-reels__stage--playing" : ""}`}
      ref={stageRef}
    >
      <div className="show-reels__slides">
        {visibleIndexes.map((reelIndex, position) => {
          const reel = reels[reelIndex];
          const variant = variants[position];
          const isActive = variant === "active";
          const showPoster =
            reel.posterUrl && (!isActive || !shouldShowStream || !reel.bunnyVideoId);

          return (
            <article
              key={`${reel.id}-${position}`}
              className={`show-reels__card show-reels__card--${variant}`}
              onClick={
                isActive && isPlaying && reel.bunnyVideoId
                  ? handleActiveVideoClick
                  : undefined
              }
            >
              {isActive && shouldShowStream && reel.bunnyVideoId ? (
                <ShowReelBunnyPlayer
                  key={`${reel.bunnyVideoId}-${streamRequest?.autoplay ? "play" : "idle"}`}
                  ref={activeBunnyRef}
                  videoId={reel.bunnyVideoId}
                  label={reel.label}
                  isMuted={isMuted}
                  autoplay={streamRequest?.autoplay ?? false}
                  onPlay={handleVideoPlay}
                  onPause={handleVideoPause}
                  onEnded={handleVideoEnded}
                />
              ) : isActive && !reel.bunnyVideoId ? (
                <video
                  ref={activeVideoRef}
                  key={reel.localSrc}
                  className="show-reels__video"
                  src={reel.localSrc}
                  playsInline
                  muted={isMuted}
                  preload="none"
                  aria-label={reel.label}
                  onLoadedData={(event) => {
                    primeVideoFrame(event.currentTarget);
                  }}
                  onPlay={handleVideoPlay}
                  onPause={handleVideoPause}
                  onEnded={handleVideoEnded}
                  onClick={handleActiveVideoClick}
                />
              ) : showPoster ? (
                <img
                  src={isInView ? reel.posterUrl! : undefined}
                  alt=""
                  className="show-reels__poster"
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                />
              ) : !isActive && !reel.bunnyVideoId ? (
                <video
                  key={reel.localSrc}
                  className="show-reels__video"
                  src={isInView ? reel.localSrc : undefined}
                  playsInline
                  muted
                  preload="none"
                  aria-hidden="true"
                  onLoadedData={(event) => {
                    primeVideoFrame(event.currentTarget);
                  }}
                />
              ) : null}
              <div
                className={`show-reels__overlay show-reels__overlay--${variant}`}
              />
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
              {isActive && !isPlaying && !shouldShowStream ? (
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
