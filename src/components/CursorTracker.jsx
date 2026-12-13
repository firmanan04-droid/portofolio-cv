import { useEffect, useRef, useState } from 'react';
import anime from 'animejs';

export default function CursorTracker() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [isActive, setIsActive] = useState(false);
  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      return undefined;
    }

    setEnabled(true);

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { x: target.x, y: target.y };
    let rafId = null;

    const handleMouseMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      setVisible(true);

      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }

      const card = e.target.closest('.glass-card');
      if (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--card-mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--card-my', `${e.clientY - rect.top}px`);
      }

      const interactive = e.target.closest('a, button, [role="button"]');
      setIsActive(Boolean(interactive));
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    const handleMouseDown = (e) => {
      if (ringRef.current) {
        anime.remove(ringRef.current);
        anime({
          targets: ringRef.current,
          scale: [1, 0.85, 1.06, 1],
          duration: 320,
          easing: 'easeOutQuad',
        });
      }

      const ripple = document.createElement('div');
      ripple.className = 'cursor-ripple';
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      document.body.appendChild(ripple);

      anime({
        targets: ripple,
        scale: [0.6, 2.4],
        opacity: [0.5, 0],
        duration: 460,
        easing: 'easeOutExpo',
        complete: () => ripple.remove(),
      });
    };

    const animateRing = () => {
      ringPos.x += (target.x - ringPos.x) * 0.16;
      ringPos.y += (target.y - ringPos.y) * 0.16;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;
      }
      rafId = window.requestAnimationFrame(animateRing);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mousedown', handleMouseDown);
    rafId = window.requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mousedown', handleMouseDown);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!enabled || !ringRef.current) return;
    anime({
      targets: ringRef.current,
      width: isActive ? 38 : 28,
      height: isActive ? 38 : 28,
      marginLeft: isActive ? -19 : -14,
      marginTop: isActive ? -19 : -14,
      duration: 240,
      easing: 'easeOutExpo',
    });
  }, [isActive, enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        className="cursor-dot"
        style={{ opacity: visible ? 0.85 : 0 }}
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        className={`cursor-ring ${isActive ? 'is-active' : ''}`}
        style={{ opacity: visible ? 0.75 : 0 }}
        aria-hidden="true"
      />
    </>
  );
}
