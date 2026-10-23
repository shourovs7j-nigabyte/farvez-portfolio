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
    scene.add(new THREE.HemisphereLight(0xbaff78, 0x101d08, 1.6));
    const key = new THREE.DirectionalLight(0xd8ffab, 2.2);
    key.position.set(-3, 5, 6);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x75ff18, 3.2);
    rim.position.set(4, 2, -4);
    scene.add(rim);
    const ship = new THREE.Group();
    scene.add(ship);

    // Organic shader flames stay attached to the engines as the model rotates.
    const flameUniforms: Array<{ uTime: { value: number }; uSeed: { value: number } }> = [];
    for (const [y, z, seed] of [[-0.17, -0.55, 0.3], [0.08, 0, 1.5], [-0.17, 0.55, 2.8]]) {
      const uniforms = { uTime: { value: 0 }, uSeed: { value: seed } };
      const material = new THREE.ShaderMaterial({
        uniforms,
        transparent: true,
        depthWrite: false,
        depthTest: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        vertexShader: "varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
        fragmentShader: `varying vec2 vUv; uniform float uTime; uniform float uSeed;
          void main(){float travel=1.-vUv.x;float n=sin(vUv.x*32.-uTime*19.+uSeed)*.11+sin(vUv.x*67.+uTime*27.+uSeed*3.)*.055;
          float width=mix(.38,.015,travel)*(1.+n);float across=abs(vUv.y-.5);
          float body=1.-smoothstep(width*.65,width,across);float fade=smoothstep(0.,.12,vUv.x)*smoothstep(0.,.25,travel);
          float flicker=.83+.17*sin(uTime*34.+vUv.x*23.+uSeed);
          vec3 orange=vec3(1.,.21,.018);vec3 gold=vec3(1.,.66,.09);vec3 core=vec3(1.,.96,.7);
          vec3 color=mix(orange,gold,smoothstep(.08,.8,vUv.x));color=mix(color,core,1.-smoothstep(.04,.13,across));
          gl_FragColor=vec4(color,body*fade*flicker*.93);}`,
      });
      const flame = new THREE.Mesh(new THREE.PlaneGeometry(1.35, 0.72), material);
      flame.position.set(-3.35, y, z);
      flame.renderOrder = 10;
      ship.add(flame);
      flameUniforms.push(uniforms);
    }
    const exhaustGlow = new THREE.PointLight(0xff9a31, 3.5, 4.5);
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
          material.color.set(0xffffff);
          material.emissive.set(0x1a9f08);
          material.emissiveIntensity = 0.08;
          material.metalness = Math.max(material.metalness, 0.65);
          material.onBeforeCompile = (shader: any) => {
            shader.fragmentShader = shader.fragmentShader.replace(
              "#include <map_fragment>",
              "#include <map_fragment>\nfloat hullLight = dot(diffuseColor.rgb, vec3(0.25, 0.62, 0.13));\ndiffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.18, 0.92, 0.07) * hullLight * 1.25, 0.88);"
            );
          };
          material.needsUpdate = true;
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
      for (const uniforms of flameUniforms) uniforms.uTime.value = t;
      ship.rotation.y = THREE.MathUtils.lerp(ship.rotation.y, targetY + (reduced ? 0 : Math.sin(t * 0.28) * 0.14), 0.09);
      ship.rotation.x = THREE.MathUtils.lerp(ship.rotation.x, targetX, 0.09);
      ship.position.y = reduced ? 0 : Math.sin(t * 0.7) * 0.12;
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




