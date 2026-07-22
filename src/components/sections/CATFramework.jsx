import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Code2, Rocket, CheckCircle2 } from 'lucide-react';
import { SectionContainer } from '../layout/SectionContainer';
import { SectionHeading } from '../layout/SectionHeading';
import { CAT_FRAMEWORK_DATA } from '../../data/cat';

const iconMap = {
  GraduationCap,
  Code2,
  Rocket,
};

export function CATFramework() {
  return (
    <SectionContainer id="cat-framework" background="tint">
      <SectionHeading
        badge="THE CAT METHODOLOGY"
        title="Our Proven CAT Framework for"
        highlight="Career Acceleration"
        subtitle="A 3-pillar learning framework engineered to transition ambitious learners into high-impact tech leaders."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
        {CAT_FRAMEWORK_DATA.map((pillar, index) => {
          const IconComponent = iconMap[pillar.iconName] || GraduationCap;

          return (
            <motion.div
              key={pillar.letter}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="glass-card glass-card-hover p-7 rounded-3xl bg-white/95 border border-slate-200/80 shadow-modern relative flex flex-col justify-between group"
            >
              <div>
                {/* Large Letter Badge */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-brand-primary via-brand-secondary to-brand-accent text-white flex items-center justify-center font-bold text-xl shadow-md shadow-brand-primary/20 group-hover:scale-105 transition-transform">
                    {pillar.letter}
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-brand-tint text-brand-primary border border-brand-primary/20">
                    {pillar.metrics}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-brand-dark mb-1">{pillar.title}</h3>
                <p className="text-xs font-medium text-brand-primary mb-3">{pillar.subtitle}</p>
                <p className="text-sm text-brand-gray leading-relaxed mb-5">{pillar.description}</p>

                {/* Points checklist */}
                <div className="space-y-2 pt-4 border-t border-slate-100">
                  {pillar.points.map((pt, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-medium text-brand-dark">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionContainer>
  );
}
