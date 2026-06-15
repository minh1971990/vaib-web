"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { interBody } from "@/lib/fonts";
import { useEcosystemPosters } from "@/hooks/use-ecosystem-posters";
import { CarouselControls } from "./carousel-controls";

const tabs = ["Studio", "Artistry", "Solutions"] as const;

function mod(index: number, length: number) {
  return ((index % length) + length) % length;
}

function splitTextHalves(text: string) {
  const words = text.trim().split(/\s+/);
  if (words.length <= 1) {
    const mid = Math.ceil(text.length / 2);
    return { first: text.slice(0, mid), second: text.slice(mid) };
  }

  const splitAt = Math.max(1, Math.floor(words.length / 2));
  return {
    first: words.slice(0, splitAt).join(" "),
    second: words.slice(splitAt).join(" "),
  };
}

function SplitColorText({
  text,
  className,
  as: Tag,
}: {
  text: string;
  className?: string;
  as: "h3" | "p";
}) {
  const { first, second } = splitTextHalves(text);

  return (
    <Tag className={className}>
      <span className="ecosystem-carousel__text-blue">{first}</span>
      {second ? (
        <>
          {" "}
          <span className="ecosystem-carousel__text-white">{second}</span>
        </>
      ) : null}
    </Tag>
  );
}

export function VisualEcosystemCarousel() {
  const slides = useEcosystemPosters();
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("Studio");
  const [activeIndex, setActiveIndex] = useState(0);
  const slide = slides[activeIndex];

  const goToPrevious = useCallback(() => {
    setActiveIndex((current) => mod(current - 1, slides.length));
  }, [slides.length]);

  const goToNext = useCallback(() => {
    setActiveIndex((current) => mod(current + 1, slides.length));
  }, [slides.length]);

  return (
    <>
      <div className="ecosystem-tabs" role="tablist" aria-label="Ecosystem categories">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={activeTab === tab}
            className={`ecosystem-tabs__item ${interBody.className}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="ecosystem-carousel">
        <div className="ecosystem-carousel__image-wrap">
          <div className="ecosystem-carousel__image">
            <Image
              key={slide.poster}
              src={slide.poster}
              alt=""
              fill
              unoptimized
              sizes="750px"
              className="object-cover"
            />
          </div>
          <p className="ecosystem-carousel__label">{slide.label}</p>
        </div>

        <div className="ecosystem-carousel__panel">
          <div className="ecosystem-carousel__card">
            <SplitColorText text={slide.title} className="ecosystem-carousel__title" as="h3" />
            <p className="ecosystem-carousel__description">{slide.description}</p>
          </div>

          <CarouselControls
            slideCount={slides.length}
            activeIndex={activeIndex}
            filledOnHover
            onPrevious={goToPrevious}
            onNext={goToNext}
            onSelectIndex={setActiveIndex}
            className="carousel-controls--ecosystem"
          />
        </div>
      </div>
    </>
  );
}
