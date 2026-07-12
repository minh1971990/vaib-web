import { productionShowcase, visualCraftCards } from "@/data/services-page-data";
import { displayFont, interBody } from "@/lib/fonts";
import { ServicesFeatureShowcase } from "./services-feature-showcase";
import { CraftCardIcon } from "./services-craft-card-icons";

const productionSlide = [
  {
    id: "production",
    label: productionShowcase.label,
    title: productionShowcase.title,
    description: productionShowcase.description,
    imagePath: productionShowcase.imagePath,
    poster: productionShowcase.poster,
  },
];

export function ServicesVisualCraftSection() {
  return (
    <section className="services-page-section services-visual-craft" aria-labelledby="services-visual-craft-heading">
      <div className="services-page-section__inner">
        <header className="services-page-header">
          <h2
            id="services-visual-craft-heading"
            className={`services-page-header__title ${displayFont.className}`}
          >
            <span className="services-page-header__title-light">Visual Craft </span>
            <span className="services-page-header__title-accent">Production</span>
          </h2>
          <p className={`services-page-header__subtitle ${interBody.className}`}>
            Hệ thống 5 Studio (Cyclorama, Blackbox) và Hồ bơi chuyên dụng
            (Underwater/Splash) sẵn sàng cho mọi set-up phức tạp
          </p>
        </header>

        <div className="services-section__grid">
          {visualCraftCards.map((card) => (
            <article key={card.id} className="service-card">
              <div className="service-card__header">
                <div className="service-card__icon">
                  <CraftCardIcon type={card.id} />
                </div>
                <h3 className={`service-card__title ${interBody.className}`}>{card.title}</h3>
              </div>
              <p className={`service-card__description ${interBody.className}`}>
                {card.description}
              </p>
            </article>
          ))}
        </div>

        <ServicesFeatureShowcase
          slides={productionSlide}
          ctaLabel={productionShowcase.ctaLabel}
          ctaHref={productionShowcase.ctaHref}
        />
      </div>
    </section>
  );
}
