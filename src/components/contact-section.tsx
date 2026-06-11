import { interBody } from "@/lib/fonts";
import { SocialLinks } from "./social-links";

export function ContactSection() {
  return (
    <section className="banner-section contact-section">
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
