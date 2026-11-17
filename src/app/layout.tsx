import type { Metadata } from "next";
import "./globals.css";
import { SparkBackground } from "@/components/SparkBackground";

export const metadata: Metadata = {
  title: "Niga_Byte | Cloud services and business software",
  description: "Explore ZenexCloud services and Betopia products in one place.",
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
        <meta name="theme-color" content="#07100d" />
        <link rel="preload" href="/assets/cyberjet-web-meshopt.glb" as="fetch" type="model/gltf-binary" crossOrigin="anonymous" />
      </head>
      <body><SparkBackground />{children}</body>
    </html>
  );
}

