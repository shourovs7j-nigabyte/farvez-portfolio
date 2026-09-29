import Image from "next/image";
import { techGroups } from "@/data/content";
import { SectionHeading } from "./SectionHeading";
import { HoverLetters } from "./HoverLetters";

export function TechStack() {
  return <section className="section" id="tech-stack"><div className="container">
    <SectionHeading kicker="Production toolkit" title="Tech stack & expertise." description="Scalable, secure, AI-powered technologies for mobile, web, automation, games, data, and cloud delivery." />
    <div className="status-strip"><span><i /> Technology matrix</span><strong>10 capability modules</strong><em>Production ready</em></div>
    <div className="tech-grid">{techGroups.map((group, index) => <article className="tech-group motion-card motion-surface" key={group.name}><h3><span>{String(index + 1).padStart(2, "0")}</span><HoverLetters text={group.name} /></h3><div>{group.items.map(([icon, name]) => <span className="tech-item" key={name}><Image src={`/assets/tech/${icon}`} alt="" width={27} height={27} /><b>{name}</b></span>)}</div></article>)}</div>
    <div className="benefits">{["Secure APIs", "Cloud best practices", "High availability", "Automated backups", "Performance monitoring"].map(item => <span key={item}>{item}</span>)}</div>
  </div></section>;
}
