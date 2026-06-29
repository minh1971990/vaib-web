import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackToTopButton } from "@/components/back-to-top-button";
import { FeaturedWorkSection } from "@/components/featured-work-section";
import { HomeAmbientRegion } from "@/components/home-ambient-region";
import { PageHeroSection } from "@/components/page-hero-section";
import { ProjectBlogArticle } from "@/components/project-blog-article";
import { ProjectBlogDetailGlows } from "@/components/project-blog-detail-glows";
import { SiteFooter } from "@/components/site-footer";
import { siteMedia } from "@/config/media";
import {
  getProjectBlogBySlug,
  getPublishedProjectBlogSlugs,
} from "@/lib/project-blogs";
import type { ProjectBlog } from "@/types/project-blog";

type ProjectBlogPageProps = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 60;

export async function generateStaticParams() {
  const slugs = await getPublishedProjectBlogSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectBlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getProjectBlogBySlug(slug);

  if (!blog) {
    return { title: "Project — VAIB" };
  }

  const title = blog.displayTitle ?? blog.subtitle
    ? `${blog.title} ${blog.subtitle ?? ""}`.trim()
    : blog.title;

  return {
    title: `${title} — VAIB`,
    description: blog.excerpt ?? `Project case study: ${title}`,
  };
}

function getHeroTitle(blog: ProjectBlog): string {
  if (blog.displayTitle) {
    return blog.displayTitle;
  }

  return blog.subtitle ? `${blog.title} ${blog.subtitle}` : blog.title;
}

export default async function ProjectBlogPage({ params }: ProjectBlogPageProps) {
  const { slug } = await params;
  const blog = await getProjectBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  const heroTitle = getHeroTitle(blog);

  return (
    <main className="projects-page project-blog-page">
      <PageHeroSection
        title={heroTitle}
        imageSrc={siteMedia.projects.hero}
        imagePosition="center"
      />
      <HomeAmbientRegion>
        <div className="page-content project-blog-page__content">
          <ProjectBlogDetailGlows />
          <section className="home-section project-blog-section">
            <ProjectBlogArticle blog={blog} />
          </section>
        </div>
        <FeaturedWorkSection />
        <SiteFooter />
      </HomeAmbientRegion>
      <BackToTopButton />
    </main>
  );
}
