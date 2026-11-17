"use client";

import { useMemo, useState } from "react";

type Category = "operations" | "engagement" | "industry" | "cloud";
type Product = {
  name: string;
  category: Category;
  tag: string;
  summary: string;
  points: string[];
  url: string;
};

type Filter = "all" | Category;

const products: Product[] = [
  {
    name: "Business Brain",
    category: "operations",
    tag: "Agentic ERP",
    summary: "A connected ERP for sales, stock, supply chain, manufacturing, finance and approvals, with AI agents that propose actions for human review.",
    points: ["Connect operational data across departments", "Review AI-suggested actions with reasons", "Ask questions in Bangla or English"],
    url: "https://www.betopialimited.com/products/business-brain",
  },
  {
    name: "Beto",
    category: "operations",
    tag: "Private AI",
    summary: "A private AI environment for an organisation, hosted on QSor infrastructure in Dhaka or on its own servers, with its own data, models and rules.",
    points: ["Organisational knowledge and AI assistance", "Deployment aligned to infrastructure requirements", "Controls for data and governance"],
    url: "https://www.betopialimited.com/products/beto-betopia-s-private-ai",
  },
  {
    name: "Joya",
    category: "engagement",
    tag: "AI receptionist",
    summary: "A visitor-facing AI receptionist that welcomes people, answers questions and recommends relevant products in Bangla and English.",
    points: ["Natural voice interaction", "Organisation knowledge for consistent answers", "Visitor guidance and product recommendations"],
    url: "https://www.betopialimited.com/products/joya-intelligent-ai-receptionist",
  },
  {
    name: "QSor",
    category: "cloud",
    tag: "Sovereign AI cloud",
    summary: "Bangladesh-hosted cloud infrastructure for model APIs, inference, agents and dedicated GPU workloads, with local support.",
    points: ["Model APIs and compute in Bangladesh", "Options from API use to dedicated infrastructure", "Bangla and English support"],
    url: "https://www.betopialimited.com/products/qsor-cloud",
  },
  {
    name: "Mail Campaign",
    category: "engagement",
    tag: "Corporate communications",
    summary: "A private B2B emailing platform for employee communication, campaign orchestration and CRM integration.",
    points: ["Plan and schedule internal campaigns", "Segment organisational audiences", "Review campaign analytics"],
    url: "https://www.betopialimited.com/products/mail-campaign",
  },
  {
    name: "CareOS",
    category: "industry",
    tag: "Hospital management",
    summary: "A hospital management platform bringing patient records, appointments, billing, pharmacy and laboratory operations together.",
    points: ["Patient and appointment workflows", "Billing and operational administration", "Pharmacy and laboratory coordination"],
    url: "https://www.betopialimited.com/products/betopia-careos",
  },
  {
    name: "EduOS",
    category: "industry",
    tag: "Campus administration",
    summary: "An enterprise platform for academic planning and back-office administration across a campus.",
    points: ["Academic and administrative workflows", "Planning for faculty and administrators", "Connected student lifecycle"],
    url: "https://www.betopialimited.com/products/betopia-eduos",
  },
  {
    name: "SMart IVR",
    category: "engagement",
    tag: "Voice routing",
    summary: "An interactive voice response system for automated self-service and routing callers to the appropriate team.",
    points: ["Intelligent call routing", "Automated service around the clock", "Voice and CRM integration options"],
    url: "https://www.betopialimited.com/products/smart-ivr",
  },
  {
    name: "Smart Class",
    category: "industry",
    tag: "School platform",
    summary: "A school solution connecting student lifecycle, digital classes, fees and day-to-day operations.",
    points: ["Student lifecycle management", "Digital classroom workflows", "Parent and teacher connections"],
    url: "https://www.betopialimited.com/products/betopia-smart-class",
  },
  {
    name: "AI Chatbot",
    category: "engagement",
    tag: "Customer support",
    summary: "Conversational AI for customer inquiries and personalised assistance across digital channels, with a path to human handoff.",
    points: ["Instant answers across channels", "Multilingual interactions", "Human handoff and analytics"],
    url: "https://www.betopialimited.com/products/ai-chatbot",
  },
];

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All 10" },
  { id: "operations", label: "Operations & AI" },
  { id: "engagement", label: "Engagement" },
  { id: "industry", label: "Healthcare & education" },
  { id: "cloud", label: "Cloud" },
];

