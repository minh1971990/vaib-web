import Link from "next/link";
import type { JobPosting } from "@/types/job-posting";
import { formatJobPostedDate } from "@/lib/job-postings";
import { displayFont, interBody } from "@/lib/fonts";

type JobPostingDetailProps = {
  job: JobPosting;
};

export function JobPostingDetail({ job }: JobPostingDetailProps) {
  return (
    <article className="job-detail">
      <p className={`job-detail__date ${interBody.className}`}>
        Đăng ngày {formatJobPostedDate(job.datePosted)}
      </p>

      <h1 className={`job-detail__title ${displayFont.className}`}>{job.title}</h1>

      <section className="job-detail__section" aria-labelledby="job-description-heading">
        <h2 id="job-description-heading" className={`job-detail__label ${interBody.className}`}>
          Description
        </h2>
        <p className={`job-detail__body ${interBody.className}`}>{job.description}</p>
      </section>

      {job.requirements ? (
        <section className="job-detail__section" aria-labelledby="job-requirements-heading">
          <h2 id="job-requirements-heading" className={`job-detail__label ${interBody.className}`}>
            Requirements
          </h2>
          <p className={`job-detail__body ${interBody.className}`}>{job.requirements}</p>
        </section>
      ) : null}

      <div className="job-detail__actions">
        <Link href="/contact" className={`job-detail__apply ${interBody.className}`}>
          Apply / Contact
        </Link>
        <Link href="/team" className={`job-detail__back ${interBody.className}`}>
          ← Back to Team
        </Link>
      </div>
    </article>
  );
}
