import React from 'react';
import { motion } from 'framer-motion';
import { Laptop, PieChart, UserCheck, GraduationCap, CheckCircle } from 'lucide-react';
import { SectionContainer } from '../layout/SectionContainer';
import { SectionHeading } from '../layout/SectionHeading';
import { WHO_SHOULD_JOIN_DATA } from '../../data/whoShouldJoin';

const iconMap = {
  Laptop,
  PieChart,
  UserCheck,
  GraduationCap,
};

export function WhoShouldJoin() {
  return (
    <SectionContainer id="who-should-join" background="white">
      <SectionHeading
        badge="TARGET AUDIENCE"
        title="Who Should Join"
        highlight="Accredian Programs"
        subtitle="Designed specifically to empower professionals across various career stages seeking strategic upskilling."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {WHO_SHOULD_JOIN_DATA.map((item, index) => {
          const IconComponent = iconMap[item.iconName] || Laptop;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card glass-card-hover p-6 rounded-3xl bg-white border border-slate-200/80 shadow-modern flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-brand-tint text-brand-primary flex items-center justify-center font-bold">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-brand-dark">{item.role}</h3>
                <span className="text-xs font-semibold text-brand-primary block mb-3">{item.subtitle}</span>
                <p className="text-xs text-brand-gray leading-relaxed mb-4">{item.description}</p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-emerald-700">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span>Tailored Curriculum Track</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionContainer>
  );
}
