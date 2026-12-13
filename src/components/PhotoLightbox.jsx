import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Download, X } from 'lucide-react';

export default function PhotoLightbox({ photos, initialIndex = 0, onClose }) {
  const validPhotos = (photos || []).filter((item) => item?.src);
  const [index, setIndex] = useState(initialIndex);

  useEffect(() => {
    setIndex(initialIndex);
  }, [initialIndex]);

  useEffect(() => {
    if (!validPhotos.length) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose?.();
      } else if (e.key === 'ArrowLeft' && validPhotos.length > 1) {
        setIndex((prev) => (prev - 1 + validPhotos.length) % validPhotos.length);
      } else if (e.key === 'ArrowRight' && validPhotos.length > 1) {
        setIndex((prev) => (prev + 1) % validPhotos.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [validPhotos.length, onClose]);

  if (!validPhotos.length) return null;

  const current = validPhotos[index] || validPhotos[0];
  const hasMultiple = validPhotos.length > 1;

  return createPortal(
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={current.caption || 'Pratinjau foto'}
      onClick={onClose}
    >
      <div className="lightbox-frame" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="btn btn-glass lightbox-close"
          aria-label="Tutup foto"
          onClick={onClose}
        >
          <X size={20} />
        </button>

        {hasMultiple ? (
          <button
            type="button"
            className="btn btn-glass lightbox-nav lightbox-prev"
            aria-label="Foto sebelumnya"
            onClick={() => setIndex((prev) => (prev - 1 + validPhotos.length) % validPhotos.length)}
          >
            <ChevronLeft size={22} />
          </button>
        ) : null}

        <img
          src={current.src}
          alt={current.caption || 'Foto dokumentasi'}
          className="lightbox-img"
        />

        {hasMultiple ? (
          <button
            type="button"
            className="btn btn-glass lightbox-nav lightbox-next"
            aria-label="Foto berikutnya"
            onClick={() => (
              setIndex((prev) => (prev + 1) % validPhotos.length)
            )}
          >
            <ChevronRight size={22} />
          </button>
        ) : null}

        {current.caption || hasMultiple || current.downloadUrl ? (
          <div className="lightbox-caption glass-pill">
            {current.caption ? <span>{current.caption}</span> : null}
            {hasMultiple ? (
              <span className="font-mono lightbox-counter">
                {index + 1} / {validPhotos.length}
              </span>
            ) : null}
            {current.downloadUrl ? (
              <a
                href={current.downloadUrl}
                download
                className="lightbox-download"
              >
                <Download size={14} />
                <span>Simpan</span>
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>,
    document.body
  );
}
