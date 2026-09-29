import Image from "next/image";
import { clientSites } from "@/data/content";
import { SectionHeading } from "./SectionHeading";
import { HoverLetters } from "./HoverLetters";

export function ClientWork() {
  return (
    <section className="section" id="client-work"><div className="container">
      <SectionHeading kicker="Live websites & SaaS" title="Selected client work." description="Ten live SaaS platforms, websites, and AI chatbot products built for founders and ambitious teams." />
      <div className="client-grid">{clientSites.map((site) => (
        <a className="client-card motion-card motion-surface" key={site.name} href={site.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${site.name}`}>
          <div className="client-image"><Image src={`/assets/client-sites/${site.image}`} alt={`${site.name} website preview`} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw" /><span className="live-pill"><i />{site.chatbot ? "AI chatbot" : "Live website"}</span></div>
          <div className="client-body"><span className="eyebrow-text">{site.type}</span><h3><HoverLetters text={site.name} /></h3><div className="client-owner"><span>{site.chatbot ? "AI chatbot" : "Project owner"}</span><strong>{site.owner}</strong></div></div>
          <span className="client-arrow" aria-hidden="true">↗</span>
        </a>
      ))}</div>
    </div></section>
  );
}
