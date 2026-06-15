"use client";

import { useEffect, useState } from "react";
import { VaibLogoLoader } from "@/components/vaib-logo-loader";

const MIN_DISPLAY_MS = 1600;
const FADE_MS = 700;

function waitForPageReady() {
  const fontsReady =
    typeof document !== "undefined" && document.fonts
      ? document.fonts.ready
      : Promise.resolve();

  const loadReady = new Promise<void>((resolve) => {
    if (document.readyState === "complete") {
      resolve();
      return;
    }

    window.addEventListener("load", () => resolve(), { once: true });
  });

  return Promise.all([fontsReady, loadReady]);
}

export function VaibLoadingScreen() {
  const [phase, setPhase] = useState<"visible" | "fading" | "hidden">("visible");

  useEffect(() => {
    const startedAt = Date.now();
    let fadeTimer: number | undefined;
    let hideTimer: number | undefined;

    document.body.classList.add("vaib-loading-active");

    void waitForPageReady().then(() => {
      const elapsed = Date.now() - startedAt;
      const wait = Math.max(0, MIN_DISPLAY_MS - elapsed);

      fadeTimer = window.setTimeout(() => {
        setPhase("fading");
        document.body.classList.remove("vaib-loading-active");

        hideTimer = window.setTimeout(() => {
          setPhase("hidden");
        }, FADE_MS);
      }, wait);
    });

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
      document.body.classList.remove("vaib-loading-active");
    };
  }, []);

  if (phase === "hidden") {
    return null;
  }

  return (
    <div
      className={`vaib-loading-screen${phase === "fading" ? " vaib-loading-screen--fading" : ""}`}
      aria-hidden={phase === "fading"}
      aria-live="polite"
      aria-busy={phase === "visible"}
    >
      <div className="vaib-loading-screen__frame">
        <span className="vaib-loading-screen__ring" aria-hidden />
        <VaibLogoLoader size="hero" />
      </div>
    </div>
  );
}
