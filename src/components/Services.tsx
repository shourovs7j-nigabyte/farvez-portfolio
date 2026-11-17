import { cloudServices } from "@/data/content";
import { SectionHeading } from "./SectionHeading";
import { HoverLetters } from "./HoverLetters";

export function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <SectionHeading kicker="ZenexCloud" title="Cloud Services." description="Explore official information for hosting, virtual servers, object storage, domains, and business email." />
        <div className="gig-grid">
          {cloudServices.map((service) => (
            <a className="gig-card motion-card motion-surface" href={service.url} key={service.id} target="_blank" rel="noopener noreferrer" aria-label={`View ${service.title} on ZenexCloud (opens in a new tab)`}>
              <div className="gig-image service-cover" aria-hidden="true">
                <span>ZENEXCLOUD</span>
                <strong>{service.coverLabel}</strong>
              </div>
              <div className="gig-details">
                <div className="gig-copy"><h3><HoverLetters text={service.title} /></h3><p>{service.description}</p></div>
                <div className="gig-bottom">
                  <span className="gig-cta">Official details <span aria-hidden="true">↗</span></span>
                </div>
              </div>
            </a>
          ))}
        </div>
        <p className="section-disclosure">Independent referral disclosure: These are informational links; no affiliate tracking or referral compensation is used here.</p>
      </div>
    </section>
  );
}
