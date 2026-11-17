import type { Metadata } from "next";
import "./globals.css";
import "./refinements.css";
import { SparkBackground } from "@/components/SparkBackground";

export const metadata: Metadata = {
  title: "Niga_Byte | Independent Technology Directory",
  description: "An independent guide to ZenexCloud services and Betopia software products, with informational links and no affiliate tracking.",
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
        <meta name="theme-color" content="#000000" />
        <link rel="preload" href="/assets/cyberjet-web-meshopt.glb" as="fetch" type="model/gltf-binary" crossOrigin="anonymous" />
        <style>{`html,body{background:#000;color:#f3f6f1} .coverage-art-live img{filter:hue-rotate(238deg) saturate(1.35) brightness(.88)}`}</style>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Exo+2:wght@400;600;700;800&family=Orbitron:wght@500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body><SparkBackground />{children}</body>
    </html>
  );
}

