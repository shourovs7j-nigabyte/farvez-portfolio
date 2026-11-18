import Image from "next/image";
import type { CSSProperties } from "react";
import { betopiaProducts } from "@/data/partner-offerings";
import { SectionHeading } from "./SectionHeading";
import { HoverLetters } from "./HoverLetters";

export function LiveProjects() {
  return (
    <section className="section" id="live-projects"><div className="container">
      <SectionHeading title="Betopia Products." description="Explore the official product pages from Betopia Limited." />
      <div className="app-grid">{betopiaProducts.map((product) => (
        <a className="app-card motion-card motion-surface" key={product.name} href={product.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${product.name} on Betopia (opens in a new tab)`} style={{ "--app-accent": product.accent } as CSSProperties}>
          <div className="app-visual">
            <div className="phone">
              <span className="phone-side-button phone-action-button" aria-hidden="true" />
              <span className="phone-side-button phone-volume-up" aria-hidden="true" />
              <span className="phone-side-button phone-volume-down" aria-hidden="true" />
              <div className="phone-screen">
                <div className="app-screen-unavailable">
                  <Image src={product.logo} alt="" width={128} height={128} unoptimized style={{ width: "54%", height: "auto", aspectRatio: "1", objectFit: "contain", borderRadius: "14%", background: "#f7faf9", padding: "6%" }} />
                </div>
                <span className="phone-notch" aria-hidden="true" />
                <span className="phone-bar" aria-hidden="true" />
              </div>
            </div>
          </div>
          <div className="app-meta"><span className="eyebrow-text">Betopia Limited</span><div className="app-title"><h3><HoverLetters text={product.name} /></h3></div><span>View product ↗</span></div>
        </a>
      ))}</div>
    </div></section>
  );
}
