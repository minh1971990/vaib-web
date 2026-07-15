import { interBody } from "@/lib/fonts";

type ProjectCoverPlaceholderProps = {
  variant?: "fill" | "inline";
};

function ImageIcon() {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className="project-cover-placeholder__icon"
    >
      <rect
        x="4"
        y="8"
        width="32"
        height="24"
        rx="4"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="14" cy="18" r="3" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M8 28L16 20L22 26L28 18L32 24"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ProjectCoverPlaceholder({
  variant = "inline",
}: ProjectCoverPlaceholderProps) {
  return (
    <div
      className={`project-cover-placeholder project-cover-placeholder--${variant}`}
      role="img"
      aria-label="Preview not available"
    >
      <ImageIcon />
      <p className={`project-cover-placeholder__label ${interBody.className}`}>
        Preview not available
      </p>
    </div>
  );
}
