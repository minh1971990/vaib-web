import type { Metadata } from "next";
import { TeamHeroSection } from "@/components/team-hero-section";
import { TeamIntroSection } from "@/components/team-intro-section";

export const metadata: Metadata = {
  title: "Team — VAIB",
  description:
    "Meet the VAIB team — bridging the gap between vision and reality.",
};

export default function TeamPage() {
  return (
    <main className="team-page">
      <TeamHeroSection />
      <TeamIntroSection />
    </main>
  );
}
