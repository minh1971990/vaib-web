"use client";

import { useEffect, useMemo, useState } from "react";
import { PROJECTS_PER_PAGE } from "@/data/projects-grid";
import { buildProjectTypeFilters, filterProjectsByType } from "@/lib/project-filters";
import type { ProjectBlogListItem, ProjectFilterId } from "@/types/project-blog";
import { displayFont, interBody } from "@/lib/fonts";
import { ProjectGridCard } from "./project-grid-card";
import {
  ProjectSortDropdown,
  type ProjectSortId,
} from "./project-sort-dropdown";
import { ProjectTypeFilterDropdown } from "./project-type-filter-dropdown";

type ProjectsSectionProps = {
  projects: ProjectBlogListItem[];
};

function sortProjects(
  projects: ProjectBlogListItem[],
  sortId: ProjectSortId,
): ProjectBlogListItem[] {
  const sorted = [...projects];

  if (sortId === "sort-order") {
    return sorted.sort((a, b) => (b.sortOrder ?? 0) - (a.sortOrder ?? 0));
  }

  sorted.sort((a, b) =>
    a.title.localeCompare(b.title, "vi", { sensitivity: "base" }),
  );

  return sortId === "alpha-desc" ? sorted.reverse() : sorted;
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterId>("all");
  const [activeSort, setActiveSort] = useState<ProjectSortId>("sort-order");
  const [activePage, setActivePage] = useState(1);

  const filters = useMemo(() => buildProjectTypeFilters(projects), [projects]);

  useEffect(() => {
    if (activeFilter === "all") {
      return;
    }

    const isValidFilter = filters.some((filter) => filter.id === activeFilter);
    if (!isValidFilter) {
      setActiveFilter("all");
      setActivePage(1);
    }
  }, [activeFilter, filters]);

  const filteredProjects = useMemo(
    () => filterProjectsByType(projects, activeFilter),
    [projects, activeFilter],
  );

  const sortedProjects = useMemo(
    () => sortProjects(filteredProjects, activeSort),
    [filteredProjects, activeSort],
  );

  const totalPages = Math.max(1, Math.ceil(sortedProjects.length / PROJECTS_PER_PAGE));

  const paginatedProjects = useMemo(() => {
    const start = (activePage - 1) * PROJECTS_PER_PAGE;
    return sortedProjects.slice(start, start + PROJECTS_PER_PAGE);
  }, [activePage, sortedProjects]);

  useEffect(() => {
    if (activePage > totalPages) {
      setActivePage(totalPages);
    }
  }, [activePage, totalPages]);

  const handleFilterChange = (filter: ProjectFilterId) => {
    setActiveFilter(filter);
    setActivePage(1);
  };

  const handleSortChange = (sortId: ProjectSortId) => {
    setActiveSort(sortId);
    setActivePage(1);
  };

  return (
    <section className="home-section projects-section" aria-labelledby="projects-heading">
      <div className="projects-section__header">
        <div className="projects-section__title-wrap">
          <h2 id="projects-heading" className={`projects-section__title ${displayFont.className}`}>
            Project
          </h2>
          <p className={`projects-section__subtitle ${interBody.className}`}>
            Built for Brand Vision
          </p>
        </div>

        <div className="projects-filters">
          <ProjectTypeFilterDropdown
            filters={filters}
            activeFilter={activeFilter}
            onChange={handleFilterChange}
          />
          <ProjectSortDropdown value={activeSort} onChange={handleSortChange} />
        </div>
      </div>

      <div className="projects-masonry">
        {paginatedProjects.length > 0 ? (
          paginatedProjects.map((project) => (
            <div key={project.id} className="projects-masonry__item">
              <ProjectGridCard project={project} />
            </div>
          ))
        ) : (
          <p className={`projects-section__empty ${interBody.className}`}>
            No projects found for this type yet.
          </p>
        )}
      </div>

      {totalPages > 1 ? (
        <nav className="projects-pagination" aria-label="Projects pages">
          {Array.from({ length: totalPages }, (_, index) => {
            const page = index + 1;
            const isActive = page === activePage;
            return (
              <button
                key={page}
                type="button"
                className={`projects-pagination__btn${isActive ? " projects-pagination__btn--active" : ""} ${interBody.className}`}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setActivePage(page)}
              >
                {page}
              </button>
            );
          })}
        </nav>
      ) : null}
    </section>
  );
}
