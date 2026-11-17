"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#services", label: "Cloud services" },
  { href: "#live-projects", label: "Betopia products" },
  { href: "#client-work", label: "Portfolio" },
];

export function Header() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => {
      const y = window.scrollY + 180;
      let current = "";
      let closestTop = -Infinity;
      for (const link of links) {
        const section = document.querySelector(link.href);
        if (!section) continue;
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= y && top > closestTop) {
          current = link.href;
          closestTop = top;
        }
      }
      setActive(current);
    };
    update();
    // Next.js can hydrate after the browser's initial hash jump. Reapply it
    // once the sections exist so direct links land on the requested section.
    const hashTarget = window.location.hash.slice(1);
    let hashTimer: number | undefined;
    if (hashTarget) {
      hashTimer = window.setTimeout(() => {
        document.getElementById(hashTarget)?.scrollIntoView({ block: "start", behavior: "auto" });
        update();
      }, 150);
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("keydown", closeOnEscape);
      window.clearTimeout(hashTimer);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="wordmark brand-pill" href="#home" aria-label="Niga_Byte home">Niga_Byte</a>
        <nav id="site-navigation" className={`desktop-nav ${open ? "is-open" : ""}`} aria-label="Main navigation">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? "location" : undefined}
              className={`nav-pill ${active === link.href ? "active" : ""}`}
              onClick={() => {
                setActive(link.href);
                setOpen(false);
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <button className="menu-toggle" type="button" aria-controls="site-navigation" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={open ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
        </button>
      </div>
    </header>
  );
}
