'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Phone, Mail, MapPin, Heart, Share2, Globe } from 'lucide-react';
import { useBooking } from '@/context/BookingContext';

export default function FooterCTA() {
  const { openBooking } = useBooking();
  return (
    <>
      {/* CTA Section */}
      <section
        id="book-now"
        className="relative overflow-hidden py-24 px-4 md:px-8 lg:px-16"
        style={{ background: '#0D1B2A' }}
      >
        {/* Glow orbs */}
        <div
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(79,172,254,0.08) 0%, transparent 70%)' }}
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(0,242,254,0.06) 0%, transparent 70%)' }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Eyebrow */}
            <div className="flex items-center justify-center gap-4 mb-6">
              <div
                className="h-px flex-1 max-w-[60px]"
                style={{ background: 'linear-gradient(to right, transparent, rgba(79,172,254,0.4))' }}
              />
              <span
                className="text-xs tracking-[0.2em] uppercase text-blue/70"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                Start Today
              </span>
              <div
                className="h-px flex-1 max-w-[60px]"
                style={{ background: 'linear-gradient(to left, transparent, rgba(79,172,254,0.4))' }}
              />
            </div>

            <h2
              className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              Ready for <span className="gradient-text">fresh clothes</span>?
            </h2>

            <p
              className="text-lg text-off-white/50 mb-10 max-w-xl mx-auto"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              Book your first pickup in under 60 seconds. No subscription required.
              Cancel anytime.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <button
                onClick={openBooking}
                className="group flex items-center gap-2.5 px-10 py-4 rounded-full gradient-bg text-navy text-base font-bold shadow-lg hover:opacity-90 hover:scale-105 transition-all duration-200"
                style={{ fontFamily: 'var(--font-poppins)' }}
              >
                Book Your First Pickup
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
              <a
                href="tel:+18009274482"
                className="flex items-center gap-2 px-10 py-4 rounded-full border border-blue/25 text-off-white/70 text-base font-semibold hover:border-blue/50 hover:text-blue transition-all duration-200"
                style={{ fontFamily: 'var(--font-poppins)' }}
              >
                <Phone size={16} />
                Call Us
              </a>
            </div>

            {/* Trust row */}
            <div className="flex items-center justify-center gap-3 flex-wrap">
              {['Free first pickup', 'No commitment', '48h turnaround', 'Eco-friendly'].map((badge) => (
                <span
                  key={badge}
                  className="text-xs px-3 py-1.5 rounded-full text-off-white/50"
                  style={{
                    border: '1px solid rgba(79,172,254,0.12)',
                    fontFamily: 'var(--font-inter)',
                  }}
                >
                  ✓ {badge}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="border-t px-4 md:px-8 lg:px-16 py-12"
        style={{
          background: '#0A1520',
          borderColor: 'rgba(79,172,254,0.1)',
        }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
            {/* Brand */}
            <div className="md:col-span-2">
              <div
                className="text-2xl font-black gradient-text mb-3"
                style={{ fontFamily: 'var(--font-poppins)' }}
              >
                The Wash Hub Laundry
              </div>
              <p
                className="text-sm text-off-white/40 mb-6 max-w-xs leading-relaxed"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                Premium door-to-door laundry and dry cleaning service.
                Trusted by over 12,000 customers across the city.
              </p>
              {/* Social links */}
              <div className="flex gap-3">
                {[Heart, Share2, Globe].map((Icon, i) => (
                  <button
                    key={i}
                    className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                    style={{
                      border: '1px solid rgba(79,172,254,0.2)',
                      background: 'rgba(79,172,254,0.05)',
                      color: 'rgba(248,250,251,0.5)',
                    }}
                    aria-label={`Social link ${i + 1}`}
                  >
                    <Icon size={15} />
                  </button>
                ))}
              </div>
            </div>

            {/* Links */}
            <div>
              <h4
                className="text-sm font-semibold text-off-white/80 mb-4 uppercase tracking-widest"
                style={{ fontFamily: 'var(--font-poppins)' }}
              >
                Services
              </h4>
              <ul className="flex flex-col gap-2.5">
                {['Wash & Fold', 'Dry Cleaning', 'Ironing & Press', 'Eco Wash', 'Express 24h'].map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-off-white/40 hover:text-blue transition-colors"
                      style={{ fontFamily: 'var(--font-inter)' }}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4
                className="text-sm font-semibold text-off-white/80 mb-4 uppercase tracking-widest"
                style={{ fontFamily: 'var(--font-poppins)' }}
              >
                Contact
              </h4>
              <ul className="flex flex-col gap-3">
                <li className="flex items-center gap-2 text-sm text-off-white/40" style={{ fontFamily: 'var(--font-inter)' }}>
                  <Phone size={14} className="text-blue/50 flex-shrink-0" />
                  +1 (800) WASH-HUB
                </li>
                <li className="flex items-center gap-2 text-sm text-off-white/40" style={{ fontFamily: 'var(--font-inter)' }}>
                  <Mail size={14} className="text-blue/50 flex-shrink-0" />
                  hello@thewashhub.com
                </li>
                <li className="flex items-start gap-2 text-sm text-off-white/40" style={{ fontFamily: 'var(--font-inter)' }}>
                  <MapPin size={14} className="text-blue/50 flex-shrink-0 mt-0.5" />
                  Serving all major city zones
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div
            className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
            style={{ borderTop: '1px solid rgba(79,172,254,0.08)' }}
          >
            <p
              className="text-xs text-off-white/25"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              © {new Date().getFullYear()} The Wash Hub Laundry. All rights reserved.
            </p>
            <div className="flex gap-5">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-xs text-off-white/25 hover:text-blue transition-colors"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
