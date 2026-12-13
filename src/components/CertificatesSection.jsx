import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import anime from 'animejs';
import { Award, CheckCircle2, Download, FileText, X, ZoomIn } from 'lucide-react';
import { cvData } from '../data/cvData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import PhotoLightbox from './PhotoLightbox';

export default function CertificatesSection() {
  const certRef = useScrollReveal('.reveal-item', 90);
  const [selectedCert, setSelectedCert] = useState(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const modalRef = useRef(null);

  useEffect(() => {
    if (!selectedCert || !modalRef.current) return;
    anime({
      targets: modalRef.current,
      scale: [0.92, 1],
      opacity: [0, 1],
      duration: 320,
      easing: 'easeOutExpo',
    });
  }, [selectedCert]);

  useEffect(() => {
    if (!selectedCert || lightboxOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCert, lightboxOpen]);

  return (
    <section id="sertifikat" className="section" ref={certRef}>
      <div className="container">
        <div className="section-header reveal-item">
          <span className="section-eyebrow">
            <Award size={14} />
            Sertifikat Kompetensi
          </span>
          <h2 className="section-title">Sertifikasi Resmi Cisco Networking Academy</h2>
          <p className="section-subtitle">
            Kredensial resmi jaringan enterprise, routing &amp; switching, serta sistem operasi Linux bersama Politeknik Negeri Semarang.
          </p>
        </div>

        <div className="cards-grid-2">
          {cvData.certificates.map((cert) => (
            <article className="cert-card glass-card reveal-item" key={cert.id} data-cursor="SERTIFIKAT">
              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 10,
                    marginBottom: 14,
                  }}
                >
                  <span className="chip chip-amber">{cert.category}</span>
                  <span className="font-mono" style={{ fontSize: '0.8rem', color: 'var(--cyan)' }}>
                    {cert.year}
                  </span>
                </div>

                <div className="cert-card-preview" style={{ marginBottom: 16 }}>
                  <div
                    className="font-mono"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                      fontSize: '0.75rem',
                      color: 'var(--cyan)',
                    }}
                  >
                    <CheckCircle2 size={14} />
                    <span>{cert.issuer}</span>
                  </div>
                  <h3 style={{ fontSize: '1.15rem', lineHeight: 1.3 }}>{cert.title}</h3>
                  <span style={{ fontSize: '0.83rem', color: 'var(--text-muted)' }}>
                    Mitra: {cert.partner} · Selesai: {cert.date}
                  </span>
                </div>

                <div className="chip-list" style={{ marginTop: 0 }}>
                  {cert.topics.map((topic) => (
                    <span className="chip" key={topic}>
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-glass"
                  style={{ flex: 1 }}
                  onClick={() => {
                    setLightboxOpen(false);
                    setSelectedCert(cert);
                  }}
                  data-cursor="PRATINJAU"
                >
                  <FileText size={16} />
                  <span>Lihat Sertifikat</span>
                </button>
                <a
                  href={cert.imageUrl}
                  download
                  className="btn btn-amber"
                  data-cursor="UNDUH"
                >
                  <Download size={16} />
                  <span>Gambar</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedCert
        ? createPortal(
            <div
              className="modal-backdrop"
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-modal-title"
              onClick={() => setSelectedCert(null)}
            >
              <div
                ref={modalRef}
                className="modal-content glass-panel"
                onClick={(e) => e.stopPropagation()}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: 14,
                    marginBottom: 16,
                  }}
                >
                  <div>
                    <span className="chip chip-cyan" style={{ marginBottom: 8, display: 'inline-block' }}>
                      {selectedCert.issuer}
                    </span>
                    <h3 id="cert-modal-title" style={{ fontSize: '1.35rem' }}>
                      {selectedCert.title}
                    </h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: 4 }}>
                      Instruktur: {selectedCert.instructor} · Tanggal: {selectedCert.date}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-glass"
                    style={{ padding: 10 }}
                    aria-label="Tutup pratinjau sertifikat"
                    onClick={() => setSelectedCert(null)}
                  >
                    <X size={18} />
                  </button>
                </div>

                <button
                  type="button"
                  className="project-evidence-trigger cert-image-trigger"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`Perbesar sertifikat ${selectedCert.title}`}
                  style={{ marginBottom: 16 }}
                >
                  <img
                    src={selectedCert.imageUrl}
                    alt={`Sertifikat ${selectedCert.title}`}
                  />
                  <span className="project-evidence-zoom glass-pill">
                    <ZoomIn size={14} />
                    <span>Perbesar Sertifikat</span>
                  </span>
                </button>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 12,
                  }}
                >
                  <span className="font-mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    ID: {selectedCert.certId}
                  </span>
                  <a
                    href={selectedCert.imageUrl}
                    download
                    className="btn btn-primary"
                  >
                    <Download size={16} />
                    <span>Simpan Gambar</span>
                  </a>
                </div>
              </div>
            </div>,
            document.body
          )
        : null}

      {lightboxOpen && selectedCert?.imageUrl ? (
        <PhotoLightbox
          photos={[
            {
              src: selectedCert.imageUrl,
              caption: selectedCert.title,
              downloadUrl: selectedCert.imageUrl,
            },
          ]}
          initialIndex={0}
          onClose={() => setLightboxOpen(false)}
        />
      ) : null}
    </section>
  );
}
