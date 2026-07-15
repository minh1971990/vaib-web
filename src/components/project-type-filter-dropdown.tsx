"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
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

type MenuPosition = {
  top: number;
  left: number;
  width: number;
};

export function ProjectTypeFilterDropdown({
  filters,
  activeFilter,
  onChange,
}: ProjectTypeFilterDropdownProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [menuPosition, setMenuPosition] = useState<MenuPosition | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const listboxId = useId();

  const activeLabel =
    filters.find((filter) => filter.id === activeFilter)?.label ?? "All Projects";

  useEffect(() => {
    setMounted(true);
  }, []);

  useLayoutEffect(() => {
    if (!open) {
      setMenuPosition(null);
      return;
    }

    function updatePosition() {
      const trigger = rootRef.current;
      if (!trigger) {
        return;
      }

      const rect = trigger.getBoundingClientRect();
      setMenuPosition({
        top: rect.bottom + 8,
        left: rect.left,
        width: rect.width,
      });
    }

    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);

    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      return;
    }

    function handlePointerDown(event: MouseEvent) {
      const target = event.target as Node;
      if (rootRef.current?.contains(target) || menuRef.current?.contains(target)) {
        return;
      }
      setOpen(false);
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

  const menu =
    open && mounted && menuPosition
      ? createPortal(
          <ul
            ref={menuRef}
            id={listboxId}
            role="listbox"
            aria-label="Project types"
            className={`projects-filter-dropdown__menu projects-filter-dropdown__menu--portal ${interBody.className}`}
            style={{
              top: menuPosition.top,
              left: menuPosition.left,
              width: menuPosition.width,
            }}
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
          </ul>,
          document.body,
        )
      : null;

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
      {menu}
    </div>
  );
}
