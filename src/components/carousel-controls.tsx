type CarouselControlsProps = {
  slideCount?: number;
  activeIndex?: number;
  showDots?: boolean;
  className?: string;
  /** Both arrows outline by default; cyan fill on hover (Show Reels). */
  filledOnHover?: boolean;
  onPrevious?: () => void;
  onNext?: () => void;
  onSelectIndex?: (index: number) => void;
};

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={direction === "left" ? "M15 6L9 12L15 18" : "M9 6L15 12L9 18"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CarouselControls({
  slideCount = 5,
  activeIndex = 0,
  showDots = true,
  className = "",
  filledOnHover = false,
  onPrevious,
  onNext,
  onSelectIndex,
}: CarouselControlsProps) {
  const btnClass = filledOnHover
    ? "carousel-btn carousel-btn--outline carousel-btn--hover-fill"
    : "carousel-btn carousel-btn--outline";
  const nextBtnClass = filledOnHover
    ? btnClass
    : "carousel-btn carousel-btn--filled";

  return (
    <div className={`carousel-controls${className ? ` ${className}` : ""}`}>
      <div className="carousel-controls__arrows">
        <button type="button" className={btnClass} aria-label="Previous" onClick={onPrevious}>
          <ArrowIcon direction="left" />
        </button>
        <button
          type="button"
          className={filledOnHover ? btnClass : nextBtnClass}
          aria-label="Next"
          onClick={onNext}
        >
          <ArrowIcon direction="right" />
        </button>
      </div>
      {showDots && (
        <div className="carousel-dots" role="tablist" aria-label="Slides">
          {Array.from({ length: slideCount }, (_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === activeIndex}
              aria-label={`Go to slide ${i + 1}`}
              className={`carousel-dot${i === activeIndex ? " carousel-dot--active" : ""}`}
              onClick={() => onSelectIndex?.(i)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
