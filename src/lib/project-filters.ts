import type { ProjectBlogListItem, ProjectFilterId } from "@/types/project-blog";

const FORMAT_SORT_ORDER = [
  "tvc",
  "tvc - csr",
  "itvc",
  "digital clip",
  "internal clip",
  "animation",
  "billboard animation",
  "ooh clip",
];

export function projectFormatToFilterId(format: string): string {
  return format.trim().toLowerCase().replace(/\s+/g, "-");
}

function compareFormatLabels(a: string, b: string): number {
  const aIndex = FORMAT_SORT_ORDER.indexOf(a.trim().toLowerCase());
  const bIndex = FORMAT_SORT_ORDER.indexOf(b.trim().toLowerCase());

  if (aIndex !== -1 && bIndex !== -1) {
    return aIndex - bIndex;
  }

  if (aIndex !== -1) {
    return -1;
  }

  if (bIndex !== -1) {
    return 1;
  }

  return a.localeCompare(b, "vi");
}

export function buildProjectTypeFilters(
  projects: ProjectBlogListItem[],
): { id: ProjectFilterId; label: string }[] {
  const formats = new Map<string, string>();

  for (const project of projects) {
    const format = project.format?.trim();
    if (!format) {
      continue;
    }

    formats.set(projectFormatToFilterId(format), format);
  }

  const typeFilters = [...formats.entries()]
    .sort(([, labelA], [, labelB]) => compareFormatLabels(labelA, labelB))
    .map(([id, label]) => ({ id, label }));

  return [{ id: "all", label: "All Projects" }, ...typeFilters];
}

export function filterProjectsByType(
  projects: ProjectBlogListItem[],
  filterId: ProjectFilterId,
): ProjectBlogListItem[] {
  if (filterId === "all") {
    return projects;
  }

  return projects.filter((project) => {
    if (!project.format) {
      return false;
    }

    return projectFormatToFilterId(project.format) === filterId;
  });
}
