import { betopiaProducts } from "@/data/content";
import { SectionHeading } from "./SectionHeading";
import { HoverLetters } from "./HoverLetters";

export function LiveProjects() {
  return (
    <section className="section" id="live-projects"><div className="container">
      <SectionHeading kicker="Betopia" title="Business Products." description="Explore ten products from Betopia, spanning enterprise AI, cloud infrastructure, healthcare, education, communications, and customer support." />
      <div className="app-grid">{betopiaProducts.map((product, index) => (
        <a className="app-card product-card motion-card motion-surface" key={product.name} href={product.url} target="_blank" rel="noopener noreferrer" aria-label={`View ${product.name} on Betopia (opens in a new tab)`}>
          <div className="product-visual" aria-hidden="true">
            <span className="product-visual-brand">BETOPIA PRODUCT</span>
            <strong>{product.name}</strong>
            <span className="product-visual-index">{String(index + 1).padStart(2, "0")} / 10</span>
          </div>
          <div className="app-meta">
            <span className="eyebrow-text">{product.category}</span>
            <div className="app-title"><h3><HoverLetters text={product.name} /></h3></div>
            <p className="product-description">{product.description}</p>
            <span>Official product details · View ↗</span>
          </div>
        </a>
      ))}</div>
      <p className="section-disclosure">Independent referral disclosure: These are informational links; no affiliate tracking or referral compensation is used here.</p>
    </div></section>
  );
}
