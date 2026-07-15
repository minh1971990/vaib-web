"use client";

import { resolveBunnyEmbedUrl } from "@/lib/bunny-stream";

type ProjectBlogVideoProps = {
  videoLink: string;
  title: string;
};

export function ProjectBlogVideo({ videoLink, title }: ProjectBlogVideoProps) {
  const embedUrl = resolveBunnyEmbedUrl(videoLink, {
    autoplay: false,
    muted: false,
    preload: true,
  });

  if (!embedUrl) {
    return null;
  }

  return (
    <div className="project-blog-video">
      <div className="project-blog-video__frame">
        <iframe
          src={embedUrl}
          title={title}
          className="project-blog-video__player"
          allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
          allowFullScreen
        />
      </div>
    </div>
  );
}
