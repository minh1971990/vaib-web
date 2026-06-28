import { siteMedia } from "@/config/media";
import { PageHeroSection } from "./page-hero-section";

export function TeamHeroSection() {
  return (
    <PageHeroSection
      title="Team"
      imageSrc={siteMedia.team.hero}
      imagePosition="58% center"
    />
  );
}
