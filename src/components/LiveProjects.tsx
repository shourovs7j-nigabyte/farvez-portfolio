import { betopiaProducts } from "@/data/content";
import { SectionHeading } from "./SectionHeading";

export function LiveProjects() {
  return (
    <section className="section" id="live-projects"><div className="container">
      <SectionHeading kicker="Betopia" title="Business products." description="Browse Betopia’s business software catalog and open each official product page." />
      <div className="app-grid">{betopiaProducts.map((product) => (
        <a className="product-card" key={product.name} href={product.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${product.name} product page (opens in a new tab)`}>
          <span className="product-provider">BETOPIA</span>
          <h3>{product.name}</h3>
          <span className="product-cta">Open product <b aria-hidden="true">↗</b></span>
        </a>
      ))}</div>
    </div></section>
  );
}
