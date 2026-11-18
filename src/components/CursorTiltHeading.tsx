"use client";

import { useRef, type PointerEvent } from "react";

const title = "Technology that works. Experiences people remember.";

export function CursorTiltHeading() {
  const heading = useRef<HTMLHeadingElement>(null);
  const frame = useRef<number>(0);

  function resetLetters() {
    cancelAnimationFrame(frame.current);
    heading.current?.querySelectorAll<HTMLElement>(".hero-letter").forEach((letter) => {
      letter.style.setProperty("--letter-x", "0px");
      letter.style.setProperty("--letter-y", "0px");
      letter.style.setProperty("--letter-scale", "1");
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
        letter.style.setProperty("--letter-x", `${-dx * force * .12}px`);
        letter.style.setProperty("--letter-y", `${-12 * force}px`);
        letter.style.setProperty("--letter-scale", `${1 + .13 * force}`);
      });
    });
  }

  return (
    <h1
      ref={heading}
      onPointerMove={followPointer}
      onPointerLeave={resetLetters}
      aria-label={title}
    >
      {title.split(" ").map((word, wordIndex) => (
        <span className="hero-word" aria-hidden="true" key={wordIndex}>
          {Array.from(word).map((letter, letterIndex) => <span className="hero-letter" key={letterIndex}>{letter}</span>)}
        </span>
      ))}
    </h1>
  );
}
