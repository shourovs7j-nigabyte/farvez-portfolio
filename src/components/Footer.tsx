import { fiverrProfile } from "@/data/content";

export function Footer() {
  return <footer className="footer"><div className="container footer-grid">
    <div><a href="#home" className="wordmark footer-brand">FARVEZ</a><p>Full Stack & AI Development Agency</p></div>
    <nav aria-label="Footer navigation"><a href="#services">Services</a><a href="#client-work">SaaS | Website</a><a href="#live-projects">AI | Apps</a><a href="#project-follow">Project Follow</a></nav>
    <div className="footer-contact"><span>Available on Fiverr</span><a href={fiverrProfile} target="_blank" rel="noopener noreferrer">farvez_hossen ↗</a></div>
    <div className="footer-bottom"><span>© 2026 Farvez. All rights reserved.</span><span>Built for global product delivery.</span></div>
  </div></footer>;
}
