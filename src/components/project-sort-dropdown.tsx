"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { interBody } from "@/lib/fonts";

export type ProjectSortId = "sort-order" | "alpha-asc" | "alpha-desc";

const SORT_OPTIONS: { id: ProjectSortId; label: string; shortLabel: string }[] = [
  { id: "sort-order", label: "Default order", shortLabel: "Default" },
  { id: "alpha-asc", label: "Alphabetical (A→Z)", shortLabel: "A→Z" },
  { id: "alpha-desc", label: "Alphabetical (Z→A)", shortLabel: "Z→A" },
];

type ProjectSortDropdownProps = {
  value: ProjectSortId;
  onChange: (sortId: ProjectSortId) => void;
};

function ChevronDown({ open }: { open: boolean }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`projects-sort-dropdown__chevron${open ? " projects-sort-dropdown__chevron--open" : ""}`}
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

export function ProjectSortDropdown({ value, onChange }: ProjectSortDropdownProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [menuPosition, setMenuPosition] = useState<MenuPosition | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const listboxId = useId();

  const activeOption =
    SORT_OPTIONS.find((option) => option.id === value) ?? SORT_OPTIONS[0];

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
      const menuWidth = Math.max(rect.width, 220);
      setMenuPosition({
        top: rect.bottom + 8,
        left: Math.min(rect.right - menuWidth, window.innerWidth - menuWidth - 12),
        width: menuWidth,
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

  const handleSelect = (sortId: ProjectSortId) => {
    onChange(sortId);
    setOpen(false);
  };

  const menu =
    open && mounted && menuPosition
      ? createPortal(
          <ul
            ref={menuRef}
            id={listboxId}
            role="listbox"
            aria-label="Sort projects"
            className={`projects-sort-dropdown__menu ${interBody.className}`}
            style={{
              top: menuPosition.top,
              left: menuPosition.left,
              width: menuPosition.width,
            }}
          >
            {SORT_OPTIONS.map((option) => {
              const isActive = option.id === value;

              return (
                <li key={option.id} role="presentation">
                  <button
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    className={`projects-sort-dropdown__option${isActive ? " projects-sort-dropdown__option--active" : ""}`}
                    onClick={() => handleSelect(option.id)}
                  >
                    {option.label}
                  </button>
                </li>
              );
            })}
          </ul>,
          document.body,
        )
      : null;

  return (
    <div className="projects-sort-dropdown" ref={rootRef}>
      <button
        type="button"
        className={`projects-sort-dropdown__trigger ${interBody.className}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-label={`Sort by ${activeOption.label}`}
        onClick={() => setOpen((current) => !current)}
      >
        <span className="projects-sort-dropdown__label">
          <span className="projects-sort-dropdown__prefix">Sort</span>
          <span>{activeOption.shortLabel}</span>
        </span>
        <ChevronDown open={open} />
      </button>
      {menu}
    </div>
  );
}
