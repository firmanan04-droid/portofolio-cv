import { useEffect, useRef } from 'react';
import anime from 'animejs';

export default function ParallaxBackdrop() {
  const containerRef = useRef(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !containerRef.current) return undefined;

    const container = containerRef.current;
    const layers = container.querySelectorAll('[data-parallax-depth]');
    const fiberPaths = container.querySelectorAll('.fiber-pulse-path');
    const blobs = container.querySelectorAll('.abstract-blob');

    const pulseAnim = anime({
      targets: fiberPaths,
      strokeDashoffset: [anime.setDashoffset, 0],
      opacity: [0.16, 0.55, 0.16],
      easing: 'easeInOutSine',
      duration: 5600,
      delay: anime.stagger(650),
      loop: true,
      direction: 'alternate',
    });

    const blobAnim = anime({
      targets: blobs,
      scale: [1, 1.06, 0.98, 1],
      rotate: [-2.5, 2.5, -2.5],
      duration: 10000,
      delay: anime.stagger(1000),
      easing: 'easeInOutSine',
      loop: true,
    });

    let mouseX = 0;
    let mouseY = 0;
    let scrollY = window.scrollY;
    let rafId = null;

    const updateParallax = () => {
      layers.forEach((layer) => {
        const depth = parseFloat(layer.getAttribute('data-parallax-depth') || '0.04');
        const scrollFactor = parseFloat(layer.getAttribute('data-scroll-depth') || '0.08');
        const tx = mouseX * depth * 90;
        const ty = mouseY * depth * 70 - scrollY * scrollFactor;
        layer.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
      });
      rafId = null;
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    const handleMouseMove = (e) => {
      mouseX = e.clientX / window.innerWidth - 0.5;
      mouseY = e.clientY / window.innerHeight - 0.5;
      scheduleUpdate();
    };

    const handleScroll = () => {
      scrollY = window.scrollY;
      scheduleUpdate();
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      pulseAnim.pause();
      blobAnim.pause();
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div ref={containerRef} className="parallax-backdrop" aria-hidden="true">
        {/* Layer 1: Grid Halus */}
        <div
          className="optic-grid"
          data-parallax-depth="0.16"
          data-scroll-depth="0.04"
        />

        {/* Layer 2: Cahaya Tonal Kontras (Maroon & Crimson) */}
        <div
          className="parallax-orb orb-light"
          data-parallax-depth="0.34"
          data-scroll-depth="0.09"
        />
        <div
          className="parallax-orb orb-ice"
          data-parallax-depth="-0.28"
          data-scroll-depth="0.07"
        />
        <div
          className="parallax-orb orb-slate"
          data-parallax-depth="0.24"
          data-scroll-depth="0.06"
        />

        {/* Layer 3: Bentuk Organik Abstrak Tonal */}
        <svg
          className="abstract-blob-svg"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          fill="none"
          data-parallax-depth="0.2"
          data-scroll-depth="0.06"
        >
          <path
            className="abstract-blob"
            d="M980 80 C1160 20, 1360 110, 1380 280 C1400 450, 1210 540, 1050 470 C890 400, 800 140, 980 80 Z"
            fill="url(#blobTonalLight)"
            fillOpacity="0.18"
          />
          <path
            className="abstract-blob"
            d="M110 420 C270 340, 460 440, 480 610 C500 780, 290 870, 140 790 C-10 710, -50 500, 110 420 Z"
            fill="url(#blobTonalIce)"
            fillOpacity="0.18"
          />
          <defs>
            <linearGradient id="blobTonalLight" x1="880" y1="40" x2="1380" y2="500" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFE4E6" />
              <stop offset="100%" stopColor="#881337" />
            </linearGradient>
            <linearGradient id="blobTonalIce" x1="0" y1="360" x2="490" y2="850" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E11D48" />
              <stop offset="100%" stopColor="#4C0519" />
            </linearGradient>
          </defs>
        </svg>

        {/* Layer 4: Jalur Kurva Abstrak */}
        <svg
          className="fiber-svg"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          fill="none"
          data-parallax-depth="-0.15"
          data-scroll-depth="0.05"
        >
          <path
            className="fiber-pulse-path"
            d="M-60 190 C 260 110, 420 360, 740 270 C 1030 190, 1180 60, 1500 170"
            stroke="url(#fiberIce)"
            strokeWidth="1.6"
          />
          <path
            className="fiber-pulse-path"
            d="M-40 530 C 310 640, 560 390, 860 500 C 1140 600, 1290 410, 1510 475"
            stroke="url(#fiberSilver)"
            strokeWidth="1.4"
          />
          <defs>
            <linearGradient id="fiberIce" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FB7185" stopOpacity="0" />
              <stop offset="50%" stopColor="#FB7185" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#FFE4E6" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="fiberSilver" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FECDD3" stopOpacity="0" />
              <stop offset="50%" stopColor="#FDA4AF" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#9F1239" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>

        {/* Layer 5: Floating Glass Shards */}
        <div
          className="parallax-shard"
          style={{ width: 92, height: 92, top: '16%', left: '6%', transform: 'rotate(20deg)' }}
          data-parallax-depth="0.48"
          data-scroll-depth="0.16"
        />
        <div
          className="parallax-shard"
          style={{ width: 68, height: 68, top: '62%', right: '6%', transform: 'rotate(-16deg)' }}
          data-parallax-depth="-0.42"
          data-scroll-depth="0.2"
        />
      </div>
      <div className="cursor-ambient-glow" aria-hidden="true" />
    </>
  );
}
