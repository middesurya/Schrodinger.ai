import { useCallback } from "react";
import Particles from "@tsparticles/react";
import { loadSlim } from "tsparticles-slim";

export default function ParticleBackground() {
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <Particles
      id="hero-particles"
      init={particlesInit}
      className="absolute inset-0 z-0"
      options={{
        fullScreen: false,
        fpsLimit: 60,
        particles: {
          number: { value: 50, density: { enable: true, area: 900 } },
          color: { value: ["#00f0ff", "#7b2ff7"] },
          opacity: { value: { min: 0.1, max: 0.4 } },
          size: { value: { min: 1, max: 3 } },
          move: {
            enable: true,
            speed: 0.8,
            direction: "none",
            outModes: "out",
          },
          links: {
            enable: true,
            color: "#00f0ff",
            opacity: 0.1,
            distance: 150,
            width: 1,
          },
        },
        detectRetina: true,
      }}
    />
  );
}
