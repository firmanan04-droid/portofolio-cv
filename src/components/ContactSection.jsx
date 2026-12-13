import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageSquare,
  Send,
} from 'lucide-react';
import { cvData } from '../data/cvData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function ContactSection({ onNotify }) {
  const contactRef = useScrollReveal('.reveal-item', 90);
  const { contact } = cvData;

  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      onNotify?.('Alamat email berhasil disalin ke papan klip.');
      setTimeout(() => setCopied(false), 2200);
    } catch {
      onNotify?.(`Silakan salin email secara manual: ${contact.email}`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      form.subject.trim() || `Kontak Portofolio dari ${form.name || 'Pengunjung'}`
    );
    const body = encodeURIComponent(
      `Halo Moh Maulana Firmansyah,\n\nNama: ${form.name}\nEmail: ${form.email}\n\nPesan:\n${form.message}\n`
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    onNotify?.('Membuka aplikasi email Anda dengan draf pesan siap kirim.');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="kontak" className="section" ref={contactRef}>
      <div className="container">
        <div className="section-header reveal-item">
          <span className="section-eyebrow">
            <MessageSquare size={14} />
            Kontak Profesional
          </span>
          <h2 className="section-title">Mari Terhubung &amp; Berkolaborasi</h2>
          <p className="section-subtitle">
            Hubungi saya untuk diskusi peluang kerja, magang teknik jaringan, kolaborasi proyek telekomunikasi, maupun pertanyaan akademik.
          </p>
        </div>

        <div className="contact-grid">
          {/* Daftar Kontak Aman (tanpa nomor telepon/WhatsApp pribadi) */}
          <div className="contact-info-list">
            <div className="contact-item glass-card reveal-item" data-cursor="SALIN">
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div className="icon-box">
                  <Mail size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Email</div>
                  <a
                    href={`mailto:${contact.email}`}
                    style={{ fontWeight: 600, color: 'var(--text-primary)' }}
                  >
                    {contact.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                className="btn btn-glass"
                style={{ padding: '8px 14px', fontSize: '0.82rem' }}
                onClick={handleCopyEmail}
                aria-label="Salin alamat email"
              >
                {copied ? <Check size={15} color="#34D399" /> : <Copy size={15} />}
                <span>{copied ? 'Disalin' : 'Salin'}</span>
              </button>
            </div>

            <div className="contact-item glass-card reveal-item">
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div className="icon-box icon-box-amber">
                  <MapPin size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Domisili</div>
                  <div style={{ fontWeight: 600 }}>{contact.location}</div>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item glass-card reveal-item"
                data-cursor="GITHUB"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Github size={19} color="#FB7185" />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>GitHub</div>
                    {contact.githubPlaceholder ? (
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                        Isi username
                      </div>
                    ) : null}
                  </div>
                </div>
                <ExternalLink size={15} color="#E7CDD2" />
              </a>

              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item glass-card reveal-item"
                data-cursor="LINKEDIN"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Linkedin size={19} color="#FB7185" />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>LinkedIn</div>
                    {contact.linkedinPlaceholder ? (
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                        Isi username
                      </div>
                    ) : null}
                  </div>
                </div>
                <ExternalLink size={15} color="#E7CDD2" />
              </a>
            </div>
          </div>

          {/* Form Kirim Pesan Front-end */}
          <form className="contact-form glass-panel reveal-item" onSubmit={handleSubmit}>
            <h3 style={{ fontSize: '1.25rem' }}>Kirim Pesan Langsung</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: -8 }}>
              Formulir ini akan menyiapkan draf pesan di aplikasi email Anda secara langsung tanpa menyimpan data di server.
            </p>

            <div className="form-group">
              <label htmlFor="contact-name" className="form-label">
                Nama Lengkap
              </label>
              <input
                id="contact-name"
                type="text"
                required
                className="form-input"
                placeholder="Masukkan nama Anda"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email" className="form-label">
                Alamat Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                className="form-input"
                placeholder="nama@perusahaan.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-subject" className="form-label">
                Subjek
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                className="form-input"
                placeholder="Misal: Peluang Network Engineer / Kolaborasi"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message" className="form-label">
                Pesan
              </label>
              <textarea
                id="contact-message"
                required
                className="form-textarea"
                placeholder="Tuliskan pesan Anda di sini..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>

            <button type="submit" className="btn btn-primary" data-cursor="KIRIM">
              <Send size={16} />
              <span>Kirim via Email</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
