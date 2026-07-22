import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Award } from 'lucide-react';
import { SectionContainer } from '../layout/SectionContainer';
import { SectionHeading } from '../layout/SectionHeading';
import { UNIVERSITY_PARTNERS, RECRUITER_PARTNERS } from '../../data/partners';

export function Partners() {
  return (
    <SectionContainer id="partners" background="white">
      <SectionHeading
        badge="ACCREDITATIONS & RECRUITERS"
        title="Backed by Top Universities &"
        highlight="Global Employers"
        subtitle="Earn credentials recognized globally by top academic institutions and Fortune 500 companies."
      />

      {/* University Academic Partners */}
      <div className="mb-16">
        <h3 className="text-center text-xs font-bold uppercase tracking-widest text-brand-gray mb-8">
          Official University Certification Partners
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {UNIVERSITY_PARTNERS.map((uni, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -4 }}
              className="glass-card p-6 rounded-2xl border border-slate-200/80 bg-white shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 rounded-2xl overflow-hidden mb-4 shadow-sm group-hover:scale-105 transition-transform">
                <img src={uni.logo} alt={uni.name} className="w-full h-full object-cover" />
              </div>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-brand-tint text-brand-primary mb-2">
                {uni.badge}
              </span>
              <h4 className="text-base font-bold text-brand-dark">{uni.name}</h4>
              <p className="text-xs text-brand-gray mt-1">{uni.type}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Infinite Recruiter Marquee */}
      <div>
        <h3 className="text-center text-xs font-bold uppercase tracking-widest text-brand-gray mb-6">
          Top Hiring Companies Hiring Accredian Graduates
        </h3>
        <div className="relative w-full overflow-hidden py-4 border-y border-slate-200/80 bg-brand-tint/40">
          <div className="flex gap-8 animate-marquee whitespace-nowrap">
            {[...RECRUITER_PARTNERS, ...RECRUITER_PARTNERS].map((partner, index) => (
              <div
                key={index}
                className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-white border border-slate-200 shadow-xs hover:border-brand-primary/40 transition-colors group cursor-default"
              >
                <div className="w-8 h-8 rounded-lg bg-brand-tint text-brand-primary flex items-center justify-center font-bold text-xs group-hover:bg-brand-primary group-hover:text-white transition-colors">
                  <Building2 className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-sm font-bold text-brand-dark block">{partner.name}</span>
                  <span className="text-[10px] text-brand-gray">{partner.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
