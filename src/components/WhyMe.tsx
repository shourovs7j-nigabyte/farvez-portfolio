"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { proofPoints } from "@/data/content";
import { SectionHeading } from "./SectionHeading";
import { HoverLetters } from "./HoverLetters";

type Country = { name: string; x: number; y: number };
type Route = { id: number; from: Country; to: Country };

const countries: Country[] = [
  {name:"United States",x:22,y:30},{name:"Canada",x:23,y:23},{name:"Mexico",x:25,y:39},{name:"Brazil",x:33,y:61},{name:"Argentina",x:34,y:72},{name:"Chile",x:30,y:69},{name:"Colombia",x:29,y:48},{name:"Peru",x:30,y:55},
  {name:"United Kingdom",x:49,y:25},{name:"Ireland",x:48,y:24},{name:"France",x:50,y:28},{name:"Spain",x:49,y:32},{name:"Portugal",x:48,y:33},{name:"Netherlands",x:51,y:25},{name:"Belgium",x:50,y:27},{name:"Germany",x:52,y:26},{name:"Switzerland",x:52,y:29},{name:"Italy",x:53,y:31},{name:"Luxembourg",x:51,y:28},{name:"Sweden",x:53,y:19},{name:"Norway",x:52,y:18},{name:"Denmark",x:52,y:23},{name:"Finland",x:56,y:19},{name:"Poland",x:55,y:26},{name:"Austria",x:54,y:29},{name:"Czechia",x:54,y:27},{name:"Romania",x:57,y:32},{name:"Greece",x:56,y:36},{name:"Turkey",x:59,y:34},{name:"Ukraine",x:59,y:27},{name:"Iceland",x:46,y:17},{name:"Estonia",x:56,y:23},{name:"Latvia",x:56,y:24},{name:"Lithuania",x:55,y:25},
  {name:"United Arab Emirates",x:63,y:38},{name:"Saudi Arabia",x:61,y:40},{name:"Israel",x:59,y:38},{name:"Egypt",x:56,y:40},{name:"South Africa",x:56,y:67},{name:"Nigeria",x:53,y:47},{name:"Kenya",x:59,y:52},{name:"India",x:68,y:42},{name:"Bangladesh",x:71.4,y:46.5},{name:"Pakistan",x:66,y:41},{name:"Singapore",x:72,y:57},{name:"Malaysia",x:73,y:56},{name:"Thailand",x:72,y:49},{name:"Indonesia",x:76,y:60},{name:"Philippines",x:78,y:49},{name:"Vietnam",x:74,y:49},{name:"Japan",x:82,y:35},{name:"South Korea",x:80,y:35},{name:"China",x:74,y:36},{name:"Taiwan",x:78,y:41},{name:"Australia",x:82,y:70},{name:"New Zealand",x:91,y:78}
];

const clients = countries.filter((country) => country.name !== "Bangladesh");
const origin = countries.find((country) => country.name === "Bangladesh")!;

function routePath(from: Country, to: Country) {
  const x1 = from.x * 10, y1 = from.y * 5, x2 = to.x * 10, y2 = to.y * 5;
  const controlY = Math.max(15, Math.min(y1, y2) - Math.max(25, Math.abs(x1 - x2) * 0.13));
  return `M ${x1} ${y1} Q ${(x1 + x2) / 2} ${controlY} ${x2} ${y2}`;
}



