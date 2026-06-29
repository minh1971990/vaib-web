import type { Metadata } from "next";
import { BackToTopButton } from "@/components/back-to-top-button";
import { ContactFormSection } from "@/components/contact-form-section";
import { ContactHeroSection } from "@/components/contact-hero-section";
import { HomeAmbientRegion } from "@/components/home-ambient-region";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Contact — VAIB",
  description: "Get in touch with VAIB — head office, hotline, and social channels.",
};

export default function ContactPage() {
  return (
    <main className="projects-page contact-page">
      <ContactHeroSection />
      <HomeAmbientRegion>
        <div className="page-content contact-page__content">
          <ContactFormSection />
        </div>
        <SiteFooter />
      </HomeAmbientRegion>
      <BackToTopButton />
    </main>
  );
}
