import type { Metadata } from "next";
import { BackToTopButton } from "@/components/back-to-top-button";
import { HomeAmbientRegion } from "@/components/home-ambient-region";
import { ProjectsGlows } from "@/components/projects-glows";
import { ServicesHeroSection } from "@/components/services-hero-section";
import { ServicesPageContent } from "@/components/services-page-content";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Services — VAIB",
  description:
    "VAIB services — visual craft production, studio facilities, and rental.",
};

export default function ServicesPage() {
  return (
    <main className="projects-page services-page">
      <ServicesHeroSection />
      <HomeAmbientRegion>
        <div className="page-content services-page__content">
          <ProjectsGlows />
          <ServicesPageContent />
        </div>
        <SiteFooter />
      </HomeAmbientRegion>
      <BackToTopButton />
    </main>
  );
}
