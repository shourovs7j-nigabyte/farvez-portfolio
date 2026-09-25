import Image from "next/image";
import { liveApps } from "@/data/content";
import { SectionHeading } from "./SectionHeading";

export function LiveProjects() {
  return (
    <section className="section" id="live-projects"><div className="container">
      <SectionHeading title="Live Mobile Apps." description="Explore published mobile experiences across AI, lifestyle, mobility, healthcare, services, travel, and fitness." />
      <div className="app-grid">{liveApps.map((app) => (
        <a className="app-card" key={app.name} href={app.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${app.name} on ${app.platform}`}>
          <div className="phone" style={{ background: `linear-gradient(140deg, ${app.colors.split(",")[0]}, ${app.colors.split(",")[1]})` }}>
            <div className="phone-screen"><Image src={`/assets/live-apps/${app.screenshot}`} alt={`${app.name} app screen`} fill sizes="(max-width: 600px) 80vw, 25vw" /><div className="phone-dim" /><span className="phone-notch" /><span className="phone-app-logo"><Image src={`/assets/live-apps/${app.icon}`} alt="" fill sizes="80px" /></span><span className="phone-bar" /></div>
          </div>
          <div className="app-meta"><span className="eyebrow-text">{app.category}</span><div className="app-title"><Image src={`/assets/live-apps/${app.icon}`} alt={`${app.name} logo`} width={42} height={42} /><h3>{app.name}</h3></div><span>View on {app.platform} ↗</span></div>
        </a>
      ))}</div>
    </div></section>
  );
}
