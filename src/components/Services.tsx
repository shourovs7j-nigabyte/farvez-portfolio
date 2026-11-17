import { cloudServices } from "@/data/content";
import { SectionHeading } from "./SectionHeading";

const serviceCopy: Record<string, string> = {
  hosting: "Web hosting and WordPress plans.",
  vps: "Linux and Windows virtual private servers.",
  storage: "S3-compatible object storage.",
  "domains-email": "Domain names and business email.",
};

const serviceIcons: Record<string, string> = {
  hosting: "M3 12.5 12 5l9 7.5M5.5 11v8h13v-8M9 19v-5h6v5",
  vps: "M4 5h16v5H4zM4 14h16v5H4zM7 7.5h.01M7 16.5h.01M11 7.5h6M11 16.5h6",
  storage: "m12 3 8 4.5-8 4.5-8-4.5L12 3ZM4 12l8 4.5 8-4.5M4 16.5 12 21l8-4.5",
  "domains-email": "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20",
};

export function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <SectionHeading kicker="ZenexCloud" title="Cloud services." description="Explore four ZenexCloud categories, with direct links to each provider page." />
        <div className="gig-grid">
          {cloudServices.map((service) => (
            <a className="service-card" href={service.url} key={service.id} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${service.title} on ZenexCloud (opens in a new tab)`}>
              <div className="service-card-top">
                <span className="service-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d={serviceIcons[service.id]} /></svg></span>
                <span className="service-provider">ZENEXCLOUD</span>
              </div>
              <h3>{service.title}</h3>
              <p>{serviceCopy[service.id]}</p>
              <span className="service-cta">Visit ZenexCloud <span aria-hidden="true">↗</span></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
