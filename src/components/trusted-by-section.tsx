import Image from "next/image";
import { SectionTitle } from "./section-title";

const brands = [
  { src: "/brand-logo/logo oishi.png", alt: "Oishi" },
  { src: "/brand-logo/logo yamaha.png", alt: "Yamaha" },
  { src: "/brand-logo/logo heniken.png", alt: "Heineken" },
  { src: "/brand-logo/logo muji.png", alt: "MUJI" },
  { src: "/brand-logo/logo sample.png", alt: "Simple" },
] as const;

const TRUSTED_LOGO_COUNT = 15;

const trustedLogos = Array.from({ length: TRUSTED_LOGO_COUNT }, (_, index) => {
  const brand = brands[index % brands.length];
  return { ...brand, id: `${brand.alt}-${index}` };
});

export function TrustedBySection() {
  return (
    <section className="home-section trusted-by">
      <SectionTitle className="section-title-frame--trusted-by">Trusted By</SectionTitle>

      <div className="trusted-by__grid">
        {trustedLogos.map((logo) => (
          <div key={logo.id} className="trusted-by__logo">
            <Image
              src={logo.src}
              alt={logo.alt}
              fill
              sizes="200px"
              className="trusted-by__logo-image"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
