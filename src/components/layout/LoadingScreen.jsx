import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

export function LoadingScreen({ isLoading }) {
  if (!isLoading) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, repeat: Infinity, repeatType: 'reverse' }}
        className="flex items-center gap-3"
      >
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-brand-primary to-brand-accent flex items-center justify-center shadow-lg shadow-brand-primary/30">
          <GraduationCap className="w-8 h-8 text-white" />
        </div>
        <span className="text-3xl font-extrabold tracking-tight text-brand-dark">
          Accredian<span className="text-brand-primary">.</span>
        </span>
      </motion.div>

      <div className="mt-8 w-48 h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-full h-full bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent"
        />
      </div>

      <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-brand-gray">
        India's #1 Executive Tech School
      </p>
    </motion.div>
  );
}
