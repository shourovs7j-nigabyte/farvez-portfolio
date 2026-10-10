"use client";

import { useEffect, useState } from "react";

// Stable paths keep the server and browser renders identical.
const circuits = Array.from({ length: 56 }, (_, index) => {
  const side = index % 4;
  const lane = Math.floor(index / 4);
  const offset = (lane - 6.5) * 73;
  const bend = 260 + ((lane * 157) % 570);
  const end = 1540 + ((lane * 61) % 220);
  const path = `M0 ${1080 + offset} H${bend} L${bend + 105} ${1080 + offset - 105} H${end} L${end + 135} ${1010 + offset * .18}`;
  return { side, path, delay: `${(.08 + lane * .055 + side * .095).toFixed(2)}s` };
});

const pixels = Array.from({ length: 64 }, (_, index) => ({
  x: 430 + (index * 181) % 3000,
  y: 170 + (index * 317) % 1780,
  size: 2 + index % 4,
  delay: `${(index * 19 % 31) / 20}s`,
}));

function CircuitStage() {
  return (
    <svg className="entry-circuit-stage" viewBox="0 0 3840 2160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="entry-bg"><stop stopColor="#071d36" /><stop offset=".5" stopColor="#030c1d" /><stop offset="1" stopColor="#01040d" /></radialGradient>
        <radialGradient id="entry-aura"><stop stopColor="#067cc1" stopOpacity=".36" /><stop offset="1" stopColor="#067cc1" stopOpacity="0" /></radialGradient>
        <linearGradient id="entry-trace"><stop stopColor="#08497b" /><stop offset=".45" stopColor="#39e7ee" /><stop offset="1" stopColor="#b7ffff" /></linearGradient>
        <linearGradient id="entry-logo-blue" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#06346b" /><stop offset=".52" stopColor="#086ac8" /><stop offset="1" stopColor="#001c4a" /></linearGradient>
        <filter id="entry-glow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="13" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>
      <rect width="3840" height="2160" fill="url(#entry-bg)" />
      <circle cx="1920" cy="1080" r="870" fill="url(#entry-aura)" className="entry-circuit-aura" />
      <g className="entry-circuit-grid">
        {Array.from({ length: 23 }, (_, index) => <path key={`h${index}`} d={`M0 ${index * 96}H3840`} />)}
        {Array.from({ length: 41 }, (_, index) => <path key={`v${index}`} d={`M${index * 96} 0V2160`} />)}
      </g>
      {circuits.map((circuit, index) => <g key={index} transform={`rotate(${circuit.side * 90} 1920 1080)`}>
        <path d={circuit.path} className="entry-circuit-channel" />
        <path d={circuit.path} className="entry-circuit-current" pathLength="1" style={{ animationDelay: circuit.delay }} />
      </g>)}
      <g className="entry-circuit-pixels">
        {pixels.map((pixel, index) => <rect key={index} x={pixel.x} y={pixel.y} width={pixel.size} height={pixel.size} style={{ animationDelay: pixel.delay }} />)}
      </g>
      <circle className="entry-circuit-ring" cx="1920" cy="1080" r="445" fill="none" />
      <circle className="entry-circuit-ring entry-circuit-ring-inner" cx="1920" cy="1080" r="350" fill="none" />
      <g className="entry-circuit-logo">
        <rect x="1630" y="790" width="580" height="580" rx="68" fill="url(#entry-logo-blue)" stroke="#42dfff" strokeOpacity=".46" strokeWidth="8" />
        <path d="m1840 950-130 130 130 130m160-260 130 130-130 130m-25-315-110 370" fill="none" stroke="#f7ffff" strokeWidth="64" strokeLinecap="round" strokeLinejoin="round" filter="url(#entry-glow)" />
      </g>
      <circle className="entry-circuit-impact" cx="1920" cy="1080" r="72" fill="#d9ffff" />
    </svg>
  );
}

export function EntrySplashDigital() {
  const [phase, setPhase] = useState<"ready" | "firing" | "done">("ready");

  useEffect(() => {
    if (window.location.hash && window.location.hash !== "#home") {
      setPhase("done");
      return;
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    document.body.classList.add("entry-locked");
    return () => document.body.classList.remove("entry-locked");
  }, []);

  useEffect(() => {
    if (phase !== "firing") return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => {
      setPhase("done");
      document.body.classList.remove("entry-locked");
      window.scrollTo({ top: 0, behavior: "instant" });
    }, reducedMotion ? 450 : 5600);
    return () => window.clearTimeout(timer);
  }, [phase]);

  if (phase === "done") return null;

  return <div className={`entry-splash entry-digital${phase === "firing" ? " is-firing" : ""}`} role="dialog" aria-modal="true" aria-label="Enter Farvez portfolio">
    <CircuitStage />
    <div className="entry-circuit-vignette" aria-hidden="true" />
    <div className="entry-circuit-copy">
      <span className="entry-circuit-kicker">FARVEZ / DIGITAL EXPERIENCES</span>
      <button type="button" className="entry-circuit-trigger" onClick={() => setPhase("firing")} disabled={phase === "firing"} aria-label="Activate the Farvez circuit logo reveal">
        <svg viewBox="0 0 120 120" aria-hidden="true"><path d="m44 23-36 37 36 37m32-74 36 37-36 37m-4-83L49 106" fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      <strong className="entry-circuit-wordmark">FARVEZ</strong>
      <span className="entry-circuit-prompt">PRESS TO ENTER</span>
    </div>
    <div className="entry-circuit-exit" aria-hidden="true" />
  </div>;
}
