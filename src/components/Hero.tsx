"use client";

import Image from "next/image";
import { useRef, type PointerEvent } from "react";
import { fiverrProfile } from "@/data/content";

const title = "Technology that works. Experiences people remember.";
function CursorLetterHeading() {
  const heading = useRef<HTMLHeadingElement>(null);
  const frame = useRef<number>(0);
  function resetLetters() {
    cancelAnimationFrame(frame.current);
    heading.current?.querySelectorAll<HTMLElement>(".hero-letter").forEach((letter) => {
      letter.style.setProperty("--letter-x", "0px"); letter.style.setProperty("--letter-y", "0px"); letter.style.setProperty("--letter-scale", "1");
    });
  }
  function followPointer(event: PointerEvent<HTMLHeadingElement>) {
    if (event.pointerType === "touch") return;
    const { clientX, clientY } = event;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      heading.current?.querySelectorAll<HTMLElement>(".hero-letter").forEach((letter) => {
        const bounds = letter.getBoundingClientRect();
        const dx = clientX - (bounds.left + bounds.width / 2);
        const dy = clientY - (bounds.top + bounds.height / 2);
        const force = Math.max(0, 1 - Math.hypot(dx, dy) / 105);
        letter.style.setProperty("--letter-x", (-dx * force * .12) + "px");
        letter.style.setProperty("--letter-y", (-12 * force) + "px");
        letter.style.setProperty("--letter-scale", String(1 + .13 * force));
      });
    });
  }
  return <h1 ref={heading} onPointerMove={followPointer} onPointerLeave={resetLetters} aria-label={title}>
    {title.split(" ").map((word, wordIndex) => <span className="hero-word" aria-hidden="true" key={wordIndex}>{Array.from(word).map((letter, letterIndex) => <span className="hero-letter" key={letterIndex}>{letter}</span>)}</span>)}
  </h1>;
}

function tiltLogo(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const bounds = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  event.currentTarget.style.setProperty("--hero-tilt-x", `${-y * 20}deg`);
  event.currentTarget.style.setProperty("--hero-tilt-y", `${x * 20}deg`);
}

function resetLogo(event: PointerEvent<HTMLDivElement>) {
  event.currentTarget.style.setProperty("--hero-tilt-x", "0deg");
  event.currentTarget.style.setProperty("--hero-tilt-y", "0deg");
}

const stats = [
  ["1000+", "5-Star Reviews"],
  ["49%", "World Domination"],
  ["6+", "Years Experience"],
  ["500+", "Mobile Apps"],
];

export function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="container hero-grid">
        <div className="hero-content">
          <CursorLetterHeading />
          <p>I build fast, secure, and user-friendly Flutter apps, AI chatbots, React Native apps, and custom business websites, from elegant UI/UX design to full deployment.</p>
          <div className="hero-actions">
            <a className="button button-primary" href={fiverrProfile} target="_blank" rel="noopener noreferrer">View Fiverr Profile <span aria-hidden="true">↗</span></a>
            <a className="button button-outline" href="#client-work">See My Work <span aria-hidden="true">↓</span></a>
          </div>
          <div className="rating-line"><span className="rating-stars" aria-label="5 out of 5 stars">★★★★★</span><span>5.0 <i /> 1000+ reviews <i /> Top Rated Agency</span></div>
        </div>
        <aside className="profile-panel" aria-label="Profile summary">
          <div className="portrait-stage hero-3d-stage" onPointerMove={tiltLogo} onPointerLeave={resetLogo}>
            <Image src="/hero-code-glass.svg" alt="Farvez logo: two interlocked neon glass triangle frames pointing left and right" width={560} height={600} priority className="profile-photo hero-code-logo" />
          </div>
          <div className="stat-grid">{stats.map(([number, label]) => <div className="stat" key={label}><strong>{number}</strong><span>{label}</span></div>)}</div>
        </aside>
      </div>
    </section>
  );
}