const interestOptions = ["ZenexCloud fit check", ...products.map((product) => product.name)];

const zenexServices = [
  {
    number: "01",
    category: "Websites",
    title: "Web & WordPress hosting",
    description: "For business sites and WordPress projects that need a straightforward hosting setup.",
    url: "https://zenexcloud.com/hosting",
    link: "Explore hosting",
  },
  {
    number: "02",
    category: "Applications",
    title: "VPS hosting",
    description: "More server control for developers, custom workloads and growing applications.",
    url: "https://zenexcloud.com/vps",
    link: "Explore VPS",
  },
  {
    number: "03",
    category: "Data",
    title: "S3-compatible storage",
    description: "Object storage for media, application files and backup workflows.",
    url: "https://zenexcloud.com/s3-bucket",
    link: "Explore storage",
  },
  {
    number: "04",
    category: "Essentials",
    title: "Domains & business email",
    description: "Complete a business presence with a domain and professional email options.",
    url: "https://zenexcloud.com/",
    link: "Explore ZenexCloud",
  },
];

// Add only verified affiliate destinations here. Empty entries intentionally use provider information pages.
const zenexAffiliateLinks: Partial<Record<(typeof zenexServices)[number]["number"], string>> = {};

function ProductCard({ product, index, onExplore }: { product: Product; index: number; onExplore: (product: Product) => void }) {
  return (
    <article className="nb-product-card">
      <div className="nb-product-index"><span>{String(index + 1).padStart(2, "0")} / 10</span><span>{product.tag}</span></div>
      <h3>{product.name}</h3>
      <p>{product.summary}</p>
      <button type="button" className="nb-text-button" onClick={() => onExplore(product)} aria-label={`Explore ${product.name}`}>
        Explore solution <span aria-hidden="true">↗</span>
      </button>
    </article>
  );
}

