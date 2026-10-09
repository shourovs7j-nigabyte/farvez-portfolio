"use client";

import { useEffect, useState } from "react";

const particles = Array.from({ length: 72 }, (_, index) => ({
  left: `${(index * 97 + 13) % 100}%`,
  top: `${(index * 61 + 29) % 100}%`,
  delay: `${((index * 17) % 31) / 10}s`,
  duration: `${1.7 + ((index * 13) % 17) / 10}s`,
}));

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
        <button className="entry-digital-button" type="button" onClick={() => setPhase("firing")} disabled={phase === "firing"} aria-label="Power on and reveal the Farvez portfolio">
          <svg viewBox="0 0 300 300" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="entry-edge" x1="12" y1="10" x2="286" y2="289" gradientUnits="userSpaceOnUse"><stop stopColor="#eaffdc"/><stop offset=".23" stopColor="#82ff23"/><stop offset=".55" stopColor="#3f9b0c"/><stop offset=".8" stopColor="#a3ff12"/><stop offset="1" stopColor="#dfffc0"/></linearGradient>
              <linearGradient id="entry-face" x1="40" y1="30" x2="240" y2="270" gradientUnits="userSpaceOnUse"><stop stopColor="#183310"/><stop offset=".45" stopColor="#020702"/><stop offset="1" stopColor="#0c1b08"/></linearGradient>
            </defs>
            <path d="M150 13 270 83v134l-120 70L30 217V83L150 13Z" fill="#010401" stroke="#15360b" strokeWidth="13"/>
            <path d="M150 23 260 88v124l-110 65L40 212V88L150 23Z" fill="url(#entry-face)" stroke="url(#entry-edge)" strokeWidth="5"/>
            <path d="M150 46 240 99v102l-90 53-90-53V99l90-53Z" stroke="#83ff3f" strokeOpacity=".6" strokeWidth="2"/>
            <path d="M89 186V111h122M90 148h93" stroke="#d8ffc5" strokeWidth="17" strokeLinecap="square" strokeLinejoin="round"/>
            <path d="M57 98 150 43l93 55" stroke="#fff" strokeOpacity=".55" strokeWidth="4" strokeLinecap="round"/>
          </svg>
          <span className="entry-digital-button-glitch" aria-hidden="true" />
        </button>
        <div className="entry-digital-wordmark" aria-label="Farvez"><span>F A R V E Z</span><span aria-hidden="true">F A R V E Z</span><span aria-hidden="true">F A R V E Z</span></div>
        <p className="entry-digital-prompt">PRESS TO ENTER</p>
      </div>
      <div className="entry-digital-flash" aria-hidden="true" />
      <div className="entry-digital-exit" aria-hidden="true" />
    </div>
  );
}
