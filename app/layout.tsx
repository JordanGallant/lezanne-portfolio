import type { Metadata } from "next";
import { Instrument_Serif, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Cursor from "@/components/Cursor";

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  style: ["normal", "italic"]
});

const sans = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans"
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono"
});

export const metadata: Metadata = {
  title: "Lezanne — Stylist / Y2K Wardrobe Architect",
  description:
    "Lezanne is a wardrobe stylist building Y2K-charged worlds for editorials, music videos, lookbooks, and brand campaigns.",
  openGraph: {
    title: "Lezanne — Stylist",
    description:
      "Y2K-charged wardrobe styling for editorials, music videos, lookbooks, and brand campaigns."
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="font-sans">
        <Cursor />
        {children}
      </body>
    </html>
  );
}
