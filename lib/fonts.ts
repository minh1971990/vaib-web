import { Inter, Syncopate } from "next/font/google";

// Wide bold fallback until Druk Wide Bold is added to public/fonts/DrukWide-Bold.woff2
export const displayFont = Syncopate({
  variable: "--font-druk-wide",
  subsets: ["latin"],
  weight: "700",
});

export const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: "700",
});
