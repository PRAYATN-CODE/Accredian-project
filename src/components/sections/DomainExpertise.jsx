import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, LayoutGrid, BarChart3, Award, ArrowRight, Check } from 'lucide-react';
import { SectionContainer } from '../layout/SectionContainer';
import { SectionHeading } from '../layout/SectionHeading';
import { DOMAINS_DATA } from '../../data/domains';

const iconMap = {
  BrainCircuit,
  LayoutGrid,
  BarChart3,
  Award,
};

export function DomainExpertise() {
  return (
    <SectionContainer id="domains" background="white">
      <SectionHeading
        badge="SPECIALIZED DOMAINS"
        title="High-Growth Executive"
        highlight="Domain Tracks"
        subtitle="Explore domain-specific programs structured to meet high market demand across top enterprise tech sectors."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {DOMAINS_DATA.map((domain, index) => {
          const IconComponent = iconMap[domain.iconName] || BrainCircuit;

          return (
            <motion.div
              key={domain.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card glass-card-hover p-6 rounded-3xl bg-white border border-slate-200/80 shadow-modern flex flex-col justify-between group"
            >
              <div>
                {/* Circular Gradient Icon Container */}
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-brand-primary via-brand-secondary to-brand-accent text-white flex items-center justify-center shadow-md shadow-brand-primary/25 mb-6 group-hover:scale-110 transition-transform">
                  <IconComponent className="w-7 h-7" />
                </div>

                <h3 className="text-xl font-bold text-brand-dark mb-2">{domain.title}</h3>
                <p className="text-xs text-brand-gray leading-relaxed mb-4">{domain.description}</p>

                {/* Key Skills Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {domain.skills.map((skill, i) => (
                    <span key={i} className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-brand-tint text-brand-primary border border-brand-primary/10">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer Stat & Action Link */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                  {domain.stats}
                </span>
                <a
                  href="#programs"
                  className="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-brand-primary text-slate-600 group-hover:text-white flex items-center justify-center transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionContainer>
  );
}
