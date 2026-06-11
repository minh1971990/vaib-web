import Link from "next/link";
import { interNav } from "@/lib/fonts";

const leftLinks = [
  { label: "Home", href: "/", active: true },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
] as const;

const rightLinks = [
  { label: "About Us", href: "#about" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
] as const;

export function NavBar() {
  return (
    <header
      className={`nav-bar absolute top-0 left-0 z-20 flex h-[100px] w-full items-center ${interNav.className}`}
    >
      <div className="nav-bar__inner">
        <nav className="nav-bar__nav nav-bar__nav--left" aria-label="Primary">
          {leftLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`nav-bar__link${"active" in link && link.active ? " nav-bar__link--active" : ""}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link href="/" className="nav-bar__logo" aria-label="VAIB home">
          {/* Native img — Safari handles SVG sizing more reliably than next/image */}
          <img
            src="/vaib-logo.svg"
            alt="VAIB"
            width={120}
            height={48}
            className="nav-bar__logo-image"
          />
        </Link>

        <nav className="nav-bar__nav nav-bar__nav--right" aria-label="Secondary">
          {rightLinks.map((link) => (
            <Link key={link.label} href={link.href} className="nav-bar__link">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
