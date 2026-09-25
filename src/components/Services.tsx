import Image from "next/image";
import { gigs } from "@/data/content";
import { SectionHeading } from "./SectionHeading";

export function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <SectionHeading kicker="What I deliver" title="Services & Gigs." description="From your first idea to a finished product. Explore six ways we can build together." />
        <div className="gig-grid">
          {gigs.map((gig) => (
            <a className="gig-card" href={gig.url} key={gig.id} target="_blank" rel="noopener noreferrer" aria-label={`View ${gig.title} on Fiverr (opens in a new tab)`}>
              <div className="gig-image">
                <Image src={gig.image} alt={`${gig.title} Fiverr gig cover`} width={gig.imageWidth} height={gig.imageHeight} sizes="(max-width: 650px) 100vw, (max-width: 1100px) 50vw, 33vw" />
              </div>
              <div className="gig-details">
                <div className="gig-copy"><h3>{gig.title}</h3><p>{gig.description}</p></div>
                <div className="gig-bottom">
                  <span className="gig-price">From<strong>US${gig.price} <small>/ project</small></strong></span>
                  <span className="gig-cta">View gig <span aria-hidden="true">↗</span></span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
