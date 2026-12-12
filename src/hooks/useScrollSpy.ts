'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Tracks which section is currently in view and returns its id.
 *
 * @param ids          Array of section element ids to observe (without the '#')
 * @param rootMargin   IntersectionObserver rootMargin — default trims the top
 *                     (navbar height) and bottom so only sections near the
 *                     upper viewport register as active.
 */
export function useScrollSpy(
  ids: string[],
  rootMargin = '-10% 0px -80% 0px',
): string {
  const [activeId, setActiveId] = useState<string>(ids[0] ?? '');
  // Keep a stable ref to the ids array so the effect doesn't re-run on every render
  const idsRef = useRef(ids);
  useEffect(() => {
    idsRef.current = ids;
  });

  useEffect(() => {
    const elements = idsRef.current
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [rootMargin]);

  return activeId;
}
