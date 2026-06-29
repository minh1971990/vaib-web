import { siteMedia } from "@/config/media";
import { PageHeroSection } from "./page-hero-section";

export function ContactHeroSection() {
  return (
    <PageHeroSection
      title="Contact"
      imageSrc={siteMedia.contact.hero}
      imagePosition="center"
    />
  );
}
