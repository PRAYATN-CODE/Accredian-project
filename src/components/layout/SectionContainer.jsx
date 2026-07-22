import React from 'react';
import { motion } from 'framer-motion';
import { fadeUp } from '../../utils/animations';

export function SectionContainer({
  id,
  children,
  background = 'white',
  className = '',
  containerClassName = '',
}) {
  const bgStyles = {
    white: 'bg-white',
    bg: 'bg-brand-bg',
    tint: 'bg-brand-tint',
    gradient: 'bg-gradient-to-b from-white via-brand-tint/60 to-brand-bg',
  };

  return (
    <section
      id={id}
      className={`relative py-16 md:py-24 overflow-hidden ${bgStyles[background]} ${className}`}
    >
      {/* Decorative subtle background radial glow */}
      <div className="bg-blob w-96 h-96 bg-brand-primary/5 top-0 left-1/2 -translate-x-1/2" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={fadeUp}
        className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${containerClassName}`}
      >
        {children}
      </motion.div>
    </section>
  );
}
