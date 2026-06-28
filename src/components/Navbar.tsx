'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import clsx from 'clsx';
import { useBooking } from '@/context/BookingContext';

const navLinks = [
  { label: 'How It Works', href: '#how-it-works', isAnchor: true },
  { label: 'Reviews', href: '#reviews', isAnchor: true },
  { label: 'Pricing', href: '/pricing', isAnchor: false },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { openBooking } = useBooking();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleAnchorClick = (href: string) => {
    setMenuOpen(false);
    // If we're on a different page, navigate home first then scroll
    if (window.location.pathname !== '/') {
      window.location.href = `/${href}`;
      return;
    }
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav
        className={clsx('fixed top-0 left-0 right-0 z-[100] transition-all duration-300')}
        style={{
          background: 'rgba(13,27,42,0.88)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          borderBottom: scrolled
            ? '1px solid rgba(79,172,254,0.2)'
            : '1px solid rgba(79,172,254,0.08)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-0.5 group"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            <span className="text-2xl font-black gradient-text tracking-tight">The Wash</span>
            <span className="text-2xl font-light text-off-white/80 tracking-tight ml-1.5">Hub</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) =>
              link.isAnchor ? (
                <button
                  key={link.label}
                  onClick={() => handleAnchorClick(link.href)}
                  className="text-sm font-medium tracking-widest uppercase text-off-white/70 hover:text-blue transition-colors duration-200"
                  style={{ letterSpacing: '0.08em' }}
                >
                  {link.label}
                </button>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm font-medium tracking-widest uppercase text-off-white/70 hover:text-blue transition-colors duration-200"
                  style={{ letterSpacing: '0.08em' }}
                >
                  {link.label}
                </Link>
              )
            )}
            <button
              onClick={openBooking}
              className="px-5 py-2.5 rounded-full text-sm font-semibold gradient-bg text-navy hover:opacity-90 transition-all duration-200 hover:scale-105 shadow-lg"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              Book Now
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden p-2 text-off-white/80 hover:text-blue transition-colors"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Full-Screen Overlay Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[200] flex flex-col"
            style={{ background: '#0D1B2A' }}
          >
            <div className="flex items-center justify-between px-6 h-16">
              <span
                className="text-2xl font-black gradient-text"
                style={{ fontFamily: 'var(--font-poppins)' }}
              >
                The Wash Hub
              </span>
              <button
                onClick={() => setMenuOpen(false)}
                className="p-2 text-off-white/80 hover:text-blue"
                aria-label="Close menu"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center gap-10 px-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.label}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1, duration: 0.35 }}
                >
                  {link.isAnchor ? (
                    <button
                      onClick={() => handleAnchorClick(link.href)}
                      className="text-4xl font-semibold text-off-white hover:text-blue transition-colors"
                      style={{ fontFamily: 'var(--font-poppins)' }}
                    >
                      {link.label}
                    </button>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="text-4xl font-semibold text-off-white hover:text-blue transition-colors"
                      style={{ fontFamily: 'var(--font-poppins)' }}
                    >
                      {link.label}
                    </Link>
                  )}
                </motion.div>
              ))}
              <motion.button
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.35 }}
                onClick={() => { setMenuOpen(false); openBooking(); }}
                className="mt-6 px-10 py-4 rounded-full text-xl font-bold gradient-bg text-navy hover:opacity-90 transition-all"
                style={{ fontFamily: 'var(--font-poppins)' }}
              >
                Book Now
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
