import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import anime from 'animejs';
import { ExternalLink, FolderGit2, ImagePlus, Layers, X, ZoomIn } from 'lucide-react';
import { cvData } from '../data/cvData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import PhotoLightbox from './PhotoLightbox';

export default function ProjectsSection() {
  const projRef = useScrollReveal('.reveal-item', 90);
  const [selectedProject, setSelectedProject] = useState(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const modalRef = useRef(null);

  useEffect(() => {
    if (!selectedProject || !modalRef.current) return;
    anime({
      targets: modalRef.current,
      scale: [0.92, 1],
      opacity: [0, 1],
      duration: 320,
      easing: 'easeOutExpo',
    });
  }, [selectedProject]);

  useEffect(() => {
    if (!selectedProject || lightboxOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject, lightboxOpen]);

  return (
    <section id="proyek" className="section" ref={projRef}>
      <div className="container">
        <div className="section-header reveal-item">
          <span className="section-eyebrow">
            <FolderGit2 size={14} />
            Proyek Magang &amp; Praktikum
          </span>
          <h2 className="section-title">Hasil Praktikum, Tugas Besar &amp; Proyek Magang</h2>
          <p className="section-subtitle">
            Dokumentasi karya praktikum pengembangan web, perangkat IoT, perancangan jaringan kampus, administrasi server Linux Debian, manajemen log terpusat (JagaLog), pemodelan machine learning, hingga implementasi jaringan nirkabel di lapangan bersama ISP NEXA.
          </p>
        </div>

        <div className="cards-grid-2">
          {cvData.projects.map((project) => (
            <article
              className="project-card glass-card reveal-item"
              key={project.id}
              data-cursor="DETAIL"
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 10,
                    marginBottom: 12,
                  }}
                >
                  <span className="chip chip-cyan">{project.category}</span>
                  <span className="font-mono" style={{ fontSize: '0.8rem', color: 'var(--amber)' }}>
                    {project.period}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.18rem', lineHeight: 1.32, marginBottom: 10 }}>
                  {project.title}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', marginBottom: 16 }}>
                  {project.summary}
                </p>
              </div>

              <div>
                <div className="chip-list" style={{ marginTop: 0, marginBottom: 18 }}>
                  {project.stack.map((tech) => (
                    <span className="chip" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  className="btn btn-glass"
                  style={{ width: '100%' }}
                  onClick={() => {
                    setLightboxOpen(false);
                    setSelectedProject(project);
                  }}
                  data-cursor="BUKA"
                >
                  <Layers size={16} />
                  <span>Lihat Detail &amp; Bukti</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject
        ? createPortal(
            <div
              className="modal-backdrop"
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              onClick={() => setSelectedProject(null)}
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
                gap: 16,
                marginBottom: 16,
              }}
            >
              <div>
                <span className="chip chip-amber" style={{ marginBottom: 10, display: 'inline-block' }}>
                  {selectedProject.status}
                </span>
                <h3 id="project-modal-title" style={{ fontSize: '1.38rem', lineHeight: 1.3 }}>
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                className="btn btn-glass"
                style={{ padding: 10 }}
                aria-label="Tutup modal proyek"
                onClick={() => setSelectedProject(null)}
              >
                <X size={18} />
              </button>
            </div>

            <p style={{ color: 'var(--text-secondary)', marginBottom: 12 }}>
              {selectedProject.summary}
            </p>
            <p style={{ color: 'var(--text-muted)', marginBottom: 20 }}>
              {selectedProject.details}
            </p>

            {/* Slot Bukti Praktikum */}
            {selectedProject.evidenceImage ||
            selectedProject.evidenceFile ||
            selectedProject.dashboardUrl ? (
              <div className="evidence-box">
                <div
                  className="font-mono"
                  style={{
                    fontSize: '0.78rem',
                    color: 'var(--cyan)',
                    marginBottom: 8,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 7,
                  }}
                >
                  <ImagePlus size={15} />
                  <span>BUKTI PRAKTIKUM / DOKUMENTASI</span>
                </div>

                {selectedProject.evidenceImage ? (
                  <div className="project-evidence-media">
                    <button
                      type="button"
                      className="project-evidence-trigger"
                      onClick={() => setLightboxOpen(true)}
                      aria-label={`Perbesar foto ${selectedProject.title}`}
                    >
                      <img
                        src={selectedProject.evidenceImage}
                        alt={`Bukti praktikum ${selectedProject.title}`}
                      />
                      <span className="project-evidence-zoom glass-pill">
                        <ZoomIn size={14} />
                        <span>Perbesar Foto</span>
                      </span>
                    </button>

                    {selectedProject.dashboardUrl ? (
                      <a
                        href={selectedProject.dashboardUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-evidence-link glass-pill"
                        data-cursor="BUKA"
                      >
                        <ExternalLink size={14} />
                        <span>Prediksi Pembakaran Kalori</span>
                      </a>
                    ) : null}
                  </div>
                ) : null}

                {selectedProject.evidenceFile ? (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                    <a
                      href={selectedProject.evidenceFile}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-amber"
                      style={{ marginTop: 10, padding: '9px 16px', fontSize: '0.84rem' }}
                    >
                      <ExternalLink size={15} />
                      <span>Buka Dokumen Bukti Praktikum</span>
                    </a>
                  </div>
                ) : null}
              </div>
            ) : null}

            <div>
              <div
                className="font-mono"
                style={{ fontSize: '0.78rem', color: 'var(--cyan)', marginBottom: 8 }}
              >
                TEKNOLOGI &amp; KOMPONEN:
              </div>
              <div className="chip-list" style={{ marginTop: 0 }}>
                {selectedProject.stack.map((tech) => (
                  <span className="chip chip-cyan" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>,
            document.body
          )
        : null}
      {lightboxOpen && selectedProject?.evidenceImage ? (
        <PhotoLightbox
          photos={[
            {
              src: selectedProject.evidenceImage,
              caption: selectedProject.title,
            },
          ]}
          initialIndex={0}
          onClose={() => setLightboxOpen(false)}
        />
      ) : null}
    </section>
  );
}
