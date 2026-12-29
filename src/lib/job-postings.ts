import {
  fallbackJobPostings,
} from "@/data/job-postings";
import { createStaticClient } from "@/lib/supabase/static";
import type { JobPosting, JobPostingRow } from "@/types/job-posting";

export const JOB_POSTINGS_REVALIDATE_SECONDS = 60 as const;

function mapRowToJobPosting(row: JobPostingRow): JobPosting {
  return {
    id: row.id,
    title: row.title,
    datePosted: row.date_posted,
    description: row.description,
    requirements: row.requirements ?? "",
  };
}

export function formatJobPostedDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) {
    return isoDate;
  }

  return new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}

export async function getPublishedJobPostings(): Promise<JobPosting[]> {
  const supabase = createStaticClient();
  if (!supabase) {
    return fallbackJobPostings;
  }

  const { data, error } = await supabase
    .from("job_postings")
    .select("id, title, date_posted, description, requirements, published, created_at, updated_at")
    .eq("published", true)
    .order("date_posted", { ascending: false })
    .order("created_at", { ascending: false });

  if (error) {
    console.error("[job-postings] Failed to fetch jobs:", error.message);
    return fallbackJobPostings;
  }

  if (!data?.length) {
    return fallbackJobPostings;
  }

  return (data as JobPostingRow[]).map(mapRowToJobPosting);
}

export async function getPublishedJobPostingIds(): Promise<string[]> {
  const jobs = await getPublishedJobPostings();
  return jobs.map((job) => job.id);
}

export async function getJobPostingById(id: string): Promise<JobPosting | null> {
  const supabase = createStaticClient();

  if (supabase) {
    const { data, error } = await supabase
      .from("job_postings")
      .select("id, title, date_posted, description, requirements, published, created_at, updated_at")
      .eq("id", id)
      .eq("published", true)
      .maybeSingle();

    if (error) {
      console.error("[job-postings] Failed to fetch job:", error.message);
    } else if (data) {
      return mapRowToJobPosting(data as JobPostingRow);
    }
  }

  return fallbackJobPostings.find((job) => job.id === id) ?? null;
}
