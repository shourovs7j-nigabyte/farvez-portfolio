"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { SectionHeading } from "./SectionHeading";

type Country = { name: string; x: number; y: number };

const countries: Country[] = [
  {name:"United States",x:22,y:30},{name:"Canada",x:23,y:23},{name:"Mexico",x:25,y:39},{name:"Brazil",x:33,y:61},{name:"Argentina",x:34,y:72},{name:"Chile",x:30,y:69},{name:"Colombia",x:29,y:48},{name:"Peru",x:30,y:55},
  {name:"United Kingdom",x:49,y:25},{name:"Ireland",x:48,y:24},{name:"France",x:50,y:28},{name:"Spain",x:49,y:32},{name:"Portugal",x:48,y:33},{name:"Netherlands",x:51,y:25},{name:"Belgium",x:50,y:27},{name:"Germany",x:52,y:26},{name:"Switzerland",x:52,y:29},{name:"Italy",x:53,y:31},{name:"Luxembourg",x:51,y:28},{name:"Sweden",x:53,y:19},{name:"Norway",x:52,y:18},{name:"Denmark",x:52,y:23},{name:"Finland",x:56,y:19},{name:"Poland",x:55,y:26},{name:"Austria",x:54,y:29},{name:"Czechia",x:54,y:27},{name:"Romania",x:57,y:32},{name:"Greece",x:56,y:36},{name:"Turkey",x:59,y:34},{name:"Ukraine",x:59,y:27},{name:"Iceland",x:46,y:17},{name:"Estonia",x:56,y:23},{name:"Latvia",x:56,y:24},{name:"Lithuania",x:55,y:25},
  {name:"United Arab Emirates",x:63,y:38},{name:"Saudi Arabia",x:61,y:40},{name:"Israel",x:59,y:38},{name:"Egypt",x:56,y:40},{name:"South Africa",x:56,y:67},{name:"Nigeria",x:53,y:47},{name:"Kenya",x:59,y:52},{name:"India",x:68,y:42},{name:"Bangladesh",x:71.4,y:46.5},{name:"Pakistan",x:66,y:41},{name:"Singapore",x:72,y:57},{name:"Malaysia",x:73,y:56},{name:"Thailand",x:72,y:49},{name:"Indonesia",x:76,y:60},{name:"Philippines",x:78,y:49},{name:"Vietnam",x:74,y:49},{name:"Japan",x:82,y:35},{name:"South Korea",x:80,y:35},{name:"China",x:74,y:36},{name:"Taiwan",x:78,y:41},{name:"Australia",x:82,y:70},{name:"New Zealand",x:91,y:78}
];

const clients = countries.filter((country) => country.name !== "Bangladesh");
const origin = countries.find((country) => country.name === "Bangladesh")!;
const featuredDestinations = ["United States", "United Kingdom", "United Arab Emirates", "Japan", "Australia", "Brazil", "France", "South Africa", "Canada", "India"];

function routePath(from: Country, to: Country) {
  const x1 = from.x * 10, y1 = from.y * 5, x2 = to.x * 10, y2 = to.y * 5;
  const distance = Math.hypot(x2 - x1, y2 - y1);
  const bend = Math.min(75, Math.max(12, distance * 0.1));
  const direction = to.y > from.y + 5 ? 1 : -1;
  const controlY = (y1 + y2) / 2 + bend * direction;
  return `M ${x1} ${y1} Q ${(x1 + x2) / 2} ${controlY} ${x2} ${y2}`;
}



