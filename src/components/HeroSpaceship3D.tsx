"use client";

import { useEffect, useRef } from "react";

// Use the customer's selected render itself, preserving its details and proportions.
export function HeroSpaceship3D() {
  const mount = useRef<HTMLDivElement>(null);
  const art = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = mount.current;
    const ship = art.current;
    if (!host || !ship) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let activePointer: number | null = null;
    let startX = 0;
    let startY = 0;
    let originX = 0;
    let originY = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let tiltX = 0;
    let tiltY = 0;
    let frame = 0;
    let visible = true;
    const started = performance.now();

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      activePointer = event.pointerId;
      startX = event.clientX;
      startY = event.clientY;
      originX = targetX;
      originY = targetY;
      host.setPointerCapture(event.pointerId);
      host.classList.add("is-dragging");
      event.preventDefault();
    };
    const onPointerMove = (event: PointerEvent) => {
      const bounds = host.getBoundingClientRect();
      if (activePointer === event.pointerId) {
        targetX = Math.max(-bounds.width * 0.18, Math.min(bounds.width * 0.18, originX + event.clientX - startX));
        targetY = Math.max(-bounds.height * 0.14, Math.min(bounds.height * 0.14, originY + event.clientY - startY));
      } else if (!reduced) {
        tiltY = ((event.clientX - bounds.left) / bounds.width - 0.5) * 5;
        tiltX = (0.5 - (event.clientY - bounds.top) / bounds.height) * 4;
      }
    };
    const onPointerUp = (event: PointerEvent) => {
      if (activePointer !== event.pointerId) return;
      activePointer = null;
      host.classList.remove("is-dragging");
      if (host.hasPointerCapture(event.pointerId)) host.releasePointerCapture(event.pointerId);
    };
    const onPointerLeave = () => { if (activePointer === null) { tiltX = 0; tiltY = 0; } };
    const animate = (now: number) => {
      if (!visible) return;
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      const float = reduced ? 0 : Math.sin((now - started) * 0.0009) * 6;
      ship.style.transform = `translate3d(${currentX}px, ${currentY + float}px, 0) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
      frame = requestAnimationFrame(animate);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(animate);
    });
    observer.observe(host);
    host.addEventListener("pointerdown", onPointerDown);
    host.addEventListener("pointermove", onPointerMove);
    host.addEventListener("pointerup", onPointerUp);
    host.addEventListener("pointercancel", onPointerUp);
    host.addEventListener("pointerleave", onPointerLeave);
    frame = requestAnimationFrame(animate);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      host.removeEventListener("pointerdown", onPointerDown);
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerup", onPointerUp);
      host.removeEventListener("pointercancel", onPointerUp);
      host.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <div className="hero-spaceship-scene hero-reference-scene" ref={mount} role="img" aria-label="Selected split-wing rocket artwork. Press and drag to move it within the hero.">
      <div className="hero-rocket-art" ref={art}>
        <img src="/assets/split-wing-reference-exact.png" alt="" draggable="false" />
      </div>
    </div>
  );
}
