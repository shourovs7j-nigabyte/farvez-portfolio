"use client";

import { useEffect, useState } from "react";

const particles = Array.from({ length: 72 }, (_, index) => ({
  left: `${(index * 97 + 13) % 100}%`,
  top: `${(index * 61 + 29) % 100}%`,
  delay: `${((index * 17) % 31) / 10}s`,
  duration: `${1.7 + ((index * 13) % 17) / 10}s`,
}));

const traces = Array.from({ length: 32 }, (_, index) => {
  const arm = Math.floor(index / 8);
  const lane = index % 8;
  const y = 1080 + (lane - 3.5) * 87;
  const turn = 1480 - lane * 35;
  const endY = y + (lane % 2 ? 9 : -137);
  return {
    arm,
    lane,
    path: `M1920 ${y} H${1710 - lane * 7} L${1650 - lane * 9} ${y - 58} H${turn} V${y - 58 + (lane % 2 ? 74 : -74)} H${turn - 270} L${turn - 345} ${endY} H${460 - lane * 30}`,
    delay: `${(arm * .15 + lane * .075).toFixed(2)}s`,
  };
});

function ReactorCore() {
  return <svg className="entry-reactor-board" viewBox="0 0 3840 2160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <radialGradient id="reactor-bg"><stop stopColor="#071b0c"/><stop offset=".55" stopColor="#030a06"/><stop offset="1" stopColor="#010302"/></radialGradient>
      <radialGradient id="reactor-ambient"><stop stopColor="#9aff3a" stopOpacity=".16"/><stop offset="1" stopColor="#9aff3a" stopOpacity="0"/></radialGradient>
      <linearGradient id="reactor-metal" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#aab6ae"/><stop offset=".12" stopColor="#35443d"/><stop offset=".35" stopColor="#121b18"/><stop offset=".58" stopColor="#61756b"/><stop offset=".77" stopColor="#111a15"/><stop offset="1" stopColor="#a0b7a3"/></linearGradient>
      <linearGradient id="reactor-glass" x1="0" y1="0" x2=".9" y2="1"><stop stopColor="#ddffe6" stopOpacity=".52"/><stop offset=".15" stopColor="#4b8c69" stopOpacity=".25"/><stop offset=".43" stopColor="#062211" stopOpacity=".94"/><stop offset=".8" stopColor="#2b7e30" stopOpacity=".5"/><stop offset="1" stopColor="#c9ffac" stopOpacity=".78"/></linearGradient>
      <radialGradient id="reactor-core"><stop stopColor="#bfff7a"/><stop offset=".27" stopColor="#65e925"/><stop offset=".55" stopColor="#2c7321"/><stop offset=".81" stopColor="#09230b"/><stop offset="1" stopColor="#030b05"/></radialGradient>
      <linearGradient id="reactor-beam"><stop stopColor="#e8ffd5"/><stop offset=".2" stopColor="#b8ff75"/><stop offset=".75" stopColor="#6fe032"/><stop offset="1" stopColor="#f0ffb5"/></linearGradient>
      <filter id="reactor-glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="20" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <filter id="reactor-depth" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="20" dy="30" stdDeviation="30" floodColor="#000" floodOpacity=".8"/></filter>
    </defs>
    <rect width="3840" height="2160" fill="url(#reactor-bg)"/>
    <ellipse cx="1920" cy="1080" rx="1250" ry="950" fill="url(#reactor-ambient)"/>
    {traces.map((trace, index) => <g key={index} transform={`rotate(${trace.arm * 90} 1920 1080)`}>
      <path d={trace.path} fill="none" stroke="#375b2a" strokeOpacity=".5" strokeWidth="13" strokeLinejoin="round"/>
      <path className="entry-reactor-signal" style={{ animationDelay: trace.delay }} d={trace.path} pathLength="1" fill="none" stroke="url(#reactor-beam)" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" filter="url(#reactor-glow)"/>
      <circle cx={460 - trace.lane * 30} cy={1080 + (trace.lane - 3.5) * 87 + (trace.lane % 2 ? 9 : -137)} r="13" fill="#76df3d" opacity=".34"/>
    </g>)}
    <g className="entry-reactor-rim" filter="url(#reactor-depth)">
      <circle cx="1920" cy="1080" r="405" fill="#010403" stroke="#274326" strokeWidth="50"/>
      <circle cx="1920" cy="1080" r="370" fill="url(#reactor-metal)" stroke="#c8dbce" strokeOpacity=".65" strokeWidth="6"/>
      <circle cx="1920" cy="1080" r="320" fill="#040d07" stroke="#233a27" strokeWidth="33"/>
      <circle cx="1920" cy="1080" r="293" fill="url(#reactor-glass)" stroke="#9eff70" strokeWidth="12" filter="url(#reactor-glow)"/>
      <circle cx="1920" cy="1080" r="230" fill="url(#reactor-core)" stroke="#d6ffb7" strokeOpacity=".75" strokeWidth="5"/>
      <path d="M1920 910v135 M1825 988a143 143 0 1 0 190 0" fill="none" stroke="#e5ffd2" strokeWidth="35" strokeLinecap="round" filter="url(#reactor-glow)"/>
      <path d="M1700 935a260 260 0 0 1 382-70" fill="none" stroke="#f2fff0" strokeOpacity=".74" strokeWidth="18" strokeLinecap="round"/>
      <path d="M1655 1175a275 275 0 0 0 292 175" fill="none" stroke="#98ff62" strokeOpacity=".62" strokeWidth="11" strokeLinecap="round"/>
    </g>
    <circle className="entry-reactor-wave" cx="1920" cy="1080" r="395" fill="none" stroke="#adff63" strokeWidth="24" filter="url(#reactor-glow)"/>
  </svg>;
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
      window.scrollTo({ top: 0, behavior: "instant" });
      setPhase("done");
      document.body.classList.remove("entry-locked");
      window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "instant" }));
    }, reducedMotion ? 180 : 3400);
    return () => window.clearTimeout(timer);
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div className={`entry-splash entry-digital${phase === "firing" ? " is-firing" : ""}`} role="dialog" aria-modal="true" aria-label="Enter Farvez portfolio">
      <ReactorCore />
      <div className="entry-digital-grid" aria-hidden="true" />
      <div className="entry-digital-scan" aria-hidden="true" />
      <div className="entry-digital-particles" aria-hidden="true">
        {particles.map((particle, index) => (
          <i key={index} style={{ left: particle.left, top: particle.top, animationDelay: particle.delay, animationDuration: particle.duration }} />
        ))}
      </div>
      <div className="entry-digital-burst" aria-hidden="true">
        {Array.from({ length: 12 }, (_, index) => <i key={index} style={{ transform: `rotate(${index * 30}deg)` }} />)}
      </div>
      <div className="entry-digital-content">
        <span className="entry-digital-overline">FARVEZ / DIGITAL EXPERIENCES</span>
        <button className="entry-reactor-button" type="button" onClick={() => setPhase("firing")} disabled={phase === "firing"} aria-label="Power on and reveal the Farvez portfolio" />
        <div className="entry-digital-wordmark" aria-label="Farvez"><span>F A R V E Z</span><span aria-hidden="true">F A R V E Z</span><span aria-hidden="true">F A R V E Z</span></div>
        <p className="entry-digital-prompt">PRESS TO ENTER</p>
      </div>
      <div className="entry-digital-flash" aria-hidden="true" />
      <div className="entry-digital-exit" aria-hidden="true" />
    </div>
  );
}
