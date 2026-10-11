import Image from "next/image";
import type { CSSProperties } from "react";
import { liveApps } from "@/data/content";
import { SectionHeading } from "./SectionHeading";
import { HoverLetters } from "./HoverLetters";

export function LiveProjects() {
  return (
    <section className="section" id="live-projects"><div className="container">
      <SectionHeading title="Live Mobile Apps." description="Explore published mobile experiences across AI, lifestyle, mobility, healthcare, services, travel, and fitness." />
      <div className="app-grid">{liveApps.map((app) => (
        <a className={`app-card motion-card motion-surface${app.landscape ? " is-landscape" : ""}`} key={app.name} href={app.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${app.name} on ${app.platform}`} style={{ "--app-accent": app.colors.split(",")[0] } as CSSProperties}>
          <div className="app-visual">
            <div className="phone">
              <span className="phone-side-button phone-action-button" aria-hidden="true" />
              <span className="phone-side-button phone-volume-up" aria-hidden="true" />
              <span className="phone-side-button phone-volume-down" aria-hidden="true" />
              <div className="phone-screen">
                {app.screenshot ? <Image src={`/assets/live-apps/${app.screenshot}`} alt={`${app.name} app screen`} fill sizes="(max-width: 600px) 70vw, 18vw" /> : <div className="app-screen-unavailable"><strong>{app.name}</strong><span>Store preview unavailable</span></div>}
                <span className="phone-notch" aria-hidden="true" />
                <span className="phone-bar" aria-hidden="true" />
              </div>
            </div>
          </div>
          <div className="app-meta"><span className="eyebrow-text">{app.category}</span><div className="app-title"><h3><HoverLetters text={app.name} /></h3></div><span>{app.platform} · View app ↗</span></div>
        </a>
      ))}</div>
    </div></section>
  );
}
