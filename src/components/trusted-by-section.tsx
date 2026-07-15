import Image from "next/image";
import { siteMedia } from "@/config/media";
import { SectionTitle } from "./section-title";

const brands = siteMedia.brandLogos;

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
              sizes="(max-width: 900px) 45vw, 200px"
              className="trusted-by__logo-image"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
