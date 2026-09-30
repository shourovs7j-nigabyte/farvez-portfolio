"use client";

import { useEffect } from "react";

export function ScrollReveals() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const targets = [...document.querySelectorAll<HTMLElement>(
      "main > section:not(#home) .section-heading, main > section:not(#home) .status-strip, .gig-card, .client-card, .app-card, .proof-card, .tech-group, .review-card, .world-map-live, .map-stats-live, .project-follow .container"
    )];
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -5% 0px", threshold: .08 });
    for (const [index, target] of targets.entries()) {
      const bounds = target.getBoundingClientRect();
      target.style.setProperty("--reveal-delay", `${(index % 4) * 75}ms`);
      if (bounds.top < window.innerHeight * .95 && bounds.bottom > 0) {
        target.classList.add("is-visible");
      } else {
        target.classList.add("motion-enter");
        observer.observe(target);
      }
    }
    return () => observer.disconnect();
  }, []);
  return null;
}
