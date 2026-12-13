import { useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import { CheckCircle2 } from 'lucide-react';
import CursorTracker from './components/CursorTracker';
import ParallaxBackdrop from './components/ParallaxBackdrop';
import Navbar from './components/Navbar';
import WelcomeSection from './components/WelcomeSection';
import Hero from './components/Hero';
import SignalMarquee from './components/SignalMarquee';
import AboutEducation from './components/AboutEducation';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import CertificatesSection from './components/CertificatesSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [toastMessage, setToastMessage] = useState('');
  const toastRef = useRef(null);

  const showToast = (msg) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return undefined;
    if (toastRef.current) {
      anime({
        targets: toastRef.current,
        translateY: [20, 0],
        opacity: [0, 1],
        duration: 320,
        easing: 'easeOutExpo',
      });
    }
    const timer = setTimeout(() => setToastMessage(''), 3200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  return (
    <>
      <ParallaxBackdrop />
      <CursorTracker />

      <div className="app-shell">
        <Navbar />
        <main>
          <WelcomeSection />
          <Hero />
          <SignalMarquee />
          <AboutEducation />
          <SkillsSection />
          <ExperienceSection />
          <ProjectsSection />
          <CertificatesSection />
          <ContactSection onNotify={showToast} />
        </main>
        <Footer />
      </div>

      {toastMessage ? (
        <div ref={toastRef} className="toast glass-panel" role="status" aria-live="polite">
          <CheckCircle2 size={18} color="#FB7185" />
          <span>{toastMessage}</span>
        </div>
      ) : null}
    </>
  );
}
