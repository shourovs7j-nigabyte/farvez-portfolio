"use client";

import { useEffect, useRef } from "react";
// Three.js is bundled locally so the animation does not depend on a CDN.
// @ts-expect-error The vendored browser module does not ship TypeScript declarations.
import * as THREE from "@/vendor/three.module.js";

const lime = 0xb5ff49;

function plate(points: number[][], depth: number, material: any) {
  const shape = new THREE.Shape();
  points.forEach(([x, y], index) => index ? shape.lineTo(x, y) : shape.moveTo(x, y));
  shape.closePath();
  const geometry = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: 0.075, bevelThickness: 0.065, curveSegments: 6 });
  geometry.computeVertexNormals();
  return new THREE.Mesh(geometry, material);
}

function line(points: any[], material: any, radius = 0.018) {
  return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 40, radius, 7, false), material);
}

function buildShip() {
  const ship = new THREE.Group();
  const hull = new THREE.MeshPhysicalMaterial({ color: 0x101a19, metalness: 0.86, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.16 });
  const wing = new THREE.MeshPhysicalMaterial({ color: 0x202b28, metalness: 0.9, roughness: 0.22, clearcoat: 0.8 });
  const inset = new THREE.MeshStandardMaterial({ color: 0x07100e, metalness: 0.8, roughness: 0.28 });
  const light = new THREE.MeshBasicMaterial({ color: lime, toneMapped: false });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x184f46, metalness: 0.45, roughness: 0.08, transmission: 0.24, clearcoat: 1, transparent: true, opacity: 0.93 });

  // The hull, wings, cockpit, and engines are separate solid meshes, so the ship
  // remains three-dimensional as it turns rather than rotating a flat image.
  ship.add(plate([[0, 2.25], [-0.39, 1.45], [-0.57, -0.85], [-0.4, -1.6], [0, -1.84], [0.4, -1.6], [0.57, -0.85], [0.39, 1.45]], 0.55, hull));
  for (const side of [-1, 1]) {
    const flip = (x: number) => side * x;
    const mainWing = plate([[flip(0.39), 0.85], [flip(2.15), -0.55], [flip(2.57), -1.48], [flip(1.68), -1.28], [flip(0.52), -0.35]], 0.23, wing);
    mainWing.position.z = 0.09;
    ship.add(mainWing);
    const innerWing = plate([[flip(0.48), 0.29], [flip(1.84), -0.82], [flip(2.18), -1.25], [flip(1.54), -1.06], [flip(0.53), -0.21]], 0.028, inset);
    innerWing.position.z = 0.38;
    ship.add(innerWing);
    ship.add(line([
      new THREE.Vector3(flip(0.53), 0.5, 0.43),
      new THREE.Vector3(flip(1.72), -0.62, 0.43),
      new THREE.Vector3(flip(2.28), -1.36, 0.39),
    ], light, 0.018));
    const fin = plate([[flip(0.46), -0.98], [flip(1.12), -1.73], [flip(0.78), -1.6], [flip(0.39), -1.4]], 0.39, hull);
    fin.position.z = 0.32;
    ship.add(fin);

    const engine = new THREE.Group();
    engine.position.set(flip(0.47), -1.75, 0.31);
    const casing = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.72, 24), hull);
    casing.rotation.x = Math.PI / 2;
    engine.add(casing);
    const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.015, 32), new THREE.MeshBasicMaterial({ color: lime, toneMapped: false }));
    nozzle.rotation.x = Math.PI / 2;
    nozzle.position.y = -0.1;
    nozzle.position.z = -0.37;
    engine.add(nozzle);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.032, 8, 32), light);
    ring.position.z = -0.39;
    engine.add(ring);
    const plume = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.8, 32, 1, true), new THREE.MeshBasicMaterial({ color: 0x91ff35, transparent: true, opacity: 0.37, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    plume.rotation.x = -Math.PI / 2;
    plume.position.z = -0.75;
    engine.add(plume);
    ship.add(engine);
  }
  const canopy = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), glass);
  canopy.scale.set(0.37, 0.88, 0.18);
  canopy.position.set(0, 0.64, 0.58);
  ship.add(canopy);
  const canopyRim = line([
    new THREE.Vector3(0, 1.56, 0.57), new THREE.Vector3(-0.33, 1.09, 0.62),
    new THREE.Vector3(-0.34, 0.15, 0.62), new THREE.Vector3(0, -0.24, 0.58),
    new THREE.Vector3(0.34, 0.15, 0.62), new THREE.Vector3(0.33, 1.09, 0.62),
    new THREE.Vector3(0, 1.56, 0.57),
  ], light, 0.012);
  ship.add(canopyRim);
  const centerRidge = plate([[0, 2.18], [-0.11, 1.78], [-0.13, 1.45], [0.13, 1.45], [0.11, 1.78]], 0.03, wing);
  centerRidge.position.z = 0.59;
  ship.add(centerRidge);
  ship.scale.setScalar(0.92);
  ship.rotation.set(-0.1, -0.3, -0.33);
  return ship;
}

