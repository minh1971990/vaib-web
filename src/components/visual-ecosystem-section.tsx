import { interBody } from "@/lib/fonts";
import { VisualEcosystemCarousel } from "./visual-ecosystem-carousel";
import { VisualEcosystemSeeMore } from "./visual-ecosystem-see-more";

export function VisualEcosystemSection() {
  return (
    <section className="home-section visual-ecosystem">
      <div className="ecosystem-header">
        <h2 className="ecosystem-header__title">
          <span className="ecosystem-header__title-light">The Visual </span>
          <span className="ecosystem-header__title-accent">Ecosystem</span>
        </h2>
        <p className={`ecosystem-header__subtitle ${interBody.className}`}>
          Everything you need to craft the perfect shot.
        </p>
      </div>

      <VisualEcosystemCarousel />
      <VisualEcosystemSeeMore />
    </section>
  );
}
