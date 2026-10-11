"use client";

import { useEffect, useRef, useState } from "react";

const REVEAL_MS = 4700;

export function EntrySplashDigital() {
  const [phase, setPhase] = useState<"ready" | "firing" | "done">("ready");
  const videoRef = useRef<HTMLVideoElement>(null);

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
    if (videoRef.current && !reducedMotion) {
      videoRef.current.currentTime = 0;
      videoRef.current.playbackRate = 2.5;
      void videoRef.current.play().catch(() => undefined);
    }
    const timer = window.setTimeout(() => {
      setPhase("done");
      document.body.classList.remove("entry-locked");
      window.scrollTo({ top: 0, behavior: "instant" });
    }, reducedMotion ? 350 : REVEAL_MS);
    return () => window.clearTimeout(timer);
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div className={`entry-splash entry-film${phase === "firing" ? " is-firing" : ""}`} role="dialog" aria-modal="true" aria-label="Enter Farvez portfolio">
      <video ref={videoRef} className="entry-film-video" src="/assets/splash-circuit-pexels-31710198.mp4" muted playsInline preload="auto" aria-hidden="true" />
      <div className="entry-film-shade" aria-hidden="true" />
      <div className="entry-film-content">
        <span className="entry-film-label">FARVEZ / DIGITAL EXPERIENCES</span>
        <button type="button" className="entry-film-button" onClick={() => setPhase("firing")} disabled={phase === "firing"} aria-label="Power on and enter Farvez portfolio">
          <svg viewBox="0 0 120 120" fill="none" aria-hidden="true"><path d="M44 26 12 60l32 34m32-68 32 34-32 34M73 18 48 102" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <strong className="entry-film-name">F A R V E Z</strong>
        <span className="entry-film-prompt">PRESS TO ENTER</span>
      </div>
      <span className="entry-film-credit">Circuit footage: Chandresh Uike / Pexels</span>
    </div>
  );
}
