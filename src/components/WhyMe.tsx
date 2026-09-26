"use client";

import Image from "next/image";
import { useState } from "react";
import { proofPoints } from "@/data/content";
import { SectionHeading } from "./SectionHeading";

type Route = { label: string; x: number; y: number };

// Coordinates share the map artwork's 2:1 aspect ratio. The origin is Bangladesh.
const origin = { x: 714, y: 238 };
const routes: Route[] = [
  { label: "North America", x: 220, y: 177 },
  { label: "South America", x: 305, y: 346 },
  { label: "Europe", x: 514, y: 157 },
  { label: "Middle East", x: 578, y: 212 },
  { label: "East Asia", x: 804, y: 198 },
  { label: "Oceania", x: 858, y: 374 },
];

function routePath({ x, y }: Route) {
  const middleX = (origin.x + x) / 2;
  const curveY = Math.min(origin.y, y) - Math.max(42, Math.abs(origin.x - x) * 0.12);
  return `M ${origin.x} ${origin.y} Q ${middleX} ${curveY} ${x} ${y}`;
}

export function WhyMe() {
  const [activeRoute, setActiveRoute] = useState(2);

  return (
    <section className="section" id="why-me">
      <div className="container">
        <div className="map-block">
          <div className="map-header">
            <span className="map-label">World Domination</span>
            <span className="map-caption">Explore the global network</span>
          </div>
          <div className="world-map">
            <Image src="/assets/why-me/global-network-map-green.webp" alt="Nighttime world map with illuminated cities" fill sizes="(max-width: 1600px) 100vw, 1600px" />
            <svg className="map-routes" viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
              {routes.map((route, index) => (
                <g className={index === activeRoute ? "route is-active" : "route"} key={route.label}>
                  <path d={routePath(route)} />
                  <circle cx={route.x} cy={route.y} r={index === activeRoute ? 5 : 3} />
                </g>
              ))}
              <circle className="map-origin-ring" cx={origin.x} cy={origin.y} r="13" />
              <circle className="map-origin" cx={origin.x} cy={origin.y} r="5" />
            </svg>
            <span className="route-origin-label">Bangladesh · Route origin</span>
          </div>
          <div className="route-controls" aria-label="Explore map routes">
            {routes.map((route, index) => (
              <button className={index === activeRoute ? "route-button is-active" : "route-button"} type="button" aria-pressed={index === activeRoute} onClick={() => setActiveRoute(index)} key={route.label}>
                {route.label}
              </button>
            ))}
          </div>
          <p className="route-summary" aria-live="polite">Showing route from Bangladesh to <strong>{routes[activeRoute].label}</strong></p>
          <div className="domination">
            <div><strong>World Domination</strong><span>49%</span></div>
            <div className="meter" role="meter" aria-label="World domination" aria-valuemin={0} aria-valuemax={100} aria-valuenow={49}><i /></div>
          </div>
          <div className="map-stats">
            <div><strong>1000-1200</strong><span>Specialists</span></div>
            <div><strong>Daily / weekly</strong><span>Project meetings</span></div>
            <div><strong>12 months</strong><span>Free maintenance</span></div>
            <div><strong>24/7</strong><span>Availability</span></div>
          </div>
        </div>
        <SectionHeading kicker="Built for serious delivery" title="Why work with me?" description="A complete product team, transparent process, and long-term accountability from kickoff to scale." />
        <div className="status-strip"><span><i /> Delivery system online</span><strong>8 operating guarantees</strong><em>8 / 8</em></div>
        <div className="proof-grid">{proofPoints.map(([title, description], index) => (
          <article className="proof-card" key={title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{description}</p></article>
        ))}</div>
        <div className="milestones"><span>01 Strategy & UI</span><span>02 Design implementation</span><span>03 Backend, APIs & DevOps</span><span>04 Testing & deployment</span></div>
      </div>
    </section>
  );
}
