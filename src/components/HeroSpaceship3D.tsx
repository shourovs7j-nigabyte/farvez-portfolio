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
  const [error, setError] = useState(false);

  useEffect(() => {
    const host = mount.current;
    if (!host) return;
    let alive = true;
    let renderer: any;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: "high-performance" });
    } catch {
      setError(true);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 1.05, 10.5);
    camera.lookAt(0, 0, 0);
    scene.add(new THREE.HemisphereLight(0xd5dfd0, 0x263322, 1.35));
    const key = new THREE.DirectionalLight(0xf1f3e9, 1.95);
    key.position.set(-3, 5, 6);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x789b77, 1.05);
    rim.position.set(4, 2, -4);
    scene.add(rim);
    const ship = new THREE.Group();
    scene.add(ship);

    // Layered tapered volumes let the exhaust read from every drag angle.
    const flameUniforms: Array<{ uTime: { value: number }; uSeed: { value: number } }> = [];
    for (const [y, z, seed] of [[-0.17, -0.55, 0.3], [0.08, 0, 1.5], [-0.17, 0.55, 2.8]]) {
      for (const [layer, radius, length] of [[0, 0.22, 1.7], [1, 0.13, 1.4], [2, 0.065, 1.18]]) {
        const uniforms = { uTime: { value: 0 }, uSeed: { value: seed + layer * 0.7 } };
        const material = new THREE.ShaderMaterial({
          uniforms,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          side: THREE.DoubleSide,
          vertexShader: `uniform float uTime; uniform float uSeed; varying float vAlong;
            void main(){vAlong=uv.y;vec3 p=position;float wave=sin(uv.y*19.-uTime*17.+uSeed)*.09+sin(uv.y*39.+uTime*24.+uSeed)*.04;
            p.xz*=1.+wave*uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
          fragmentShader: `uniform float uTime; uniform float uSeed; varying float vAlong;
            void main(){float pulse=.82+.18*sin(uTime*25.+vAlong*18.+uSeed);float fade=smoothstep(0.,.16,vAlong)*(1.-smoothstep(.72,1.,vAlong));
            vec3 base=vec3(.42,.62,.28);vec3 amber=vec3(1.,.48,.025);vec3 hot=vec3(1.,.94,.54);
            vec3 color=${layer === 0 ? 'mix(base,amber,vAlong*.7)' : layer === 1 ? 'mix(amber,hot,vAlong*.7)' : 'hot'};
            gl_FragColor=vec4(color,fade*pulse*${layer === 0 ? '.26' : layer === 1 ? '.39' : '.56'});}`,
        });
        const flame = new THREE.Mesh(new THREE.ConeGeometry(radius, length, 16, 12, true), material);
        flame.rotation.z = Math.PI / 2;
        flame.position.set(-3.38 + layer * 0.09, y, z);
        flame.renderOrder = 10 + layer;
        ship.add(flame);
        flameUniforms.push(uniforms);
      }
    }    const exhaustGlow = new THREE.PointLight(0xd89554, 1.7, 4.5);
    exhaustGlow.position.set(-2.9, 0, 0);
    ship.add(exhaustGlow);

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
      model.traverse((part: any) => {
        if (!part.isMesh) return;
        const materials = Array.isArray(part.material) ? part.material : [part.material];
        for (const material of materials) {
          if (!material?.isMeshStandardMaterial) continue;
          material.color.set(material.map ? 0xffffff : 0x344238);
          material.emissive.set(0x102515);
          material.emissiveIntensity = 0.16;
          material.metalness = Math.max(material.metalness, 0.8);
          material.roughness = Math.max(material.roughness, 0.3);
          if (material.map) material.onBeforeCompile = (shader: any) => {
            shader.fragmentShader = shader.fragmentShader.replace(
              "#include <map_fragment>",
              "#include <map_fragment>\nfloat hullLight = dot(diffuseColor.rgb, vec3(0.21, 0.65, 0.14));\nfloat neonLine = smoothstep(0.36, 0.77, hullLight);\nvec3 graphite = vec3(0.075, 0.11, 0.095) + vec3(0.22, 0.27, 0.20) * hullLight;\ndiffuseColor.rgb = mix(graphite, vec3(0.42, 0.58, 0.34) * (0.65 + hullLight * 0.4), neonLine * 0.48);"
            );
          };          material.needsUpdate = true;
        }
      });
      ship.add(model);
    }, undefined, () => { if (alive) setError(true); });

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
    let lastRender = 0;
    let inView = true;
    const visibility = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; }, { threshold: 0.01 });
    visibility.observe(host);
    const render = (now: number) => {
      if (!alive) return;
      frame = requestAnimationFrame(render);
      if (!inView || document.hidden || now - lastRender < 33) return;
      lastRender = now;
      const t = clock.getElapsedTime();
      for (const uniforms of flameUniforms) uniforms.uTime.value = reduced ? 0 : t;
      if (reduced) {
        ship.rotation.set(targetX, targetY, 0);
        ship.position.y = 0;
      } else {
        ship.rotation.y = THREE.MathUtils.lerp(ship.rotation.y, targetY + Math.sin(t * 0.28) * 0.08, 0.09);
        ship.rotation.x = THREE.MathUtils.lerp(ship.rotation.x, targetX, 0.09);
        ship.position.y = Math.sin(t * 0.7) * 0.07;
      }
      renderer.render(scene, camera);
    };
    frame = requestAnimationFrame(render);

    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      visibility.disconnect();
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

  return <div className="hero-spaceship-scene hero-native-ship" ref={mount} role="img" aria-label="Interactive 3D neon Cyberjet spacecraft with animated engine flames. Drag to rotate it.">
    {error && <span className="hero-ship-status">3D model unavailable</span>}
  </div>;
}




