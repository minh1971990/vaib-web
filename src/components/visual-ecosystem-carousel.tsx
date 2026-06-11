"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { interBody } from "@/lib/fonts";
import { CarouselControls } from "./carousel-controls";

const tabs = ["Studio", "Artistry", "Solutions"] as const;

const slides = [
  {
    id: "cyclorama",
    label: "Cyclorama",
    title: "Bridging the Gap Between Vision & Reality",
    description:
      "VAIB là hệ sinh thái sản xuất hình ảnh trọn gói. Chúng tôi kết hợp sức mạnh của Hạ tầng Studio, Đội ngũ Mỹ thuật In-house và Mạng lưới Đạo diễn hàng đầu để hiện thực hóa tầm nhìn thương hiệu của bạn.",
    poster: "/homepage-bg.jpeg",
  },
  {
    id: "studio-a",
    label: "Studio A",
    title: "Professional Studio Complex",
    description:
      "Hệ thống 5 studio chuyên nghiệp với trần cao, ánh sáng đa dạng và không gian linh hoạt cho mọi định dạng sản xuất.",
    poster: "/showreel-mock1.jpeg",
  },
  {
    id: "lighting",
    label: "Lighting Grid",
    title: "Precision Lighting Infrastructure",
    description:
      "Hạ tầng ánh sáng chuẩn quốc tế, hỗ trợ quay phim, chụp ảnh và sản xuất nội dung thương hiệu.",
    poster: "/homepage-bg.jpeg",
  },
  {
    id: "artistry",
    label: "Art Direction",
    title: "In-house Artistry Team",
    description:
      "Đội ngũ mỹ thuật in-house đồng hành từ concept đến set design, đảm bảo tính thẩm mỹ và nhất quán thương hiệu.",
    poster: "/showreel-mock1.jpeg",
  },
  {
    id: "solutions",
    label: "Full Solutions",
    title: "End-to-end Production Solutions",
    description:
      "Giải pháp sản xuất trọn gói cho TVC, OOH, digital campaign và event production.",
    poster: "/homepage-bg.jpeg",
  },
] as const;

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
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("Studio");
  const [activeIndex, setActiveIndex] = useState(0);
  const slide = slides[activeIndex];

  const goToPrevious = useCallback(() => {
    setActiveIndex((current) => mod(current - 1, slides.length));
  }, []);

  const goToNext = useCallback(() => {
    setActiveIndex((current) => mod(current + 1, slides.length));
  }, []);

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
              key={slide.id}
              src={slide.poster}
              alt=""
              fill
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
