"use client";

import { useEffect, useState } from "react";
import { interBody } from "@/lib/fonts";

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

function LinkedInIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6.5 8.5H9.5V18.5H6.5V8.5ZM8 4C8.828 4 9.5 4.672 9.5 5.5C9.5 6.328 8.828 7 8 7C7.172 7 6.5 6.328 6.5 5.5C6.5 4.672 7.172 4 8 4ZM11 8.5H13.8V9.86H13.84C14.22 9.18 15.16 8.46 16.54 8.46C19.39 8.46 20 10.28 20 12.79V18.5H17V13.28C17 12.07 16.97 10.5 15.28 10.5C13.56 10.5 13.28 11.83 13.28 13.18V18.5H11V8.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

type ProjectBlogShareProps = {
  title: string;
};

export function ProjectBlogShare({ title }: ProjectBlogShareProps) {
  const [pageUrl, setPageUrl] = useState("");

  useEffect(() => {
    setPageUrl(window.location.href);
  }, []);

  const encodedUrl = encodeURIComponent(pageUrl);

  const shareLinks = [
    {
      id: "facebook",
      label: "Facebook",
      href: pageUrl
        ? `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`
        : "#",
      Icon: FacebookIcon,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: pageUrl
        ? `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`
        : "#",
      Icon: LinkedInIcon,
    },
  ] as const;

  return (
    <div className={`project-blog-share ${interBody.className}`}>
      <p className="project-blog-share__label">SHARE OUR WORK</p>
      <div className="project-blog-share__links">
        {shareLinks.map(({ id, label, href, Icon }) => (
          <a
            key={id}
            href={href}
            className="project-blog-share__link"
            aria-label={`Share ${title} on ${label}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon />
          </a>
        ))}
      </div>
    </div>
  );
}
