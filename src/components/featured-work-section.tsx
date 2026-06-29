import { FeaturedWorkCarousel } from "./featured-work-carousel";
import { SectionTitle } from "./section-title";
import { getFeaturedProjectBlogs } from "@/lib/project-blogs";

export async function FeaturedWorkSection() {
  const projects = await getFeaturedProjectBlogs();

  if (projects.length === 0) {
    return null;
  }

  return (
    <section className="home-section featured-work">
      <SectionTitle className="section-title-frame--featured-work">Featured Work</SectionTitle>
      <FeaturedWorkCarousel projects={projects} />
    </section>
  );
}
