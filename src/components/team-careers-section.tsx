import Image from "next/image";
import {
  careersFitCards,
  careersHighlights,
  careersIntro,
} from "@/data/team-careers";
import { siteMedia } from "@/config/media";
import { displayFont, interBody } from "@/lib/fonts";
import { TeamBenefitIcon } from "./team-benefit-icon";

function BenefitCard({
  text,
  variant,
  icon,
  tall,
}: {
  text: string;
  variant: "accent" | "blue" | "dark";
  icon: "project" | "team" | "user" | "skill" | "clock" | "diamond";
  tall?: boolean;
}) {
  return (
    <article
      className={`service-card team-benefit-card team-benefit-card--${variant}${tall ? " team-benefit-card--tall" : ""}`}
    >
      <div className="team-benefit-card__icon">
        <TeamBenefitIcon name={icon} />
      </div>
      <p className={`team-benefit-card__text ${interBody.className}`}>{text}</p>
    </article>
  );
}

export function TeamCareersSection() {
  return (
    <section className="home-section team-careers" aria-labelledby="team-careers-heading">
      <div className="team-section-heading team-section-heading--wide">
        <h2 id="team-careers-heading" className={`team-careers__title ${displayFont.className}`}>
          <span className="ecosystem-header__title-light">Careers </span>
          <span className="ecosystem-header__title-accent">@ VAIB</span>
        </h2>
        <p className={`team-section-heading__subtitle ${interBody.className}`}>
          {careersIntro}
        </p>
      </div>

      <div className="team-careers__highlights">
        <div className="team-careers__photo-ring">
          <div className="team-careers__photo">
            <Image
              src={siteMedia.team.hero}
              alt="VAIB team at work"
              fill
              className="object-cover"
              sizes="500px"
            />
          </div>
        </div>

        <div className="team-careers__highlight-cards">
          {careersHighlights.map((card) => (
            <BenefitCard
              key={card.id}
              text={card.text}
              variant={card.variant}
              icon={card.icon}
              tall
            />
          ))}
        </div>
      </div>

      <div className="team-careers__fit">
        <p className={`team-careers__fit-label ${interBody.className}`}>
          Chúng tôi phù hợp với bạn nếu:
        </p>
        <div className="team-careers__fit-cards">
          {careersFitCards.map((card) => (
            <BenefitCard
              key={card.id}
              text={card.text}
              variant={card.variant}
              icon={card.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
