"use client";

import { useEffect, useState } from "react";
import { HoverLetters } from "@/components/HoverLetters";

const links = [
  { href: "#services", label: "Services" },
  { href: "#client-work", label: "SaaS | Website" },
  { href: "#live-projects", label: "Betopia Products" },
  { href: "#home", label: "Home", home: true },
  { href: "#figma", label: "Figma" },
  { href: "#why-me", label: "Why Me?" },
  { href: "#reviews", label: "Reviews" },
];

export function Header() {
  const [active, setActive] = useState("#home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => {
      const y = window.scrollY + 180;
      let current = "#home";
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
    window.addEventListener("scroll", update, { passive: true });
    return () => { window.removeEventListener("scroll", update); window.clearTimeout(hashTimer); };
  }, []);

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="wordmark brand-pill motion-surface" href="#home" aria-label="Niga_Byte home"><HoverLetters text="NIGA_BYTE" /></a>
        <nav className={`desktop-nav ${open ? "is-open" : ""}`} aria-label="Main navigation">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-label={link.home ? "Home" : undefined}
              className={`${link.home ? "home-pill" : "nav-pill motion-surface"} ${active === link.href ? "active" : ""}`}
              onClick={(event) => {
                setActive(link.href);
                setOpen(false);
                if (link.href === "#why-me") {
                  event.preventDefault();
                  history.replaceState(null, "", link.href);
                  document.getElementById("why-me")?.scrollIntoView({ block: "start", behavior: "smooth" });
                }
              }}
            >
              {link.home ? <span className="nav-home-wordmark" aria-hidden="true">NB</span> : <HoverLetters text={link.label} />}
            </a>
          ))}
        </nav>
        <a className="inbox-pill motion-surface" href="#services"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m3 11 18-8-8 18-2.5-7.5L3 11Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/><path d="m10.5 13.5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg><HoverLetters text="EXPLORE SERVICES" /></a>
        <button className="menu-toggle" type="button" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
      </div>
    </header>
  );
}
