import { useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import { Radio, Sparkles, X } from 'lucide-react';
import { cvData } from '../data/cvData';

const DISPLAY_DURATION_MS = 3800;
const FADE_DURATION_MS = 580;

const TITLE_WORDS = ['Selamat', 'Datang', 'di', 'Ruang', 'Digital'];

export default function WelcomeSection() {
  const [visible, setVisible] = useState(true);
  const [closing, setClosing] = useState(false);
  const backdropRef = useRef(null);
  const cardRef = useRef(null);
  const closingRef = useRef(false);

  const triggerClose = () => {
    if (closingRef.current) return;
    closingRef.current = true;
    setClosing(true);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reducedMotion && cardRef.current && backdropRef.current) {
      anime({
        targets: cardRef.current,
        translateY: [0, -18],
        scale: [1, 0.94],
        opacity: [1, 0],
        duration: FADE_DURATION_MS - 80,
        easing: 'easeInCubic',
      });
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
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!reducedMotion && cardRef.current) {
      const card = cardRef.current;

      const tl = anime.timeline({ easing: 'easeOutExpo' });
      tl.add({
        targets: backdropRef.current,
        opacity: [0, 1],
        duration: 420,
        easing: 'easeOutQuad',
      })
        .add(
          {
            targets: card,
            scale: [0.88, 1],
            translateY: [28, 0],
            opacity: [0, 1],
            duration: 680,
          },
          '-=260'
        )
        .add(
          {
            targets: card.querySelectorAll('.welcome-anim-badge'),
            scale: [0.8, 1],
            translateY: [14, 0],
            opacity: [0, 1],
            duration: 500,
          },
          '-=460'
        )
        .add(
          {
            targets: card.querySelectorAll('.welcome-word'),
            translateY: [24, 0],
            opacity: [0, 1],
            duration: 620,
            delay: anime.stagger(75),
          },
          '-=380'
        )
        .add(
          {
            targets: card.querySelectorAll('.welcome-anim-tail'),
            translateY: [16, 0],
            opacity: [0, 1],
            duration: 560,
            delay: anime.stagger(90),
          },
          '-=360'
        );

      anime({
        targets: card.querySelectorAll('.welcome-signal-ring'),
        scale: [0.75, 1.45],
        opacity: [0.65, 0],
        duration: 2100,
        delay: anime.stagger(650),
        easing: 'easeOutQuad',
        loop: true,
      });

      anime({
        targets: card.querySelectorAll('.welcome-float-dot'),
        translateY: [-6, 6],
        opacity: [0.45, 0.95],
        duration: 2200,
        delay: anime.stagger(300),
        direction: 'alternate',
        easing: 'easeInOutSine',
        loop: true,
      });
    }

    const startCloseTimer = setTimeout(() => {
      triggerClose();
    }, DISPLAY_DURATION_MS);

    return () => {
      clearTimeout(startCloseTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={backdropRef}
      className={`welcome-popup-backdrop ${closing ? 'is-closing' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Sambutan Portofolio"
    >
      <div ref={cardRef} className="welcome-popup-card glass-panel">
        {/* Cincin sinyal & partikel dekoratif */}
        <span className="welcome-signal-ring" aria-hidden="true" />
        <span className="welcome-signal-ring" aria-hidden="true" />
        <span className="welcome-float-dot dot-1" aria-hidden="true" />
        <span className="welcome-float-dot dot-2" aria-hidden="true" />
        <span className="welcome-float-dot dot-3" aria-hidden="true" />

        <button
          type="button"
          className="welcome-popup-close btn btn-glass"
          onClick={triggerClose}
          aria-label="Tutup sambutan"
        >
          <X size={16} />
        </button>

        <div className="welcome-popup-badge welcome-anim-badge">
          <Radio size={17} className="welcome-radio-icon" />
          <span>PORTOFOLIO DIGITAL</span>
        </div>

        <h2 className="welcome-popup-title">
          {TITLE_WORDS.map((word) => (
            <span key={word} className="welcome-word">
              {word}{' '}
            </span>
          ))}
          <span className="welcome-word welcome-popup-accent">
            {cvData.profile.shortName}
          </span>
        </h2>

        <p className="welcome-popup-desc welcome-anim-tail">
          {cvData.profile.name} · {cvData.profile.role} &amp; {cvData.profile.subRole} —{' '}
          {cvData.profile.campus}.
        </p>

        <div className="welcome-popup-progress welcome-anim-tail" aria-hidden="true">
          <span
            className="welcome-popup-progress-bar"
            style={{ animationDuration: `${DISPLAY_DURATION_MS}ms` }}
          />
        </div>

        <button
          type="button"
          className="btn btn-glass welcome-popup-skip welcome-anim-tail"
          onClick={triggerClose}
        >
          <Sparkles size={15} />
          <span>Masuk Sekarang</span>
        </button>
      </div>
    </div>
  );
}
