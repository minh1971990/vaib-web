import type { ProjectBlog } from "@/types/project-blog";
import { ProjectBlogContent } from "@/components/project-blog-content";
import { ProjectBlogMetaGrid } from "@/components/project-blog-meta-grid";
import { ProjectBlogShare } from "@/components/project-blog-share";
import { ProjectBlogVideo } from "@/components/project-blog-video";

type ProjectBlogArticleProps = {
  blog: ProjectBlog;
};

export function ProjectBlogArticle({ blog }: ProjectBlogArticleProps) {
  const hasMetaBand = Boolean(blog.meta || blog.subtitle?.trim());

  return (
    <article className="project-blog-article">
      {hasMetaBand ? (
        <div className="project-blog-article__meta-band">
          <ProjectBlogMetaGrid meta={blog.meta} description={blog.subtitle} />
        </div>
      ) : null}

      <div className="project-blog-article__intro">
        {blog.videoLink ? (
          <ProjectBlogVideo videoLink={blog.videoLink} title={blog.title} />
        ) : null}

        <ProjectBlogContent blocks={blog.content} variant="gallery" />

        <ProjectBlogShare title={blog.title} />
      </div>
    </article>
  );
}
