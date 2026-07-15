import { fallbackProjectBlogs } from "@/data/projects-grid";
import { getMockProjectBlog } from "@/data/mock-project-blogs";
import {
  getBunnyStreamThumbnailUrl,
  parseBunnyVideoId,
} from "@/lib/bunny-stream";
import { createStaticClient } from "@/lib/supabase/static";
import {
  STORAGE_BUCKETS,
  getPublicMediaUrl,
} from "@/lib/storage";
import type {
  ProjectBlog,
  ProjectBlogBlock,
  ProjectBlogCredit,
  ProjectBlogListItem,
  ProjectBlogMeta,
  ProjectBlogRow,
} from "@/types/project-blog";

export const PROJECT_BLOGS_REVALIDATE_SECONDS = 60 as const;

function resolveBlogMediaPath(path: string): string {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  if (path.startsWith("/")) {
    return path;
  }

  const normalizedPath = path.replace(/^\/+/, "");

  return getPublicMediaUrl(STORAGE_BUCKETS.images, normalizedPath);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function parseContent(content: unknown): ProjectBlogBlock[] {
  if (!Array.isArray(content)) {
    return [];
  }

  const blocks: ProjectBlogBlock[] = [];

  for (const item of content) {
    if (!isRecord(item) || typeof item.type !== "string") {
      continue;
    }

    switch (item.type) {
      case "heading":
        if (typeof item.text === "string") {
          blocks.push({
            type: "heading",
            level: item.level === 3 ? 3 : 2,
            text: item.text,
          });
        }
        break;
      case "paragraph":
        if (typeof item.text === "string") {
          blocks.push({ type: "paragraph", text: item.text });
        }
        break;
      case "image":
        if (typeof item.path === "string") {
          blocks.push({
            type: "image",
            path: item.path,
            alt: typeof item.alt === "string" ? item.alt : undefined,
            caption: typeof item.caption === "string" ? item.caption : undefined,
          });
        }
        break;
      case "quote":
        if (typeof item.text === "string") {
          blocks.push({
            type: "quote",
            text: item.text,
            attribution:
              typeof item.attribution === "string" ? item.attribution : undefined,
          });
        }
        break;
      default:
        break;
    }
  }

  return blocks;
}

function parseCredits(value: unknown): ProjectBlogCredit[] | undefined {
  if (!Array.isArray(value)) {
    return undefined;
  }

  const credits: ProjectBlogCredit[] = [];

  for (const item of value) {
    if (!isRecord(item)) {
      continue;
    }

    if (typeof item.label === "string" && typeof item.value === "string") {
      credits.push({ label: item.label, value: item.value });
    }
  }

  return credits.length > 0 ? credits : undefined;
}

function parseMeta(meta: unknown): ProjectBlogMeta | undefined {
  if (!isRecord(meta)) {
    return undefined;
  }

  const parsed: ProjectBlogMeta = {
    format: typeof meta.format === "string" ? meta.format : undefined,
    challenge: typeof meta.challenge === "string" ? meta.challenge : undefined,
    solution: typeof meta.solution === "string" ? meta.solution : undefined,
    credits: parseCredits(meta.credits),
  };

  if (
    !parsed.format &&
    !parsed.challenge &&
    !parsed.solution &&
    !parsed.credits
  ) {
    return undefined;
  }

  return parsed;
}

function resolveVideoLink(
  row: Pick<ProjectBlogRow, "video_link" | "bunny_video_id">,
  metaRaw: unknown,
): string | null {
  const fromVideoLink = row.video_link?.trim();
  if (fromVideoLink) {
    return fromVideoLink;
  }

  const fromLegacyColumn = row.bunny_video_id?.trim();
  if (fromLegacyColumn) {
    return fromLegacyColumn;
  }

  if (!isRecord(metaRaw)) {
    return null;
  }

  if (typeof metaRaw.video_link === "string" && metaRaw.video_link.trim()) {
    return metaRaw.video_link.trim();
  }

  if (
    typeof metaRaw.bunny_video_id === "string" &&
    metaRaw.bunny_video_id.trim()
  ) {
    return metaRaw.bunny_video_id.trim();
  }

  if (typeof metaRaw.video_url === "string" && metaRaw.video_url.trim()) {
    return metaRaw.video_url.trim();
  }

  return null;
}

function resolvePreviewImage(
  coverPath: string | undefined,
  bunnyVideoId: string | null,
): string | undefined {
  if (coverPath) {
    return resolveBlogMediaPath(coverPath);
  }

  // Bunny Stream thumbnail.jpg is a small static JPEG — never loads video bytes.
  if (bunnyVideoId) {
    return getBunnyStreamThumbnailUrl(bunnyVideoId) ?? undefined;
  }

  return undefined;
}

function mapRowToListItem(row: ProjectBlogRow): ProjectBlogListItem {
  const coverPath = row.cover_image_path?.trim() || undefined;
  const meta = parseMeta(row.meta);
  const videoLink = resolveVideoLink(row, row.meta);
  const bunnyVideoId = videoLink ? parseBunnyVideoId(videoLink) : null;

  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    subtitle: row.subtitle?.trim() || undefined,
    image: resolvePreviewImage(coverPath, bunnyVideoId),
    category: row.category,
    format: meta?.format,
    hasVideo: row.has_video || Boolean(videoLink),
    videoLink: videoLink ?? undefined,
    bunnyVideoId: bunnyVideoId ?? undefined,
    featured: row.featured,
    sortOrder: row.sort_order,
  };
}

