import type { Metadata } from "next";
import "./globals.css";
import "./refinements.css";

export const metadata: Metadata = {
  title: "Niga_Byte | Technology for the next move",
  description: "Niga_Byte helps businesses explore AI, operations, cloud, healthcare, education, and customer engagement solutions from Betopia and ZenexCloud.",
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
        <meta name="theme-color" content="#090c0b" />
      </head>
      <body>{children}</body>
    </html>
  );
}

