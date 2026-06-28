'use client';

import { useEffect, useRef, useState } from 'react';

interface ProgressRailProps {
  steps: { label: string; sectionId: string }[];
}

export default function ProgressRail({ steps }: ProgressRailProps) {
  const [activeStep, setActiveStep] = useState(0);
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const targets = steps.map((s) => document.getElementById(s.sectionId));

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = steps.findIndex((s) => s.sectionId === entry.target.id);
            if (idx !== -1) setActiveStep(idx);
          }
        });
      },
      { threshold: 0.4 }
    );

    targets.forEach((el) => {
      if (el) observerRef.current?.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, [steps]);

  const handleDotClick = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className="fixed z-50 hidden md:flex flex-col items-center gap-0"
      style={{
        left: '2.5rem',
        top: '50%',
        transform: 'translateY(-50%)',
      }}
      aria-label="Step progress navigation"
    >
      {steps.map((step, i) => {
        const isDone = i < activeStep;
        const isActive = i === activeStep;
        const isHovered = hoveredStep === i;

        return (
          <div key={step.sectionId} className="relative flex flex-col items-center">
            {/* Connector line above (except for first) */}
            {i > 0 && (
              <div
                className="w-px transition-all duration-500"
                style={{
                  height: '28px',
                  background: isDone || isActive
                    ? 'linear-gradient(to bottom, rgba(79,172,254,0.6), rgba(79,172,254,0.3))'
                    : 'rgba(79,172,254,0.12)',
                }}
              />
            )}

            {/* Dot */}
            <button
              onClick={() => handleDotClick(step.sectionId)}
              onMouseEnter={() => setHoveredStep(i)}
              onMouseLeave={() => setHoveredStep(null)}
              aria-label={`Go to step ${i + 1}: ${step.label}`}
              className="relative transition-all duration-300"
              style={{
                width: isActive ? 14 : 10,
                height: isActive ? 14 : 10,
                borderRadius: '50%',
                background: isActive
                  ? 'linear-gradient(135deg,#4FACFE,#00F2FE)'
                  : isDone
                  ? 'rgba(79,172,254,0.45)'
                  : 'transparent',
                border: isActive
                  ? 'none'
                  : `1.5px solid rgba(79,172,254,${isDone ? '0.5' : '0.25'})`,
                boxShadow: isActive
                  ? '0 0 10px rgba(79,172,254,0.6), 0 0 20px rgba(79,172,254,0.3)'
                  : 'none',
              }}
            >
              {/* Hover + active label */}
              {(isHovered || isActive) && (
                <div
                  className="absolute left-5 top-1/2 -translate-y-1/2 pointer-events-none whitespace-nowrap"
                  style={{ minWidth: 90 }}
                >
                  <span
                    className="text-xs font-medium px-2.5 py-1 rounded-full"
                    style={{
                      fontFamily: 'var(--font-inter)',
                      background: 'rgba(13,27,42,0.9)',
                      border: `1px solid rgba(79,172,254,${isActive ? '0.4' : '0.2'})`,
                      color: isActive ? '#4FACFE' : 'rgba(248,250,251,0.6)',
                      backdropFilter: 'blur(8px)',
                    }}
                  >
                    {step.label}
                  </span>
                </div>
              )}
            </button>

            {/* Connector line below (except for last) */}
            {i < steps.length - 1 && (
              <div
                className="w-px transition-all duration-500"
                style={{
                  height: '28px',
                  background: isDone
                    ? 'linear-gradient(to bottom, rgba(79,172,254,0.3), rgba(79,172,254,0.6))'
                    : 'rgba(79,172,254,0.12)',
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
