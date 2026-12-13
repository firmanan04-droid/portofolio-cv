import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Briefcase, Calendar, ImagePlus, Images, MapPin, X } from 'lucide-react';
import { cvData } from '../data/cvData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import PhotoLightbox from './PhotoLightbox';

export default function ExperienceSection() {
  const expRef = useScrollReveal('.reveal-item', 110);
  const [activeGallery, setActiveGallery] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const activePhotos = activeGallery?.photoGallery?.filter((item) => item.src) || [];

  useEffect(() => {
    if (!activeGallery || lightboxIndex !== null) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveGallery(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeGallery, lightboxIndex]);

  return (
    <section id="pengalaman" className="section" ref={expRef}>
      <div className="container">
        <div className="section-header reveal-item">
          <span className="section-eyebrow">
            <Briefcase size={14} />
            Pengalaman Kerja &amp; Organisasi
          </span>
          <h2 className="section-title">Rekam Jejak Lapangan &amp; Kepemimpinan</h2>
          <p className="section-subtitle">
            Pengalaman langsung sebagai teknisi lapangan di ISP serta kepemimpinan divisi Public Relation.
          </p>
        </div>

        <div className="timeline">
          {cvData.experiences.map((exp, idx) => (
            <article className="exp-card glass-panel reveal-item" key={exp.role}>
              <div className="exp-header">
                <div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
                    <span className={`chip ${idx === 0 ? 'chip-cyan' : 'chip-amber'}`}>
                      {exp.type}
                    </span>
                    <span className="chip">{exp.badge}</span>
                  </div>
                  <h3 style={{ fontSize: '1.35rem', marginBottom: 4 }}>{exp.role}</h3>
                  <p style={{ color: 'var(--cyan)', fontWeight: 600 }}>{exp.organization}</p>
                </div>

                <div style={{ display: 'grid', gap: 6, textAlign: 'left' }}>
                  <span
                    className="font-mono"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 7,
                      fontSize: '0.84rem',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <Calendar size={14} color="#FB7185" />
                    {exp.period}
                  </span>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 7,
                      fontSize: '0.84rem',
                      color: 'var(--text-muted)',
                    }}
                  >
                    <MapPin size={14} color="#E7CDD2" />
                    {exp.location}
                  </span>
                </div>
              </div>

              <ul className="exp-list">
                {exp.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <div className="chip-list">
                {exp.tags.map((tag) => (
                  <span className="chip chip-cyan" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>

              {exp.photoGallery?.length ? (
                <div className="exp-gallery">
                  <div className="exp-gallery-actions" style={{ marginTop: 0 }}>
                    <button
                      type="button"
                      className="btn btn-glass exp-gallery-btn"
                      onClick={() => {
                        setLightboxIndex(null);
                        setActiveGallery(exp);
                      }}
                      data-cursor="GALERI"
                    >
                      <Images size={16} />
                      <span>
                        Lihat Foto Kegiatan ({exp.photoGallery.filter((photo) => photo.src).length}/
                        {exp.photoGallery.length})
                      </span>
                    </button>
                  </div>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </div>

      {activeGallery
        ? createPortal(
            <div
              className="modal-backdrop"
              role="dialog"
              aria-modal="true"
              aria-labelledby="exp-gallery-title"
              onClick={() => setActiveGallery(null)}
            >
              <div
                className="modal-content glass-panel exp-gallery-modal"
                onClick={(e) => e.stopPropagation()}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: 16,
                    marginBottom: 6,
                  }}
                >
                  <div>
                    <span className="chip chip-cyan" style={{ marginBottom: 10, display: 'inline-block' }}>
                      {activeGallery.period}
                    </span>
                    <h3 id="exp-gallery-title" style={{ fontSize: '1.3rem', lineHeight: 1.3 }}>
                      Galeri Foto Kegiatan — {activeGallery.role}
                    </h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: 6 }}>
                      {activeGallery.organization} · {activeGallery.location}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-glass"
                    style={{ padding: 10 }}
                    aria-label="Tutup galeri foto"
                    onClick={() => setActiveGallery(null)}
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="evidence-gallery exp-gallery-modal-grid">
                  {activeGallery.photoGallery.map((item, i) =>
                    item.src ? (
                      <button
                        key={item.src}
                        type="button"
                        className="evidence-gallery-item is-filled"
                        onClick={() =>
                          setLightboxIndex(activePhotos.findIndex((photo) => photo.src === item.src))
                        }
                        aria-label={`Perbesar foto: ${item.caption || `Foto kegiatan ${i + 1}`}`}
                      >
                        <img
                          src={item.src}
                          alt={item.caption || `Foto kegiatan ${i + 1}`}
                          loading="lazy"
                        />
                        <span className="evidence-gallery-caption">
                          {item.caption || `Foto kegiatan ${i + 1}`}
                        </span>
                      </button>
                    ) : (
                      <div key={i} className="evidence-gallery-item">
                        <ImagePlus size={20} />
                        <span className="evidence-gallery-slot">Foto {i + 1}</span>
                        <span className="evidence-gallery-caption">
                          {item.caption || `Foto kegiatan ${i + 1}`}
                        </span>
                      </div>
                    )
                  )}
                </div>

                <p className="exp-gallery-hint" style={{ marginTop: 14 }}>
                  {activePhotos.length
                    ? 'Klik foto untuk memperbesar langsung di halaman ini.'
                    : 'Simpan foto di folder public/praktikum/organisasi/ lalu isi path-nya pada photoGallery di src/data/cvData.js.'}
                </p>
              </div>
            </div>,
            document.body
          )
        : null}

      {lightboxIndex !== null && activePhotos.length ? (
        <PhotoLightbox
          photos={activePhotos}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      ) : null}
    </section>
  );
}
