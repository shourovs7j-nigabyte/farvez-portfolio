"use client";

import { useEffect } from "react";

export function ScrollReveals() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const sections = [...document.querySelectorAll<HTMLElement>("main > section:not(#home)")];
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -8% 0px", threshold: .08 });
    for (const section of sections) {
      if (section.getBoundingClientRect().top < window.innerHeight * .92) {
        section.classList.add("is-revealed");
      } else {
        section.classList.add("scroll-reveal");
        observer.observe(section);
      }
    }
    return () => observer.disconnect();
  }, []);
  return null;
}
