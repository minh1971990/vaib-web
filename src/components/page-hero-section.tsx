import Image from "next/image";
import { displayFont } from "@/lib/fonts";
import { NavBar } from "./nav-bar";

type PageHeroSectionProps = {
  title: string;
  imageSrc: string;
  imagePosition?: string;
};

export function PageHeroSection({
  title,
  imageSrc,
  imagePosition = "center",
}: PageHeroSectionProps) {
  return (
    <section className="page-hero">
      <div className="page-hero__media" aria-hidden="true">
        <Image
          src={imageSrc}
          alt=""
          fill
          priority
          className="page-hero__image"
          style={{ objectPosition: imagePosition }}
          sizes="100vw"
        />
        <div className="page-hero__gradient" />
      </div>

      <NavBar />

      <div className="page-hero__content">
        <h1 className={`page-hero__title ${displayFont.className}`}>{title}</h1>
      </div>
    </section>
  );
}
