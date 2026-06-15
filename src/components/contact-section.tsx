import type { CSSProperties } from "react";
import { interBody } from "@/lib/fonts";
import { siteMedia } from "@/config/media";
import { SocialLinks } from "./social-links";

const contactBackgroundStyle = {
  background: `radial-gradient(25.42% 25.42% at 50% 50%, rgba(0, 0, 0, 0.5688) 0%, rgba(0, 0, 0, 0.72) 100%), url(${siteMedia.contact.background}) center / cover no-repeat`,
} satisfies CSSProperties;

export function ContactSection() {
  return (
    <section
      className="banner-section contact-section"
      style={contactBackgroundStyle}
    >
      <div className="banner-section__inner">
        <h2 className="contact-section__title">Contact</h2>

        <div className="banner-section__content">
          <p className={`banner-section__text ${interBody.className}`}>Built for Brand Vision</p>
          <SocialLinks />
        </div>
      </div>
    </section>
  );
}
