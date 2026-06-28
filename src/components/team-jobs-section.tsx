import Image from "next/image";
import Link from "next/link";
import { teamJobs } from "@/data/team-jobs";
import { displayFont, inter, interBody } from "@/lib/fonts";

export function TeamJobsSection() {
  return (
    <section className="home-section team-jobs" aria-labelledby="team-jobs-heading">
      <div className="team-section-heading team-section-heading--wide">
        <h2 id="team-jobs-heading" className={`team-jobs__title ${displayFont.className}`}>
          <span className="ecosystem-header__title-light">Vi Tri </span>
          <span className="ecosystem-header__title-accent">Tuyen Dung</span>
        </h2>
        <p className={`team-section-heading__subtitle ${interBody.className}`}>
          Các vị trí đang tuyển dụng tại VAIB
        </p>
      </div>

      <div className="team-jobs__grid">
        {teamJobs.map((job) => (
          <article key={job.id} className="project-card project-card--compact team-job-card">
            <div className="project-card__image project-card__image--compact">
              <Image
                src={job.image}
                alt=""
                fill
                className="object-cover"
                sizes="400px"
              />
            </div>

            <div className="project-card__meta team-job-card__meta">
              <h3 className={`project-card__title ${inter.className}`}>
                {job.title}
              </h3>
              <p className={`team-job-card__description ${interBody.className}`}>
                {job.description}
              </p>
              <div className="project-card__footer">
                <div className="project-card__info">
                  <span>{job.type}</span>
                  <span className="project-card__divider" />
                </div>
                <Link href="#" className="project-card__link">
                  Chi tiết
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path
                      d="M3.5 10H14.5M14.5 10L10 5.5M14.5 10L10 14.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      <button type="button" className={`team-jobs__more ${interBody.className}`}>
        <span>Xem Thêm</span>
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M3.5 10H14.5M14.5 10L10 5.5M14.5 10L10 14.5"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </section>
  );
}
