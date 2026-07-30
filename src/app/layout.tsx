import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { NavBar } from "@/components/nav-bar";
import { displayFont, inter, interBody, interNav } from "@/lib/fonts";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VAIB — We Craft Visuals. We Own The Facility.",
  description:
    "VAIB is a visual production studio crafting cinematic content from our own facility.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} ${interNav.variable} ${interBody.variable} ${displayFont.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        {/* Temporarily disabled splash logo loading animation */}
        {/* <VaibLoadingScreen /> */}
        <NavBar />
        {children}
      </body>
    </html>
  );
}
