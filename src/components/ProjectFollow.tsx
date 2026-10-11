import Image from "next/image";
import { SectionHeading } from "./SectionHeading";

const figmaProjects = [
  { name: "Rent-to-Rent SaaS App", type: "Property platform", image: "rent-to-rent", url: "https://www.figma.com/design/BA9tWnnrYMzBNQEJTPrhB8/Rent-to-Rent-SaaS-App?node-id=1-47368&t=Pq0BcK0OQHGXHT29-0" },
  { name: "HAREM ACCONCIATURE", type: "Salon app", image: "harem-acconciature", url: "https://www.figma.com/design/Pxr8XTIWBgJiF4pSheizYC/HAREM-ACCONCIATURE_App?node-id=6-3&p=f&t=w2MILwdeVdnkd59i-0" },
  { name: "Brian Denner", type: "Mobile app", image: "brian-denner", url: "https://www.figma.com/design/Co5KK1GSSVMSfG0hpGMKqr/Brian-denner---Mobile-App?node-id=0-1&p=f&t=LPyyiopkxrd01Jze-0" },
  { name: "Go Places", type: "Transportation app", image: "go-places", url: "https://www.figma.com/design/ICXAIVeXCUC6iYArkk04GB/Go-Places-%25E2%2580%2593-Transportation-App-Development?node-id=0-1&p=f&t=NaPHblY8dBoLr4cF-0" },
  { name: "Event Management", type: "Event app", image: "event-management", url: "https://www.figma.com/design/Gex3RwyMGPIFKeikfPOcng/abrahamkleinman-%7C%7C-Event-Management-Mobile-App-%7C%7C-Farvez-Hossen?node-id=62-1512&t=rCBztZnEPWrF5Pe9-1" },
  { name: "CAZALINI", type: "Mobile experience", image: "cazalini", url: "https://www.figma.com/design/4J2HRVOHcfN8Ez6BJBMnM4/Hananhsba---CAZALINI?node-id=0-1&t=oRxHgBzTp9Tlt9Ft-1" },
  { name: "Speedring", type: "Mobile app", image: "speedring", url: "https://www.figma.com/design/d1lXfzeKoOBfwe2JdV4bKf/speedring-%7C%7C-Mobile-App-%7C%7C-Parvez-Ahmed?node-id=0-1&t=3Cld1iPahhf0mfoF-1" },
  { name: "Bidding Vehicle", type: "Vehicle marketplace", image: "bidding-vehicle", url: "https://www.figma.com/design/xsZEHcIC3l4uK6CX32s9a5/Bidding-Vehicle?node-id=0-1&t=54lnZkS7WTyR2YBx-1" },
];

export function ProjectFollow() {
  return <section className="section project-follow" id="figma"><div className="container">
    <SectionHeading title="Figma Designs." description="Explore the product and mobile interface designs behind these projects." />
    <div className="figma-grid">
      {figmaProjects.map((project, index) => <a className="figma-card motion-card" key={project.url} href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name} in Figma`}>
        <div className="figma-preview"><Image src={`/assets/figma-${project.image}.png`} alt={`${project.name} Figma design preview`} fill sizes="(max-width: 650px) 85vw, (max-width: 1200px) 45vw, 23vw" /></div>
        <div className="figma-details"><span>0{index + 1} / FIGMA DESIGN</span><h3>{project.name}</h3><p>{project.type}</p><b aria-hidden="true">↗</b></div>
      </a>)}
      {[9, 10].map(number => <div className="figma-card figma-pending" key={number} aria-label={`Figma design ${number} awaiting link`}>
        <div className="figma-preview figma-pending-visual"><span>F</span></div>
        <div className="figma-details"><span>{number} / FIGMA DESIGN</span><h3>Coming soon</h3><p>Figma link pending</p></div>
      </div>)}
    </div>
  </div></section>;
}
