import { Inter } from "next/font/google";
import localFont from "next/font/local";

export const displayFont = localFont({
  src: "../../public/fonts/DrukWideBold.ttf",
  variable: "--font-druk-wide",
  weight: "700",
  display: "swap",
  adjustFontFallback: "Arial",
  preload: true,
});

export const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: "700",
});

export const interNav = Inter({
  variable: "--font-inter-nav",
  subsets: ["latin"],
  weight: "600",
});

export const interBody = Inter({
  variable: "--font-inter-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});
