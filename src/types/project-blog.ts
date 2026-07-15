export type ProjectCategory = "kv" | "tvc" | "short";

export type ProjectFilterId = "all" | (string & {});

export type ProjectBlogHeadingBlock = {
  type: "heading";
  level: 2 | 3;
  text: string;
};

export type ProjectBlogParagraphBlock = {
  type: "paragraph";
  text: string;
};

export type ProjectBlogImageBlock = {
  type: "image";
  path: string;
  alt?: string;
  caption?: string;
};

export type ProjectBlogQuoteBlock = {
  type: "quote";
  text: string;
  attribution?: string;
};

export type ProjectBlogCredit = {
  label: string;
  value: string;
};

export type ProjectBlogMeta = {
  format?: string;
  challenge?: string;
  solution?: string;
  credits?: ProjectBlogCredit[];
};

export type ProjectBlogBlock =
  | ProjectBlogHeadingBlock
  | ProjectBlogParagraphBlock
  | ProjectBlogImageBlock
  | ProjectBlogQuoteBlock;

export type ProjectBlogListItem = {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  image?: string;
  category: ProjectCategory;
  format?: string;
  hasVideo?: boolean;
  videoLink?: string;
  bunnyVideoId?: string;
  featured?: boolean;
  sortOrder?: number;
};

export type ProjectBlog = ProjectBlogListItem & {
  displayTitle?: string;
  excerpt?: string;
  productionHouse: string;
  meta?: ProjectBlogMeta;
  content: ProjectBlogBlock[];
  publishedAt?: string;
};

export type ProjectBlogRow = {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  category: ProjectCategory;
  cover_image_path: string | null;
  excerpt: string | null;
  meta: unknown;
  content: unknown;
  has_video: boolean;
  video_link?: string | null;
  bunny_video_id?: string | null;
  featured: boolean;
  production_house: string;
  published: boolean;
  published_at: string | null;
  sort_order: number;
};
