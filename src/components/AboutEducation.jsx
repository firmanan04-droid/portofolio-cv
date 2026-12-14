import { BookOpen, Compass, Cpu, GraduationCap, ShieldCheck, UserCheck } from 'lucide-react';
import { cvData } from '../data/cvData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const highlightIcons = [Cpu, Compass, ShieldCheck];

export default function AboutEducation() {
  const aboutRef = useScrollReveal('.reveal-item', 90);
  const eduRef = useScrollReveal('.reveal-item', 90);
  const { about } = cvData;

  return (
    <>
      {/* TENTANG SAYA */}
      <section id="tentang" className="section" ref={aboutRef}>
        <div className="container">
          <div className="section-header reveal-item">
            <span className="section-eyebrow">
              <UserCheck size={14} />
              Tentang Saya
            </span>
            <h2 className="section-title">Minat, Karakter &amp; Tujuan Karier</h2>
            <p className="section-subtitle">
              Menggabungkan ketangguhan kerja teknis lapangan dengan ketelitian manajemen jaringan modern.
            </p>
          </div>

          <div className="about-grid">
            <article className="about-prose glass-panel reveal-item">
              <h3>{about.title}</h3>
              {about.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </article>

            <div className="about-highlights">
              {about.highlights.map((item, idx) => {
                const Icon = highlightIcons[idx % highlightIcons.length];
                return (
                  <div className="highlight-item glass-card reveal-item" key={item.title} data-cursor="KARAKTER">
                    <div className={`icon-box ${idx === 1 ? 'icon-box-amber' : ''}`}>
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.05rem', marginBottom: 4 }}>{item.title}</h3>
                      <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)' }}>{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* PENDIDIKAN */}
      <section id="pendidikan" className="section" ref={eduRef}>
        <div className="container">
          <div className="section-header reveal-item">
            <span className="section-eyebrow">
              <GraduationCap size={14} />
              Riwayat Pendidikan
            </span>
            <h2 className="section-title">Fondasi Akademik Telekomunikasi</h2>
          </div>

          <div className="timeline">
            {cvData.education.map((edu) => (
              <div className="edu-card glass-panel reveal-item" key={edu.institution}>
                <div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
                    <span className="chip chip-cyan">{edu.period}</span>
                    <span className="chip chip-amber">{edu.status}</span>
                  </div>
                  <h3 style={{ fontSize: '1.45rem', marginBottom: 4 }}>{edu.institution}</h3>
                  <p style={{ color: 'var(--cyan)', fontWeight: 600, marginBottom: 12 }}>
                    {edu.degree}
                  </p>
                  <p style={{ color: 'var(--text-secondary)', maxWidth: 680 }}>
                    {edu.description}
                  </p>

                  <div style={{ marginTop: 20 }}>
                    <div
                      className="font-mono"
                      style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 8 }}
                    >
                      {edu.courseworkLabel || 'MATA KULIAH RELEVAN:'}
                    </div>
                    <div className="chip-list" style={{ marginTop: 0 }}>
                      {edu.coursework.map((course) => (
                        <span className="chip" key={course}>
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div
                  className="glass-card"
                  style={{
                    padding: 20,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    width: '100%',
                    minWidth: 0,
                    textAlign: 'center',
                  }}
                >
                  <div className="icon-box" style={{ width: 52, height: 52, marginBottom: 12 }}>
                    <BookOpen size={24} />
                  </div>
                  <div className="font-display" style={{ fontSize: '1.1rem', fontWeight: 700 }}>
                    {edu.levelBadge || 'Program Vokasi D4'}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: 4 }}>
                    {edu.location}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
