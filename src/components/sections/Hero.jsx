import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, ArrowRight, Gift, Star, ShieldCheck, Sparkles, Award, Users, CheckCircle } from 'lucide-react';
import { Button } from '../layout/Button';
import { Badge } from '../layout/Badge';

export function Hero({ onOpenReferModal }) {
  return (
    <section className="relative pt-10 pb-20 md:pt-14 md:pb-24 bg-gradient-to-b from-brand-bg via-white to-brand-tint/40 overflow-hidden">
      {/* Decorative background radial blobs */}
      <div className="bg-blob w-[600px] h-[600px] bg-brand-primary/10 top-[-100px] left-[-100px]" />
      <div className="bg-blob w-[500px] h-[500px] bg-cyan-400/10 bottom-0 right-[-100px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Value Prop */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-tint border border-brand-primary/20 text-brand-primary shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-brand-primary" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                India's #1 Executive Tech & AI School
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-dark tracking-tight leading-snug">
              Advance Your Career with{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent">
                University-Certified
              </span>{' '}
              Tech & AI Programs
            </h1>

            {/* Subheadline */}
            <p className="text-base text-brand-gray max-w-2xl font-normal leading-relaxed">
              Master Data Science, AI, Product Management & Data Analytics with live online programs co-designed with top IITs, IIMs, and mentored by global industry leaders.
            </p>

            {/* Feature Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="flex items-center gap-2 text-sm font-medium text-brand-dark">
                <CheckCircle className="w-4 h-4 text-brand-primary shrink-0" />
                <span>Dual Certification from Top IITs & IIMs</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-medium text-brand-dark">
                <CheckCircle className="w-4 h-4 text-brand-primary shrink-0" />
                <span>Guaranteed 1-on-1 Career Mentorship</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-medium text-brand-dark">
                <CheckCircle className="w-4 h-4 text-brand-primary shrink-0" />
                <span>120% Average Alumni Salary Hike</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-medium text-brand-dark">
                <CheckCircle className="w-4 h-4 text-brand-primary shrink-0" />
                <span>450+ Active Hiring Partners</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-3 flex flex-wrap items-center gap-4">
              <Button
                variant="primary"
                size="lg"
                icon={ArrowRight}
                onClick={() => {
                  const el = document.getElementById('programs');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Explore Executive Programs
              </Button>

              <Button
                variant="secondary"
                size="lg"
                icon={Gift}
                onClick={onOpenReferModal}
                className="border-dashed border-brand-primary/40 bg-white"
              >
                Refer & Earn ₹15,000
              </Button>
            </div>

            {/* Social Proof Rating */}
            <div className="pt-3 flex items-center gap-4">
              <div className="flex -space-x-2">
                <img className="w-8 h-8 rounded-full border-2 border-white object-cover shadow-xs" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100" alt="Alumni" />
                <img className="w-8 h-8 rounded-full border-2 border-white object-cover shadow-xs" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100" alt="Alumni" />
                <img className="w-8 h-8 rounded-full border-2 border-white object-cover shadow-xs" src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100" alt="Alumni" />
                <img className="w-8 h-8 rounded-full border-2 border-white object-cover shadow-xs" src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=100" alt="Alumni" />
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="ml-1 text-xs font-semibold text-brand-dark">4.9/5</span>
                </div>
                <p className="text-xs text-brand-gray">Trusted by 25,000+ ambitious graduates</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Layered Hero Card Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            {/* Main Visual Glass Card */}
            <div className="relative rounded-3xl glass-card p-6 md:p-7 shadow-modern border border-slate-200/80 bg-white/90">
              {/* Top Card Badge */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-brand-primary/10 text-brand-primary flex items-center justify-center font-semibold">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-brand-dark">IIT Guwahati Certified</h3>
                    <p className="text-xs text-brand-gray">Executive PGP Cohort 2026</p>
                  </div>
                </div>
                <Badge variant="green" icon={ShieldCheck}>Verified</Badge>
              </div>

              {/* Card Image */}
              <div className="relative my-5 rounded-2xl overflow-hidden shadow-md group">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=600"
                  alt="Accredian Cohort Learning"
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/70 via-transparent to-transparent flex items-end p-4">
                  <span className="text-xs font-medium text-white bg-brand-primary/80 backdrop-blur-md px-3 py-1 rounded-full">
                    Live Weekend Interactive Cohorts
                  </span>
                </div>
              </div>

              {/* Stats Footer Chips */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="p-3 rounded-xl bg-brand-tint border border-brand-primary/10">
                  <span className="text-xs text-brand-gray font-medium block">Average Hike</span>
                  <span className="text-lg font-bold text-brand-primary">120% Jump</span>
                </div>
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
                  <span className="text-xs text-amber-700 font-medium block">Hiring Partners</span>
                  <span className="text-lg font-bold text-amber-900">450+ Global</span>
                </div>
              </div>
            </div>

            {/* Floating Badge 1: Top Right */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-5 -right-3 hidden sm:flex items-center gap-2.5 p-3 rounded-2xl glass-card shadow-lg bg-white border border-slate-200"
            >
              <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-semibold text-brand-dark block">Top 1% EdTech</span>
                <span className="text-[10px] text-brand-gray">Executive Institute</span>
              </div>
            </motion.div>

            {/* Floating Badge 2: Bottom Left */}
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -bottom-5 -left-3 hidden sm:flex items-center gap-2.5 p-3 rounded-2xl glass-card shadow-lg bg-white border border-slate-200"
            >
              <div className="w-8 h-8 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-semibold text-brand-dark block">25,000+ Alumni</span>
                <span className="text-[10px] text-brand-gray">Placed Worldwide</span>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
