import type { ProjectBlogCredit, ProjectBlogMeta } from "@/types/project-blog";
import { interBody } from "@/lib/fonts";

type ProjectBlogMetaGridProps = {
  meta?: ProjectBlogMeta;
  description?: string;
};

type MetaItem =
  | { kind: "text"; label: string; value: string; multiline?: boolean; wide?: boolean }
  | { kind: "credits"; label: string; credits: ProjectBlogCredit[] };

function buildMetaItems(
  meta: ProjectBlogMeta | undefined,
  description: string | undefined,
): MetaItem[] {
  const items: MetaItem[] = [];

  if (description) {
    items.push({
      kind: "text",
      label: "Description",
      value: description,
      multiline: true,
      wide: true,
    });
  }

  if (meta?.format) {
    items.push({ kind: "text", label: "Format", value: meta.format });
  }

  if (meta?.challenge) {
    items.push({
      kind: "text",
      label: "Challenge",
      value: meta.challenge,
      multiline: true,
    });
  }

  if (meta?.solution) {
    items.push({
      kind: "text",
      label: "VAIB Solution",
      value: meta.solution,
      multiline: true,
    });
  }

  if (meta?.credits?.length) {
    items.push({ kind: "credits", label: "Credits", credits: meta.credits });
  }

  return items;
}

export function ProjectBlogMetaGrid({
  meta,
  description,
}: ProjectBlogMetaGridProps) {
  const items = buildMetaItems(meta, description?.trim() || undefined);

  if (items.length === 0) {
    return null;
  }

  return (
    <div className={`project-blog-meta ${interBody.className}`}>
      {items.map((item) => (
        <div
          key={item.label}
          className={`project-blog-meta__item${item.kind === "text" && item.wide ? " project-blog-meta__item--wide" : ""}`}
        >
          <p className="project-blog-meta__label">{item.label}</p>
          {item.kind === "credits" ? (
            <ul className="project-blog-meta__credits">
              {item.credits.map((credit) => (
                <li key={credit.label}>
                  {credit.label}: {credit.value}
                </li>
              ))}
            </ul>
          ) : (
            <p
              className={`project-blog-meta__value${item.multiline ? " project-blog-meta__value--multiline" : ""}`}
            >
              {item.value}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
