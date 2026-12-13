import { useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import { Wrench } from 'lucide-react';
import { cvData } from '../data/cvData';

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState('semua');
  const gridRef = useRef(null);

  const filteredSkills =
    activeCategory === 'semua'
      ? cvData.skills
      : cvData.skills.filter((skill) => skill.category === activeCategory);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    anime({
      targets: grid.querySelectorAll('.skill-card'),
      opacity: [0, 1],
      translateY: [18, 0],
      scale: [0.97, 1],
      duration: 520,
      delay: anime.stagger(55),
      easing: 'easeOutExpo',
    });
  }, [activeCategory]);

  return (
    <section id="keahlian" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Wrench size={14} />
            Keahlian Teknis &amp; Nonteknis
          </span>
          <h2 className="section-title">Kompetensi Jaringan, Fiber Optik &amp; Digital</h2>
          <p className="section-subtitle">
            Pilih kategori untuk memfilter keterampilan teknis lapangan, administrasi sistem, hingga kepemimpinan tim.
          </p>
        </div>

        <div className="filter-tabs" role="tablist" aria-label="Filter kategori keahlian">
          {cvData.skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              className={`filter-tab ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="skills-grid" ref={gridRef}>
          {filteredSkills.map((skill) => (
            <article className="skill-card glass-card" key={skill.title}>
              <div className="skill-card-head">
                <div>
                  <h3 style={{ fontSize: '1.12rem', marginBottom: 2 }}>{skill.title}</h3>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    {skill.subtitle}
                  </span>
                </div>
              </div>

              <div className="chip-list" style={{ marginTop: 0 }}>
                {skill.items.map((item) => (
                  <span className="chip" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
