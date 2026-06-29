import type { CSSProperties } from "react";
import Link from "next/link";
import { inter, interBody } from "@/lib/fonts";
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

          <div className="contact-section__or" aria-hidden="true">
            <span className="contact-section__or-line" />
            <span className={`contact-section__or-text ${interBody.className}`}>OR</span>
            <span className="contact-section__or-line" />
          </div>

          <Link
            href="/contact"
            className={`showreel-button contact-section__cta ${inter.className}`}
          >
            <span className="showreel-button__label">Contact Us</span>
            <svg
              className="showreel-button__arrow"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3.5 10H14.5M14.5 10L10 5.5M14.5 10L10 14.5"
                stroke="#FFFFFF"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
