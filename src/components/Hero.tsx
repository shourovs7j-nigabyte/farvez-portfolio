import Image from "next/image";
import { fiverrProfile } from "@/data/content";

const stats = [
  ["1000+", "5-Star Reviews"],
  ["49%", "World Domination"],
  ["6+", "Years Experience"],
  ["500+", "Mobile Apps"],
];

export function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="container hero-grid">
        <div className="hero-content">
          <h1>Building apps, AI systems, and websites that feel ready for business.</h1>
          <p>I build fast, secure, and user-friendly Flutter apps, AI chatbots, React Native apps, and custom business websites, from elegant UI/UX design to full deployment.</p>
          <div className="hero-actions">
            <a className="button button-primary" href={fiverrProfile} target="_blank" rel="noopener noreferrer">View Fiverr Profile <span aria-hidden="true">↗</span></a>
            <a className="button button-outline" href="#client-work">See My Work <span aria-hidden="true">↓</span></a>
          </div>
          <div className="rating-line"><span className="rating-stars" aria-label="5 out of 5 stars">★★★★★</span><span>5.0 <i /> 1000+ reviews <i /> Top Rated Agency</span></div>
        </div>
        <aside className="profile-panel" aria-label="Profile summary">
          <div className="portrait-stage">
            <Image src="/farvez-profile-neon.webp" alt="Farvez Hossen portrait framed by a glowing green triangle" width={1231} height={1278} priority className="profile-photo" />
          </div>
          <div className="stat-grid">{stats.map(([number, label]) => <div className="stat" key={label}><strong>{number}</strong><span>{label}</span></div>)}</div>
        </aside>
      </div>
    </section>
  );
}
