// components/ParticlesBackground.tsx
"use client";

import { useCallback, useEffect } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { Engine, Container } from "@tsparticles/engine";
import { heroParticlesOptions } from "./HeroParticlesOption";

export default function ParticlesBackground() {
  useEffect(() => {
    initParticlesEngine(async (engine) => {
      // Ici tu choisis le preset (slim = plus léger que full)
      await loadSlim(engine);
    });
  }, []);

  const particlesLoaded = useCallback((container?: Container) => {
    // appelé quand l'instance est prête — utile pour debug / contrôles
    console.log("particles loaded", container);
  }, []);
  return (
    <Particles
      {...{
        id: "tsparticles",
        init: initParticlesEngine,
        loaded: particlesLoaded,
        options: heroParticlesOptions,
      }}
    />
  );
}
