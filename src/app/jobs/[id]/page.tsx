import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackToTopButton } from "@/components/back-to-top-button";
import { HomeAmbientRegion } from "@/components/home-ambient-region";
import { JobPostingDetail } from "@/components/job-posting-detail";
import { PageHeroSection } from "@/components/page-hero-section";
import { SiteFooter } from "@/components/site-footer";
import { TeamGlows } from "@/components/team-glows";
import { siteMedia } from "@/config/media";
import {
  JOB_POSTINGS_REVALIDATE_SECONDS,
  getJobPostingById,
  getPublishedJobPostingIds,
} from "@/lib/job-postings";

type JobDetailPageProps = {
  params: Promise<{ id: string }>;
};

export const revalidate = JOB_POSTINGS_REVALIDATE_SECONDS;

export async function generateStaticParams() {
  const ids = await getPublishedJobPostingIds();
  return ids.map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: JobDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const job = await getJobPostingById(id);

  if (!job) {
    return { title: "Job — VAIB" };
  }

  return {
    title: `${job.title} — VAIB`,
    description: job.description,
  };
}

export default async function JobDetailPage({ params }: JobDetailPageProps) {
  const { id } = await params;
  const job = await getJobPostingById(id);

  if (!job) {
    notFound();
  }

  return (
    <main className="team-page job-detail-page">
      <PageHeroSection
        title={job.title}
        imageSrc={siteMedia.team.hero}
        imagePosition="center"
      />
      <HomeAmbientRegion>
        <div className="team-content job-detail-page__content">
          <TeamGlows />
          <section className="home-section job-detail-section">
            <JobPostingDetail job={job} />
          </section>
        </div>
        <SiteFooter />
      </HomeAmbientRegion>
      <BackToTopButton />
    </main>
  );
}