export function WhyMe() {
  const [active, setActive] = useState("United States");
  const [query, setQuery] = useState("");
  const [showAllCountries, setShowAllCountries] = useState(false);
  const [routesStarted, setRoutesStarted] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);
  const filtered = useMemo(() => clients.filter((country) => country.name.toLowerCase().includes(query.trim().toLowerCase())), [query]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setRoutesStarted(true);
        observer.disconnect();
      }
    }, { threshold: 0.18 });
    observer.observe(map);
    return () => observer.disconnect();
  }, []);
  function chooseDestination(name: string) {
    if (name !== origin.name) setActive(name);
  }
  function selectNearest(event: React.MouseEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const point = { name: "Map selection", x: ((event.clientX - bounds.left) / bounds.width) * 100, y: ((event.clientY - bounds.top) / bounds.height) * 100 };
    const nearest = countries.reduce((best, country) => Math.hypot(point.x - country.x, point.y - country.y) < Math.hypot(point.x - best.x, point.y - best.y) ? country : best);
    chooseDestination(nearest.name);
  }

  return (
    <section className="section" id="why-me">
      <div className="container">
        <SectionHeading kicker="About Farvez" title="Global connections." description="Based in Bangladesh, Farvez’s portfolio includes collaborations across regions. Explore the map to browse represented locations." />
        <div className="map-block-live">
          <div className="map-header-live">
            <div><span className="map-label-live">CLIENT LOCATIONS</span><h2 className="map-title-live">Around the world.</h2><p className="map-intro-live">Choose a pin or search a country to highlight a location in the portfolio.</p></div>
          </div>
          <div ref={mapRef} className="world-map-live" onClick={selectNearest} role="group" aria-label="Interactive world map showing portfolio locations connected to Bangladesh.">
            <div className="coverage-art-live"><Image src="/assets/why-me/global-network-map-v3.png" alt="World map with green illuminated client regions" fill sizes="(max-width: 1600px) 100vw, 1300px" priority /></div>
            <svg className={`map-routes-live${routesStarted ? " is-live" : ""}`} viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">
              {clients.map((country) => {
                const path = routePath(origin, country);
                const isSelected = active === country.name;
                const isFeatured = featuredDestinations.includes(country.name);
                return <g key={country.name} className={`map-route-group${isSelected ? " is-selected" : ""}${isFeatured ? " is-featured" : ""}`}>
                  <path className="route-halo-live" d={path} pathLength={1} />
                  <path className="route-run-live" d={path} pathLength={1} />
                </g>;
              })}
              <circle cx={origin.x * 10} cy={origin.y * 5} r="5" className="map-origin-live" />
            </svg>
            {countries.map((country) => <button key={country.name} className={`map-pin-live${active === country.name ? " is-active" : ""}${country.name === "Bangladesh" ? " is-origin" : ""}`} style={{ left: `${country.x}%`, top: `${country.y}%` }} type="button" title={country.name} aria-label={`${country.name}${country.name === "Bangladesh" ? ", home location" : ", select portfolio location"}`} aria-pressed={active === country.name} onClick={(event) => { event.stopPropagation(); chooseDestination(country.name); }}><span /></button>)}
            <span className="origin-label-live">Bangladesh · origin</span>
            <div className="map-country-card-live" aria-live="polite"><span>PORTFOLIO LOCATION</span><strong>{active}</strong><small>Connected to Bangladesh</small></div>
            <span className="map-hint-live">Select a location</span>
          </div>
          <div className="coverage-legend-live"><span><i />Portfolio locations</span><span><i className="other-land" />Other land</span><span><i className="route-key" />Connection</span></div>
          <label className="country-search-live"><span aria-hidden="true">⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search portfolio locations" aria-label="Search portfolio locations" /></label>
          <div className={`route-controls-live${showAllCountries || query ? " is-expanded" : ""}`} aria-label="Select a destination country">{filtered.slice(0, showAllCountries || query ? filtered.length : 12).map((country) => <button type="button" key={country.name} aria-pressed={active === country.name} className={`route-button-live${active === country.name ? " is-active" : ""}`} onClick={() => chooseDestination(country.name)}>{country.name}</button>)}{filtered.length === 0 && <span>No country found.</span>}</div>
          {filtered.length > 12 && <button className="route-more-live" type="button" aria-expanded={showAllCountries} onClick={() => setShowAllCountries((shown) => !shown)}>{showAllCountries ? "Show fewer locations" : "Show all locations"}<span aria-hidden="true">↓</span></button>}
          <p className="route-summary-live" aria-live="polite">Portfolio location: <strong>{active}</strong></p>
        </div>
      </div>
    </section>
  );
}

