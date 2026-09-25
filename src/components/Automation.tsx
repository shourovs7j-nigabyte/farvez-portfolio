import { automationSteps } from "@/data/content";
import { SectionHeading } from "./SectionHeading";

export function Automation() {
  return <section className="section" id="automation"><div className="container">
    <SectionHeading kicker="From idea to impact" title="AI automation project flow." description="A proven end-to-end delivery system for smart, scalable, measurable automation." />
    <div className="automation-grid">{automationSteps.map(([title, description, output], index) => <article className="automation-card" key={title}>
      <span className="step-number">{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{description}</p><div className="output"><small>Output</small><strong>{output}</strong></div>
    </article>)}</div>
    <div className="benefits">{["Save time", "Improve accuracy", "Lower cost", "Scale safely", "Make data-driven decisions"].map(item => <span key={item}>{item}</span>)}</div>
  </div></section>;
}
