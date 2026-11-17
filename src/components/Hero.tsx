import { CursorTiltHeading } from "@/components/CursorTiltHeading";
import { HeroSpaceship3D } from "@/components/HeroSpaceship3D";

export function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="container hero-grid">
        <div className="hero-content">
          <CursorTiltHeading />
          <p>Explore ZenexCloud services and Betopia products in one place.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#services">Explore cloud services <span aria-hidden="true">↗</span></a>
            <a className="button button-outline" href="#live-projects">Browse Betopia products <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="profile-panel">
          <div className="portrait-stage hero-3d-stage"><HeroSpaceship3D /></div>
        </div>
      </div>
    </section>
  );
}
