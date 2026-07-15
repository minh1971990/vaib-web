import {
  MOCK_PROJECT_BLOG_SLUG,
  mockProjectSimplePureVibe,
} from "@/data/mock-project-blogs";
import { siteMedia } from "@/config/media";
import type { ProjectBlogListItem, ProjectCategory } from "@/types/project-blog";

export type { ProjectCategory };

export const PROJECTS_PER_PAGE = 9;

const FALLBACK_FORMAT_BY_CATEGORY: Record<ProjectCategory, string> = {
  kv: "KV/OOH/Led Billboard",
  tvc: "TVC/iTVC",
  short: "Short Film",
};

/** Static fallback when Supabase is not configured or empty. */
const rawFallbackProjectBlogs: Omit<ProjectBlogListItem, "format">[] = [
  {
    id: mockProjectSimplePureVibe.id,
    slug: MOCK_PROJECT_BLOG_SLUG,
    title: "Simple x Duong Domic",
    subtitle: mockProjectSimplePureVibe.subtitle,
    image: mockProjectSimplePureVibe.image,
    category: mockProjectSimplePureVibe.category,
    hasVideo: mockProjectSimplePureVibe.hasVideo,
    featured: true,
  },
  {
    id: "yamaha-1",
    slug: "project-yamaha",
    title: "Project Yamaha",
    image: siteMedia.featuredWork.yamaha,
    category: "kv",
    hasVideo: true,
    featured: true,
  },
  {
    id: "tiger-1",
    slug: "project-tiger",
    title: "Project Tiger",
    image: siteMedia.featuredWork.heineken,
    category: "tvc",
    featured: true,
  },
  {
    id: "apollo-1",
    slug: "project-apollo",
    title: "Project Apollo",
    image: siteMedia.featuredWork.oishi,
    category: "kv",
    featured: true,
  },
  {
    id: "muji-1",
    slug: "project-muji",
    title: "Project Muji",
    image: siteMedia.featuredWork.muji,
    category: "short",
    featured: true,
  },
  {
    id: "yamaha-2",
    slug: "project-yamaha-2",
    title: "Project Yamaha",
    image: siteMedia.featuredWork.yamaha,
    category: "tvc",
    hasVideo: true,
    featured: false,
  },
  {
    id: "tiger-2",
    slug: "project-tiger-2",
    title: "Project Tiger",
    image: siteMedia.featuredWork.heineken,
    category: "kv",
  },
  {
    id: "simple-1",
    slug: "project-simple",
    title: "Project Simple",
    image: siteMedia.featuredWork.simple,
    category: "short",
  },
  {
    id: "apollo-2",
    slug: "project-apollo-2",
    title: "Project Apollo",
    image: siteMedia.featuredWork.oishi,
    category: "tvc",
  },
  {
    id: "muji-2",
    slug: "project-muji-2",
    title: "Project Muji",
    image: siteMedia.featuredWork.muji,
    category: "kv",
  },
  {
    id: "yamaha-3",
    slug: "project-yamaha-3",
    title: "Project Yamaha",
    image: siteMedia.featuredWork.yamaha,
    category: "short",
  },
  {
    id: "tiger-3",
    slug: "project-tiger-3",
    title: "Project Tiger",
    image: siteMedia.featuredWork.heineken,
    category: "tvc",
    hasVideo: true,
  },
  {
    id: "simple-2",
    slug: "project-simple-2",
    title: "Project Simple",
    image: siteMedia.featuredWork.simple,
    category: "kv",
  },
  {
    id: "apollo-3",
    slug: "project-apollo-3",
    title: "Project Apollo",
    image: siteMedia.featuredWork.oishi,
    category: "short",
  },
  {
    id: "muji-3",
    slug: "project-muji-3",
    title: "Project Muji",
    image: siteMedia.featuredWork.muji,
    category: "tvc",
  },
  {
    id: "yamaha-4",
    slug: "project-yamaha-4",
    title: "Project Yamaha",
    image: siteMedia.featuredWork.yamaha,
    category: "kv",
  },
];

export const fallbackProjectBlogs: ProjectBlogListItem[] = rawFallbackProjectBlogs.map(
  (project) => ({
    ...project,
    format:
      project.slug === MOCK_PROJECT_BLOG_SLUG
        ? mockProjectSimplePureVibe.meta?.format
        : FALLBACK_FORMAT_BY_CATEGORY[project.category],
  }),
);
