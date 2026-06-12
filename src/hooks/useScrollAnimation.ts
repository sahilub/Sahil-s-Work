import { useEffect, useRef, RefObject } from 'react';

export function useScrollAnimation<T extends HTMLElement>(
  threshold = 0.15,
  rootMargin = '0px 0px -50px 0px'
): RefObject<T> {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Trigger progress bars within this element
            const bars = entry.target.querySelectorAll<HTMLElement>('.progress-bar');
            bars.forEach((bar) => {
              bar.classList.add('animate');
            });
          }
        });
      },
      { threshold, rootMargin }
    );

    const children = el.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    children.forEach((child) => observer.observe(child));

    // Also observe the element itself if it has reveal class
    if (
      el.classList.contains('reveal') ||
      el.classList.contains('reveal-left') ||
      el.classList.contains('reveal-right') ||
      el.classList.contains('reveal-scale')
    ) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return ref;
}

export function useSectionAnimation(): RefObject<HTMLElement> {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const revealEls = entry.target.querySelectorAll(
              '.reveal, .reveal-left, .reveal-right, .reveal-scale'
            );
            revealEls.forEach((child, i) => {
              setTimeout(() => child.classList.add('visible'), i * 80);
            });

            const bars = entry.target.querySelectorAll<HTMLElement>('.progress-bar');
            bars.forEach((bar, i) => {
              setTimeout(() => bar.classList.add('animate'), 300 + i * 100);
            });
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}
