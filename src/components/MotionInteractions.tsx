"use client";

import { useEffect } from "react";

export function MotionInteractions() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let active: HTMLElement | null = null;
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    const reset = (surface: HTMLElement | null) => {
      if (!surface) return;
      surface.style.removeProperty("--tilt-x");
      surface.style.removeProperty("--tilt-y");
      surface.querySelectorAll<HTMLElement>(".motion-letter").forEach((letter) => {
        letter.style.removeProperty("--letter-x");
        letter.style.removeProperty("--letter-y");
        letter.style.removeProperty("--letter-scale");
      });
    };
    const update = () => {
      frame = 0;
      if (!active) return;
      const surface = active.getBoundingClientRect();
      const dx = (pointerX - surface.left) / surface.width - .5;
      const dy = (pointerY - surface.top) / surface.height - .5;
      active.style.setProperty("--tilt-x", `${(-dy * 7).toFixed(2)}deg`);
      active.style.setProperty("--tilt-y", `${(dx * 8).toFixed(2)}deg`);
      active.style.setProperty("--glow-x", `${((dx + .5) * 100).toFixed(1)}%`);
      active.style.setProperty("--glow-y", `${((dy + .5) * 100).toFixed(1)}%`);
      active.querySelectorAll<HTMLElement>(".motion-letter").forEach((letter) => {
        const rect = letter.getBoundingClientRect();
        const x = pointerX - rect.left - rect.width / 2;
        const y = pointerY - rect.top - rect.height / 2;
        const strength = Math.max(0, 1 - Math.hypot(x, y) / 135);
        letter.style.setProperty("--letter-x", `${(-x * strength * .12).toFixed(2)}px`);
        letter.style.setProperty("--letter-y", `${(-12 * strength).toFixed(2)}px`);
        letter.style.setProperty("--letter-scale", `${(1 + .12 * strength).toFixed(3)}`);
      });
    };
    const move = (event: PointerEvent) => {
      const next = (event.target as Element).closest<HTMLElement>(".motion-surface");
      if (next !== active) { reset(active); active = next; }
      if (!active) return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!frame) frame = requestAnimationFrame(update);
    };
    const leave = (event: PointerEvent) => {
      if (event.relatedTarget) return;
      cancelAnimationFrame(frame);
      frame = 0;
      reset(active);
      active = null;
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerout", leave, { passive: true });
    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerout", leave);
      cancelAnimationFrame(frame);
      reset(active);
    };
  }, []);
  return null;
}
