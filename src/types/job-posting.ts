export type JobPosting = {
  id: string;
  title: string;
  datePosted: string;
  description: string;
  requirements: string;
};

export type JobPostingRow = {
  id: string;
  title: string;
  date_posted: string;
  description: string;
  requirements: string;
  published: boolean;
  created_at: string;
  updated_at: string;
};
