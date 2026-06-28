'use client';

import { useEffect, useRef } from 'react';

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<unknown>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    // Disable Lenis on mobile for native scroll performance
    if (window.innerWidth < 768) return;

    let lenis: {
      raf: (time: number) => void;
      destroy: () => void;
    };

    const initLenis = async () => {
      try {
        const LenisModule = await import('lenis');
        const Lenis = LenisModule.default;
        lenis = new Lenis({
          duration: 1.4,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          infinite: false,
        });

        lenisRef.current = lenis;

        const raf = (time: number) => {
          lenis.raf(time);
          rafRef.current = requestAnimationFrame(raf);
        };

        rafRef.current = requestAnimationFrame(raf);
      } catch (e) {
        console.warn('Lenis failed to initialize:', e);
      }
    };

    initLenis();

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (lenis) lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
