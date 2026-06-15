import Image from "next/image";
import { siteMedia } from "@/config/media";
import { displayFont } from "@/lib/fonts";
import { ScrollIndicator } from "./scroll-indicator";
import { ShowreelButton } from "./showreel-button";
import { NavBar } from "./nav-bar";

const SLIDE_COUNT = 5;

export function HeroSection() {
  return (
    <section className="relative mx-auto flex min-h-dvh w-full max-w-[1440px] flex-col items-center justify-center overflow-hidden rounded-br-[80px]">
      <div className="absolute inset-0 z-0">
        <Image
          src={siteMedia.homepage.hero}
          alt=""
          fill
          priority
          className="object-cover object-center brightness-[0.55]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black" />
        <div className="absolute inset-0 bg-black/25" />
      </div>

      <NavBar />

      <div className="relative z-[1] flex w-full max-w-[611px] flex-col items-center gap-[30px] px-4 text-center">
        <h1
          className={`${displayFont.className} w-full max-w-[611px] text-[22px] leading-[29px] tracking-[-0.06em] text-[#f0f0f0] uppercase sm:text-[28px] sm:leading-[37px] md:text-[36px] md:leading-[47px]`}
        >
          <span className="block whitespace-nowrap">We Craft Visuals.</span>
          <span className="block whitespace-nowrap">We Own The Facility.</span>
        </h1>

        <ShowreelButton />
      </div>

      <ScrollIndicator />

      <div
        className="absolute bottom-0 left-1/2 z-[2] flex h-[27px] w-full max-w-[554px] -translate-x-1/2 flex-row items-center justify-center px-[75px] pb-3 pt-2.5"
        role="tablist"
        aria-label="Hero slides"
      >
        <div className="flex h-[5px] items-center gap-[11px]">
          {Array.from({ length: SLIDE_COUNT }, (_, i) => (
            <span
              key={i}
              role="tab"
              aria-selected={i === 0}
              className={`h-[5px] w-[35px] shrink-0 rounded-[4px] ${
                i === 0 ? "bg-[#00F0FF]" : "bg-[#F0F0F0]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
