import Image from "next/image";
import { siteMedia } from "@/config/media";
import { displayFont } from "@/lib/fonts";
import { NavBar } from "./nav-bar";

export function TeamHeroSection() {
  return (
    <section className="team-hero">
      <div className="team-hero__media" aria-hidden="true">
        <Image
          src={siteMedia.team.hero}
          alt=""
          fill
          priority
          className="team-hero__image"
          sizes="100vw"
        />
        <div className="team-hero__gradient" />
      </div>

      <NavBar />

      <div className="team-hero__content">
        <h1 className={`team-hero__title ${displayFont.className}`}>Team</h1>
      </div>
    </section>
  );
}
