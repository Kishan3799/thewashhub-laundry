'use client';

import { useEffect, useRef } from 'react';

/**
 * useLenis — a hook to access the Lenis smooth scroll instance
 * Attach to the window or use the returned ref for scroll-linked effects.
 *
 * This is a lightweight hook; Lenis itself is initialized in LenisProvider.
 * Use this hook when you need to trigger a scroll to a specific position.
 */
export function useLenis() {
  const lenisRef = useRef<unknown>(null);

  useEffect(() => {
    // Lenis is initialized in LenisProvider and stored on the RAF loop
    // This hook is a placeholder for future lenis instance access
    return () => {};
  }, []);

  const scrollTo = (target: string | number | HTMLElement, options?: { offset?: number; duration?: number }) => {
    const el =
      typeof target === 'string' ? document.querySelector(target) : target;
    if (el && el instanceof HTMLElement) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' });
    }
  };

  return { scrollTo, lenisRef };
}
