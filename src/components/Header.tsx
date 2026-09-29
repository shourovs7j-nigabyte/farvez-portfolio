"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { fiverrInbox, fiverrProfile } from "@/data/content";
import { HoverLetters } from "@/components/HoverLetters";

const links = [
  { href: "#services", label: "Services" },
  { href: "#client-work", label: "SaaS | Website" },
  { href: "#live-projects", label: "AI | Apps" },
  { href: "#home", label: "Home", home: true },
  { href: "#project-follow", label: "Project Follow" },
  { href: "#why-me", label: "Why Me?" },
  { href: "#reviews", label: "Reviews" },
];

export function Header() {
  const [active, setActive] = useState("#home");
  const [open, setOpen] = useState(false);
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let timer: number;
    const wake = () => {
      setIdle(false);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (!document.querySelector(".site-header:focus-within")) setIdle(true);
      }, 2400);
    };
    wake();
    window.addEventListener("pointermove", wake, { passive: true });
    window.addEventListener("keydown", wake);
    window.addEventListener("focusin", wake);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pointermove", wake);
      window.removeEventListener("keydown", wake);
      window.removeEventListener("focusin", wake);
    };
  }, []);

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
        (hashTarget === "why-me" ? document.querySelector("#why-me .world-map-live") : document.getElementById(hashTarget))?.scrollIntoView({ block: "start", behavior: "auto" });
        update();
      }, 150);
    }
    window.addEventListener("scroll", update, { passive: true });
    return () => { window.removeEventListener("scroll", update); window.clearTimeout(hashTimer); };
  }, []);

  return (
    <header className={`site-header${idle && !open ? " is-idle" : ""}`}>
      <div className="header-inner">
        <a className="wordmark brand-pill motion-surface" href={fiverrProfile} target="_blank" rel="noopener noreferrer" aria-label="Open Farvez Fiverr profile"><HoverLetters text="FARVEZ" /></a>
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
                  document.querySelector("#why-me .world-map-live")?.scrollIntoView({ block: "start", behavior: "smooth" });
                }
              }}
            >
              {link.home ? <Image src="/farvez-profile-neon.webp" alt="" width={1231} height={1278} className="nav-home-logo" /> : <HoverLetters text={link.label} />}
            </a>
          ))}
        </nav>
        <a className="inbox-pill motion-surface" href={fiverrInbox} target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m3 11 18-8-8 18-2.5-7.5L3 11Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/><path d="m10.5 13.5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg><HoverLetters text="FIVERR INBOX" /></a>
        <button className="menu-toggle" type="button" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
      </div>
    </header>
  );
}
