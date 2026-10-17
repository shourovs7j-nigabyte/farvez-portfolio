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

function flameMaterial(core: boolean) {
  return new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 } },
    vertexShader: `
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 p = position;
        float tail = 1.0 - uv.y;
        float ripple = sin(uv.x * 39.0 + uTime * 10.0 + tail * 13.0)
          * sin(uv.x * 23.0 - uTime * 7.0 + tail * 24.0);
        p.xz *= 1.0 + ripple * tail * 0.17;
        p.x += sin(uTime * 8.0 + tail * 13.0) * tail * tail * 0.045;
        p.z += cos(uTime * 7.0 + tail * 16.0) * tail * tail * 0.045;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        float tail = 1.0 - vUv.y;
        float turbulence = sin(vUv.x * 71.0 + tail * 33.0 + uTime * 15.0)
          * sin(vUv.x * 43.0 - tail * 27.0 - uTime * 11.0);
        float breakup = smoothstep(0.72, 0.24, tail + turbulence * tail * 0.13);
        float flicker = 0.82 + 0.18 * sin(uTime * 23.0 + vUv.x * 31.0);
        ${core ? `
          vec3 color = mix(vec3(0.66, 0.96, 1.0), vec3(0.28, 0.7, 1.0), smoothstep(0.1, 0.75, tail));
          float alpha = 0.85 * breakup * flicker;
        ` : `
          vec3 color = mix(vec3(1.0, 0.88, 0.34), vec3(1.0, 0.13, 0.015), smoothstep(0.1, 0.72, tail));
          float alpha = 0.64 * breakup * flicker;
        `}
        alpha *= smoothstep(0.0, 0.08, tail) * (1.0 - smoothstep(0.78, 1.0, tail));
        gl_FragColor = vec4(color, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
}

function sparkTexture() {
  const size = 32;
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const radius = Math.hypot((x + 0.5 - size / 2) / (size / 2), (y + 0.5 - size / 2) / (size / 2));
    const index = (y * size + x) * 4;
    data[index] = 255; data[index + 1] = 214; data[index + 2] = 110;
    data[index + 3] = Math.round(255 * Math.pow(Math.max(0, 1 - radius), 2.5));
  }
  const texture = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  texture.needsUpdate = true;
  return texture;
}

function buildShip() {
  const ship = new THREE.Group();
  const flames: any[] = [];
  const sparkGroups: { geometry: any; positions: Float32Array; side: number }[] = [];
  const sparkMap = sparkTexture();
  const hull = new THREE.MeshPhysicalMaterial({ color: 0x35413c, metalness: 0.79, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.16 });
  const wing = new THREE.MeshPhysicalMaterial({ color: 0x52605a, metalness: 0.78, roughness: 0.25, clearcoat: 0.8 });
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
    const casing = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.58, 32), hull);
    engine.add(casing);
    const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.015, 32), new THREE.MeshBasicMaterial({ color: 0xc9f9ff, toneMapped: false }));
    nozzle.position.y = -0.31;
    engine.add(nozzle);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.032, 8, 32), light);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -0.32;
    engine.add(ring);
    for (const core of [false, true]) {
      const flame = flameMaterial(core);
      flames.push(flame);
      const plume = new THREE.Mesh(new THREE.CylinderGeometry(core ? 0.095 : 0.205, 0.008, core ? 0.95 : 1.2, 36, 14, true), flame);
      plume.position.y = core ? -0.77 : -0.85;
      plume.position.z = 0.15;
      engine.add(plume);
    }
    const positions = new Float32Array(35 * 3);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const sparks = new THREE.Points(geometry, new THREE.PointsMaterial({ map: sparkMap, color: 0xffad51, size: 0.09, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true }));
    engine.add(sparks);
    sparkGroups.push({ geometry, positions, side });
    ship.add(engine);
    const engineGlow = new THREE.PointLight(0xff8a28, 16, 3);
    engineGlow.position.set(flip(0.47), -2.18, 0.7);
    ship.add(engineGlow);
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
  return { ship, flames, sparkGroups, sparkMap };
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
    scene.add(new THREE.HemisphereLight(0xd5ffe0, 0x253b2b, 3.2));
    const key = new THREE.DirectionalLight(0xffffff, 6);
    key.position.set(-3, 5, 7);
    scene.add(key);
    const rim = new THREE.PointLight(0x83ff33, 70, 12);
    rim.position.set(3, -1, 2);
    scene.add(rim);
    const fill = new THREE.DirectionalLight(0xc8eaff, 3);
    fill.position.set(3, 1, 6);
    scene.add(fill);
    const { ship, flames, sparkGroups, sparkMap } = buildShip();
    scene.add(ship);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let visible = true;
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let activePointer: number | null = null;
    let dragX = 0;
    let dragY = 0;
    let originX = 0;
    let originY = 0;
    const size = () => { const width = host.clientWidth, height = host.clientHeight; if (!width || !height) return; camera.aspect = width / height; camera.updateProjectionMatrix(); renderer.setSize(width, height, false); renderer.render(scene, camera); };
    const resize = new ResizeObserver(size);
    resize.observe(host);
    const onPointer = (event: PointerEvent) => {
      const box = host.getBoundingClientRect();
      pointerX = (event.clientX - box.left) / box.width - 0.5;
      pointerY = (event.clientY - box.top) / box.height - 0.5;
      if (activePointer !== event.pointerId) return;
      const worldHeight = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      targetX = THREE.MathUtils.clamp(originX + (event.clientX - dragX) * worldHeight * camera.aspect / box.width, -1.1, 1.1);
      targetY = THREE.MathUtils.clamp(originY - (event.clientY - dragY) * worldHeight / box.height, -0.85, 0.85);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      activePointer = event.pointerId;
      dragX = event.clientX;
      dragY = event.clientY;
      originX = targetX;
      originY = targetY;
      host.setPointerCapture(event.pointerId);
      host.classList.add("is-dragging");
      event.preventDefault();
    };
    const onPointerUp = (event: PointerEvent) => {
      if (activePointer !== event.pointerId) return;
      activePointer = null;
      host.classList.remove("is-dragging");
      if (host.hasPointerCapture(event.pointerId)) host.releasePointerCapture(event.pointerId);
    };
    host.addEventListener("pointerdown", onPointerDown);
    host.addEventListener("pointermove", onPointer);
    host.addEventListener("pointerup", onPointerUp);
    host.addEventListener("pointercancel", onPointerUp);
    const clock = new THREE.Clock();
    const render = () => {
      if (!visible) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      flames.forEach((material: any) => { material.uniforms.uTime.value = reduced ? 0 : t; });
      sparkGroups.forEach(({ geometry, positions, side }) => {
        for (let i = 0; i < positions.length / 3; i++) {
          const seed = i * 12.9898 + side * 31.4;
          const phase = ((seed * 0.317 + (reduced ? 0 : t) * (1.5 + i % 4 * 0.16)) % 1 + 1) % 1;
          const spread = phase * phase * 0.28;
          positions[i * 3] = Math.sin(seed * 3.1) * spread;
          positions[i * 3 + 1] = -0.36 - phase * 1.35;
          positions[i * 3 + 2] = 0.15 + Math.cos(seed * 2.7) * spread;
        }
        geometry.attributes.position.needsUpdate = true;
      });
      if (!reduced) {
        ship.rotation.y = -0.3 + Math.sin(t * 0.38) * 0.5 + pointerX * 0.2;
        ship.rotation.x = -0.1 + Math.sin(t * 0.25) * 0.09 - pointerY * 0.15;
        ship.rotation.z = -0.33 + Math.sin(t * 0.32) * 0.09 + (targetX - ship.position.x) * 0.09;
      }
      ship.position.x = THREE.MathUtils.damp(ship.position.x, targetX, 13, delta);
      ship.position.y = THREE.MathUtils.damp(ship.position.y, targetY + (reduced ? 0 : Math.sin(t * 0.9) * 0.11), 13, delta);
      renderer.render(scene, camera);
      frame = requestAnimationFrame(render);
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) { clock.start(); cancelAnimationFrame(frame); frame = requestAnimationFrame(render); } else cancelAnimationFrame(frame); });
    observer.observe(host);
    size();
    frame = requestAnimationFrame(render);
    return () => { observer.disconnect(); resize.disconnect(); host.removeEventListener("pointerdown", onPointerDown); host.removeEventListener("pointermove", onPointer); host.removeEventListener("pointerup", onPointerUp); host.removeEventListener("pointercancel", onPointerUp); cancelAnimationFrame(frame); scene.traverse((object: any) => { if (object instanceof THREE.Mesh || object instanceof THREE.Points) { object.geometry.dispose(); const materials = Array.isArray(object.material) ? object.material : [object.material]; materials.forEach((material: any) => material.dispose()); } }); sparkMap.dispose(); renderer.dispose(); renderer.domElement.remove(); };
  }, []);
  return <div className="hero-spaceship-scene" ref={mount} role="img" aria-label="Draggable three-dimensional spacecraft. Press and drag to move it within the hero."><span className="hero-spaceship-fallback-icon" aria-hidden="true">✦</span></div>;
}
