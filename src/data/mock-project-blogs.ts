import { siteMedia } from "@/config/media";
import { STORAGE_PATHS } from "@/lib/storage";
import type { ProjectBlog } from "@/types/project-blog";

const blogImages = STORAGE_PATHS.images.projectBlogs.simplePureVibe;

export const MOCK_PROJECT_BLOG_SLUG = "simple-x-duong-domic-pure-vibe";

export const mockProjectSimplePureVibe: ProjectBlog = {
  id: "mock-simple-pure-vibe",
  slug: MOCK_PROJECT_BLOG_SLUG,
  title: "Simple x Duong Domic",
  subtitle: "Pure Vibe",
  displayTitle: "Simple x Duong Domic Pure Vibe",
  excerpt:
    "Social video campaign for Simple x Duong Domic — vertical TikTok content shot at Studio VAIB.",
  image: siteMedia.projectBlogs.simplePureVibe.cover,
  category: "short",
  hasVideo: true,
  productionHouse: "VAIB",
  meta: {
    format: "Social Video (Vertical 9:16).",
    challenge:
      "Sản xuất nội dung đa kênh TikTok, tối ưu hiển thị trên điện thoại nhưng vẫn giữ chất lượng hình ảnh chuyên nghiệp.",
    solution:
      "Set up phòng nền tối giản (clean background) tại Studio VAIB. Sử dụng ánh sáng Beauty Lighting kết hợp quay High Frame Rate để bắt chuyển động mượt mà của video.",
    credits: [
      { label: "Production", value: "VAIB" },
      { label: "Director", value: "Palmer A" },
      { label: "Post", value: "VAIB In-house" },
    ],
  },
  content: [
    {
      type: "image",
      path: blogImages.gallery1,
      alt: "Simple x Duong Domic Pure Vibe — campaign still 1",
    },
    {
      type: "image",
      path: blogImages.gallery2,
      alt: "Simple x Duong Domic Pure Vibe — campaign still 2",
    },
  ],
};

const mockProjectBlogsBySlug: Record<string, ProjectBlog> = {
  [MOCK_PROJECT_BLOG_SLUG]: mockProjectSimplePureVibe,
};

export function getMockProjectBlog(slug: string): ProjectBlog | null {
  return mockProjectBlogsBySlug[slug] ?? null;
}

export function getAllMockProjectBlogs(): ProjectBlog[] {
  return Object.values(mockProjectBlogsBySlug);
}
