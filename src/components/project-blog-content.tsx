import Image from "next/image";
import type { ProjectBlogBlock } from "@/types/project-blog";
import { resolveProjectBlogMediaPath } from "@/lib/project-blogs";
import { displayFont, interBody } from "@/lib/fonts";

type ProjectBlogContentProps = {
  blocks: ProjectBlogBlock[];
  variant?: "default" | "gallery";
};

export function ProjectBlogContent({
  blocks,
  variant = "default",
}: ProjectBlogContentProps) {
  if (blocks.length === 0) {
    return null;
  }

  const className =
    variant === "gallery"
      ? "project-blog-gallery"
      : `project-blog-content ${interBody.className}`;

  return (
    <div className={className}>
      {blocks.map((block, index) => {
        const key = `${block.type}-${index}`;

        if (variant === "gallery" && block.type !== "image") {
          return null;
        }

        if (block.type === "heading") {
          const Tag = block.level === 3 ? "h3" : "h2";
          return (
            <Tag
              key={key}
              className={`project-blog-content__heading project-blog-content__heading--${block.level} ${displayFont.className}`}
            >
              {block.text}
            </Tag>
          );
        }

        if (block.type === "paragraph") {
          return (
            <p key={key} className="project-blog-content__paragraph">
              {block.text}
            </p>
          );
        }

        if (block.type === "quote") {
          return (
            <figure key={key} className="project-blog-content__quote">
              <blockquote>{block.text}</blockquote>
              {block.attribution ? (
                <figcaption>— {block.attribution}</figcaption>
              ) : null}
            </figure>
          );
        }

        const imageSrc = resolveProjectBlogMediaPath(block.path);

        return (
          <figure
            key={key}
            className={
              variant === "gallery"
                ? "project-blog-gallery__figure"
                : "project-blog-content__figure"
            }
          >
            <div
              className={
                variant === "gallery"
                  ? "project-blog-gallery__image-wrap"
                  : "project-blog-content__image-wrap"
              }
            >
              <Image
                src={imageSrc}
                alt={block.alt ?? ""}
                width={1280}
                height={variant === "gallery" ? 723 : 720}
                sizes={
                  variant === "gallery"
                    ? "(max-width: 768px) 100vw, 1280px"
                    : "(max-width: 768px) 100vw, 800px"
                }
                className={
                  variant === "gallery"
                    ? "project-blog-gallery__image"
                    : "project-blog-content__image"
                }
                style={{ width: "100%", height: "auto", display: "block" }}
              />
            </div>
            {block.caption ? (
              <figcaption
                className={
                  variant === "gallery"
                    ? "project-blog-gallery__caption"
                    : "project-blog-content__caption"
                }
              >
                {block.caption}
              </figcaption>
            ) : null}
          </figure>
        );
      })}
    </div>
  );
}
