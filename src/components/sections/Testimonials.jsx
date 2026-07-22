import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight, TrendingUp, Building2 } from 'lucide-react';
import { SectionContainer } from '../layout/SectionContainer';
import { SectionHeading } from '../layout/SectionHeading';
import { TESTIMONIALS_DATA } from '../../data/testimonials';

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);

  useEffect(() => {
    if (!isAutoplay) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isAutoplay]);

  const current = TESTIMONIALS_DATA[currentIndex];

  return (
    <SectionContainer id="testimonials" background="white">
      <SectionHeading
        badge="ALUMNI TRANSITION STORIES"
        title="Hear From Our"
        highlight="Successful Graduates"
        subtitle="Discover how Accredian alumni leveraged our university programs to land top roles at world-class tech companies."
      />

      <div className="max-w-4xl mx-auto relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.5 }}
            className="glass-card p-8 md:p-12 rounded-3xl bg-white border border-slate-200/80 shadow-modern relative"
          >
            {/* Top Quote Icon Accent */}
            <Quote className="w-12 h-12 text-brand-primary/15 absolute top-6 right-8 pointer-events-none" />

            <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
              {/* Alumni Avatar & Badge */}
              <div className="flex flex-col items-center shrink-0">
                <img
                  src={current.avatar}
                  alt={current.name}
                  className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md shadow-brand-primary/20 mb-3"
                />
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" />
                  {current.hike}
                </span>
              </div>

              {/* Quote & Profile Info */}
              <div className="flex-1 text-center md:text-left space-y-4">
                <div className="flex items-center justify-center md:justify-start gap-1">
                  {[...Array(current.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-lg md:text-xl font-medium text-brand-dark italic leading-relaxed">
                  "{current.quote}"
                </p>

                <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div>
                    <h4 className="text-lg font-bold text-brand-dark">{current.name}</h4>
                    <p className="text-xs font-semibold text-brand-primary">{current.program}</p>
                    <p className="text-xs text-brand-gray mt-0.5">{current.prevRole} ➔ <strong>{current.newRole}</strong></p>
                  </div>

                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-xs font-bold text-brand-dark">
                    <Building2 className="w-4 h-4 text-brand-primary" />
                    <span>Placed at {current.companyLogo}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Carousel Navigation Buttons */}
        <div className="mt-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {TESTIMONIALS_DATA.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setCurrentIndex(idx);
                  setIsAutoplay(false);
                }}
                className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
                  currentIndex === idx ? 'w-8 bg-brand-primary' : 'bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1));
                setIsAutoplay(false);
              }}
              className="p-2.5 rounded-full bg-white border border-slate-200 shadow-xs hover:bg-brand-tint hover:text-brand-primary text-slate-700 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => {
                setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
                setIsAutoplay(false);
              }}
              className="p-2.5 rounded-full bg-white border border-slate-200 shadow-xs hover:bg-brand-tint hover:text-brand-primary text-slate-700 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
