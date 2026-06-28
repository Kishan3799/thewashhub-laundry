'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const STATS = [
  { value: '12,000+', label: 'Happy Customers' },
  { value: '99.4%', label: 'On-time Delivery' },
  { value: '4.9★', label: 'Average Rating' },
  { value: '48h', label: 'Turnaround Time' },
];

const TESTIMONIALS = [
  {
    name: 'Sarah M.',
    role: 'Working Professional',
    text: "The Wash Hub has completely changed my routine. My clothes come back perfectly folded and smelling amazing. The driver is always on time — I've been a customer for 8 months and never had an issue.",
    rating: 5,
    avatar: 'S',
  },
  {
    name: 'James K.',
    role: 'Father of Three',
    text: 'With three kids, laundry was taking over my weekends. Now I just drop a bag outside and get perfectly clean clothes back. The eco-friendly detergents are a huge bonus for our family.',
    rating: 5,
    avatar: 'J',
  },
  {
    name: 'Priya L.',
    role: 'Hotel Manager',
    text: 'We use The Wash Hub for all our staff uniforms. The hotel-quality folding and consistent results are exactly what we need. Professional, reliable, and genuinely premium.',
    rating: 5,
    avatar: 'P',
  },
];

export default function HappyCustomer() {
  return (
    <section
      id="reviews"
      className="relative min-h-screen flex flex-col items-center justify-center py-24 px-4 md:px-8 lg:px-16 overflow-hidden"
      style={{ background: '#0D1B2A' }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(79,172,254,0.04) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl w-full mx-auto text-center">
        {/* Bouncing emoji */}
        <div
          className="text-5xl mb-6 inline-block"
          style={{ animation: 'bounce_slow 2s ease-in-out infinite' }}
          aria-hidden="true"
        >
          🎉
        </div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl lg:text-6xl font-black mb-6"
          style={{ fontFamily: 'var(--font-poppins)' }}
        >
          You&rsquo;re a{' '}
          <span className="gradient-text">Happy Customer</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-lg text-off-white/50 mb-16 max-w-xl mx-auto"
          style={{ fontFamily: 'var(--font-inter)' }}
        >
          Thousands of people trust us with their most important clothes, every week.
        </motion.p>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="flex flex-col items-center gap-2"
            >
              <span
                className="text-4xl md:text-5xl font-black gradient-text"
                style={{ fontFamily: 'var(--font-poppins)' }}
              >
                {stat.value}
              </span>
              <span
                className="text-sm text-off-white/50 uppercase tracking-widest"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Section divider */}
        <div
          className="w-full h-px mb-16"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(79,172,254,0.2), transparent)' }}
        />

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="group relative flex flex-col gap-4 p-6 md:p-8 rounded-2xl text-left transition-all duration-300 hover:scale-105"
              style={{
                background: '#152336',
                border: '1px solid rgba(79,172,254,0.1)',
                boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
              }}
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ boxShadow: '0 0 40px rgba(79,172,254,0.06)', border: '1px solid rgba(79,172,254,0.15)' }}
                aria-hidden="true"
              />

              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star
                    key={j}
                    size={14}
                    className="fill-current"
                    style={{ color: '#4FACFE' }}
                  />
                ))}
              </div>

              {/* Quote */}
              <p
                className="text-sm md:text-base leading-relaxed text-off-white/70 flex-1"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 mt-2 pt-4" style={{ borderTop: '1px solid rgba(79,172,254,0.1)' }}>
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold gradient-bg text-navy flex-shrink-0"
                  style={{ fontFamily: 'var(--font-poppins)' }}
                >
                  {t.avatar}
                </div>
                <div>
                  <p
                    className="text-sm font-semibold text-off-white"
                    style={{ fontFamily: 'var(--font-poppins)' }}
                  >
                    {t.name}
                  </p>
                  <p
                    className="text-xs text-off-white/40"
                    style={{ fontFamily: 'var(--font-inter)' }}
                  >
                    {t.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
