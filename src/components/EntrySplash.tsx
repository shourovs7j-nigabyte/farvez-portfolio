"use client";

import { useEffect, useState } from "react";

export function EntrySplash() {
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
    const timer = window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "instant" });
      setPhase("done");
      document.body.classList.remove("entry-locked");
      window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "instant" }));
    }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 120 : 1050);
    return () => window.clearTimeout(timer);
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div className={`entry-splash${phase === "firing" ? " is-firing" : ""}`} role="dialog" aria-modal="true" aria-label="Enter Farvez portfolio">
      <div className="entry-grid" aria-hidden="true" />
      <div className="entry-flash" aria-hidden="true" />
      <div className="entry-content">
        <span className="entry-kicker">FARVEZ / DIGITAL EXPERIENCES</span>
        <button className="entry-power" type="button" onClick={() => setPhase("firing")} disabled={phase === "firing"} aria-label="Power on and reveal the portfolio">
          <span className="entry-power-orbit entry-power-orbit-one" aria-hidden="true" />
          <span className="entry-power-orbit entry-power-orbit-two" aria-hidden="true" />
          <span className="entry-power-core" aria-hidden="true">
            <svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M37 5 13 36h17l-3 23 24-33H34L37 5Z" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" fill="currentColor" /></svg>
          </span>
          <span className="entry-power-arc arc-one" aria-hidden="true" />
          <span className="entry-power-arc arc-two" aria-hidden="true" />
          <span className="entry-power-arc arc-three" aria-hidden="true" />
        </button>
        <p className="entry-prompt">PRESS TO POWER ON</p>
        <p className="entry-hint">Technology that works. Experiences people remember.</p>
      </div>
      <span className="entry-corner entry-corner-top" aria-hidden="true">01 / ENTER</span>
      <span className="entry-corner entry-corner-bottom" aria-hidden="true">BUILDING WHAT&apos;S NEXT</span>
    </div>
  );
}
