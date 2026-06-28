import type { Metadata } from "next";
import { BackToTopButton } from "@/components/back-to-top-button";
import { HomeAmbientRegion } from "@/components/home-ambient-region";
import { ProjectsHeroSection } from "@/components/projects-hero-section";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Projects — VAIB",
  description: "Explore VAIB production projects and brand work.",
};

export default function ProjectsPage() {
  return (
    <main className="projects-page">
      <ProjectsHeroSection />
      <HomeAmbientRegion>
        <SiteFooter />
      </HomeAmbientRegion>
      <BackToTopButton />
    </main>
  );
}
