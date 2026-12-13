import { useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import {
  ArrowDownRight,
  Award,
  FileText,
  GraduationCap,
  MapPin,
  Network,
  Radio,
  Send,
} from 'lucide-react';
import { cvData } from '../data/cvData';
import PhotoLightbox from './PhotoLightbox';

function PhotoVisual({ imgFailed, setImgFailed, initials, name }) {
  if (imgFailed) {
    return (
      <svg
        viewBox="0 0 240 300"
        width="100%"
        height="100%"
        role="img"
        aria-label={`Bingkai foto ${name}`}
      >
        <defs>
          <linearGradient id="photoFallbackGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4C0519" />
            <stop offset="100%" stopColor="#16070B" />
          </linearGradient>
        </defs>
        <rect width="240" height="300" fill="url(#photoFallbackGrad)" />
        <circle
          cx="120"
          cy="108"
          r="42"
          fill="#FB7185"
          fillOpacity="0.18"
          stroke="#FDA4AF"
          strokeOpacity="0.48"
          strokeWidth="2"
        />
        <path
          d="M52 248 C52 190, 188 190, 188 248"
          fill="#FB7185"
          fillOpacity="0.14"
          stroke="#FDA4AF"
          strokeOpacity="0.48"
          strokeWidth="2"
        />
        <text
          x="120"
          y="115"
          textAnchor="middle"
          fill="#F8FAFC"
          fontFamily="Space Grotesk, sans-serif"
          fontWeight="700"
          fontSize="24"
        >
          {initials}
        </text>
      </svg>
    );
  }

  return (
    <img
      src={cvData.profile.photoUrl}
      alt={`Foto profil ${name}`}
      onError={() => setImgFailed(true)}
    />
  );
}

export default function Hero() {
  const heroRef = useRef(null);
  const stageRef = useRef(null);
  const haloRef = useRef(null);
  const mediaRef = useRef(null);
  const isDissolvingRef = useRef(false);
  const [imgFailed, setImgFailed] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !heroRef.current) return undefined;

    const tl = anime.timeline({ easing: 'easeOutExpo' });
    tl.add({
      targets: heroRef.current.querySelectorAll('.hero-animate'),
      translateY: [24, 0],
      opacity: [0, 1],
      duration: 800,
      delay: anime.stagger(85),
    }).add(
      {
        targets: heroRef.current.querySelectorAll('.hero-card-animate'),
        scale: [0.96, 1],
        opacity: [0, 1],
        duration: 850,
      },
      '-=600'
    );

    return () => {
      tl.pause();
    };
  }, []);

  const handlePhotoMove = (e) => {
    const stage = stageRef.current;
    if (!stage) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const rect = stage.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;

    if (haloRef.current) {
      anime.remove(haloRef.current);
      anime({
        targets: haloRef.current,
        translateX: -px * 22,
        translateY: -py * 18,
        scale: 1.06,
        duration: 320,
        easing: 'easeOutQuad',
      });
    }

    if (mediaRef.current && !isDissolvingRef.current) {
      anime.remove(mediaRef.current);
      anime({
        targets: mediaRef.current,
        translateX: px * 10,
        translateY: py * 8,
        duration: 300,
        easing: 'easeOutQuad',
      });
    }
  };

  const handlePhotoLeave = () => {
    if (haloRef.current) {
      anime.remove(haloRef.current);
      anime({
        targets: haloRef.current,
        translateX: 0,
        translateY: 0,
        scale: 1,
        duration: 580,
        easing: 'easeOutExpo',
      });
    }

    if (mediaRef.current && !isDissolvingRef.current) {
      anime.remove(mediaRef.current);
      anime({
        targets: mediaRef.current,
        translateX: 0,
        translateY: 0,
        duration: 580,
        easing: 'easeOutExpo',
      });
    }
  };

  // Interaksi klik: efek kilau halus pada glow aura tanpa menyembunyikan foto
  const handlePhotoInteract = () => {
    if (!haloRef.current) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    anime.remove(haloRef.current);
    anime({
      targets: haloRef.current,
      scale: [1, 1.14, 1],
      opacity: [0.88, 1, 0.88],
      duration: 720,
      easing: 'easeInOutSine',
    });
  };

  const { profile } = cvData;

  return (
    <section id="profil" className="hero" ref={heroRef}>
      <div className="container hero-grid">
        {/* Kolom Kiri: Profil Pribadi */}
        <div>
          <h1 className="hero-title hero-animate">
            Halo, saya <br />
            <span className="hero-title-accent">{profile.name}</span>
          </h1>

          <div className="hero-role-row hero-animate">
            <span>{profile.role}</span>
            <span className="hero-role-sep"></span>
            <span>{profile.subRole}</span>
          </div>

          <p className="hero-summary hero-animate">{profile.summary}</p>

          <div className="hero-actions hero-animate">
            <a href="#proyek" className="btn btn-primary">
              <span>Lihat Hasil Praktikum</span>
              <ArrowDownRight size={18} />
            </a>
            <a href="#kontak" className="btn btn-glass">
              <Send size={16} />
              <span>Hubungi Saya</span>
            </a>
            <button
              type="button"
              onClick={() => setCvOpen(true)}
              className="btn btn-amber"
            >
              <FileText size={16} />
              <span>Lihat CV</span>
            </button>
          </div>

          <div className="hero-meta-strip hero-animate">
            <span className="hero-meta-item">
              <GraduationCap size={16} color="#FB7185" />
              <span>{profile.campus}</span>
            </span>
            <span className="hero-meta-item">
              <MapPin size={16} color="#E7CDD2" />
              <span>{profile.location}</span>
            </span>
          </div>
        </div>

        {/* Kolom Kanan: Foto PNG Transparan + Orbit Radar + Badge Melayang */}
        <div className="hero-visual-stage hero-card-animate">
          <div
            ref={stageRef}
            className="photo-cutout-stage"
            onMouseMove={handlePhotoMove}
            onMouseLeave={handlePhotoLeave}
            onClick={handlePhotoInteract}
          >
            <div ref={haloRef} className="photo-glow-aura" aria-hidden="true" />

            {/* Cincin radar & sinyal orbit berputar di belakang foto */}
            <svg
              className="hero-orbit-svg"
              viewBox="0 0 420 420"
              fill="none"
              aria-hidden="true"
            >
              <circle
                className="hero-orbit-ring ring-outer"
                cx="210"
                cy="210"
                r="190"
                stroke="rgba(251, 113, 133, 0.28)"
                strokeWidth="1.2"
                strokeDasharray="10 14"
              />
              <circle
                className="hero-orbit-ring ring-inner"
                cx="210"
                cy="210"
                r="146"
                stroke="rgba(254, 205, 211, 0.22)"
                strokeWidth="1.2"
                strokeDasharray="4 10"
              />
              <circle cx="210" cy="20" r="4" fill="#FB7185" className="hero-orbit-dot" />
              <circle cx="356" cy="210" r="3.5" fill="#FECDD3" className="hero-orbit-dot" />
            </svg>

            {/* Badge telemetri mengambang di sekitar foto */}
            <div className="hero-float-badge badge-tl glass-pill" aria-hidden="true">
              <Award size={14} color="#FB7185" />
              <span>4× Cisco CCNA</span>
            </div>
            <div className="hero-float-badge badge-tr glass-pill" aria-hidden="true">
              <Network size={14} color="#FB7185" />
              <span>FTTH &amp; Fiber</span>
            </div>
            <div className="hero-float-badge badge-bl glass-pill" aria-hidden="true">
              <Radio size={14} color="#FB7185" />
              <span>ISP Field Tech</span>
            </div>

            <div ref={mediaRef} className="photo-cutout-media">
              <div className="photo-cutout-fade">
                <PhotoVisual
                  imgFailed={imgFailed}
                  setImgFailed={setImgFailed}
                  initials={profile.initials}
                  name={profile.name}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {cvOpen ? (
        <PhotoLightbox
          photos={[
            {
              src: profile.cvImageUrl,
              caption: `CV — ${profile.name}`,
              downloadUrl: profile.cvImageUrl,
            },
          ]}
          initialIndex={0}
          onClose={() => setCvOpen(false)}
        />
      ) : null}
    </section>
  );
}
