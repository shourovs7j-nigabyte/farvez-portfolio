"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { fiverrInbox, fiverrProfile } from "@/data/content";

const links = [
  { href: "#services", label: "Services" },
  { href: "#client-work", label: "SaaS | Website" },
  { href: "#live-projects", label: "AI | Apps" },
  { href: "#home", label: "Home", home: true },
  { href: "#automation", label: "AI Automations" },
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
    if (hashTarget) {
      requestAnimationFrame(() => {
        document.getElementById(hashTarget)?.scrollIntoView({ block: "start", behavior: "auto" });
        update();
      });
    }
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="wordmark brand-pill" href={fiverrProfile} target="_blank" rel="noopener noreferrer" aria-label="Open Farvez Fiverr profile">FARVEZ <span className="brand-f">f</span></a>
        <nav className={`desktop-nav ${open ? "is-open" : ""}`} aria-label="Main navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href} aria-label={link.home ? "Home" : undefined} className={`${link.home ? "home-pill" : "nav-pill"} ${active === link.href ? "active" : ""}`} onClick={() => { setActive(link.href); setOpen(false); }}>
              {link.home ? <Image src="/farvez-profile-neon.webp" alt="" width={1231} height={1278} className="nav-home-logo" /> : link.label}
            </a>
          ))}
        </nav>
        <a className="wordmark inbox-pill" href={fiverrInbox} target="_blank" rel="noopener noreferrer">FIVERR INBOX <span aria-hidden="true">↗</span></a>
        <button className="menu-toggle" type="button" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
      </div>
    </header>
  );
}
