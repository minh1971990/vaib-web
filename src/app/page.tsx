import { ShowReelsPlayerProvider } from "@/contexts/show-reels-player-context";
import { BackToTopButton } from "@/components/back-to-top-button";
import { ContactSection } from "@/components/contact-section";
import { FeaturedWorkSection } from "@/components/featured-work-section";
import { HeroSection } from "@/components/hero-section";
import { HomeGlows } from "@/components/home-glows";
import { ServicesSection } from "@/components/services-section";
import { ShowReelsSection } from "@/components/show-reels-section";
import { SiteFooter } from "@/components/site-footer";
import { TrustedBySection } from "@/components/trusted-by-section";
import { VisualEcosystemSection } from "@/components/visual-ecosystem-section";

export default function Home() {
  return (
    <ShowReelsPlayerProvider>
      <main className="home-page">
        <HomeGlows />
        <HeroSection />
        <ShowReelsSection />
        <FeaturedWorkSection />
        <TrustedBySection />
        <VisualEcosystemSection />
        <ContactSection />
        <ServicesSection />
        <SiteFooter />
        <BackToTopButton />
      </main>
    </ShowReelsPlayerProvider>
  );
}
