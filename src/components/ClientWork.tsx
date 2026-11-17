import Image from "next/image";
import { clientSites } from "@/data/content";
import { SectionHeading } from "./SectionHeading";
import { HoverLetters } from "./HoverLetters";

export function ClientWork() {
  return (
    <section className="section" id="client-work"><div className="container">
      <SectionHeading kicker="Farvez · Portfolio archive" title="Selected client work." description="A compact look at Farvez’s previous client projects, separate from ZenexCloud services and Betopia products." />
      <div className="client-grid">{clientSites.map((site) => (
        <a className="client-card motion-card motion-surface" key={site.name} href={site.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${site.name} (opens in a new tab)`}>
          <div className="client-image"><Image src={`/assets/client-sites/${site.image}`} alt={`${site.name} website preview`} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw" /><span className="live-pill">Previous work</span></div>
          <div className="client-body"><span className="eyebrow-text">{site.type}</span><h3><HoverLetters text={site.name} /></h3><div className="client-owner"><span>{site.chatbot ? "AI chatbot" : "Project owner"}</span><strong>{site.owner}</strong></div></div>
          <span className="client-arrow" aria-hidden="true">↗</span>
        </a>
      ))}</div>
    </div></section>
  );
}
