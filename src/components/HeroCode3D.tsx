"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";

type Point3 = [number, number, number];
type Face = { points: Point3[]; side: boolean };

const strokes: [number, number][][] = [
  // Trace the supplied white code mark: paired chevrons with a short inner cut.
  [[237, 166], [105, 300], [237, 434]],
  [[333, 260], [255, 350]],
  [[326, 166], [458, 300], [326, 434]],
];

function segmentFaces(a: [number, number], b: [number, number]): Face[] {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const length = Math.hypot(dx, dy);
  const nx = -dy / length * 19;
  const ny = dx / length * 19;
  const front: Point3[] = [[a[0] + nx, a[1] + ny, 23], [b[0] + nx, b[1] + ny, 23], [b[0] - nx, b[1] - ny, 23], [a[0] - nx, a[1] - ny, 23]];
  const back: Point3[] = front.map(([x, y]) => [x, y, -23]);
  return [
    { points: [back[0], back[1], back[2], back[3]], side: true },
    { points: [front[0], back[0], back[1], front[1]], side: true },
    { points: [front[1], back[1], back[2], front[2]], side: true },
    { points: [front[2], back[2], back[3], front[3]], side: true },
    { points: [front[3], back[3], back[0], front[0]], side: true },
    { points: front, side: false },
  ];
}

const faces = strokes.flatMap((stroke) => stroke.slice(1).flatMap((point, index) => segmentFaces(stroke[index], point)));

function rotate([x, y, z]: Point3, angleY: number, angleX: number): Point3 {
  x -= 280;
  y -= 300;
  const cy = Math.cos(angleY);
  const sy = Math.sin(angleY);
  const cx = Math.cos(angleX);
  const sx = Math.sin(angleX);
  const turnedX = x * cy + z * sy;
  const turnedZ = -x * sy + z * cy;
  return [turnedX, y * cx - turnedZ * sx, y * sx + turnedZ * cx];
}

function drawScene(ctx: CanvasRenderingContext2D, width: number, height: number, angleY: number, angleX: number, bob: number) {
  const ratio = Math.min(width / 560, height / 600);
  ctx.clearRect(0, 0, width, height);
  const project = (point: Point3) => {
    const [x, y, z] = rotate(point, angleY, angleX);
    const depth = 820 / (820 - z);
    return { x: width / 2 + x * ratio * depth, y: height / 2 + (y + bob) * ratio * depth, z, scale: ratio * depth };
  };
  const projected = faces.map((face) => {
    const points = face.points.map(project);
    return { points, side: face.side, depth: points.reduce((sum, point) => sum + point.z, 0) / points.length };
  }).sort((a, b) => a.depth - b.depth);

  ctx.save();
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  for (const face of projected) {
    const points = face.points;
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (const point of points.slice(1)) ctx.lineTo(point.x, point.y);
    ctx.closePath();
    if (face.side) {
      const blue = Math.round(Math.max(95, Math.min(171, 132 + face.depth / 9)));
      ctx.fillStyle = `rgb(16, 68, ${blue})`;
      ctx.fill();
    } else {
      const bounds = points.reduce((result, point) => ({
        minX: Math.min(result.minX, point.x), maxX: Math.max(result.maxX, point.x),
        minY: Math.min(result.minY, point.y), maxY: Math.max(result.maxY, point.y),
      }), { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity });
      const gradient = ctx.createLinearGradient(bounds.minX, bounds.minY, bounds.maxX + 1, bounds.maxY + 1);
      gradient.addColorStop(0, "#ffffff");
      gradient.addColorStop(.38, "#d4efff");
      gradient.addColorStop(.76, "#78baff");
      gradient.addColorStop(1, "#f1f9ff");
      ctx.shadowColor = "#63b8ff";
      ctx.shadowBlur = 30 * ratio;
      ctx.fillStyle = gradient;
      ctx.strokeStyle = "#f6fbff";
      ctx.lineWidth = Math.max(1.5, 2 * ratio);
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;
    }
  }

  // Rounded glass tubes cover the seams where the extruded segments meet.
  const visibleDepth = Math.cos(angleY) > 0 ? 24 : -24;
  {
    for (const stroke of strokes) {
      const points = stroke.map(([x, y]) => project([x, y, visibleDepth]));
      const faceWidth = Math.max(2, 38 * ratio * Math.abs(Math.cos(angleY)));
      const glass = ctx.createLinearGradient(points[0].x, points[0].y, points[points.length - 1].x + 1, points[points.length - 1].y + 1);
      glass.addColorStop(0, "#ffffff");
      glass.addColorStop(.45, "#e8f6ff");
      glass.addColorStop(1, "#7ec4ff");
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (const point of points.slice(1)) ctx.lineTo(point.x, point.y);
      ctx.strokeStyle = glass;
      ctx.lineWidth = faceWidth;
      ctx.shadowColor = "#6cbaff";
      ctx.shadowBlur = 26 * ratio;
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = "rgba(255,255,255,.65)";
      ctx.lineWidth = Math.max(1, faceWidth * .11);
      ctx.stroke();
    }
  }
  ctx.restore();
}

export function HeroCode3D() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = canvas.current;
    const container = scene.current;
    const ctx = element?.getContext("2d", { alpha: true });
    if (!element || !container || !ctx) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 560;
    let height = 600;
    let frame = 0;
    let running = false;
    let inView = true;
    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      element.width = Math.round(width * dpr);
      element.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawScene(ctx, width, height, -.24, -.08, 0);
      setReady(true);
    };
    const tick = (now: number) => {
      if (!running) return;
      drawScene(ctx, width, height, now * (motion.matches ? .00018 : .0004) - .24 + pointer.current.x * .3, -.08 + pointer.current.y * .18, Math.sin(now * .0009) * 9);
      frame = window.requestAnimationFrame(tick);
    };
    const sync = () => {
      const shouldRun = inView && document.visibilityState === "visible";
      if (shouldRun && !running) { running = true; frame = window.requestAnimationFrame(tick); }
      if (!shouldRun && running) { running = false; window.cancelAnimationFrame(frame); }
      if (!shouldRun) drawScene(ctx, width, height, -.24, -.08, 0);
    };
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; sync(); }, { threshold: .05 });
    const ro = new ResizeObserver(resize);
    ro.observe(container);
    observer.observe(container);
    resize();
    sync();
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      running = false;
      window.cancelAnimationFrame(frame);
      ro.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
    };
  }, []);

  function followPointer(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointer.current = {
      x: (event.clientX - rect.left) / rect.width - .5,
      y: (event.clientY - rect.top) / rect.height - .5,
    };
  }

  return <div ref={scene} className="hero-code-scene" role="img" aria-label="Floating three-dimensional white and blue code logo" onPointerMove={followPointer} onPointerLeave={() => { pointer.current = { x: 0, y: 0 }; }}>
    <canvas ref={canvas} className={`hero-code-canvas${ready ? " is-ready" : ""}`} aria-hidden="true" />
    <Image src="/hero-logo-reference.svg" alt="" width={560} height={600} priority className="profile-photo hero-code-fallback" aria-hidden="true" />
  </div>;
}
