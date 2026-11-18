import { fiverrProfile } from "@/data/content";

export function Footer() {
  return <footer className="footer"><div className="container footer-grid">
    <div><a href="#home" className="wordmark footer-brand">NIGA_BYTE</a><p>Full Stack & AI Development Agency</p></div>
    <nav aria-label="Footer navigation"><a href="#services">Cloud Services</a><a href="#client-work">SaaS | Website</a><a href="#live-projects">Betopia Products</a><a href="#figma">Figma</a></nav>
    <div className="footer-contact"><span>Available on Fiverr</span><a href={fiverrProfile} target="_blank" rel="noopener noreferrer">farvez_hossen ↗</a></div>
    <div className="footer-bottom"><span>© 2026 Niga_Byte. All rights reserved.</span><span>Built for global product delivery. <a href="https://sketchfab.com/3d-models/cyberjet-spaceship-futuristic-space-fighter-ad618abb62e64615a6cdacd3d65da664" target="_blank" rel="noopener noreferrer">Cyberjet model by Pigcraft</a>, adapted for web under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>.</span></div>
  </div></footer>;
}

