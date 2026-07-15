"use client";

import { useEffect, useRef, useState } from "react";

type ProjectCardSubtitleProps = {
  text?: string;
};

export function ProjectCardSubtitle({ text }: ProjectCardSubtitleProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const [overflows, setOverflows] = useState(false);
  const label = text?.trim() ?? "";

  useEffect(() => {
    function measure() {
      const container = containerRef.current;
      const measureEl = measureRef.current;
      if (!container || !measureEl) {
        setOverflows(false);
        return;
      }
      setOverflows(measureEl.scrollWidth > container.clientWidth + 1);
    }

    measure();
    const observer = new ResizeObserver(measure);
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    return () => observer.disconnect();
  }, [label]);

  if (!label) {
    return <div className="project-card-subtitle" aria-hidden="true" />;
  }

  return (
    <div
      ref={containerRef}
      className={`project-card-subtitle${overflows ? " project-card-subtitle--marquee" : ""}`}
      title={label}
    >
      <span ref={measureRef} className="project-card-subtitle__static">
        {label}
      </span>
      {overflows ? (
        <div className="project-card-subtitle__track" aria-hidden="true">
          <span className="project-card-subtitle__text">{label}</span>
          <span className="project-card-subtitle__text">{label}</span>
        </div>
      ) : null}
    </div>
  );
}
