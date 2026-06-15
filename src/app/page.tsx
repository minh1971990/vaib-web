import { ShowReelsPlayerProvider } from "@/contexts/show-reels-player-context";
import { BackToTopButton } from "@/components/back-to-top-button";
import { ContactSection } from "@/components/contact-section";
import { FeaturedWorkSection } from "@/components/featured-work-section";
import { HeroSection } from "@/components/hero-section";
import { HomeAmbientRegion } from "@/components/home-ambient-region";
import { HomeGlows } from "@/components/home-glows";
import { HomePageShell } from "@/components/home-page-shell";
import { ServicesSection } from "@/components/services-section";
import { ShowReelsSection } from "@/components/show-reels-section";
import { SiteFooter } from "@/components/site-footer";
import { TrustedBySection } from "@/components/trusted-by-section";
import { VisualEcosystemSection } from "@/components/visual-ecosystem-section";

export default function Home() {
  return (
    <ShowReelsPlayerProvider>
      <HomePageShell>
        <HomeGlows />
        <HeroSection />
        <ShowReelsSection />
        <FeaturedWorkSection />
        <TrustedBySection />
        <VisualEcosystemSection />
        <ContactSection />
        <HomeAmbientRegion>
          <ServicesSection />
          <SiteFooter />
        </HomeAmbientRegion>
        <BackToTopButton />
      </HomePageShell>
    </ShowReelsPlayerProvider>
  );
}
