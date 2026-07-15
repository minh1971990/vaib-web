import type { ProjectBlog } from "@/types/project-blog";
import { ProjectBlogContent } from "@/components/project-blog-content";
import { ProjectBlogMetaGrid } from "@/components/project-blog-meta-grid";
import { ProjectBlogShare } from "@/components/project-blog-share";
import { ProjectBlogVideo } from "@/components/project-blog-video";
import { displayFont } from "@/lib/fonts";

type ProjectBlogArticleProps = {
  blog: ProjectBlog;
};

function getDisplayTitle(blog: ProjectBlog): string {
  if (blog.displayTitle) {
    return blog.displayTitle;
  }

  return blog.subtitle ? `${blog.title} ${blog.subtitle}` : blog.title;
}

export function ProjectBlogArticle({ blog }: ProjectBlogArticleProps) {
  const displayTitle = getDisplayTitle(blog);
  const shareTitle = displayTitle;

  return (
    <article className="project-blog-article">
      {blog.meta ? (
        <div className="project-blog-article__meta-band">
          <ProjectBlogMetaGrid meta={blog.meta} />
        </div>
      ) : null}

      <div className="project-blog-article__intro">
        <header className="project-blog-article__hero">
          <h1 className={`project-blog-article__title ${displayFont.className}`}>
            {displayTitle}
          </h1>
        </header>

        {blog.bunnyVideoId ? (
          <ProjectBlogVideo videoId={blog.bunnyVideoId} title={displayTitle} />
        ) : null}

        <ProjectBlogContent blocks={blog.content} variant="gallery" />

        <ProjectBlogShare title={shareTitle} />
      </div>
    </article>
  );
}
