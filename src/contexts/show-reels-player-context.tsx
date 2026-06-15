"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type ShowReelsPlayerContextValue = {
  isAutoplaySession: boolean;
  playbackRequestId: number;
  startShowreelPlayback: () => void;
  cancelAutoplay: () => void;
};

const ShowReelsPlayerContext = createContext<ShowReelsPlayerContextValue | null>(
  null,
);

export function ShowReelsPlayerProvider({ children }: { children: ReactNode }) {
  const [isAutoplaySession, setIsAutoplaySession] = useState(false);
  const [playbackRequestId, setPlaybackRequestId] = useState(0);

  const startShowreelPlayback = useCallback(() => {
    const section = document.getElementById("showreel");
    section?.scrollIntoView({ behavior: "smooth", block: "center" });

    setIsAutoplaySession(true);
    setPlaybackRequestId((current) => current + 1);
  }, []);

  const cancelAutoplay = useCallback(() => {
    setIsAutoplaySession(false);
  }, []);

  const value = useMemo(
    () => ({
      isAutoplaySession,
      playbackRequestId,
      startShowreelPlayback,
      cancelAutoplay,
    }),
    [isAutoplaySession, playbackRequestId, startShowreelPlayback, cancelAutoplay],
  );

  return (
    <ShowReelsPlayerContext.Provider value={value}>
      {children}
    </ShowReelsPlayerContext.Provider>
  );
}

export function useShowReelsPlayer() {
  const context = useContext(ShowReelsPlayerContext);
  if (!context) {
    throw new Error("useShowReelsPlayer must be used within ShowReelsPlayerProvider");
  }
  return context;
}
