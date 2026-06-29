import type { ProjectBlogCredit, ProjectBlogMeta } from "@/types/project-blog";
import { interBody } from "@/lib/fonts";

type ProjectBlogMetaGridProps = {
  meta: ProjectBlogMeta;
};

type MetaItem =
  | { kind: "text"; label: string; value: string; multiline?: boolean }
  | { kind: "credits"; label: string; credits: ProjectBlogCredit[] };

function buildMetaItems(meta: ProjectBlogMeta): MetaItem[] {
  const items: MetaItem[] = [];

  if (meta.format) {
    items.push({ kind: "text", label: "Format", value: meta.format });
  }

  if (meta.challenge) {
    items.push({
      kind: "text",
      label: "Challenge",
      value: meta.challenge,
      multiline: true,
    });
  }

  if (meta.solution) {
    items.push({
      kind: "text",
      label: "VAIB Solution",
      value: meta.solution,
      multiline: true,
    });
  }

  if (meta.credits?.length) {
    items.push({ kind: "credits", label: "Credits", credits: meta.credits });
  }

  return items;
}

export function ProjectBlogMetaGrid({ meta }: ProjectBlogMetaGridProps) {
  const items = buildMetaItems(meta);

  if (items.length === 0) {
    return null;
  }

  return (
    <div className={`project-blog-meta ${interBody.className}`}>
      {items.map((item) => (
        <div key={item.label} className="project-blog-meta__item">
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
