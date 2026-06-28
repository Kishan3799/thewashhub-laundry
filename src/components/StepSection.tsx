'use client';

import { motion } from 'framer-motion';
import clsx from 'clsx';

interface StepSectionProps {
  stepNumber: string;
  tag: string;
  title: string;
  accentWord: string;
  description: string;
  details: string[];
  icon: string;
  visualLabel: string;
  visualSub: string;
  reverse?: boolean;
  id?: string;
}

export default function StepSection({
  stepNumber,
  tag,
  title,
  accentWord,
  description,
  details,
  icon,
  visualLabel,
  visualSub,
  reverse = false,
  id,
}: StepSectionProps) {
  // Replace accentWord in title with gradient version
  const renderTitle = () => {
    if (!accentWord || !title.includes(accentWord)) {
      return <>{title}</>;
    }
    const parts = title.split(accentWord);
    return (
      <>
        {parts[0]}
        <span className="gradient-text">{accentWord}</span>
        {parts[1]}
      </>
    );
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.1 },
    },
  };

  const detailVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.4 } },
  };

  return (
    <section
      id={id}
      className="relative min-h-screen flex items-center overflow-hidden py-20 md:py-0"
      style={{ background: '#0D1B2A' }}
    >
      {/* Ghost step number background */}
      <div
        className="absolute select-none pointer-events-none font-black text-off-white/[0.03] z-0"
        style={{
          fontSize: 'clamp(5rem, 18vw, 16rem)',
          fontFamily: 'var(--font-poppins)',
          top: '50%',
          left: reverse ? 'auto' : '-2%',
          right: reverse ? '-2%' : 'auto',
          transform: 'translateY(-50%)',
          lineHeight: 1,
          userSelect: 'none',
        }}
        aria-hidden="true"
      >
        {stepNumber}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 md:px-8 lg:px-16">
        <div
          className={clsx(
            'grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 lg:gap-24 items-center',
            reverse && 'md:[&>*:first-child]:order-2 md:[&>*:last-child]:order-1'
          )}
        >
          {/* Text Block */}
          <motion.div
            initial={{ x: reverse ? 60 : -60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="flex flex-col gap-6"
          >
            {/* Tag badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full w-fit"
              style={{
                border: '1px solid rgba(79,172,254,0.3)',
                background: 'rgba(79,172,254,0.06)',
              }}
            >
              <span
                className="text-xs font-semibold tracking-widest uppercase text-blue"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                {tag}
              </span>
            </div>

            {/* Title */}
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-black leading-tight"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              {renderTitle()}
            </h2>

            {/* Description */}
            <p
              className="text-base md:text-lg leading-relaxed"
              style={{
                color: 'rgba(248,250,251,0.6)',
                fontFamily: 'var(--font-inter)',
              }}
            >
              {description}
            </p>

            {/* Detail items */}
            <motion.ul
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              className="flex flex-col gap-3 mt-2"
            >
              {details.map((detail) => (
                <motion.li
                  key={detail}
                  variants={detailVariants}
                  className="flex items-center gap-3"
                >
                  <div
                    className="w-2 h-2 rounded-full flex-shrink-0 gradient-bg"
                    style={{ boxShadow: '0 0 6px rgba(79,172,254,0.5)' }}
                  />
                  <span
                    className="text-sm md:text-base text-off-white/70"
                    style={{ fontFamily: 'var(--font-inter)' }}
                  >
                    {detail}
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Visual Card */}
          <motion.div
            initial={{ x: reverse ? -60 : 60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
            className="flex justify-center md:justify-end"
          >
            <div
              className="group relative flex flex-col items-center justify-center gap-6 rounded-3xl transition-all duration-300 hover:scale-105 cursor-default"
              style={{
                width: 'clamp(240px, 40vw, 340px)',
                height: 'clamp(240px, 40vw, 340px)',
                background: '#152336',
                border: '1px solid rgba(79,172,254,0.1)',
                boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
              }}
            >
              {/* Glow on hover */}
              <div
                className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  boxShadow: '0 0 60px rgba(79,172,254,0.08)',
                  border: '1px solid rgba(79,172,254,0.2)',
                }}
                aria-hidden="true"
              />

              {/* Icon frosted glass box */}
              <div
                className="w-24 h-24 rounded-2xl flex items-center justify-center text-5xl"
                style={{
                  background: 'rgba(79,172,254,0.08)',
                  border: '1px solid rgba(79,172,254,0.2)',
                  backdropFilter: 'blur(8px)',
                  boxShadow: '0 8px 32px rgba(79,172,254,0.1)',
                }}
              >
                {icon}
              </div>

              {/* Label */}
              <div className="text-center px-6">
                <p
                  className="font-bold text-lg gradient-text"
                  style={{ fontFamily: 'var(--font-poppins)' }}
                >
                  {visualLabel}
                </p>
                <p
                  className="text-sm text-off-white/40 mt-1"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  {visualSub}
                </p>
              </div>

              {/* Corner accent */}
              <div
                className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-xs font-black gradient-text"
                style={{
                  background: 'rgba(79,172,254,0.08)',
                  border: '1px solid rgba(79,172,254,0.2)',
                  fontFamily: 'var(--font-poppins)',
                }}
              >
                {stepNumber}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
