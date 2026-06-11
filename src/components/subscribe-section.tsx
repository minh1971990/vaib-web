import { interBody } from "@/lib/fonts";
import { SocialLinks } from "./social-links";

export function SubscribeSection() {
  return (
    <section className="banner-section subscribe-section">
      <div className="banner-section__inner">
        <button type="button" className={`subscribe-section__button ${interBody.className}`}>
          Subscribe
        </button>

        <div className="banner-section__content">
          <p className={`banner-section__text ${interBody.className}`}>
            For Creative Campaigns, OOH, TVC, Short Films &amp; Event Productions
          </p>
          <SocialLinks />
        </div>
      </div>
    </section>
  );
}
