import { ArrowUp } from 'lucide-react';
import { cvData } from '../data/cvData';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <div style={{ color: 'var(--text-primary)', fontWeight: 600, marginBottom: 4 }}>
            {cvData.profile.name} Personal Digital CV
          </div>
        </div>

        <a href="#profil" className="btn btn-glass" style={{ padding: '9px 16px', fontSize: '0.84rem' }} data-cursor="ATAS">
          <ArrowUp size={15} />
          <span>Kembali ke Atas</span>
        </a>
      </div>
    </footer>
  );
}
