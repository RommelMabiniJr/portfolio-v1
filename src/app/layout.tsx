import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Patrick_Hand } from "next/font/google";
import { siteConfig } from "@/content/site";
import "./globals.css";

const bodyFont = Patrick_Hand({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-patrick-hand",
});

export const metadata: Metadata = {
  title: `${siteConfig.name} — ${siteConfig.role}`,
  description: siteConfig.description,
  openGraph: {
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: siteConfig.description,
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${bodyFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}
