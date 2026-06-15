"use client";

import { inter } from "@/lib/fonts";
import { useShowReelsPlayer } from "@/contexts/show-reels-player-context";

export function ShowreelButton() {
  const { startShowreelPlayback } = useShowReelsPlayer();

  return (
    <button
      type="button"
      className="showreel-button"
      onClick={startShowreelPlayback}
    >
      <span className={`showreel-button__label ${inter.className}`}>
        View Showreel
      </span>
      <svg
        className="showreel-button__arrow"
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M3.5 10H14.5M14.5 10L10 5.5M14.5 10L10 14.5"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
