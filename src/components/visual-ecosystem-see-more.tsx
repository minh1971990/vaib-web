"use client";

import { useId, useState } from "react";
import { interBody } from "@/lib/fonts";

const SEE_MORE_BACKGROUND_URL =
  "https://abpttmpthiixkrplolov.supabase.co/storage/v1/object/public/images/homepage/see-more.jpg";

const introParagraphs = [
  <>
    What sets us apart is the seamless integration of strong in-house
    capabilities with an extensive network of creative talent.
  </>,
  <>
    We take pride in our solid production foundation, which includes five fully
    equipped studios, a dedicated swimming pool facility, a highly experienced
    Art &amp; Design team, and a comprehensive post-production workflow.
  </>,
  <>
    Building on these strengths, we collaborate with the industry&apos;s leading
    directors and DOPs to bring the freshest creative perspectives to every
    project.
  </>,
  <>
    <strong>VAIB serves as your end-to-end production partner</strong>, managing
    the entire process from ideation and execution to production,
    post-production, and technology, allowing our clients to stay focused on
    what matters most: <strong>Brand Vision.</strong>
  </>,
];

export function VisualEcosystemSeeMore() {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="ecosystem-see-more">
      <div
        className={`ecosystem-intro-panel${open ? " ecosystem-intro-panel--open" : ""}`}
      >
        <div className="ecosystem-intro-panel__backdrop" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="ecosystem-intro-panel__photo"
            src={SEE_MORE_BACKGROUND_URL}
            alt=""
            decoding="async"
          />
          <div className="ecosystem-intro-panel__vignette" />
        </div>

        <div className="ecosystem-intro__content">
          <h3 className="ecosystem-intro__title">
            <span className="ecosystem-header__title-light text-[#F0F0F0]">
              Vaib{" "}
            </span>
            <span className="ecosystem-header__title-accent text-[#00F0FF]">
              Understands{" "}
            </span>
            <span className="ecosystem-header__title-light text-[#F0F0F0]">
              &ldquo;Great Ideas Are{" "}
            </span>
            <span className="ecosystem-header__title-accent text-[#00F0FF]">
              Fragile
            </span>
            <span className="ecosystem-header__title-light text-[#F0F0F0]">
              .&rdquo;
            </span>
          </h3>

          <div
            id={panelId}
            className={`ecosystem-intro__preview ${interBody.className}${open ? "" : " ecosystem-intro__preview--dimmed"}`}
            aria-hidden={false}
          >
            {introParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <button
            type="button"
            className={`ecosystem-see-more__trigger ${interBody.className}`}
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls={panelId}
          >
            <span>{open ? "See less" : "See more"}</span>
            <svg
              className={`ecosystem-see-more__arrow${open ? " ecosystem-see-more__arrow--open" : ""}`}
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5 7.5L10 12.5L15 7.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
