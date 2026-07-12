"use client";

import { useState } from "react";
import {
  facilityPropsSlides,
  facilityStudioSlides,
} from "@/data/services-page-data";
import { interBody, displayFont } from "@/lib/fonts";
import { ServicesFeatureShowcase } from "./services-feature-showcase";

const tabs = [
  { id: "studio", label: "Studio" },
  { id: "props", label: "Kho Props" },
] as const;

type FacilityTab = (typeof tabs)[number]["id"];

export function ServicesFacilitySection() {
  const [activeTab, setActiveTab] = useState<FacilityTab>("studio");
  const slides = activeTab === "studio" ? facilityStudioSlides : facilityPropsSlides;

  return (
    <section className="services-page-section services-facility" aria-labelledby="services-facility-heading">
      <div className="services-page-section__inner">
        <header className="services-page-header">
          <h2
            id="services-facility-heading"
            className={`services-page-header__title services-page-header__title-light ${displayFont.className}`}
          >
            Facility &amp; Rental
          </h2>
          <p className={`services-page-header__subtitle ${interBody.className}`}>
            Everything you need to craft the perfect shot.
          </p>
        </header>

        <div className="services-facility__tabs" role="tablist" aria-label="Facility categories">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`services-facility__tab${
                activeTab === tab.id ? " services-facility__tab--active" : ""
              } ${interBody.className}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <ServicesFeatureShowcase
          key={activeTab}
          slides={slides}
          ctaLabel={activeTab === "studio" ? "Book Studio Only" : "Book Props Only"}
          ctaHref="/contact"
          showControls
        />
      </div>
    </section>
  );
}
