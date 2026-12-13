import { useEffect, useRef } from 'react';
import anime from 'animejs';

export function useScrollReveal(selector = '.reveal-item', staggerDelay = 85) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return undefined;

    const targets = el.querySelectorAll(selector);
    if (!targets.length) return undefined;

    let hasAnimated = false;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            hasAnimated = true;
            anime({
              targets,
              translateY: [28, 0],
              opacity: [0, 1],
              duration: 780,
              delay: anime.stagger(staggerDelay),
              easing: 'easeOutExpo',
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [selector, staggerDelay]);

  return ref;
}
