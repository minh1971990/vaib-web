import type { CSSProperties } from "react";
import { siteMedia } from "@/config/media";
import { interBody } from "@/lib/fonts";
import { SocialLinks } from "./social-links";

const subscribeBackgroundStyle = {
  background: `radial-gradient(25.42% 25.42% at 50% 50%, rgba(0, 0, 0, 0.5688) 0%, rgba(0, 0, 0, 0.72) 100%), url(${siteMedia.homepage.hero}) center / cover no-repeat`,
} satisfies CSSProperties;

export function SubscribeSection() {
  return (
    <section className="banner-section subscribe-section" style={subscribeBackgroundStyle}>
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
