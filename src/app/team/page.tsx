import type { Metadata } from "next";
import { BackToTopButton } from "@/components/back-to-top-button";
import { HomeAmbientRegion } from "@/components/home-ambient-region";
import { SiteFooter } from "@/components/site-footer";
import { TeamCareersSection } from "@/components/team-careers-section";
import { TeamCoreSection } from "@/components/team-core-section";
import { TeamGlows } from "@/components/team-glows";
import { TeamHeroSection } from "@/components/team-hero-section";
import { TeamIntroSection } from "@/components/team-intro-section";
import { TeamJobsSection } from "@/components/team-jobs-section";
import { JOB_POSTINGS_REVALIDATE_SECONDS } from "@/lib/job-postings";

export const metadata: Metadata = {
  title: "Team — VAIB",
  description:
    "Meet the VAIB team — bridging the gap between vision and reality.",
};

export const revalidate = JOB_POSTINGS_REVALIDATE_SECONDS;

export default function TeamPage() {
  return (
    <main className="team-page">
      <TeamHeroSection />
      <HomeAmbientRegion>
        <div className="team-content">
          <TeamGlows />
          <TeamIntroSection />
          <TeamCoreSection />
          <TeamCareersSection />
          <TeamJobsSection />
        </div>
        <SiteFooter />
      </HomeAmbientRegion>
      <BackToTopButton />
    </main>
  );
}
