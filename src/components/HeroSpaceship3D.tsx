"use client";

import { useEffect, useRef, useState } from "react";
// @ts-expect-error Bundled Three.js has no declaration file.
import * as THREE from "@/vendor/three.module.js";
// @ts-expect-error Bundled GLTFLoader has no declaration file.
import { GLTFLoader } from "@/vendor/loaders/GLTFLoader.js";
// @ts-expect-error Bundled meshoptimizer decoder has no declaration file.
import { MeshoptDecoder } from "@/vendor/meshopt_decoder.mjs";

const MODEL = "/assets/cyberjet-web-meshopt.glb";

export function HeroSpaceship3D() {
  const mount = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    const host = mount.current;
    if (!host) return;
    let alive = true;
    let renderer: any;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch {
      setStatus("error");
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.55;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 1.05, 10.5);
    camera.lookAt(0, 0, 0);
    scene.add(new THREE.HemisphereLight(0xd9e8ff, 0x151c24, 2.8));
    const key = new THREE.DirectionalLight(0xe0f3ff, 3.8);
    key.position.set(-3, 5, 6);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x9aff3c, 2.6);
    rim.position.set(4, 2, -4);
    scene.add(rim);
    const ship = new THREE.Group();
    scene.add(ship);

    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    loader.load(MODEL, (gltf: any) => {
      if (!alive) return;
      const model = gltf.scene;
      const bounds = new THREE.Box3().setFromObject(model);
      const size = bounds.getSize(new THREE.Vector3());
      const center = bounds.getCenter(new THREE.Vector3());
      const scale = 6.5 / Math.max(size.x, size.y, size.z);
      model.scale.setScalar(scale);
      model.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
      ship.add(model);
      setStatus("ready");
    }, undefined, () => { if (alive) setStatus("error"); });

    const resize = () => {
      const width = host.clientWidth;
      const height = host.clientHeight;
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();

    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let targetX = 0.72;
    let targetY = -0.32;
    const down = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      dragging = true;
      lastX = event.clientX;
      lastY = event.clientY;
      host.setPointerCapture(event.pointerId);
      host.classList.add("is-dragging");
    };
    const move = (event: PointerEvent) => {
      if (!dragging) return;
      targetY += (event.clientX - lastX) * 0.008;
      targetX = THREE.MathUtils.clamp(targetX + (event.clientY - lastY) * 0.006, -1.2, 1.2);
      lastX = event.clientX;
      lastY = event.clientY;
    };
    const up = (event: PointerEvent) => {
      dragging = false;
      host.classList.remove("is-dragging");
      if (host.hasPointerCapture(event.pointerId)) host.releasePointerCapture(event.pointerId);
    };
    host.addEventListener("pointerdown", down);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerup", up);
    host.addEventListener("pointercancel", up);

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clock = new THREE.Clock();
    let frame = 0;
    const render = () => {
      if (!alive) return;
      const t = clock.getElapsedTime();
      ship.rotation.y = THREE.MathUtils.lerp(ship.rotation.y, targetY + (reduced ? 0 : Math.sin(t * 0.28) * 0.14), 0.055);
      ship.rotation.x = THREE.MathUtils.lerp(ship.rotation.x, targetX, 0.055);
      ship.position.y = reduced ? 0 : Math.sin(t * 0.7) * 0.12;
      renderer.render(scene, camera);
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);

    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      host.removeEventListener("pointerdown", down);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerup", up);
      host.removeEventListener("pointercancel", up);
      scene.traverse((object: any) => {
        if (!object.isMesh) return;
        object.geometry?.dispose();
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        for (const material of materials) {
          for (const value of Object.values(material)) if ((value as any)?.isTexture) (value as any).dispose();
          material.dispose();
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div className="hero-spaceship-scene hero-native-ship" ref={mount} role="img" aria-label="Interactive 3D Cyberjet spacecraft. Drag to rotate it.">
    {status === "loading" && <span className="hero-ship-status">LOADING CYBERJET 3D</span>}
    {status === "error" && <span className="hero-ship-status">3D model unavailable</span>}
  </div>;
}

