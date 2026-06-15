import { SectionTitle } from "./section-title";
import { ShowReelsCarousel } from "./show-reels-carousel";

export function ShowReelsSection() {
  return (
    <section id="showreel" className="home-section show-reels">
      <SectionTitle className="section-title-frame--show-reels">Show Reels</SectionTitle>
      <ShowReelsCarousel />
    </section>
  );
}