export function NigaByteSite() {
  const [filter, setFilter] = useState<Filter>("all");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [interest, setInterest] = useState("");
  const [brief, setBrief] = useState("");
  const [copyMessage, setCopyMessage] = useState("Copy brief");

  const visibleProducts = useMemo(
    () => products.filter((product) => filter === "all" || product.category === filter),
    [filter],
  );

  function selectFilter(nextFilter: Filter) {
    setFilter(nextFilter);
    setActiveProduct(null);
  }

  function startProductInquiry(product: Product) {
    setInterest(product.name);
    setActiveProduct(product);
    window.location.hash = "contact";
    window.setTimeout(() => document.getElementById("challenge")?.focus(), 0);
  }

  function prepareBrief(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setBrief(
      [
        "Niga_Byte project inquiry",
        `Name: ${formData.get("name")}`,
        `Company: ${formData.get("company") || "Not specified"}`,
        `Work email: ${formData.get("email")}`,
        `Interest: ${formData.get("interest")}`,
        `Challenge: ${formData.get("challenge")}`,
        "",
        "Prepared on this device. No data was transmitted.",
      ].join("\n"),
    );
    setCopyMessage("Copy brief");
  }

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(brief);
      setCopyMessage("Copied");
    } catch {
      setCopyMessage("Select the brief above to copy");
    }
  }

  return (
    <>
      <a className="nb-skip" href="#main">Skip to content</a>
      <header className="nb-header">
        <div className="nb-wrap nb-nav">
          <a className="nb-brand" href="#top" aria-label="Niga Byte home">NIGA<span>_</span>BYTE</a>
          <button className="nb-menu" type="button" aria-expanded={menuOpen} aria-controls="nb-navlinks" onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? "Close" : "Menu"} <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
          </button>
          <nav id="nb-navlinks" className={`nb-navlinks${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
            <a href="#solutions" onClick={() => setMenuOpen(false)}>Solutions</a>
            <a href="#cloud" onClick={() => setMenuOpen(false)}>ZenexCloud</a>
            <a href="#process" onClick={() => setMenuOpen(false)}>How it works</a>
            <a className="nb-nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Find a solution <span aria-hidden="true">↗</span></a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="nb-hero" id="top">
          <div className="nb-wrap nb-hero-inner">
            <div className="nb-hero-copy">
              <div className="nb-eyebrow">Independent technology guide · Business & cloud</div>
              <h1>Make your next move <em>smarter.</em></h1>
              <p className="nb-lead">Explore practical AI, operations, education, healthcare, communication and cloud solutions. Tell us the challenge; we’ll help you find the right route.</p>
              <div className="nb-actions">
                <a className="nb-button nb-primary" href="#solutions">Explore solutions <span aria-hidden="true">↗</span></a>
                <a className="nb-button" href="#cloud">Find cloud services <span aria-hidden="true">↗</span></a>
              </div>
            </div>
            <aside className="nb-signal" aria-label="Solution paths">
              <div className="nb-signal-head"><span>NIGA_BYTE / ROUTING DESK</span><span className="nb-pulse" aria-hidden="true" /></div>
              <h2>One question.<br />A clearer path.</h2>
              <div className="nb-route"><b>01</b><span>Find a business solution</span></div>
              <div className="nb-route"><b>02</b><span>Explore cloud infrastructure</span></div>
              <div className="nb-route"><b>03</b><span>Prepare a useful project brief</span></div>
              <small>Products are supplied by the companies identified below.</small>
            </aside>
          </div>
        </section>

        <section className="nb-section" id="solutions">
          <div className="nb-wrap">
            <div className="nb-section-top">
              <div><div className="nb-eyebrow">Betopia product selection</div><h2>Solutions built for<br />real work.</h2></div>
              <p>From enterprise operations to customer conversations. Select the challenge closest to yours to see the relevant product and its official details.</p>
            </div>
            <div className="nb-tabs" role="tablist" aria-label="Filter solutions">
              {filters.map((item) => (
                <button key={item.id} type="button" role="tab" aria-selected={filter === item.id} className="nb-tab" onClick={() => selectFilter(item.id)}>
                  {item.label}
                </button>
              ))}
            </div>
            <div className="nb-product-grid" role="tabpanel" aria-label={`${filters.find((item) => item.id === filter)?.label} products`}>
              {visibleProducts.map((product) => (
                <ProductCard key={product.name} product={product} index={products.indexOf(product)} onExplore={setActiveProduct} />
              ))}
            </div>
            {activeProduct && (
              <section className="nb-detail" aria-live="polite" aria-labelledby="nb-detail-title">
                <div className="nb-detail-bar">
                  <div><div className="nb-eyebrow">{activeProduct.tag}</div><h3 id="nb-detail-title">{activeProduct.name}</h3></div>
                  <button className="nb-close" type="button" aria-label="Close product details" onClick={() => setActiveProduct(null)}>×</button>
                </div>
                <p>{activeProduct.summary}</p>
                <ul>{activeProduct.points.map((point) => <li key={point}>{point}</li>)}</ul>
                <div className="nb-actions">
                  <button className="nb-button nb-primary" type="button" onClick={() => startProductInquiry(activeProduct)}>Prepare an inquiry <span aria-hidden="true">↗</span></button>
                  <a className="nb-button" href={activeProduct.url} target="_blank" rel="noopener noreferrer">Official product details <span aria-hidden="true">↗</span></a>
                </div>
              </section>
            )}
          </div>
        </section>

        <section className="nb-section nb-cloud" id="cloud">
          <div className="nb-wrap">
            <div className="nb-section-top">
              <div><div className="nb-eyebrow">ZenexCloud services</div><h2>Infrastructure for<br />what comes next.</h2></div>
              <p>Match the service to the workload. Product selection and checkout happen with ZenexCloud.</p>
            </div>
            <p className="nb-cloud-intro">A separate route for websites, applications and storage. Compare current plans and renewal terms on the provider’s site before purchasing.</p>
            <div className="nb-cloud-grid">
              {zenexServices.map((service) => (
                <article className="nb-cloud-card" key={service.number}>
                  <span className="nb-eyebrow">{service.number} / {service.category}</span>
                  <strong>{service.title}</strong>
                  <p>{service.description}</p>
                  <a href={zenexAffiliateLinks[service.number] ?? service.url} target="_blank" rel={zenexAffiliateLinks[service.number] ? "sponsored noopener noreferrer" : "noopener noreferrer"}>
                    {service.link} <span aria-hidden="true">↗</span>
                  </a>
                </article>
              ))}
            </div>
            <div className="nb-decision">
              <div><strong>Unsure what fits?</strong><p>Tell us whether you’re running a website, app or storage-heavy workflow.</p></div>
              <a className="nb-button nb-primary" href="#contact" onClick={() => setInterest("ZenexCloud fit check")}>Get a recommendation <span aria-hidden="true">↗</span></a>
            </div>
            <p className="nb-fine">ZenexCloud links currently point to informational provider pages. Verified affiliate links can be configured separately; no prices or plans are quoted here.</p>
          </div>
        </section>

        <section className="nb-section" id="process">
          <div className="nb-wrap">
            <div className="nb-section-top">
              <div><div className="nb-eyebrow">A clear referral journey</div><h2>How it works.</h2></div>
              <p>The process depends on the solution. Zenex services can be selected directly; larger Betopia projects begin with a conversation.</p>
            </div>
            <div className="nb-how-grid">
              <article className="nb-step"><b>01 / EXPLORE</b><h3>Choose the need.</h3><p>Browse the product summaries or tell us the business problem. No technical brief is needed to start.</p></article>
              <article className="nb-step"><b>02 / MATCH</b><h3>Find the route.</h3><p>For Zenex, compare plans on the provider’s site. For Betopia, we help prepare the introduction and register it through the partner process.</p></article>
              <article className="nb-step"><b>03 / CONNECT</b><h3>Speak to the provider.</h3><p>The provider confirms scope, price, availability and delivery. Niga_Byte helps you reach the right next conversation.</p></article>
            </div>
          </div>
        </section>

        <section className="nb-contact" id="contact">
          <div className="nb-wrap nb-contact-inner">
            <div>
              <div className="nb-eyebrow">Start with the challenge</div>
              <h2>What are you trying to solve?</h2>
              <p>Prepare a concise inquiry you can share with us. This preview does not transmit your details or submit them to a provider.</p>
              <p className="nb-fine">For production, connect this form to your private lead inbox/CRM and add your preferred booking channel. Betopia introductions should follow its written partner agreement and opportunity registration process.</p>
            </div>
            <form className="nb-form" onSubmit={prepareBrief}>
              <div className="nb-form-row">
                <div className="nb-field"><label htmlFor="name">Your name</label><input id="name" name="name" autoComplete="name" required /></div>
                <div className="nb-field"><label htmlFor="company">Company</label><input id="company" name="company" autoComplete="organization" /></div>
              </div>
              <div className="nb-form-row">
                <div className="nb-field"><label htmlFor="email">Work email</label><input id="email" type="email" name="email" autoComplete="email" required /></div>
                <div className="nb-field"><label htmlFor="interest">Interested in</label>
                  <select id="interest" name="interest" value={interest} onChange={(event) => setInterest(event.target.value)} required>
                    <option value="">Choose a solution</option>
                    {interestOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                  </select>
                </div>
              </div>
              <div className="nb-field"><label htmlFor="challenge">What do you need?</label><textarea id="challenge" name="challenge" required placeholder="A short description of your challenge, timeline, or current setup" /></div>
              <button className="nb-button nb-primary" type="submit">Prepare my project brief <span aria-hidden="true">↗</span></button>
              <small>No information is sent when you use this preview form.</small>
              {brief && <><pre className="nb-output" role="status">{brief}</pre><button className="nb-button" type="button" onClick={copyBrief}>{copyMessage}</button></>}
            </form>
          </div>
        </section>
      </main>

      <footer className="nb-footer">
        <div className="nb-wrap">
          <div className="nb-footer-inner">
            <div><a className="nb-brand" href="#top">NIGA<span>_</span>BYTE</a><p>Independent technology discovery for businesses. Betopia product information is based on its official product pages; ZenexCloud provides the listed cloud services. Niga_Byte is not the manufacturer, product supplier or delivery provider.</p></div>
            <nav className="nb-footer-links" aria-label="Footer navigation"><a href="#solutions">Products</a><a href="#cloud">Cloud</a><a href="#contact">Inquiry</a></nav>
          </div>
          <p className="nb-disclosure">Referral disclosure: Niga_Byte may receive a commission or referral fee when a qualifying purchase or project proceeds through its partner route. Product scope, pricing and terms are confirmed by the respective provider. © 2026 Niga_Byte.</p>
        </div>
      </footer>
    </>
  );
}
