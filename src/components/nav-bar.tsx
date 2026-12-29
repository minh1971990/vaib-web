"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { displayFont, interNav } from "@/lib/fonts";

const leftLinks = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
] as const;

const rightLinks = [
  { label: "About Us", href: "/#about" },
  { label: "Team", href: "/team" },
  { label: "Contact", href: "/contact" },
] as const;

/** Same destinations as desktop nav — used in the mobile overlay. */
const mobileLinks = [...leftLinks, ...rightLinks];

export function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuId = useId();

  useEffect(() => {
    function updateScrolled() {
      setScrolled(window.scrollY > 24);
    }

    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });
    return () => window.removeEventListener("scroll", updateScrolled);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    function onResize() {
      if (window.matchMedia("(min-width: 901px)").matches) {
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <div className="site-header-shell">
        <header
          className={`nav-bar nav-bar--fixed ${interNav.className}${
            scrolled ? " nav-bar--scrolled" : ""
          }${menuOpen ? " nav-bar--menu-open" : ""}`}
        >
          <div className="nav-bar__inner nav-bar__inner--desktop">
            <nav className="nav-bar__nav nav-bar__nav--left" aria-label="Primary">
              {leftLinks.map((link) => (
                <Link key={link.label} href={link.href} className="nav-bar__link">
                  {link.label}
                </Link>
              ))}
            </nav>

            <Link href="/" className="nav-bar__logo" aria-label="VAIB home">
              <img
                src="/vaib-logo-temp.png"
                alt="VAIB"
                width={108}
                height={190}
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

          <div className="nav-bar__inner nav-bar__inner--mobile">
            <Link
              href="/"
              className="nav-bar__logo nav-bar__logo--mobile"
              aria-label="VAIB home"
              onClick={closeMenu}
            >
              <img
                src="/vaib-logo-temp.png"
                alt="VAIB"
                width={61}
                height={108}
                className="nav-bar__logo-image"
              />
            </Link>

            <button
              type="button"
              className="nav-bar__menu-btn"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls={menuId}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </header>
      </div>

      <div
        id={menuId}
        className={`nav-mobile${menuOpen ? " nav-mobile--open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <div className="nav-mobile__glows" aria-hidden="true">
          <div className="home-glow nav-mobile__glow nav-mobile__glow--1" />
          <div className="home-glow nav-mobile__glow nav-mobile__glow--2" />
        </div>

        <nav className={`nav-mobile__links ${displayFont.className}`} aria-label="Mobile">
          {mobileLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="nav-mobile__link"
              tabIndex={menuOpen ? undefined : -1}
              onClick={closeMenu}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="nav-mobile__socials">
          <a
            href="https://www.facebook.com/VAIB.PRODUCTIONHOUSE"
            className="nav-mobile__social"
            aria-label="Facebook"
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={menuOpen ? undefined : -1}
          >
            <FacebookIcon />
          </a>
          <a
            href="https://www.instagram.com/vaib.production/"
            className="nav-mobile__social"
            aria-label="Instagram"
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={menuOpen ? undefined : -1}
          >
            <InstagramIcon />
          </a>
        </div>
      </div>
    </>
  );
}

function MenuIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 7H20M4 12H20M4 17H20"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 6L18 18M18 6L6 18"
        stroke="#F0F0F0"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M14 8h3V5h-3c-2.2 0-4 1.8-4 4v2H7v3h3v7h3v-7h2.5l.5-3H13V9c0-.6.4-1 1-1z"
        fill="#F0F0F0"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="4" stroke="#F0F0F0" strokeWidth="2" />
      <circle cx="12" cy="12" r="3.5" stroke="#F0F0F0" strokeWidth="2" />
      <circle cx="17" cy="7" r="1" fill="#F0F0F0" />
    </svg>
  );
}
