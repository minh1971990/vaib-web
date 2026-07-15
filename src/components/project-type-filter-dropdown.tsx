"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { ProjectFilterId } from "@/types/project-blog";
import { interBody } from "@/lib/fonts";

type ProjectTypeFilterDropdownProps = {
  filters: { id: ProjectFilterId; label: string }[];
  activeFilter: ProjectFilterId;
  onChange: (filterId: ProjectFilterId) => void;
};

function ChevronDown({ open }: { open: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`projects-filter-dropdown__chevron${open ? " projects-filter-dropdown__chevron--open" : ""}`}
    >
      <path
        d="M4 6L8 10L12 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ProjectTypeFilterDropdown({
  filters,
  activeFilter,
  onChange,
}: ProjectTypeFilterDropdownProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();

  const activeLabel =
    filters.find((filter) => filter.id === activeFilter)?.label ?? "All Projects";

  useEffect(() => {
    if (!open) {
      return;
    }

    function handlePointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleSelect = (filterId: ProjectFilterId) => {
    onChange(filterId);
    setOpen(false);
  };

  return (
    <div className="projects-filter-dropdown" ref={rootRef}>
      <button
        type="button"
        className={`projects-filter-dropdown__trigger ${interBody.className}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        onClick={() => setOpen((current) => !current)}
      >
        <span>{activeLabel}</span>
        <ChevronDown open={open} />
      </button>

      {open ? (
        <ul
          id={listboxId}
          role="listbox"
          aria-label="Project types"
          className={`projects-filter-dropdown__menu ${interBody.className}`}
        >
          {filters.map((filter) => {
            const isActive = filter.id === activeFilter;

            return (
              <li key={filter.id} role="presentation">
                <button
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  className={`projects-filter-dropdown__option${isActive ? " projects-filter-dropdown__option--active" : ""}`}
                  onClick={() => handleSelect(filter.id)}
                >
                  {filter.label}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
