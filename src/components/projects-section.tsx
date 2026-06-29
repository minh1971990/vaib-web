"use client";

import { useMemo, useState } from "react";
import { PROJECTS_PER_PAGE, projectFilters } from "@/data/projects-grid";
import type { ProjectBlogListItem, ProjectFilterId } from "@/types/project-blog";
import { displayFont, interBody } from "@/lib/fonts";
import { ChevronDown, ProjectGridCard } from "./project-grid-card";

type ProjectsSectionProps = {
  projects: ProjectBlogListItem[];
};

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterId>("all");
  const [activePage, setActivePage] = useState(1);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") {
      return projects;
    }

    return projects.filter((project) => project.category === activeFilter);
  }, [projects, activeFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / PROJECTS_PER_PAGE));

  const paginatedProjects = useMemo(() => {
    const start = (activePage - 1) * PROJECTS_PER_PAGE;
    return filteredProjects.slice(start, start + PROJECTS_PER_PAGE);
  }, [activePage, filteredProjects]);

  const handleFilterChange = (filter: ProjectFilterId) => {
    setActiveFilter(filter);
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

        <div className="projects-filters" role="tablist" aria-label="Project categories">
          {projectFilters.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`projects-filter${isActive ? " projects-filter--active" : ""} ${interBody.className}`}
                onClick={() => handleFilterChange(filter.id)}
              >
                <span>{filter.label}</span>
                <ChevronDown active={isActive} />
              </button>
            );
          })}
        </div>
      </div>

      <div className="projects-masonry">
        {paginatedProjects.map((project) => (
          <div key={project.id} className="projects-masonry__item">
            <ProjectGridCard project={project} />
          </div>
        ))}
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
