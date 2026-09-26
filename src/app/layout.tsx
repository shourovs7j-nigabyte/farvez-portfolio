import type { Metadata } from "next";
import "./globals.css";
import { SparkBackground } from "@/components/SparkBackground";

export const metadata: Metadata = {
  title: "Farvez Hossen | Full Stack & AI Development Agency",
  description: "Farvez Hossen builds mobile apps, AI products, SaaS platforms, websites, and business automations.",
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Exo+2:wght@400;600;700;800&family=Orbitron:wght@500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body><SparkBackground />{children}</body>
    </html>
  );
}
