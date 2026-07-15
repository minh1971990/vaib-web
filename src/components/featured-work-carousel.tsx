"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";
import { ProjectCardSubtitle } from "@/components/project-card-subtitle";
import { ProjectCoverPlaceholder } from "@/components/project-cover-placeholder";
import { isBunnyThumbnailUrl } from "@/lib/bunny-stream";
import { displayFont, interBody } from "@/lib/fonts";
import type { ProjectBlogListItem } from "@/types/project-blog";
import { CarouselControls } from "./carousel-controls";

type FeaturedWorkCarouselProps = {
  projects: ProjectBlogListItem[];
};

function mod(index: number, length: number) {
  return ((index % length) + length) % length;
}

function FeaturedWorkImage({
  src,
  sizes,
  priority = false,
}: {
  src?: string;
  sizes: string;
  priority?: boolean;
}) {
  if (!src) {
    return <ProjectCoverPlaceholder variant="fill" />;
  }

  return (
    <Image
      src={src}
      alt=""
      fill
      sizes={sizes}
      priority={priority}
      className="object-cover"
      unoptimized={isBunnyThumbnailUrl(src)}
    />
  );
}

function ProjectMeta({
  project,
  active,
  large,
}: {
  project: ProjectBlogListItem;
  active: boolean;
  large?: boolean;
}) {
  return (
    <div className={`project-card__meta${large ? " project-card__meta--large" : ""}`}>
      <p
        className={`project-card__title ${displayFont.className}${active ? " project-card__title--active" : ""}`}
      >
        {project.title}
      </p>
      <div className={`project-card__footer ${interBody.className}`}>
        <ProjectCardSubtitle text={project.subtitle} />
        <span className="project-card__divider" aria-hidden="true" />
        <Link
          href={`/projects/${project.slug}`}
          className={`project-card__link${active ? " project-card__link--active" : ""}`}
        >
          Chi tiết
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path
              d="M3.5 10H14.5M14.5 10L10 5.5M14.5 10L10 14.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>
    </div>
  );
}

export function FeaturedWorkCarousel({ projects }: FeaturedWorkCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const slideCount = projects.length;
  const featured = projects[activeIndex];

  const compactProjects = [1, 2, 3].map((offset) => projects[mod(activeIndex + offset, slideCount)]);

  const goToPrevious = useCallback(() => {
    setActiveIndex((current) => mod(current - 1, slideCount));
  }, [slideCount]);

  const goToNext = useCallback(() => {
    setActiveIndex((current) => mod(current + 1, slideCount));
  }, [slideCount]);

  if (!featured) {
    return null;
  }

  return (
    <div className="featured-work__grid">
      <article className="project-card project-card--featured">
        <div className="project-card__image project-card__image--featured">
          <FeaturedWorkImage src={featured.image} sizes="550px" priority />
          <div className="project-card__image-gradient" />
          <ProjectMeta project={featured} active large />
        </div>
      </article>

      <div className="featured-work__carousel">
        <div className="featured-work__track">
          {compactProjects.map((project) => (
            <article key={project.id} className="project-card project-card--compact">
              <div className="project-card__image project-card__image--compact">
                <FeaturedWorkImage src={project.image} sizes="400px" />
              </div>
              <ProjectMeta project={project} active={false} />
            </article>
          ))}
        </div>

        <CarouselControls
          slideCount={slideCount}
          activeIndex={activeIndex}
          filledOnHover
          onPrevious={goToPrevious}
          onNext={goToNext}
          onSelectIndex={setActiveIndex}
        />
      </div>
    </div>
  );
}
