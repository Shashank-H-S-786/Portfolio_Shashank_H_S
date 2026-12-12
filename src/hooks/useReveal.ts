'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from './useReducedMotion';

/**
 * Attaches an IntersectionObserver to the returned ref.
 * When the element enters the viewport, adds the class "is-visible"
 * (which pairs with the .reveal CSS class to trigger the fade-slide-in).
 * Fires once only, then unobserves.
 */
export function useReveal<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Under reduced-motion: show immediately, skip observer
    if (reduced) {
      el.classList.add('is-visible');
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible');
          observer.unobserve(el);
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced]);

  return ref;
}
