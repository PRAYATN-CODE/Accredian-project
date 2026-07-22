import React from 'react';
import { motion } from 'framer-motion';
import { Search, FileText, Laptop, Trophy } from 'lucide-react';
import { SectionContainer } from '../layout/SectionContainer';
import { SectionHeading } from '../layout/SectionHeading';

const STEPS = [
  {
    num: '01',
    title: 'Select Program',
    desc: 'Explore university-certified courses in AI, Data Science, and Product Management.',
    icon: Search,
  },
  {
    num: '02',
    title: 'Application & Scholarship',
    desc: 'Submit your profile for counseling evaluation and apply for financial grant assistance.',
    icon: FileText,
  },
  {
    num: '03',
    title: 'Live University Learning',
    desc: 'Attend live weekend interactive sessions led by top IIT faculty and industry leaders.',
    icon: Laptop,
  },
  {
    num: '04',
    title: 'Hiring Drive & Placement',
    desc: 'Get referred directly to 450+ recruiter partners with guaranteed interview calls.',
    icon: Trophy,
  },
];

export function HowItWorks() {
  return (
    <SectionContainer id="how-it-works" background="white">
      <SectionHeading
        badge="SIMPLE 4-STEP JOURNEY"
        title="How It Works"
        highlight="Your Learning Path"
        subtitle="From application to your dream tech role in four structured steps."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {STEPS.map((step, idx) => {
          const Icon = step.icon;

          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card glass-card-hover p-6 rounded-3xl bg-white border border-slate-200/80 shadow-modern text-center relative"
            >
              <div className="w-12 h-12 rounded-2xl bg-brand-primary/10 text-brand-primary flex items-center justify-center mx-auto mb-4 font-bold">
                <Icon className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                STEP {step.num}
              </span>
              <h3 className="text-lg font-bold text-brand-dark mt-3 mb-2">{step.title}</h3>
              <p className="text-xs text-brand-gray leading-relaxed">{step.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </SectionContainer>
  );
}
