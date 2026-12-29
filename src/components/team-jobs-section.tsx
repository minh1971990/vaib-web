import Image from "next/image";
import Link from "next/link";
import { jobPostingCardImage } from "@/data/job-postings";
import {
  formatJobPostedDate,
  getPublishedJobPostings,
} from "@/lib/job-postings";
import { displayFont, inter, interBody } from "@/lib/fonts";

export async function TeamJobsSection() {
  const jobs = await getPublishedJobPostings();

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
        {jobs.map((job) => (
          <Link
            key={job.id}
            href={`/jobs/${job.id}`}
            className="project-card project-card--compact team-job-card team-job-card--link"
          >
            <div className="project-card__image project-card__image--compact">
              <Image
                src={jobPostingCardImage}
                alt=""
                fill
                className="object-cover"
                sizes="400px"
              />
            </div>

            <div className="project-card__meta team-job-card__meta">
              <h3 className={`project-card__title ${inter.className}`}>{job.title}</h3>
              <p className={`team-job-card__description ${interBody.className}`}>
                {job.description}
              </p>
              <div className="project-card__footer">
                <div className="project-card__info">
                  <span>{formatJobPostedDate(job.datePosted)}</span>
                  <span className="project-card__divider" />
                </div>
                <span className="project-card__link">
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
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <Link href="/contact" className={`team-jobs__more ${interBody.className}`}>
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
      </Link>
    </section>
  );
}
