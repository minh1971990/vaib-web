import { siteMedia } from "@/config/media";

export type TeamJob = {
  id: string;
  title: string;
  description: string;
  type: string;
  image: string;
};

export const teamJobs: TeamJob[] = [
  {
    id: "job-1",
    title: "Producer / Line Producer",
    description:
      "Vị trí Producer / Line Producer chúng tôi đang tìm kiếm các vị trí phù hợp với năng lực đảm đương ...",
    type: "Fulltime",
    image: siteMedia.team.hero,
  },
  {
    id: "job-2",
    title: "Producer / Line Producer",
    description:
      "Vị trí Producer / Line Producer chúng tôi đang tìm kiếm các vị trí phù hợp với năng lực đảm đương ...",
    type: "Fulltime",
    image: siteMedia.team.hero,
  },
  {
    id: "job-3",
    title: "Producer / Line Producer",
    description:
      "Vị trí Producer / Line Producer chúng tôi đang tìm kiếm các vị trí phù hợp với năng lực đảm đương ...",
    type: "Fulltime",
    image: siteMedia.team.hero,
  },
];
