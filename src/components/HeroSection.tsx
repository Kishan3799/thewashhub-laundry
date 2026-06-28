'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { useBooking } from '@/context/BookingContext';

// Bubble data – varied sizes and durations for a naturalistic effect
const BUBBLES = [
  { size: 28, left: '8%', delay: 0, duration: 14 },
  { size: 52, left: '18%', delay: 2, duration: 18 },
  { size: 20, left: '28%', delay: 4, duration: 10 },
  { size: 64, left: '38%', delay: 1, duration: 16 },
  { size: 34, left: '48%', delay: 6, duration: 12 },
  { size: 72, left: '56%', delay: 3, duration: 20 },
  { size: 24, left: '65%', delay: 7, duration: 11 },
  { size: 48, left: '72%', delay: 2, duration: 15 },
  { size: 30, left: '80%', delay: 5, duration: 13 },
  { size: 60, left: '88%', delay: 0.5, duration: 17 },
  { size: 22, left: '93%', delay: 8, duration: 9 },
  { size: 40, left: '5%', delay: 9, duration: 19 },
  { size: 56, left: '33%', delay: 3.5, duration: 14 },
  { size: 26, left: '60%', delay: 6.5, duration: 11 },
  { size: 44, left: '75%', delay: 1.5, duration: 16 },
  { size: 36, left: '42%', delay: 4.5, duration: 13 },
  { size: 18, left: '55%', delay: 10, duration: 8 },
  { size: 50, left: '22%', delay: 7.5, duration: 15 },
];

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { openBooking } = useBooking();

  const scrollToVideo = () => {
    const el = document.getElementById('video-scrubber');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: '#0D1B2A' }}
    >
      {/* Bubble Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {BUBBLES.map((b, i) => (
          <div
            key={i}
            className="bubble"
            style={{
              width: b.size,
              height: b.size,
              left: b.left,
              bottom: '-10%',
              animationDuration: `${b.duration}s`,
              animationDelay: `${b.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Radial background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(79,172,254,0.07) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 md:px-8 max-w-4xl mx-auto">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <div
            className="h-px flex-1 max-w-[80px]"
            style={{ background: 'linear-gradient(to right, transparent, rgba(79,172,254,0.5))' }}
          />
          <span
            className="text-xs md:text-sm font-semibold tracking-[0.2em] uppercase text-blue/80"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            Premium Laundry Service
          </span>
          <div
            className="h-px flex-1 max-w-[80px]"
            style={{ background: 'linear-gradient(to left, transparent, rgba(79,172,254,0.5))' }}
          />
        </motion.div>

        {/* H1 */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
          className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight mb-6"
          style={{ fontFamily: 'var(--font-poppins)' }}
        >
          Your clothes,{' '}
          <span className="gradient-text">loved</span>{' '}
          <br className="hidden md:block" />
          and returned fresh
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
          className="text-base md:text-xl text-off-white/60 max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ fontFamily: 'var(--font-inter)' }}
        >
          From pickup at your door to perfect folds delivered back — we handle
          every step with expert care. Eco-friendly detergents. On-time
          guarantee. Premium quality, every time.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={scrollToVideo}
            className="group flex items-center gap-2.5 px-8 py-4 rounded-full gradient-bg text-navy text-sm md:text-base font-bold shadow-lg hover:shadow-blue/30 hover:scale-105 transition-all duration-200"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            See How It Works
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>
          <button
            onClick={() => openBooking()}
            className="flex items-center gap-2 px-8 py-4 rounded-full border border-blue/30 text-blue text-sm md:text-base font-semibold hover:border-blue/60 hover:bg-blue/5 transition-all duration-200"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            Book a Pickup
          </button>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-12 flex items-center justify-center gap-6 md:gap-10 flex-wrap"
        >
          {['12,000+ Happy Customers', '4.9★ Rating', '48h Turnaround', 'Eco-Friendly'].map((badge) => (
            <span
              key={badge}
              className="text-xs md:text-sm text-off-white/40"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              {badge}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={scrollToVideo}
      >
        <span
          className="text-xs tracking-widest uppercase text-off-white/30"
          style={{ fontFamily: 'var(--font-inter)' }}
        >
          Scroll to explore
        </span>
        <div className="scroll-indicator-dot">
          <ChevronDown size={20} className="text-blue/50" />
        </div>
      </motion.div>
    </section>
  );
}
