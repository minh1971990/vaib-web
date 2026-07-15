import Image from "next/image";
import Link from "next/link";
import { ProjectCardSubtitle } from "@/components/project-card-subtitle";
import { ProjectCoverPlaceholder } from "@/components/project-cover-placeholder";
import { isBunnyThumbnailUrl } from "@/lib/bunny-stream";
import type { ProjectBlogListItem } from "@/types/project-blog";
import { displayFont, interBody } from "@/lib/fonts";

function PlayIcon() {
  return (
    <svg width="50" height="50" viewBox="0 0 50 50" fill="none" aria-hidden="true">
      <circle cx="25" cy="25" r="25" fill="white" fillOpacity="0.5" />
      <path d="M21 16L34 25L21 34V16Z" fill="black" />
    </svg>
  );
}

function ChevronDown({ active }: { active?: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4 6L8 10L12 6"
        stroke={active ? "#00F0FF" : "#F0F0F0"}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type ProjectGridCardProps = {
  project: ProjectBlogListItem;
};

export function ProjectGridCard({ project }: ProjectGridCardProps) {
  const useBunnyThumb = isBunnyThumbnailUrl(project.image);

  return (
    <article className="projects-grid-card">
      <div className="projects-grid-card__image">
        {project.image ? (
          <Image
            src={project.image}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
            className="projects-grid-card__img"
            loading="lazy"
            // Bunny CDN blocks server-side fetches without a browser Referer.
            unoptimized={useBunnyThumb}
          />
        ) : (
          <ProjectCoverPlaceholder variant="fill" />
        )}
        {project.hasVideo ? (
          <div className="projects-grid-card__play">
            <PlayIcon />
          </div>
        ) : null}
      </div>

      <div className="projects-grid-card__meta">
        <p className={`projects-grid-card__title ${displayFont.className}`}>
          {project.title}
        </p>
        <div className={`projects-grid-card__footer ${interBody.className}`}>
          <ProjectCardSubtitle text={project.subtitle} />
          <span className="projects-grid-card__divider" aria-hidden="true" />
          <Link href={`/projects/${project.slug}`} className="projects-grid-card__link">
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
    </article>
  );
}

export { ChevronDown };
