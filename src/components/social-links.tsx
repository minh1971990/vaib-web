type SocialLinksProps = {
  className?: string;
};

function FacebookIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M14 8h3V5h-3c-2.2 0-4 1.8-4 4v2H7v3h3v7h3v-7h2.5l.5-3H13V9c0-.6.4-1 1-1z"
        fill="currentColor"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="2" />
      <circle cx="17" cy="7" r="1" fill="currentColor" />
    </svg>
  );
}

const links = [
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/VAIB.PRODUCTIONHOUSE",
    Icon: FacebookIcon,
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/vaib.production/",
    Icon: InstagramIcon,
  },
] as const;

export function SocialLinks({ className = "" }: SocialLinksProps) {
  return (
    <div className={`social-links${className ? ` ${className}` : ""}`}>
      {links.map(({ id, label, href, Icon }) => (
        <a
          key={id}
          href={href}
          className="social-links__item"
          aria-label={label}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon />
        </a>
      ))}
    </div>
  );
}
