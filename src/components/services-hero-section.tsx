import { siteMedia } from "@/config/media";
import { PageHeroSection } from "./page-hero-section";

export function ServicesHeroSection() {
  return (
    <PageHeroSection
      title="Services"
      imageSrc={siteMedia.services.hero}
      imagePosition="center"
    />
  );
}
