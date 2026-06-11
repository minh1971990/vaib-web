import { FeaturedWorkCarousel } from "./featured-work-carousel";
import { SectionTitle } from "./section-title";

export function FeaturedWorkSection() {
  return (
    <section className="home-section featured-work">
      <SectionTitle className="section-title-frame--featured-work">Featured Work</SectionTitle>
      <FeaturedWorkCarousel />
    </section>
  );
}
