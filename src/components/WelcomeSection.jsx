import { useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import { ArrowDown, Cpu, Network, Radio, Server } from 'lucide-react';
import { cvData } from '../data/cvData';

const trackSegments = [
  { text: 'Selamat Datang', Icon: Radio },
  { text: 'Portofolio Digital', Icon: Network },
  { text: 'Moh Maulana Firmansyah', Icon: Server },
  { text: 'Teknik Telekomunikasi', Icon: Cpu },
  { text: 'Jaringan, Fiber & IoT', Icon: null },
];

export default function WelcomeSection() {
  const runwayRef = useRef(null);
  const trackRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !runwayRef.current || !trackRef.current) {
      setProgress(0);
      return undefined;
    }

    // Pastikan tidak ada sisa overflow lock dari state sebelumnya
    document.documentElement.style.overflowY = '';
    document.body.style.overflowY = '';

    // Animasi halus saat pertama kali tampil
    anime({
      targets: trackRef.current,
      opacity: [0, 1],
      duration: 700,
      easing: 'easeOutExpo',
    });

    let currentX = window.innerWidth > 768 ? window.innerWidth * 0.26 : 32;
    let targetX = currentX;
    let currentProg = 0;
    let targetProg = 0;
    let rafId = null;

    const computeTargets = () => {
      const runway = runwayRef.current;
      const track = trackRef.current;
      if (!runway || !track) return;

      const rect = runway.getBoundingClientRect();
      const totalScrollable = Math.max(runway.offsetHeight - window.innerHeight, 1);
      const raw = -rect.top / totalScrollable;
      targetProg = Math.min(Math.max(raw, 0), 1);

      const startX = window.innerWidth > 768 ? window.innerWidth * 0.26 : 32;
      const endX = -(track.scrollWidth - window.innerWidth * 0.14);
      const slideRatio = Math.min(targetProg / 0.78, 1);
      targetX = startX + (endX - startX) * slideRatio;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.14;
      currentProg += (targetProg - currentProg) * 0.14;

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${currentX.toFixed(1)}px, 0, 0)`;
      }
      setProgress(currentProg);

      if (
        Math.abs(targetX - currentX) > 0.3 ||
        Math.abs(targetProg - currentProg) > 0.001
      ) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const handleScroll = () => {
      computeTargets();
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    computeTargets();
    currentX = targetX;
    currentProg = targetProg;
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${currentX.toFixed(1)}px, 0, 0)`;
    }
    setProgress(currentProg);

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Setelah teks selesai tergeser habis (progress >= 0.74), munculkan pernyataan penutup sebelum lepas ke #profil
  const trackOpacity = progress > 0.72 ? Math.max(0, 1 - (progress - 0.72) / 0.12) : 1;
  const closingOpacity = progress > 0.78 ? Math.min(1, (progress - 0.78) / 0.14) : 0;

  return (
    <section id="welcome" className="welcome-runway" ref={runwayRef} aria-label="Pembukaan Portofolio">
      <div className="welcome-sticky">
        {/* Track Teks Geser Manual Mengikuti Scroll (Halaman tetap diam/pinned sampai habis) */}
        <div
          className="welcome-track-wrap"
          style={{ opacity: trackOpacity, pointerEvents: trackOpacity > 0.1 ? 'auto' : 'none' }}
        >
          <div className="welcome-track" ref={trackRef}>
            {trackSegments.map((seg, index) => {
              const phraseStart = (index / trackSegments.length) * 0.72;
              const isFocused = progress + 0.1 >= phraseStart;
              const Icon = seg.Icon;
              return (
                <div
                  key={seg.text}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 36 }}
                >
                  <span
                    className="welcome-phrase"
                    style={{
                      color: isFocused
                        ? 'var(--text-primary)'
                        : 'rgba(255, 241, 242, 0.24)',
                    }}
                  >
                    {seg.text}
                  </span>
                  {Icon ? (
                    <span className="welcome-icon-pill" aria-hidden="true">
                      <Icon size={28} />
                    </span>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>

        {/* Pernyataan Penutup di Tengah Setelah Teks Habis Bergeser */}
        <div
          className="welcome-closing"
          style={{
            opacity: closingOpacity,
            transform: `translateY(${(1 - closingOpacity) * 22}px)`,
          }}
        >
          <div className="welcome-closing-inner glass-panel">
            <h2 className="welcome-closing-title">
              Merancang &amp; menjaga keandalan jaringan menjadi{' '}
              <span style={{ color: 'var(--cyan)' }}>
                identitas digital yang nyata.
              </span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
              {cvData.profile.name} — {cvData.profile.campus}
            </p>
          </div>
        </div>

        {/* Subcopy & Petunjuk Gulir di Bagian Bawah */}
        <div className="welcome-footer-bar">
          <div className="container welcome-footer-grid">
            <p className="welcome-subcopy">
              Dari Politeknik Negeri Semarang hingga pengalaman lapangan ISP, saya memadukan keahlian jaringan, fiber optik, Linux server, dan sistem IoT dalam satu portofolio digital.
            </p>

            <a href="#profil" className="welcome-scroll-cue glass-pill">
              <span>Gulir untuk Lanjut</span>
              <ArrowDown size={16} color="#FB7185" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
