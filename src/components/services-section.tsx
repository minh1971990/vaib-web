import { interBody } from "@/lib/fonts";

const services = [
  {
    id: "concept",
    title: "Concept Development",
    description:
      "Working closely with the client all the way from ideation to delivery, we develop research, thought leading brand and social strategy, content concepts, visual identity, stories, scripts and storyboards.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path
          d="M13.75 30H26.25V32.5H13.75V30ZM16.25 35H23.75V37.5H16.25V35ZM20 2.5C16.6848 2.5 13.5053 3.81696 11.1611 6.16117C8.81693 8.50537 7.49997 11.6848 7.49997 15C7.41543 16.8167 7.76343 18.6275 8.51534 20.2834C9.26724 21.9393 10.4016 23.393 11.825 24.525C13.075 25.6875 13.75 26.35 13.75 27.5H16.25C16.25 25.2 14.8625 23.9125 13.5125 22.675C12.3442 21.7803 11.4131 20.6128 10.8007 19.2748C10.1883 17.9368 9.91339 16.469 9.99997 15C9.99997 12.3478 11.0535 9.8043 12.9289 7.92893C14.8043 6.05357 17.3478 5 20 5C22.6521 5 25.1957 6.05357 27.071 7.92893C28.9464 9.8043 30 12.3478 30 15C30.0851 16.47 29.8082 17.9385 29.1937 19.2767C28.5791 20.6148 27.6456 21.7817 26.475 22.675C25.1375 23.925 23.75 25.175 23.75 27.5H26.25C26.25 26.35 26.9125 25.6875 28.175 24.5125C29.5974 23.3825 30.7312 21.9309 31.4831 20.2771C32.235 18.6234 32.5835 16.8147 32.5 15C32.5 13.3585 32.1766 11.733 31.5485 10.2165C30.9203 8.69989 29.9995 7.3219 28.8388 6.16117C27.6781 5.00043 26.3001 4.07969 24.7835 3.45151C23.2669 2.82332 21.6415 2.5 20 2.5Z"
          fill="white"
        />
      </svg>
    ),
  },
  {
    id: "film",
    title: "Film Production",
    description:
      "Our production team includes award winning talent, who produce VR and film content, photography, motion graphics, logos, VFX, illustration, and animation across drama, documentary and hybrid formats.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 60 60" fill="none" aria-hidden="true">
        <path
          d="M42.75 20.8338L38.1833 14.9338L44.7333 13.6338L46.0333 20.1671L42.75 20.8338ZM37.85 21.7838L33.2833 15.9005L30 16.5505L34.5833 22.4338L37.85 21.7838ZM41.6667 31.6671C43.5 31.6671 45.2 32.1671 46.6667 33.0171V26.6671H13.3333V43.3338C13.3333 44.2178 13.6845 45.0657 14.3097 45.6908C14.9348 46.3159 15.7826 46.6671 16.6667 46.6671H33.0167C32.1667 45.2005 31.6667 43.5005 31.6667 41.6671C31.6667 36.1505 36.15 31.6671 41.6667 31.6671ZM29.6833 23.4171L25.1167 17.5005L21.8333 18.1838L26.4167 24.0671L29.6833 23.4171ZM16.9333 19.1671L15.3 19.4838C14.4362 19.6608 13.6769 20.1714 13.1871 20.9046C12.6972 21.6378 12.5162 22.5346 12.6833 23.4005L13.3333 26.6671L21.5 25.0505L16.9333 19.1671ZM43.3333 40.0005V35.0005H40V40.0005H35V43.3338H40V48.3338H43.3333V43.3338H48.3333V40.0005H43.3333Z"
          fill="white"
        />
      </svg>
    ),
  },
  {
    id: "music",
    title: "Music & Sound Design",
    description:
      "We create our own soundtracks in house for every film we make. Our styles include cinematic, electronic and orchestral, giving our films a unique feel.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 60 60" fill="none" aria-hidden="true">
        <path
          d="M23.3333 20.1663L41.6667 18.333V36.6663C41.6667 37.9924 41.1399 39.2642 40.2022 40.2019C39.2645 41.1396 37.9927 41.6663 36.6667 41.6663C35.3406 41.6663 34.0688 41.1396 33.1311 40.2019C32.1934 39.2642 31.6667 37.9924 31.6667 36.6663C31.6667 35.3403 32.1934 34.0685 33.1311 33.1308C34.0688 32.1931 35.3406 31.6663 36.6667 31.6663C37.95 31.6663 39.1167 32.1497 40 32.933V25.0663L25 26.733V38.333C25 39.6591 24.4732 40.9309 23.5355 41.8685C22.5979 42.8062 21.3261 43.333 20 43.333C18.6739 43.333 17.4021 42.8062 16.4645 41.8685C15.5268 40.9309 15 39.6591 15 38.333C15 37.0069 15.5268 35.7352 16.4645 34.7975C17.4021 33.8598 18.6739 33.333 20 33.333C21.2833 33.333 22.45 33.8163 23.3333 34.5997V20.1663ZM25 21.6663V25.0497L40 23.3997V20.1497L25 21.6663ZM23.3333 38.333C23.3333 37.449 22.9821 36.6011 22.357 35.976C21.7319 35.3509 20.8841 34.9997 20 34.9997C19.1159 34.9997 18.2681 35.3509 17.643 35.976C17.0179 36.6011 16.6667 37.449 16.6667 38.333C16.6667 39.2171 17.0179 40.0649 17.643 40.69C18.2681 41.3152 19.1159 41.6663 20 41.6663C20.8841 41.6663 21.7319 41.3152 22.357 40.69C22.9821 40.0649 23.3333 39.2171 23.3333 38.333ZM40 36.6663C40 35.7823 39.6488 34.9344 39.0237 34.3093C38.3986 33.6842 37.5507 33.333 36.6667 33.333C35.7826 33.333 34.9348 33.6842 34.3096 34.3093C33.6845 34.9344 33.3333 35.7823 33.3333 36.6663C33.3333 37.5504 33.6845 38.3982 34.3096 39.0234C34.9348 39.6485 35.7826 39.9997 36.6667 39.9997C37.5507 39.9997 38.3986 39.6485 39.0237 39.0234C39.6488 38.3982 40 37.5504 40 36.6663Z"
          fill="white"
        />
      </svg>
    ),
  },
] as const;

type ServicesSectionProps = {
  hideTitle?: boolean;
};

export function ServicesSection({ hideTitle = false }: ServicesSectionProps) {
  return (
    <section className="home-section services-section" aria-labelledby={hideTitle ? undefined : "services-heading"}>
      {!hideTitle ? (
        <h2 id="services-heading" className="services-section__title">
          Services
        </h2>
      ) : null}

      <div className="services-section__grid">
        {services.map((service) => (
          <article key={service.id} className="service-card">
            <div className="service-card__header">
              <div className="service-card__icon">{service.icon}</div>
              <h3 className={`service-card__title ${interBody.className}`}>{service.title}</h3>
            </div>
            <p className={`service-card__description ${interBody.className}`}>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
