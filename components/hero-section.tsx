import { displayFont } from "@/lib/fonts";
import { ScrollIndicator } from "./scroll-indicator";
import { ShowreelButton } from "./showreel-button";

const SLIDE_COUNT = 5;

export function HeroSection() {
  return (
    <section className="relative flex min-h-dvh w-full flex-col items-center justify-center bg-black px-6 py-16">
      <div className="relative z-10 flex w-full max-w-[611px] flex-col items-center gap-12 text-center">
        <h1
          className={`${displayFont.className} w-full text-[22px] leading-[29px] tracking-[-0.06em] text-[#f0f0f0] uppercase sm:text-[28px] sm:leading-[37px] md:text-[36px] md:leading-[47px]`}
        >
          <span className="block whitespace-nowrap">We Craft Visuals.</span>
          <span className="block whitespace-nowrap">We Own The Facility.</span>
        </h1>

        <ShowreelButton />
      </div>

      <ScrollIndicator />

      <div
        className="absolute bottom-6 left-1/2 z-[1] flex -translate-x-1/2 items-center gap-2"
        role="tablist"
        aria-label="Hero slides"
      >
        {Array.from({ length: SLIDE_COUNT }, (_, i) => (
          <span
            key={i}
            role="tab"
            aria-selected={i === 0}
            className={`h-0.5 rounded-full transition-colors ${
              i === 0 ? "w-8 bg-vaib-cyan" : "w-5 bg-white/60"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
