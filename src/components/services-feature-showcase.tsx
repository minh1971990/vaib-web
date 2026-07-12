"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";
import type { ServicesShowcaseSlide } from "@/data/services-page-data";
import { displayFont, inter } from "@/lib/fonts";
import { CarouselControls } from "./carousel-controls";

function mod(index: number, length: number) {
  return ((index % length) + length) % length;
}

type ServicesFeatureShowcaseProps = {
  slides: ServicesShowcaseSlide[];
  ctaLabel?: string;
  ctaHref?: string;
  showControls?: boolean;
};

export function ServicesFeatureShowcase({
  slides,
  ctaLabel,
  ctaHref = "/contact",
  showControls = false,
}: ServicesFeatureShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const slide = slides[activeIndex] ?? slides[0];

  const goToPrevious = useCallback(() => {
    setActiveIndex((current) => mod(current - 1, slides.length));
  }, [slides.length]);

  const goToNext = useCallback(() => {
    setActiveIndex((current) => mod(current + 1, slides.length));
  }, [slides.length]);

  if (!slide) {
    return null;
  }

  const titleParts = splitTitle(slide.title);

  return (
    <div className="services-feature">
      <div className="services-feature__media">
        <div className="services-feature__image">
          <Image
            key={slide.poster}
            src={slide.poster}
            alt=""
            fill
            unoptimized
            sizes="(min-width: 1024px) 750px, 100vw"
            className="object-cover"
          />
        </div>
        <p className="services-feature__label">{slide.label}</p>
      </div>

      <div className="services-feature__aside">
        <div className="services-feature__card">
          <h3 className={`services-feature__card-title ${displayFont.className}`}>
            <span className="services-feature__card-title-accent">{titleParts.accent}</span>
            {titleParts.rest ? (
              <>
                {" "}
                <span className="services-feature__card-title-rest">{titleParts.rest}</span>
              </>
            ) : null}
          </h3>
          <p className="services-feature__card-description">{slide.description}</p>

          {ctaLabel ? (
            <Link href={ctaHref} className={`showreel-button services-feature__cta ${inter.className}`}>
              <span className="showreel-button__label">{ctaLabel}</span>
              <ArrowIcon />
            </Link>
          ) : null}
        </div>

        {showControls && slides.length > 1 ? (
          <CarouselControls
            slideCount={slides.length}
            activeIndex={activeIndex}
            filledOnHover
            onPrevious={goToPrevious}
            onNext={goToNext}
            onSelectIndex={setActiveIndex}
            className="carousel-controls--ecosystem"
          />
        ) : null}
      </div>
    </div>
  );
}

function splitTitle(title: string) {
  const words = title.trim().split(/\s+/);
  if (words.length <= 1) {
    const mid = Math.ceil(title.length / 2);
    return { accent: title.slice(0, mid), rest: title.slice(mid) };
  }

  const splitAt = Math.max(1, Math.floor(words.length / 2));
  return {
    accent: words.slice(0, splitAt).join(" "),
    rest: words.slice(splitAt).join(" "),
  };
}

function ArrowIcon() {
  return (
    <svg className="showreel-button__arrow" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M3.5 10H14.5M14.5 10L10 5.5M14.5 10L10 14.5"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
