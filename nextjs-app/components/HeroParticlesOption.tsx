import { ISourceOptions } from "@tsparticles/engine";

export const heroParticlesOptions: ISourceOptions = {
  fullScreen: { enable: true, zIndex: -90 },
  fpsLimit: 70,
  background: { color: { value: "#d4e4eeff" } },

  interactivity: {
    events: {
      onHover: { enable: true, mode: "repulse" },
      onClick: { enable: true, mode: "push" },
      //resize: true,
    },
    modes: {
      repulse: { distance: 80 },
      push: { quantity: 4 },
    },
  },
  particles: {
    number: {
      value: 60,
      density: {
        enable: true,
        width: 800, // Remplacement de "area" par "width"
        height: 1000, // Ajout de "height" pour définir la zone
      },
    },
    color: { value: "#2eb5dfff" },
    links: {
      enable: true,
      distance: 120,
      color: "#17a6d1ff",
      opacity: 0.4,
      width: 2,
    },
    move: { enable: true, speed: 1, outModes: { default: "bounce" } },
    size: { value: { min: 2, max: 6 } },
    opacity: { value: 0.7 },
    shape: { type: "circle" },
  },
  detectRetina: true,
};
