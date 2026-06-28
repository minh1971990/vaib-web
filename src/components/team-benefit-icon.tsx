type TeamBenefitIconProps = {
  name: "project" | "team" | "user" | "skill" | "clock" | "diamond";
};

export function TeamBenefitIcon({ name }: TeamBenefitIconProps) {
  switch (name) {
    case "project":
      return (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <path
            d="M8 14H32V32H8V14ZM12 18V28H28V18H12ZM14 10H26V12H14V10Z"
            fill="currentColor"
          />
        </svg>
      );
    case "team":
      return (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <rect x="6" y="18" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="2" />
          <rect x="22" y="10" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case "user":
      return (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <path
            d="M20 10C16.6863 10 14 12.6863 14 16C14 19.3137 16.6863 22 20 22C23.3137 22 26 19.3137 26 16C26 12.6863 23.3137 10 20 10ZM10 30C10 25.5817 14.4772 22 20 22C25.5228 22 30 25.5817 30 30H10Z"
            fill="currentColor"
          />
        </svg>
      );
    case "skill":
      return (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <path
            d="M10 20L18 28L30 12"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "clock":
      return (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <circle cx="20" cy="20" r="12" stroke="currentColor" strokeWidth="2.5" />
          <path d="M20 14V20L24 24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case "diamond":
      return (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <path
            d="M20 8L30 18L20 32L10 18L20 8Z"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
