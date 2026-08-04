import type { Metadata } from "next";
import { Merriweather, Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TGPRB Exam Tutor — Drainage System & Water Bodies",
  description:
    "Complete mastery of Drainage System and Water Bodies for TGPRB Police SI, PC and all Telangana state competitive exams. Covers Himalayan & Peninsular rivers, Telangana basins, major dams, water projects, PYQs, mnemonics and interactive quiz.",
  keywords: [
    "TGPRB",
    "Telangana Police exam",
    "Drainage system",
    "Godavari river",
    "Krishna river",
    "Telangana rivers",
    "exam tutor",
    "PYQ",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${merriweather.variable} ${outfit.variable} ${jetbrainsMono.variable}`}
      >
        {/* Noise grain overlay — fixed, pointer-events-none, z-[9999] */}
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
