"use client";

import { useEffect, useRef } from "react";

const modelId = "ad618abb62e64615a6cdacd3d65da664";
const modelUrl = `https://sketchfab.com/3d-models/cyberjet-spaceship-futuristic-space-fighter-${modelId}`;
const viewerScript = "https://static.sketchfab.com/api/sketchfab-viewer-1.12.1.js";

type ViewerApi = {
  start: () => void;
  addEventListener: (event: string, callback: () => void) => void;
  setFov: (degrees: number) => void;
};
type SketchfabConstructor = new (iframe: HTMLIFrameElement) => {
  init: (id: string, options: Record<string, unknown>) => void;
};

declare global {
  interface Window { Sketchfab?: SketchfabConstructor }
}

export function HeroSpaceship3D() {
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    let active = true;
    const initialize = () => {
      if (!active || !frame.current || !window.Sketchfab) return;
      const viewer = new window.Sketchfab(frame.current);
      viewer.init(modelId, {
        autostart: 1,
        autospin: 0.15,
        camera: 0,
        transparent: 1,
        ui_hint: 0,
        ui_infos: 0,
        ui_help: 0,
        ui_settings: 0,
        ui_inspector: 0,
        ui_annotations: 0,
        ui_vr: 0,
        ui_fullscreen: 0,
        dnt: 1,
        success: (api: ViewerApi) => {
          if (!active) return;
          api.start();
          api.addEventListener("viewerready", () => {
            if (active) api.setFov(60);
          });
        },
        error: () => { /* The model link below remains available if the viewer fails. */ },
      });
    };

    if (window.Sketchfab) initialize();
    else {
      let script = document.querySelector<HTMLScriptElement>(`script[src="${viewerScript}"]`);
      if (!script) {
        script = document.createElement("script");
        script.src = viewerScript;
        script.async = true;
        document.head.appendChild(script);
      }
      script.addEventListener("load", initialize, { once: true });
    }
    return () => { active = false; };
  }, []);

  return (
    <div className="hero-spaceship-scene hero-sketchfab-scene">
      <iframe ref={frame} title="Interactive Cyberjet futuristic space fighter 3D model" allow="autoplay; fullscreen; xr-spatial-tracking" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
      <a className="hero-model-credit" href={modelUrl} target="_blank" rel="noopener noreferrer">Cyberjet 3D model by Pigcraft · CC BY</a>
    </div>
  );
}

