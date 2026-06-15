"use client";

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { getBunnyStreamEmbedUrl } from "@/lib/bunny-stream";

type PlayerjsInstance = {
  on: (event: string, callback: () => void) => void;
  play: () => void;
  pause: () => void;
  mute: () => void;
  unmute: () => void;
};

declare global {
  interface Window {
    playerjs?: {
      Player: new (element: HTMLIFrameElement) => PlayerjsInstance;
    };
  }
}

const PLAYERJS_SCRIPT_ID = "bunny-playerjs";
const PLAYERJS_SRC =
  "https://assets.mediadelivery.net/playerjs/player-0.1.0.min.js";

function loadPlayerJs(): Promise<void> {
  if (typeof window === "undefined") {
    return Promise.resolve();
  }

  if (window.playerjs) {
    return Promise.resolve();
  }

  const existing = document.getElementById(PLAYERJS_SCRIPT_ID);
  if (existing) {
    return new Promise((resolve) => {
      existing.addEventListener("load", () => resolve(), { once: true });
    });
  }

  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.id = PLAYERJS_SCRIPT_ID;
    script.src = PLAYERJS_SRC;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load Player.js"));
    document.head.appendChild(script);
  });
}

export type ShowReelBunnyPlayerHandle = {
  play: () => void;
  pause: () => void;
  setMuted: (muted: boolean) => void;
};

type ShowReelBunnyPlayerProps = {
  videoId: string;
  label: string;
  isMuted: boolean;
  autoplay?: boolean;
  onPlay: () => void;
  onPause: () => void;
  onEnded: () => void;
};

export const ShowReelBunnyPlayer = forwardRef<
  ShowReelBunnyPlayerHandle,
  ShowReelBunnyPlayerProps
>(function ShowReelBunnyPlayer(
  {
    videoId,
    label,
    isMuted,
    autoplay = false,
    onPlay,
    onPause,
    onEnded,
  },
  ref,
) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const playerRef = useRef<PlayerjsInstance | null>(null);
  const pendingPlayRef = useRef(autoplay);
  const [embedSrc, setEmbedSrc] = useState<string | null>(null);

  useEffect(() => {
    pendingPlayRef.current = autoplay;
    setEmbedSrc(
      getBunnyStreamEmbedUrl(videoId, {
        autoplay,
        muted: autoplay ? true : isMuted,
        preload: autoplay,
      }),
    );
  }, [videoId, autoplay]);

  useImperativeHandle(
    ref,
    () => ({
      play: () => {
        pendingPlayRef.current = true;
        playerRef.current?.play();
      },
      pause: () => {
        pendingPlayRef.current = false;
        playerRef.current?.pause();
      },
      setMuted: (muted: boolean) => {
        if (!playerRef.current) return;
        if (muted) {
          playerRef.current.mute();
        } else {
          playerRef.current.unmute();
        }
      },
    }),
    [],
  );

  useEffect(() => {
    if (!embedSrc || !iframeRef.current) return;

    let cancelled = false;

    void loadPlayerJs()
      .then(() => {
        if (cancelled || !iframeRef.current || !window.playerjs) return;

        const player = new window.playerjs.Player(iframeRef.current);
        playerRef.current = player;

        player.on("ready", () => {
          if (cancelled) return;

          if (isMuted) {
            player.mute();
          } else {
            player.unmute();
          }

          player.on("play", onPlay);
          player.on("pause", onPause);
          player.on("ended", onEnded);

          if (!isMuted) {
            player.unmute();
          }

          if (pendingPlayRef.current) {
            player.play();
          }
        });
      })
      .catch(() => {
        // Player.js failed to load — iframe autoplay URL may still work.
      });

    return () => {
      cancelled = true;
      playerRef.current = null;
    };
  }, [embedSrc, isMuted, onEnded, onPause, onPlay]);

  useEffect(() => {
    if (!playerRef.current) return;
    if (isMuted) {
      playerRef.current.mute();
    } else {
      playerRef.current.unmute();
    }
  }, [isMuted]);

  if (!embedSrc) {
    return <div className="show-reels__bunny-player" aria-hidden="true" />;
  }

  return (
    <iframe
      ref={iframeRef}
      src={embedSrc}
      title={label}
      className="show-reels__bunny-player"
      allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
      allowFullScreen
    />
  );
});
