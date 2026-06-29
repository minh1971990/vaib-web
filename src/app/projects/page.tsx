import type { Metadata } from "next";
import { BackToTopButton } from "@/components/back-to-top-button";
import { HomeAmbientRegion } from "@/components/home-ambient-region";
import { ProjectsGlows } from "@/components/projects-glows";
import { ProjectsHeroSection } from "@/components/projects-hero-section";
import { ProjectsSection } from "@/components/projects-section";
import { SiteFooter } from "@/components/site-footer";
import {
  getPublishedProjectBlogs,
} from "@/lib/project-blogs";

export const metadata: Metadata = {
  title: "Projects — VAIB",
  description: "Explore VAIB production projects and brand work.",
};

export const revalidate = 60;

export default async function ProjectsPage() {
  const projects = await getPublishedProjectBlogs();

  return (
    <main className="projects-page">
      <ProjectsHeroSection />
      <HomeAmbientRegion>
        <div className="page-content projects-content">
          <ProjectsGlows />
          <ProjectsSection projects={projects} />
        </div>
        <SiteFooter />
      </HomeAmbientRegion>
      <BackToTopButton />
    </main>
  );
}
