import Image from "next/image";
import { proofPoints } from "@/data/content";
import { SectionHeading } from "./SectionHeading";

// Route origin aligned with the user-marked Bangladesh location.
const origin = { x: 714, y: 238 };

const destinations = [
  [170, 126], [184, 183], [336, 333], [317, 421], [473, 184], [496, 168],
  [524, 154], [563, 111], [602, 194], [536, 292], [552, 410], [654, 258],
  [767, 318], [826, 209], [824, 400], [930, 437],
];

export function WhyMe() {
  return <section className="section" id="why-me"><div className="container">
    <div className="map-block"><span className="map-label">World Domination</span><div className="world-map"><Image src="/assets/why-me/global-network-map-v3.png" alt="Dark satellite style world map with city lights" fill sizes="100vw" /><svg className="map-routes" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">{destinations.map(([x,y],index) => <g key={`${x}-${y}`} style={{ animationDelay: `${index * 0.2}s` }}><path d={`M${origin.x} ${origin.y} Q${(origin.x+x)/2} ${Math.min(origin.y,y)-75} ${x} ${y}`} /><circle cx={x} cy={y} r="3" /></g>)}<circle className="map-origin" cx={origin.x} cy={origin.y} r="7" /></svg></div>
      <div className="domination"><div><strong>World Domination</strong><span>49%</span></div><div className="meter"><i /></div></div>
      <div className="map-stats"><div><strong>1000-1200</strong><span>Specialists</span></div><div><strong>Daily / weekly</strong><span>Project meetings</span></div><div><strong>12 months</strong><span>Free maintenance</span></div><div><strong>24/7</strong><span>Availability</span></div></div>
    </div>
    <SectionHeading kicker="Built for serious delivery" title="Why work with me?" description="A complete product team, transparent process, and long-term accountability from kickoff to scale." />
    <div className="status-strip"><span><i /> Delivery system online</span><strong>8 operating guarantees</strong><em>01 / 08</em></div>
    <div className="proof-grid">{proofPoints.map(([title, description], index) => <article className="proof-card" key={title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
    <div className="milestones"><span>01 Strategy & UI</span><span>02 Design implementation</span><span>03 Backend, APIs & DevOps</span><span>04 Testing & deployment</span></div>
  </div></section>;
}
