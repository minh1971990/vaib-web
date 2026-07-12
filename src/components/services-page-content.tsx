import { ServicesFacilitySection } from "./services-facility-section";
import { ServicesVisualCraftSection } from "./services-visual-craft-section";

export function ServicesPageContent() {
  return (
    <>
      <ServicesVisualCraftSection />
      <ServicesFacilitySection />
    </>
  );
}