export function WhyMe() {
  const [active, setActive] = useState("United States");
  const [query, setQuery] = useState("");
  const [routes, setRoutes] = useState<Route[]>([]);
  const [arrival, setArrival] = useState<Country>(countries[0]);
  const [showAllCountries, setShowAllCountries] = useState(false);
  const selected = countries.find((country) => country.name === active) ?? countries[0];
  const filtered = useMemo(() => countries.filter((country) => country.name.toLowerCase().includes(query.trim().toLowerCase())), [query]);

  useEffect(() => {
    let id = 0;
    let arrivalTimer: number | undefined;
    const refreshRoutes = () => {
      const next = Array.from({ length: 3 }, () => ({
        id: ++id,
        from: origin,
        to: clients[Math.floor(Math.random() * clients.length)],
      }));
      setRoutes(next);
      window.clearTimeout(arrivalTimer);
      arrivalTimer = window.setTimeout(() => setArrival(next[0].to), 720);
    };
    refreshRoutes();
    const timer = window.setInterval(refreshRoutes, 1250);
    return () => { window.clearInterval(timer); window.clearTimeout(arrivalTimer); };
  }, []);

  function selectNearest(event: React.MouseEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const point = { name: "Map selection", x: ((event.clientX - bounds.left) / bounds.width) * 100, y: ((event.clientY - bounds.top) / bounds.height) * 100 };
    const nearest = countries.reduce((best, country) => Math.hypot(point.x - country.x, point.y - country.y) < Math.hypot(point.x - best.x, point.y - best.y) ? country : best);
    setActive(nearest.name);
  }

  return (
    <section className="section" id="why-me">
      
      <div className="container">
        <div className="map-block-live">
          <div className="map-header-live">
            <div><span className="map-label-live">Global route explorer</span><p className="map-intro-live">Watch routes race between client countries. Choose any country or tap the map to explore.</p></div>
            <span className="map-caption-live"><i className="live-dot" /> Live · 56 countries</span>
          </div>
          <div className="world-map-live" onClick={selectNearest} role="group" aria-label="Interactive world map with fast, randomly moving client routes.">
            <div className="coverage-art-live"><Image src="/assets/why-me/global-network-map-v3.png" alt="World map with green illuminated client regions" fill sizes="(max-width: 1600px) 100vw, 1300px" priority /></div>
            <svg className="map-routes-live" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">
              {routes.map((route) => <g key={route.id}><path className="route-halo-live" d={routePath(route.from, route.to)} pathLength={1} /><path className="route-run-live" d={routePath(route.from, route.to)} pathLength={1} /></g>)}
              <path className="route-run-live" d={routePath(origin, selected)} pathLength={1} key={`selected-${active}`} />
              <circle cx={origin.x * 10} cy={origin.y * 5} r="16" className="map-origin-halo-live" />
              <circle cx={origin.x * 10} cy={origin.y * 5} r="5" className="map-origin-live" />
            </svg>
            {countries.map((country) => <button key={country.name} className={`map-pin-live${active === country.name ? " is-active" : ""}${country.name === "Bangladesh" ? " is-origin" : ""}`} style={{ left: `${country.x}%`, top: `${country.y}%` }} type="button" title={country.name} aria-label={`${country.name}${country.name === "Bangladesh" ? ", route origin" : ", select destination"}`} aria-pressed={active === country.name} onClick={(event) => { event.stopPropagation(); setActive(country.name); }}><span /></button>)}
            {arrival && <span className="destination-label-live" key={arrival.name} style={{ left: `${arrival.x}%`, top: `calc(${arrival.y}% + 10px)` }}>{arrival.name}</span>}
            <span className="origin-label-live">Bangladesh · origin</span>
            <div className="map-country-card-live" aria-live="polite"><span>SELECTED DESTINATION</span><strong>{active}</strong><small>Route from Bangladesh</small></div>
            <span className="map-hint-live">Tap the map · routes keep moving</span>
          </div>
          <div className="coverage-legend-live"><span><i />Client regions</span><span><i className="other-land" />Other land</span><span><i className="route-key" />Live route</span></div>
          <label className="country-search-live"><span aria-hidden="true">⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search all client countries" aria-label="Search countries" /><kbd>{filtered.length} countries</kbd></label>
          <div className={`route-controls-live${showAllCountries || query ? " is-expanded" : ""}`} aria-label="Select a destination country">{filtered.slice(0, showAllCountries || query ? filtered.length : 12).map((country) => <button type="button" key={country.name} aria-pressed={active === country.name} className={`route-button-live${active === country.name ? " is-active" : ""}${arrival.name === country.name ? " is-arriving" : ""}`} onClick={() => setActive(country.name)}>{country.name}</button>)}{filtered.length === 0 && <span>No country found.</span>}</div>
          {filtered.length > 12 && <button className="route-more-live" type="button" aria-expanded={showAllCountries} onClick={() => setShowAllCountries((shown) => !shown)}>{showAllCountries ? "Show fewer countries" : `See all ${filtered.length} countries`}<span aria-hidden="true">↓</span></button>}
          <p className="route-summary-live" aria-live="polite">Route preview: <strong>Bangladesh</strong> <span aria-hidden="true">→</span> <strong>{active}</strong><i className="live-dot" /></p>
          <div className="map-stats-live"><div><strong>50+</strong><span>Countries served</span></div><div><strong>Worldwide</strong><span>Remote collaboration</span></div><div><strong>Daily / weekly</strong><span>Project meetings</span></div><div><strong>24/7</strong><span>Availability</span></div></div>
        </div>
        <SectionHeading kicker="Built for serious delivery" title="Why work with me?" description="A complete product team, transparent process, and long-term accountability from kickoff to scale." />
        <div className="status-strip"><span><i />Delivery system online</span><strong>8 operating guarantees</strong><em>8 / 8</em></div>
        <div className="proof-grid">{proofPoints.map(([title, description], index) => <article className="proof-card motion-card motion-surface" key={title}><span>{String(index + 1).padStart(2, "0")}</span><h3><HoverLetters text={title} /></h3><p>{description}</p></article>)}</div>
        <div className="milestones"><span>01 Strategy & UI</span><span>02 Design implementation</span><span>03 Backend, APIs & DevOps</span><span>04 Testing & deployment</span></div>
      </div>
    </section>
  );
}

