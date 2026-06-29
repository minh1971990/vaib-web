import { siteMedia } from "@/config/media";
import { PageHeroSection } from "./page-hero-section";

export function ProjectsHeroSection() {
  return (
    <PageHeroSection
      title="Projects"
      imageSrc={siteMedia.projects.hero}
      imagePosition="center"
    />
  );
}
