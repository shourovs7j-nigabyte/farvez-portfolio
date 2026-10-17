"use client";

import { useEffect, useRef } from "react";
// @ts-expect-error The locally bundled Three.js module has no declaration file.
import * as THREE from "@/vendor/three.module.js";

const IMAGE_WIDTH = 603;
const IMAGE_HEIGHT = 436;
const SCALE = 95;
const point = (x: number, y: number, z = 0) => new THREE.Vector3((x - IMAGE_WIDTH / 2) / SCALE, (IMAGE_HEIGHT / 2 - y) / SCALE, z);

// Silhouettes traced from the selected concept. Their extruded sides and back
// are real geometry; the original image is projected onto the front surfaces.
const parts = [
  { depth: 0.23, outline: [[23,249],[31,196],[48,143],[73,100],[117,66],[163,45],[234,28],[329,17],[300,39],[253,64],[211,86],[178,115],[147,148],[112,181],[74,214]] },
  { depth: 0.31, outline: [[136,114],[171,84],[209,76],[247,88],[275,108],[266,129],[231,115],[202,117],[170,142]] },
  { depth: 0.29, outline: [[178,377],[236,355],[309,330],[380,298],[447,264],[499,222],[541,171],[547,112],[568,158],[573,214],[562,264],[531,301],[475,332],[404,351],[305,369]] },
  { depth: 0.2, outline: [[330,140],[369,144],[414,163],[462,175],[497,151],[543,112],[561,153],[546,206],[509,218],[470,207],[433,195],[380,186],[349,173]] },
  { depth: 0.44, outline: [[196,246],[202,208],[220,166],[244,128],[279,96],[316,79],[349,73],[384,80],[413,91],[445,78],[469,82],[472,121],[454,155],[428,178],[381,190],[347,208],[303,224],[254,244]] },
];

function projectedPart(outline: number[][], depth: number, texture: any, edgeMaterial: any) {
  const shape = new THREE.Shape();
  outline.forEach(([x, y], index) => {
    const p = point(x, y);
    if (index === 0) shape.moveTo(p.x, p.y);
    else shape.lineTo(p.x, p.y);
  });
  shape.closePath();
  const group = new THREE.Group();
  const body = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, {
    depth, bevelEnabled: true, bevelThickness: 0.045, bevelSize: 0.028,
    bevelSegments: 2, steps: 1, curveSegments: 4,
  }), edgeMaterial);
  body.position.z = -depth;
  group.add(body);
  const frontGeometry = new THREE.ShapeGeometry(shape, 4);
  const vertices = frontGeometry.attributes.position;
  const uv = new Float32Array(vertices.count * 2);
  for (let i = 0; i < vertices.count; i++) {
    uv[i * 2] = (vertices.getX(i) * SCALE + IMAGE_WIDTH / 2) / IMAGE_WIDTH;
    uv[i * 2 + 1] = (vertices.getY(i) * SCALE + IMAGE_HEIGHT / 2) / IMAGE_HEIGHT;
  }
  frontGeometry.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  const front = new THREE.Mesh(frontGeometry, new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide }));
  front.position.z = 0.055;
  group.add(front);
  return group;
}

function addEngine(ship: any, color: number) {
  const metal = new THREE.MeshStandardMaterial({ color: 0x242722, metalness: 0.88, roughness: 0.24 });
  const glow = new THREE.MeshBasicMaterial({ color, toneMapped: false });
  const nozzle = new THREE.Group();
  nozzle.position.copy(point(450, 100, 0.1));
  nozzle.rotation.z = -Math.PI / 2 + 0.18;
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.34, 0.72, 32), metal);
  nozzle.add(barrel);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.047, 10, 36), glow);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = -0.38;
  nozzle.add(rim);
  const core = new THREE.Mesh(new THREE.ConeGeometry(0.22, 1.24, 32, 8, true), new THREE.MeshBasicMaterial({
    color: 0xffe7a5, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending,
    depthWrite: false, side: THREE.DoubleSide, toneMapped: false,
  }));
  core.rotation.z = Math.PI;
  core.position.y = -0.9;
  core.position.z = 0.35;
  nozzle.add(core);
  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.34, 1.9, 32, 8, true), new THREE.MeshBasicMaterial({
    color: 0xff6a16, transparent: true, opacity: 0.52, blending: THREE.AdditiveBlending,
    depthWrite: false, side: THREE.DoubleSide, toneMapped: false,
  }));
  flame.rotation.z = Math.PI;
  flame.position.y = -1.22;
  flame.position.z = 0.35;
  nozzle.add(flame);
  ship.add(nozzle);
  const engineLight = new THREE.PointLight(0xff8b36, 12, 4);
  engineLight.position.copy(point(490, 90, 0.15));
  ship.add(engineLight);
  return { core, flame };
}

