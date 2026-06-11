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

function TikTokIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M16.5 5.5c1 1.2 2.4 2 4 2.1v3.2c-1.5 0-2.9-.4-4.1-1.2v6.9c0 3.4-2.8 5.6-5.8 5.6-2.9 0-5.2-2.1-5.2-5.1 0-3.1 2.5-5.3 5.7-5.3.5 0 1 .1 1.5.2v3.4c-.5-.2-1-.3-1.5-.3-1.4 0-2.5 1-2.5 2.4 0 1.4 1.1 2.4 2.5 2.4 1.5 0 2.5-1 2.5-2.7V5.5h3.4z"
        fill="currentColor"
      />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18 5 12 5 12 5s-6 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C6 19 12 19 12 19s6 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15.5V8.5l6 3.5-6 3.5z"
        fill="currentColor"
      />
    </svg>
  );
}

const links = [
  { id: "facebook", label: "Facebook", href: "#", Icon: FacebookIcon },
  { id: "instagram", label: "Instagram", href: "#", Icon: InstagramIcon },
  { id: "tiktok", label: "TikTok", href: "#", Icon: TikTokIcon },
  { id: "youtube", label: "YouTube", href: "#", Icon: YouTubeIcon },
] as const;

export function SocialLinks({ className = "" }: SocialLinksProps) {
  return (
    <div className={`social-links${className ? ` ${className}` : ""}`}>
      {links.map(({ id, label, href, Icon }) => (
        <a key={id} href={href} className="social-links__item" aria-label={label}>
          <Icon />
        </a>
      ))}
    </div>
  );
}
