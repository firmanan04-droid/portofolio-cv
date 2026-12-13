import { useEffect, useState } from 'react';
import { FileText, Menu, Radio, X } from 'lucide-react';
import { cvData } from '../data/cvData';
import PhotoLightbox from './PhotoLightbox';

const navItems = [
  { id: 'profil', label: 'Profil' },
  { id: 'tentang', label: 'Tentang' },
  { id: 'pendidikan', label: 'Pendidikan' },
  { id: 'keahlian', label: 'Keahlian' },
  { id: 'pengalaman', label: 'Pengalaman' },
  { id: 'proyek', label: 'Proyek' },
  { id: 'sertifikat', label: 'Sertifikat' },
  { id: 'kontak', label: 'Kontak' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('profil');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="navbar-wrap">
      <nav className={`navbar glass-pill ${scrolled ? 'scrolled' : ''}`} aria-label="Navigasi utama">
        <a href="#profil" className="nav-brand" data-cursor="BERANDA">
          <span className="nav-brand-badge">
            <Radio size={17} />
          </span>
          <span>{cvData.profile.initials}</span>
        </a>

        <div className="nav-links">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${activeId === item.id ? 'active' : ''}`}
              data-cursor="MENU"
            >
              {item.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setCvOpen(true)}
          className="nav-cta nav-cta-desktop"
          data-cursor="CV"
        >
          <FileText size={15} />
          <span>Lihat CV</span>
        </button>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </nav>

      {mobileOpen ? (
        <div className="mobile-drawer glass-panel container">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${activeId === item.id ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            className="nav-cta"
            style={{ justifyContent: 'center', marginTop: 6 }}
            onClick={() => {
              setMobileOpen(false);
              setCvOpen(true);
            }}
          >
            <FileText size={15} />
            <span>Lihat CV</span>
          </button>
        </div>
      ) : null}

      {cvOpen ? (
        <PhotoLightbox
          photos={[
            {
              src: cvData.profile.cvImageUrl,
              caption: `CV — ${cvData.profile.name}`,
              downloadUrl: cvData.profile.cvImageUrl,
            },
          ]}
          initialIndex={0}
          onClose={() => setCvOpen(false)}
        />
      ) : null}
    </header>
  );
}
