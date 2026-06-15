import type { ReactNode } from "react";

type HomeAmbientRegionProps = {
  children: ReactNode;
};

export function HomeAmbientRegion({ children }: HomeAmbientRegionProps) {
  return (
    <div className="home-ambient-region">
      <div className="home-ambient-region__glows" aria-hidden="true">
        <div className="home-glow home-ambient-region__glow--left" />
        <div className="home-glow home-ambient-region__glow--right" />
      </div>
      {children}
    </div>
  );
}
