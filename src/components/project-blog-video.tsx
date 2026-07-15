"use client";

import { getBunnyStreamEmbedUrl } from "@/lib/bunny-stream";

type ProjectBlogVideoProps = {
  videoId: string;
  title: string;
};

export function ProjectBlogVideo({ videoId, title }: ProjectBlogVideoProps) {
  const embedUrl = getBunnyStreamEmbedUrl(videoId, {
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
