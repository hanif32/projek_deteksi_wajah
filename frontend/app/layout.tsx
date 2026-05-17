import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FaceVision AI — Personal Style & Skin Analysis",
  description:
    "Upload a selfie to receive an AI-powered analysis of your skin profile, facial features, ideal hairstyles, eyewear recommendations, and personal color palette.",
  keywords: ["skin analysis", "face analysis", "personal color", "hairstyle recommendation", "AI beauty"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`} data-scroll-behavior="smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
