import { useEffect, useMemo, useState } from 'react';
import Particles, { ParticlesProvider } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';

const initParticles = async (engine) => {
  await loadSlim(engine);
};

function getReducedMotionPreference() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function ParticleBackground({ theme }) {
  const [reducedMotion, setReducedMotion] = useState(getReducedMotionPreference);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  const options = useMemo(
    () => ({
      fullScreen: { enable: false },
      fpsLimit: 60,
      detectRetina: true,
      interactivity: {
        detectsOn: 'window',
        events: {
          onHover: {
            enable: !reducedMotion,
            mode: 'connect',
          },
          onClick: {
            enable: !reducedMotion,
            mode: 'repulse',
          },
          resize: {
            enable: true,
          },
        },
        modes: {
          connect: {
            distance: 140,
            radius: 170,
            links: {
              opacity: theme === 'dark' ? 0.65 : 0.55,
            },
          },
          repulse: {
            distance: 180,
            duration: 0.6,
            factor: 110,
            speed: 1.4,
          },
        },
      },
      particles: {
        color: {
          value:
            theme === 'dark'
              ? ['#38bdf8', '#818cf8', '#a78bfa']
              : ['#2563eb', '#4f46e5', '#0891b2'],
        },
        links: {
          color: theme === 'dark' ? '#38bdf8' : '#4f46e5',
          distance: 155,
          enable: true,
          opacity: theme === 'dark' ? 0.42 : 0.36,
          width: 1.15,
        },
        move: {
          direction: 'none',
          enable: !reducedMotion,
          outModes: { default: 'bounce' },
          random: false,
          speed: 1.1,
          straight: false,
        },
        number: {
          density: { enable: true, area: 800 },
          limit: { value: 100 },
          value: 70,
        },
        opacity: {
          value: theme === 'dark' ? 0.78 : 0.72,
        },
        shape: {
          type: 'circle',
        },
        size: {
          value: { min: 2, max: 3.8 },
        },
      },
    }),
    [theme, reducedMotion]
  );

  if (reducedMotion) return null;

  return (
    <ParticlesProvider init={initParticles}>
      <Particles
        id="hero-particles"
        options={options}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
    </ParticlesProvider>
  );
}
