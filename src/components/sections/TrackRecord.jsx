import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Users, Building2, TrendingUp, Star } from 'lucide-react';
import { SectionContainer } from '../layout/SectionContainer';
import { SectionHeading } from '../layout/SectionHeading';
import { TRACK_RECORD_STATS } from '../../data/stats';
import { useCounter } from '../../hooks/useCounter';

const iconMap = {
  Users,
  Building2,
  TrendingUp,
  Star,
};

function StatCard({ stat, index, inView }) {
  const IconComponent = iconMap[stat.iconName] || Users;
  const count = useCounter(stat.numericValue, 2000, true, inView);

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative glass-card glass-card-hover p-6 md:p-7 rounded-3xl bg-white/90 border border-slate-200/80 shadow-modern flex flex-col justify-between"
    >
      {/* Icon Badge */}
      <div className="flex items-center justify-between mb-5">
        <div
          className="w-11 h-11 rounded-2xl flex items-center justify-center shadow-xs"
          style={{ backgroundColor: `${stat.accentColor}15`, color: stat.accentColor }}
        >
          <IconComponent className="w-5 h-5" />
        </div>
        <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
          Verified Outcome
        </span>
      </div>

      {/* Numeric Stat */}
      <div>
        <div className="text-3xl sm:text-4xl font-bold text-brand-dark tracking-tight">
          {stat.id === 4 ? count.toFixed(1) : count.toLocaleString()}
          <span className="text-brand-primary">{stat.suffix}</span>
        </div>
        <h3 className="mt-2 text-base font-semibold text-brand-dark">{stat.label}</h3>
        <p className="mt-1 text-xs text-brand-gray">{stat.subtext}</p>
      </div>
    </motion.div>
  );
}

export function TrackRecord() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: '-60px' });

  return (
    <SectionContainer id="track-record" background="bg">
      <div ref={containerRef}>
        <SectionHeading
          badge="PROVEN TRACK RECORD"
          title="Transforming Careers with"
          highlight="Unmatched Results"
          subtitle="Our rigorous academic framework and industry partnerships deliver proven, industry-validated career outcomes."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRACK_RECORD_STATS.map((stat, index) => (
            <StatCard key={stat.id} stat={stat} index={index} inView={isInView} />
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