function mapRowToBlog(row: ProjectBlogRow): ProjectBlog {
  return {
    ...mapRowToListItem(row),
    excerpt: row.excerpt ?? undefined,
    productionHouse: row.production_house,
    meta: parseMeta(row.meta),
    content: parseContent(row.content),
    publishedAt: row.published_at ?? undefined,
  };
}

async function fetchPublishedRows(): Promise<ProjectBlogRow[] | null> {
  const supabase = createStaticClient();
  if (!supabase) {
    return null;
  }

  const { data, error } = await supabase
    .from("project_blogs")
    .select(
      "id, slug, title, subtitle, category, cover_image_path, excerpt, meta, content, has_video, video_link, featured, production_house, published, published_at, sort_order",
    )
    .eq("published", true)
    .order("sort_order", { ascending: false })
    .order("published_at", { ascending: false });

  if (error) {
    console.error("[project-blogs] Failed to fetch blogs:", error.message);
    return null;
  }

  return (data ?? []) as ProjectBlogRow[];
}

export async function getPublishedProjectBlogs(): Promise<ProjectBlogListItem[]> {
  const rows = await fetchPublishedRows();
  if (rows) {
    return rows.map(mapRowToListItem);
  }

  return fallbackProjectBlogs;
}

export async function getFeaturedProjectBlogs(): Promise<ProjectBlogListItem[]> {
  const rows = await fetchPublishedRows();
  if (rows) {
    return rows.filter((row) => row.featured).map(mapRowToListItem);
  }

  return fallbackProjectBlogs.filter((project) => project.featured);
}

export async function getProjectBlogBySlug(
  slug: string,
): Promise<ProjectBlog | null> {
  const supabase = createStaticClient();

  if (supabase) {
    const { data, error } = await supabase
      .from("project_blogs")
      .select(
        "id, slug, title, subtitle, category, cover_image_path, excerpt, meta, content, has_video, video_link, featured, production_house, published, published_at, sort_order",
      )
      .eq("slug", slug)
      .eq("published", true)
      .maybeSingle();

    if (error) {
      console.error("[project-blogs] Failed to fetch blog:", error.message);
    } else if (data) {
      return mapRowToBlog(data as ProjectBlogRow);
    }
  }

  const mock = getMockProjectBlog(slug);
  if (mock) {
    return mock;
  }

  const fallback = fallbackProjectBlogs.find((project) => project.slug === slug);
  if (!fallback) {
    return null;
  }

  return {
    ...fallback,
    productionHouse: "Productionhouse",
    content: [],
    excerpt: undefined,
    subtitle: undefined,
  };
}

export async function getPublishedProjectBlogSlugs(): Promise<string[]> {
  const blogs = await getPublishedProjectBlogs();
  return blogs.map((blog) => blog.slug);
}

export function resolveProjectBlogMediaPath(path: string): string {
  return resolveBlogMediaPath(path);
}

export function resolveProjectBlogBlocks(
  blocks: ProjectBlogBlock[],
): Array<ProjectBlogBlock & { resolvedPath?: string }> {
  return blocks.map((block) => {
    if (block.type !== "image") {
      return block;
    }

    return {
      ...block,
      resolvedPath: resolveBlogMediaPath(block.path),
    };
  });
}
