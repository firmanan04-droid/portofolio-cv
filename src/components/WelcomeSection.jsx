import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import anime from 'animejs';
import { ArrowRight, Cpu, Network, Radio, X } from 'lucide-react';
import { cvData } from '../data/cvData';

const DISPLAY_DURATION_MS = 4600;
const FADE_DURATION_MS = 620;

const TITLE_WORDS = ['Selamat', 'Datang', 'di', 'Ruang', 'Digital'];

const WELCOME_CHIPS = [
  { label: 'Network Field Technician', Icon: Radio },
  { label: 'Fiber Optik & FTTH', Icon: Network },
  { label: 'Cisco CCNA Certified', Icon: Cpu },
];

const WELCOME_BG_WORDS = [
  'TELEKOMUNIKASI',
  'FIBER OPTIK',
  'CISCO CCNA',
  'NETWORK ENGINEER',
  'POLINES SEMARANG',
];

export default function WelcomeSection() {
  const [visible, setVisible] = useState(true);
  const [closing, setClosing] = useState(false);
  const backdropRef = useRef(null);
  const marqueeRef = useRef(null);
  const closingRef = useRef(false);

  const triggerClose = () => {
    if (closingRef.current) return;
    closingRef.current = true;
    setClosing(true);

    if (backdropRef.current) {
      const stage = backdropRef.current.querySelector('.welcome-stage');
      if (stage) {
        anime({
          targets: stage,
          translateY: [0, -28],
          scale: [1, 0.95],
          opacity: [1, 0],
          duration: FADE_DURATION_MS - 100,
          easing: 'easeInCubic',
        });
      }
      anime({
        targets: backdropRef.current,
        opacity: [1, 0],
        duration: FADE_DURATION_MS,
        easing: 'easeOutQuad',
      });
    }

    setTimeout(() => {
      setVisible(false);
    }, FADE_DURATION_MS);
  };

  useEffect(() => {
    const root = backdropRef.current;
    if (!root) return undefined;

    const tl = anime.timeline({ easing: 'easeOutExpo' });
    tl.add({
      targets: root,
      opacity: [0, 1],
      duration: 420,
      easing: 'easeOutQuad',
    })
      .add(
        {
          targets: root.querySelectorAll('.welcome-anim-badge'),
          scale: [0.75, 1],
          translateY: [18, 0],
          opacity: [0, 1],
          duration: 560,
        },
        '-=220'
      )
      .add(
        {
          targets: root.querySelectorAll('.welcome-word'),
          translateY: [32, 0],
          scale: [0.92, 1],
          opacity: [0, 1],
          duration: 680,
          delay: anime.stagger(80),
        },
        '-=380'
      )
      .add(
        {
          targets: root.querySelectorAll('.welcome-name-reveal'),
          translateY: [26, 0],
          opacity: [0, 1],
          duration: 720,
        },
        '-=420'
      )
      .add(
        {
          targets: root.querySelectorAll('.welcome-chip-item'),
          scale: [0.82, 1],
          translateY: [18, 0],
          opacity: [0, 1],
          duration: 560,
          delay: anime.stagger(90),
        },
        '-=420'
      )
      .add(
        {
          targets: root.querySelectorAll('.welcome-anim-tail'),
          translateY: [18, 0],
          opacity: [0, 1],
          duration: 580,
          delay: anime.stagger(90),
        },
        '-=360'
      );

    const fiberAnim = anime({
      targets: root.querySelectorAll('.welcome-fiber-path'),
      strokeDashoffset: [anime.setDashoffset, 0],
      opacity: [0.18, 0.78, 0.22],
      duration: 3400,
      delay: anime.stagger(320),
      easing: 'easeInOutSine',
      loop: true,
      direction: 'alternate',
    });

    const ringAnim = anime({
      targets: root.querySelectorAll('.welcome-signal-ring'),
      scale: [0.5, 2.2],
      opacity: [0.6, 0],
      duration: 2700,
      delay: anime.stagger(700),
      easing: 'easeOutQuad',
      loop: true,
    });

    const dotAnim = anime({
      targets: root.querySelectorAll('.welcome-float-dot'),
      translateY: [-14, 14],
      translateX: [-8, 8],
      opacity: [0.4, 0.95],
      duration: 2200,
      delay: anime.stagger(220),
      direction: 'alternate',
      easing: 'easeInOutSine',
      loop: true,
    });

    const shardAnim = anime({
      targets: root.querySelectorAll('.welcome-glass-shard'),
      rotate: [-12, 14],
      translateY: [-16, 16],
      duration: 3200,
      delay: anime.stagger(380),
      direction: 'alternate',
      easing: 'easeInOutSine',
      loop: true,
    });

    // Teks latar berjalan halus (pakai requestAnimationFrame agar selalu jalan di iPhone & Android)
    let offset = 0;
    let lastTime = performance.now();
    let rafId = null;

    const animateMarquee = (now) => {
      const track = marqueeRef.current;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (track) {
        const half = track.scrollWidth / 2;
        if (half > 0) {
          offset = (offset + 52 * dt) % half;
          track.style.transform = `translate3d(-${offset.toFixed(2)}px, 0, 0)`;
        }
      }
      rafId = window.requestAnimationFrame(animateMarquee);
    };
    rafId = window.requestAnimationFrame(animateMarquee);

    const startCloseTimer = setTimeout(() => {
      triggerClose();
    }, DISPLAY_DURATION_MS);

    return () => {
      clearTimeout(startCloseTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
      tl.pause();
      fiberAnim.pause();
      ringAnim.pause();
      dotAnim.pause();
      shardAnim.pause();
    };
  }, []);

  if (!visible) return null;

  const repeatedWords = [...WELCOME_BG_WORDS, ...WELCOME_BG_WORDS];

  return createPortal(
    <div
      ref={backdropRef}
      className={`welcome-popup-backdrop ${closing ? 'is-closing' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Sambutan Portofolio"
    >
      {/* Latar animasi satu layar penuh */}
      <div className="welcome-bg-grid" aria-hidden="true" />
      <div className="welcome-bg-orb orb-a" aria-hidden="true" />
      <div className="welcome-bg-orb orb-b" aria-hidden="true" />

      {/* Pita teks kinetik latar belakang saat Welcome */}
      <div className="welcome-bg-marquee" aria-hidden="true">
        <div ref={marqueeRef} className="welcome-bg-marquee-track">
          {repeatedWords.map((word, idx) => (
            <span key={`${word}-${idx}`} className="welcome-bg-marquee-word">
              {word}
            </span>
          ))}
        </div>
      </div>

      <svg
        className="welcome-fiber-svg"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path
          className="welcome-fiber-path"
          d="M-60 210 C 260 100, 480 420, 810 270 C 1100 140, 1260 60, 1500 180"
          stroke="url(#welcomeWaveA)"
          strokeWidth="2"
        />
        <path
          className="welcome-fiber-path"
          d="M-40 660 C 320 760, 560 440, 890 580 C 1180 700, 1300 470, 1510 540"
          stroke="url(#welcomeWaveB)"
          strokeWidth="1.8"
        />
        <path
          className="welcome-fiber-path"
          d="M120 -40 C 320 260, 1120 620, 1340 940"
          stroke="url(#welcomeWaveA)"
          strokeWidth="1.4"
        />
        <defs>
          <linearGradient id="welcomeWaveA" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FB7185" stopOpacity="0" />
            <stop offset="50%" stopColor="#FB7185" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#FFE4E6" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="welcomeWaveB" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FECDD3" stopOpacity="0" />
            <stop offset="50%" stopColor="#E11D48" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#FDA4AF" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* Cincin sinyal, pecahan kaca, dan partikel di seluruh layar */}
      <span className="welcome-signal-ring" aria-hidden="true" />
      <span className="welcome-signal-ring" aria-hidden="true" />
      <span className="welcome-signal-ring" aria-hidden="true" />

      <div className="welcome-glass-shard shard-1" aria-hidden="true" />
      <div className="welcome-glass-shard shard-2" aria-hidden="true" />
      <div className="welcome-glass-shard shard-3" aria-hidden="true" />

      <span className="welcome-float-dot dot-1" aria-hidden="true" />
      <span className="welcome-float-dot dot-2" aria-hidden="true" />
      <span className="welcome-float-dot dot-3" aria-hidden="true" />
      <span className="welcome-float-dot dot-4" aria-hidden="true" />
      <span className="welcome-float-dot dot-5" aria-hidden="true" />
      <span className="welcome-float-dot dot-6" aria-hidden="true" />

      <button
        type="button"
        className="welcome-popup-close btn btn-glass"
        onClick={triggerClose}
        aria-label="Tutup sambutan"
      >
        <X size={18} />
      </button>

      {/* Konten utama satu layar penuh */}
      <div className="welcome-stage">
        <div className="welcome-popup-badge welcome-anim-badge">
          <Radio size={18} className="welcome-radio-icon" />
          <span>PORTOFOLIO DIGITAL // TEKNIK TELEKOMUNIKASI</span>
        </div>

        <h2 className="welcome-popup-title">
          {TITLE_WORDS.map((word) => (
            <span key={word} className="welcome-word">
              {word}{' '}
            </span>
          ))}
        </h2>

        <div className="welcome-name-reveal welcome-popup-accent">
          {cvData.profile.name}
        </div>

        <p className="welcome-popup-desc welcome-anim-tail">
          {cvData.profile.campus} · {cvData.profile.location}
        </p>

        <div className="welcome-chips-row">
          {WELCOME_CHIPS.map(({ label, Icon }) => (
            <span key={label} className="welcome-chip-item glass-pill">
              <Icon size={15} color="#FB7185" />
              <span>{label}</span>
            </span>
          ))}
        </div>

        <div className="welcome-popup-progress welcome-anim-tail" aria-hidden="true">
          <span
            className="welcome-popup-progress-bar"
            style={{ animationDuration: `${DISPLAY_DURATION_MS}ms` }}
          />
        </div>

        <button
          type="button"
          className="btn btn-primary welcome-popup-skip welcome-anim-tail"
          onClick={triggerClose}
        >
          <span>Masuk ke Portofolio</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>,
    document.body
  );
}