export function HeroSpaceship3D() {
  const mount = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = mount.current;
    if (!host) return;
    let renderer: any;
    try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" }); }
    catch { return; }
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    renderer.setClearColor(0, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0, 11.5);
    scene.add(new THREE.HemisphereLight(0xd4ffe4, 0x132217, 2.1));
    const rim = new THREE.DirectionalLight(0xb3ff62, 3.5);
    rim.position.set(2, 3, 5);
    scene.add(rim);
    const edgeMaterial = new THREE.MeshPhysicalMaterial({ color: 0x343c32, metalness: 0.88, roughness: 0.26, clearcoat: 0.65 });
    const ship = new THREE.Group();
    scene.add(ship);
    let flames: { core: any; flame: any } | null = null;
    let texture: any = null;
    let ready = false;
    const loader = new THREE.TextureLoader();
    loader.load("/assets/split-wing-reference-exact.png", (loaded: any) => {
      if (!host.isConnected) { loaded.dispose(); return; }
      texture = loaded;
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.minFilter = THREE.LinearFilter;
      for (const part of parts) ship.add(projectedPart(part.outline, part.depth, texture, edgeMaterial));
      flames = addEngine(ship, 0xffc272);
      host.appendChild(renderer.domElement);
      host.classList.add("is-ready");
      ready = true;
      size();
    });

    const size = () => {
      const width = host.clientWidth, height = host.clientHeight;
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    const resize = new ResizeObserver(size);
    resize.observe(host);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pointerId: number | null = null;
    let startX = 0, startY = 0, originX = 0, originY = 0;
    let targetX = 0, targetY = 0, hoverX = 0, hoverY = 0;
    let frame = 0, visible = true;
    const clock = new THREE.Clock();
    const onDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      pointerId = event.pointerId;
      startX = event.clientX; startY = event.clientY;
      originX = targetX; originY = targetY;
      host.setPointerCapture(event.pointerId);
      host.classList.add("is-dragging");
      event.preventDefault();
    };
    const onMove = (event: PointerEvent) => {
      const box = host.getBoundingClientRect();
      hoverX = (event.clientX - box.left) / box.width - 0.5;
      hoverY = (event.clientY - box.top) / box.height - 0.5;
      if (pointerId === event.pointerId) {
        targetX = THREE.MathUtils.clamp(originX + (event.clientX - startX) * 0.008, -0.85, 0.85);
        targetY = THREE.MathUtils.clamp(originY - (event.clientY - startY) * 0.008, -0.65, 0.65);
      }
    };
    const onUp = (event: PointerEvent) => {
      if (pointerId !== event.pointerId) return;
      pointerId = null;
      host.classList.remove("is-dragging");
      if (host.hasPointerCapture(event.pointerId)) host.releasePointerCapture(event.pointerId);
    };
    const onLeave = () => { if (pointerId === null) { hoverX = 0; hoverY = 0; } };
    host.addEventListener("pointerdown", onDown);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerup", onUp);
    host.addEventListener("pointercancel", onUp);
    host.addEventListener("pointerleave", onLeave);
    const render = () => {
      if (!visible) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      ship.position.x = THREE.MathUtils.damp(ship.position.x, targetX, 12, delta);
      ship.position.y = THREE.MathUtils.damp(ship.position.y, targetY + (reduced ? 0 : Math.sin(t * 0.8) * 0.08), 12, delta);
      ship.rotation.y = THREE.MathUtils.damp(ship.rotation.y, reduced ? 0 : Math.sin(t * 0.36) * 0.16 + hoverX * 0.7, 4, delta);
      ship.rotation.x = THREE.MathUtils.damp(ship.rotation.x, reduced ? 0 : -0.08 + Math.sin(t * 0.28) * 0.05 - hoverY * 0.32, 4, delta);
      if (flames) {
        flames.core.scale.y = reduced ? 1 : 0.83 + Math.sin(t * 17) * 0.14;
        flames.flame.scale.y = reduced ? 1 : 0.88 + Math.sin(t * 12 + 1) * 0.17;
      }
      if (ready) renderer.render(scene, camera);
      frame = requestAnimationFrame(render);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) { clock.start(); frame = requestAnimationFrame(render); }
    });
    observer.observe(host);
    frame = requestAnimationFrame(render);
    return () => {
      observer.disconnect(); resize.disconnect(); cancelAnimationFrame(frame);
      host.removeEventListener("pointerdown", onDown); host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerup", onUp); host.removeEventListener("pointercancel", onUp);
      host.removeEventListener("pointerleave", onLeave);
      scene.traverse((object: any) => {
        if (!object.isMesh) return;
        object.geometry.dispose();
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        materials.forEach((material: any) => material.dispose());
      });
      texture?.dispose(); edgeMaterial.dispose(); renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);
  return <div className="hero-spaceship-scene hero-projected-3d" ref={mount} role="img" aria-label="Interactive three-dimensional split-wing spacecraft. Press and drag to move it."><img src="/assets/split-wing-reference-exact.png" alt="" draggable="false" /></div>;
}
