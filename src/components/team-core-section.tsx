import Image from "next/image";
import { teamMembers } from "@/data/team-members";
import { inter, interBody } from "@/lib/fonts";
import { SectionTitle } from "./section-title";

export function TeamCoreSection() {
  return (
    <section className="home-section team-core" aria-labelledby="team-core-heading">
      <div className="team-section-heading">
        <SectionTitle className="section-title-frame--team-core">
          Core Team
        </SectionTitle>
        <p className={`team-section-heading__subtitle ${interBody.className}`}>
          Everything you need to craft the perfect shot.
        </p>
      </div>

      <ul className="team-core__grid">
        {teamMembers.map((member) => (
          <li key={member.id}>
            <article className="team-member-card">
              <div className="team-member-card__photo">
                <Image
                  src={member.photo}
                  alt={member.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 285px"
                />
              </div>
              <div className="team-member-card__body">
                <h3 className={`team-member-card__name ${inter.className}`}>
                  {member.name}
                </h3>
                <p className={`team-member-card__role ${interBody.className}`}>
                  {member.role}
                </p>
                <p className={`team-member-card__bio ${interBody.className}`}>
                  {member.bio}
                </p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
