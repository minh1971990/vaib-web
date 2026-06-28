"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { teamSlideImages } from "@/data/team-slides";
import { HomeAmbientRegion } from "@/components/home-ambient-region";
import { CarouselControls } from "@/components/carousel-controls";
import { inter, interBody } from "@/lib/fonts";

function mod(index: number, length: number) {
  return ((index % length) + length) % length;
}

export function TeamIntroSection() {
  const slideCount = teamSlideImages.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = teamSlideImages[activeIndex];

  const goToPrevious = useCallback(() => {
    setActiveIndex((current) => mod(current - 1, slideCount));
  }, [slideCount]);

  const goToNext = useCallback(() => {
    setActiveIndex((current) => mod(current + 1, slideCount));
  }, [slideCount]);

  return (
    <HomeAmbientRegion>
      <section
        className="home-section team-intro"
        aria-labelledby="team-intro-heading"
      >
        <div className="team-intro__stage">
          <div className="team-intro__copy">
            <div className="ecosystem-carousel__card">
              <h2 id="team-intro-heading" className="ecosystem-carousel__title">
                <span className="ecosystem-header__title-light">
                  Bridging The Gap Between{" "}
                </span>
                <span className="ecosystem-header__title-accent">
                  Vision &amp; Reality
                </span>
              </h2>
              <p
                className={`ecosystem-carousel__description ${interBody.className}`}
              >
                VAIB là hệ sinh thái sản xuất hình ảnh trọn gói. Chúng tôi kết
                hợp sức mạnh của Hạ tầng Studio, Đội ngũ Mỹ thuật In-house và
                Mạng lưới Đạo diễn hàng đầu để hiện thực hóa tầm nhìn thương
                hiệu của bạn.
              </p>
            </div>

            <button
              type="button"
              className={`showreel-button team-intro__cta ${inter.className}`}
            >
              <span>Read Our Story</span>
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M3.5 10H14.5M14.5 10L10 5.5M14.5 10L10 14.5"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          <div className="team-intro__carousel">
            <CarouselControls
              className="carousel-controls--ecosystem carousel-controls--team-intro"
              showDots={false}
              filledOnHover
              slideCount={slideCount}
              activeIndex={activeIndex}
              onPrevious={goToPrevious}
              onNext={goToNext}
            />

            <div className="team-intro__image ecosystem-carousel__image">
              <Image
                key={activeSlide}
                src={activeSlide}
                alt="VAIB team"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 750px"
              />
            </div>
          </div>
        </div>
      </section>
    </HomeAmbientRegion>
  );
}
