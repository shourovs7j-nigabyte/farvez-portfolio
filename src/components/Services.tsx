import Image from "next/image";
import { cloudServices } from "@/data/partner-offerings";
import { SectionHeading } from "./SectionHeading";
import { HoverLetters } from "./HoverLetters";
import { CloudPackageBuilder } from "./CloudPackageBuilder";

export function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <SectionHeading kicker="ZenexCloud" title="Cloud Services." description="Explore hosting, virtual servers, storage, and business email." />
        <div className="gig-grid">
          {cloudServices.map((service) => (
            <a className="gig-card motion-card motion-surface" href={service.url} key={service.title} target="_blank" rel="noopener noreferrer" aria-label={`View ${service.title} on ZenexCloud (opens in a new tab)`}>
              <div className="gig-image">
                <Image src={service.image} alt="" width={1600} height={900} sizes="(max-width: 650px) 100vw, (max-width: 1100px) 50vw, 33vw" unoptimized />
              </div>
              <div className="gig-details">
                <div className="gig-copy"><h3><HoverLetters text={service.title} /></h3><p>{service.description}</p></div>
                <div className="gig-bottom">
                  <span className="gig-cta">View service <span aria-hidden="true">↗</span></span>
                </div>
              </div>
            </a>
          ))}
        </div>
        <CloudPackageBuilder />
      </div>
    </section>
  );
}