export function HeroSpaceship3D() {
  const mount = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = mount.current;
    if (!host) return;
    let renderer: any;
    try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" }); }
    catch { host.classList.add("hero-spaceship-fallback"); return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.6;
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(37, 1, 0.1, 100);
    camera.position.set(0, 0, 10.8);
    scene.add(new THREE.HemisphereLight(0xb6ffc3, 0x152319, 2.3));
    const key = new THREE.DirectionalLight(0xffffff, 4.5);
    key.position.set(-3, 5, 7);
    scene.add(key);
    const rim = new THREE.PointLight(0x83ff33, 70, 12);
    rim.position.set(3, -1, 2);
    scene.add(rim);
    const ship = buildShip();
    scene.add(ship);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ color: 0x71ff31, transparent: true, opacity: 0.1, blending: THREE.AdditiveBlending, depthWrite: false }));
    glow.scale.set(5.8, 5.8, 1);
    glow.position.z = -1.5;
    scene.add(glow);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let visible = true;
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    const size = () => { const width = host.clientWidth, height = host.clientHeight; if (!width || !height) return; camera.aspect = width / height; camera.updateProjectionMatrix(); renderer.setSize(width, height, false); renderer.render(scene, camera); };
    const resize = new ResizeObserver(size);
    resize.observe(host);
    const onPointer = (event: PointerEvent) => { const box = host.getBoundingClientRect(); pointerX = (event.clientX - box.left) / box.width - 0.5; pointerY = (event.clientY - box.top) / box.height - 0.5; };
    host.addEventListener("pointermove", onPointer);
    const clock = new THREE.Clock();
    const render = () => {
      if (!visible) return;
      const t = clock.getElapsedTime();
      if (!reduced) {
        ship.rotation.y = -0.3 + Math.sin(t * 0.38) * 0.5 + pointerX * 0.2;
        ship.rotation.x = -0.1 + Math.sin(t * 0.25) * 0.09 - pointerY * 0.15;
        ship.rotation.z = -0.33 + Math.sin(t * 0.32) * 0.09;
        ship.position.y = Math.sin(t * 0.9) * 0.11;
      }
      renderer.render(scene, camera);
      frame = requestAnimationFrame(render);
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) { clock.start(); cancelAnimationFrame(frame); frame = requestAnimationFrame(render); } else cancelAnimationFrame(frame); });
    observer.observe(host);
    size();
    frame = requestAnimationFrame(render);
    return () => { observer.disconnect(); resize.disconnect(); host.removeEventListener("pointermove", onPointer); cancelAnimationFrame(frame); scene.traverse((object: any) => { if (object instanceof THREE.Mesh) { object.geometry.dispose(); const materials = Array.isArray(object.material) ? object.material : [object.material]; materials.forEach((material: any) => material.dispose()); } else if (object instanceof THREE.Sprite) object.material.dispose(); }); glow.material.dispose(); renderer.dispose(); renderer.domElement.remove(); };
  }, []);
  return <div className="hero-spaceship-scene" ref={mount} role="img" aria-label="Real-time three-dimensional neon green spacecraft floating in space"><span className="hero-spaceship-fallback-icon" aria-hidden="true">✦</span></div>;
}
