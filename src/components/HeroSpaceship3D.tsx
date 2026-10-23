"use client";

const modelUrl = "https://sketchfab.com/3d-models/cyberjet-spaceship-futuristic-space-fighter-ad618abb62e64615a6cdacd3d65da664";
const embedUrl = "https://sketchfab.com/models/ad618abb62e64615a6cdacd3d65da664/embed?autostart=1&autospin=0.15&camera=0&transparent=1&ui_infos=0&ui_help=0&ui_settings=0&ui_inspector=0&ui_annotations=0&ui_vr=0&ui_fullscreen=0&dnt=1";

export function HeroSpaceship3D() {
  return (
    <div className="hero-spaceship-scene hero-sketchfab-scene">
      <iframe
        title="Interactive Cyberjet futuristic space fighter 3D model"
        src={embedUrl}
        allow="autoplay; fullscreen; xr-spatial-tracking"
        allowFullScreen
        loading="eager"
        referrerPolicy="strict-origin-when-cross-origin"
      />
      <a className="hero-model-credit" href={modelUrl} target="_blank" rel="noopener noreferrer">
        Cyberjet 3D model by Pigcraft · CC BY
      </a>
    </div>
  );
}
