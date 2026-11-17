"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { CursorTiltHeading } from "@/components/CursorTiltHeading";
import { HeroSpaceship3D } from "@/components/HeroSpaceship3D";
const stats = [
  { value: 4, suffix: "", label: "Cloud categories" },
  { value: 2, suffix: "", label: "Product providers" },
  { value: 10, suffix: "", label: "Betopia products" },
  { value: 0, suffix: "", label: "Affiliate links" },
];

function AnimatedStat({ value, suffix, label }: (typeof stats)[number]) {
  const element = useRef<HTMLElement>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const node = element.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(value);
      return;
    }
    let frame = 0;
    let visible = false;
    let cycleStart = 0;
    const tick = (now: number) => {
      if (!visible) return;
      const elapsed = (now - cycleStart) % 10000;
      const progress = Math.min(elapsed / 2000, 1);
      setCount(Math.round(value * (1 - Math.pow(1 - progress, 3))));
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !visible) {
        visible = true;
        cycleStart = performance.now();
        frame = requestAnimationFrame(tick);
      } else if (!entry.isIntersecting && visible) {
        visible = false;
        cancelAnimationFrame(frame);
      }
    }, { threshold: 0.35 });
    observer.observe(node);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [value]);

  return <div className="stat"><strong ref={element} aria-label={`${value}${suffix} ${label}`}><span aria-hidden="true">{count}{suffix}</span></strong><span>{label}</span></div>;
}

export function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-embers" aria-hidden="true">{Array.from({ length: 32 }, (_, index) => <i key={index} style={{ "--ember-x": `${(index * 47) % 100}%`, "--ember-delay": `${-(index * 0.37)}s`, "--ember-size": `${index % 5 === 0 ? 3 : 2}px` } as CSSProperties} />)}</div>
          <CursorTiltHeading />
          <p>Niga_Byte is an independent guide to cloud services from ZenexCloud and software products from Betopia. Explore official product information and compare what each provider offers.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#services">Explore cloud services <span aria-hidden="true">↓</span></a>
            <a className="button button-outline" href="#live-projects">Explore Betopia products <span aria-hidden="true">↓</span></a>
          </div>
          <div className="rating-line"><span>Independent directory <i /> Informational links <i /> No affiliate tracking</span></div>
        </div>
        <aside className="profile-panel" aria-label="Profile summary">
          <div className="portrait-stage hero-3d-stage"><HeroSpaceship3D /></div>
          <div className="stat-grid">{stats.map((stat) => <AnimatedStat key={stat.label} {...stat} />)}</div>
        </aside>
      </div>
    </section>
  );
}
