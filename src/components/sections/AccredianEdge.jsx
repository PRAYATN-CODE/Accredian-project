import React from 'react';
import { motion } from 'framer-motion';
import { UserCheck, BookOpenCheck, FolderGit2, Target, Briefcase, ChevronRight } from 'lucide-react';
import { SectionContainer } from '../layout/SectionContainer';
import { SectionHeading } from '../layout/SectionHeading';
import { ACCREDIAN_EDGE_STEPS } from '../../data/edge';

const iconMap = {
  UserCheck,
  BookOpenCheck,
  FolderGit2,
  Target,
  Briefcase,
};

export function AccredianEdge() {
  return (
    <SectionContainer id="accredian-edge" background="tint">
      <SectionHeading
        badge="THE ACCREDIAN EDGE"
        title="5-Stage Career Transition"
        highlight="Ecosystem"
        subtitle="Our structured end-to-end framework bridges the gap between traditional learning and enterprise hiring."
      />

      <div className="relative max-w-5xl mx-auto">
        {/* Central Connecting Animated Line (Desktop) */}
        <div className="hidden lg:block absolute left-1/2 top-10 bottom-10 w-0.5 -translate-x-1/2 bg-gradient-to-b from-brand-primary via-brand-secondary to-brand-accent/40" />

        <div className="space-y-12 lg:space-y-16">
          {ACCREDIAN_EDGE_STEPS.map((item, index) => {
            const IconComponent = iconMap[item.iconName] || Briefcase;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col lg:flex-row items-center ${
                  isEven ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Node Icon (Center) */}
                <div className="relative z-10 w-14 h-14 rounded-2xl bg-white border-2 border-brand-primary shadow-lg shadow-brand-primary/20 flex items-center justify-center text-brand-primary font-bold mb-4 lg:mb-0 lg:mx-auto shrink-0">
                  <IconComponent className="w-6 h-6" />
                </div>

                {/* Step Content Card */}
                <div className={`w-full lg:w-[calc(50%-40px)] glass-card p-6 md:p-8 rounded-3xl bg-white/95 border border-slate-200/80 shadow-modern glass-card-hover`}>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-brand-tint text-brand-primary">
                      STAGE {item.step}
                    </span>
                    <ChevronRight className="w-4 h-4 text-brand-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-brand-dark mb-2">{item.title}</h3>
                  <p className="text-sm text-brand-gray leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionContainer>
  );
}
