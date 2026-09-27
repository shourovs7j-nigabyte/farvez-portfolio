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

  useEffect(() => {
    const attachTilt = (element: HTMLElement | null, prefix: string, degrees: number) => {
      if (!element) return () => {};
      const move = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        const bounds = element.getBoundingClientRect();
        const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
        const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
        element.style.setProperty(prefix + "-x", (-y * degrees) + "deg");
        element.style.setProperty(prefix + "-y", (x * degrees) + "deg");
      };
      const leave = () => {
        element.style.setProperty(prefix + "-x", "0deg");
        element.style.setProperty(prefix + "-y", "0deg");
      };
      element.addEventListener("pointermove", move);
      element.addEventListener("pointerleave", leave);
      return () => {
        element.removeEventListener("pointermove", move);
        element.removeEventListener("pointerleave", leave);
      };
    };
    const detachLogo = attachTilt(document.querySelector<HTMLElement>(".home-pill"), "--tilt", 8);
    const detachHeadline = attachTilt(document.querySelector<HTMLElement>(".hero h1"), "--hero-tilt", 2.5);
    return () => { detachLogo(); detachHeadline(); };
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
        <a className="inbox-pill" href={fiverrInbox} target="_blank" rel="noopener noreferrer" style={{ height: 56, minWidth: 190, border: 0, borderRadius: 8, background: "#404145", color: "#fff", fontFamily: "inherit", fontSize: 15, fontWeight: 700, letterSpacing: 0, boxShadow: "none", backdropFilter: "none" }}><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 3 3.8 10.1c-.9.4-.8 1.7.2 2l4.6 1.4 1.4 4.6c.3 1 1.6 1.1 2 .2L21 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/><path d="m8.7 13.5 5.1-4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>Contact me</a>
        <button className="menu-toggle" type="button" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
      </div>
    </header>
  );
}
