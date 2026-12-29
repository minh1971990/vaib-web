import { siteMedia } from "@/config/media";
import type { JobPosting } from "@/types/job-posting";

/** Static fallback when Supabase is not configured or empty. */
export const fallbackJobPostings: JobPosting[] = [
  {
    id: "job-1",
    title: "Producer / Line Producer",
    datePosted: new Date().toISOString().slice(0, 10),
    description:
      "Vị trí Producer / Line Producer — chúng tôi đang tìm kiếm người phù hợp với năng lực đảm đương các dự án commercial và brand content.",
    requirements:
      "Kinh nghiệm production 2+ năm; làm việc nhóm tốt; chịu được nhịp độ dự án thực chiến.",
  },
  {
    id: "job-2",
    title: "Creative / Art Director",
    datePosted: new Date().toISOString().slice(0, 10),
    description:
      "Tham gia concept, art direction và phối hợp sản xuất hình ảnh cho các thương hiệu.",
    requirements:
      "Portfolio mạnh về visual; hiểu quy trình shooting; giao tiếp rõ ràng với client và crew.",
  },
  {
    id: "job-3",
    title: "Producer / Line Producer",
    datePosted: new Date().toISOString().slice(0, 10),
    description:
      "Vị trí Producer / Line Producer chúng tôi đang tìm kiếm các vị trí phù hợp với năng lực đảm đương ...",
    requirements: "Full-time; ưu tiên ứng viên có kinh nghiệm studio / agency.",
  },
];

/** Default card image until jobs have their own covers. */
export const jobPostingCardImage = siteMedia.team.hero;
