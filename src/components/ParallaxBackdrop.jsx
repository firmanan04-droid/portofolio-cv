import { useEffect, useRef } from 'react';
import anime from 'animejs';

export default function ParallaxBackdrop() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !containerRef.current) return undefined;

    const container = containerRef.current;
    const layers = container.querySelectorAll('[data-parallax-depth]');
    const fiberPaths = container.querySelectorAll('.fiber-pulse-path');
    const blobs = container.querySelectorAll('.abstract-blob');
    const shards = container.querySelectorAll('.parallax-shard');

    const pulseAnim = anime({
      targets: fiberPaths,
      strokeDashoffset: [anime.setDashoffset, 0],
      opacity: [0.18, 0.72, 0.22],
      easing: 'easeInOutSine',
      duration: 4600,
      delay: anime.stagger(550),
      loop: true,
      direction: 'alternate',
    });

    const blobAnim = anime({
      targets: blobs,
      scale: [1, 1.09, 0.96, 1],
      rotate: [-4, 4, -4],
      duration: 8500,
      delay: anime.stagger(900),
      easing: 'easeInOutSine',
      loop: true,
    });

    const shardAnim = anime({
      targets: shards,
      translateY: [-12, 12],
      rotate: ['-=8', '+=8'],
      duration: 4200,
      delay: anime.stagger(400),
      direction: 'alternate',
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
      shardAnim.pause();
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Canvas partikel jaringan hidup & paket data bergerak (terlihat jelas di iPhone, Android & Desktop)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animFrame = null;

    const resize = () => {
      const nextW = window.innerWidth;
      const nextH = window.innerHeight;
      // Abaikan resize mikro akibat address bar iOS agar node tidak reset
      if (Math.abs(nextW - width) < 4 && Math.abs(nextH - height) < 90 && canvas.width > 0) {
        return;
      }
      width = nextW;
      height = nextH;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isMobile = width < 768;
    const nodeCount = isMobile ? 32 : 44;
    const maxDist = isMobile ? 160 : 185;
    const speedFactor = reducedMotion ? 0.25 : 1;

    const nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.58 * speedFactor,
      vy: (Math.random() - 0.5) * 0.58 * speedFactor,
      r: (isMobile ? 2.0 : 1.7) + Math.random() * 2.0,
      pulseOffset: Math.random() * Math.PI * 2,
    }));

    const packets = Array.from({ length: isMobile ? 9 : 12 }, (_, i) => ({
      from: i % nodeCount,
      to: (i * 3 + 5) % nodeCount,
      t: Math.random(),
      speed: (0.01 + Math.random() * 0.01) * speedFactor,
    }));

    let tick = 0;

    const draw = () => {
      tick += 0.03 * speedFactor;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < -20) n.x = width + 20;
        if (n.x > width + 20) n.x = -20;
        if (n.y < -20) n.y = height + 20;
        if (n.y > height + 20) n.y = -20;
      }

      // Garis koneksi antar node jaringan
      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (isMobile ? 0.42 : 0.32);
            ctx.strokeStyle = `rgba(251, 113, 133, ${alpha.toFixed(3)})`;
            ctx.lineWidth = isMobile ? 1.25 : 1.1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Paket data bercahaya melintas di jalur aktif
      for (let p = 0; p < packets.length; p += 1) {
        const pkt = packets[p];
        pkt.t += pkt.speed;
        if (pkt.t >= 1) {
          pkt.t = 0;
          pkt.from = pkt.to;
          let bestIdx = (pkt.from + 1) % nodes.length;
          let bestDist = Infinity;
          for (let k = 0; k < nodes.length; k += 1) {
            if (k === pkt.from) continue;
            const d = Math.hypot(nodes[k].x - nodes[pkt.from].x, nodes[k].y - nodes[pkt.from].y);
            if (d < bestDist && d > 24) {
              bestDist = d;
              bestIdx = k;
            }
          }
          pkt.to = bestIdx;
        }

        const a = nodes[pkt.from];
        const b = nodes[pkt.to];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < maxDist * 1.5) {
          const px = a.x + (b.x - a.x) * pkt.t;
          const py = a.y + (b.y - a.y) * pkt.t;

          ctx.fillStyle = 'rgba(251, 113, 133, 0.34)';
          ctx.beginPath();
          ctx.arc(px, py, isMobile ? 8 : 7, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = 'rgba(255, 241, 242, 0.95)';
          ctx.beginPath();
          ctx.arc(px, py, isMobile ? 2.8 : 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Titik node berdenyut lembut
      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        const glow = (isMobile ? 0.52 : 0.42) + 0.38 * Math.sin(tick + n.pulseOffset);
        ctx.fillStyle = `rgba(254, 205, 211, ${glow.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      animFrame = window.requestAnimationFrame(draw);
    };

    animFrame = window.requestAnimationFrame(draw);
    window.addEventListener('resize', resize);

    return () => {
      if (animFrame) window.cancelAnimationFrame(animFrame);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <>
      <div ref={containerRef} className="parallax-backdrop" aria-hidden="true">
        {/* Layer 0: Canvas Mesh Jaringan & Paket Data Bergerak */}
        <canvas ref={canvasRef} className="network-canvas" />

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

        {/* Layer 4: Jalur Kurva Fiber Optik Bergerak */}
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
            strokeWidth="1.8"
          />
          <path
            className="fiber-pulse-path"
            d="M-40 530 C 310 640, 560 390, 860 500 C 1140 600, 1290 410, 1510 475"
            stroke="url(#fiberSilver)"
            strokeWidth="1.5"
          />
          <path
            className="fiber-pulse-path"
            d="M-80 760 C 240 690, 620 820, 960 720 C 1220 640, 1360 760, 1520 710"
            stroke="url(#fiberIce)"
            strokeWidth="1.3"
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
        <div
          className="parallax-shard"
          style={{ width: 54, height: 54, top: '38%', right: '14%', transform: 'rotate(12deg)' }}
          data-parallax-depth="0.32"
          data-scroll-depth="0.12"
        />
      </div>
      <div className="cursor-ambient-glow" aria-hidden="true" />
    </>
  );
}
