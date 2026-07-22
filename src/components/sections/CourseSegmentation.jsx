import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, GraduationCap, CheckCircle2, ArrowRight, Download, Sparkles } from 'lucide-react';
import { SectionContainer } from '../layout/SectionContainer';
import { SectionHeading } from '../layout/SectionHeading';
import { Button } from '../layout/Button';
import { Badge } from '../layout/Badge';
import { COURSE_CATEGORIES, COURSES_DATA } from '../../data/courses';

export function CourseSegmentation({ onOpenReferModal }) {
  const [activeCategory, setActiveCategory] = useState('All Programs');
  const [selectedCourseModal, setSelectedCourseModal] = useState(null);

  const filteredCourses = activeCategory === 'All Programs'
    ? COURSES_DATA
    : COURSES_DATA.filter((course) => course.category === activeCategory);

  return (
    <SectionContainer id="programs" background="bg">
      <SectionHeading
        badge="UNIVERSITY CERTIFIED COURSES"
        title="Executive Education"
        highlight="Program Catalog"
        subtitle="Select a program to master industry-leading tools and earn accredited credentials from premier institutions."
      />

      {/* Filter Tabs */}
      <div className="flex items-center justify-center gap-2 mb-10 overflow-x-auto no-scrollbar pb-2">
        {COURSE_CATEGORIES.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-2 text-xs font-semibold rounded-2xl transition-all duration-300 whitespace-nowrap cursor-pointer ${
              activeCategory === category
                ? 'bg-brand-primary text-white shadow-md shadow-brand-primary/25 scale-105'
                : 'bg-white text-brand-gray border border-slate-200 hover:border-brand-primary/40 hover:text-brand-dark'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Course Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        <AnimatePresence>
          {filteredCourses.map((course) => (
            <motion.div
              key={course.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="glass-card glass-card-hover rounded-3xl bg-white border border-slate-200/80 shadow-modern overflow-hidden flex flex-col justify-between group"
            >
              <div>
                {/* Course Header Banner Image */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-brand-dark/20 to-transparent flex flex-col justify-between p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-white/90 backdrop-blur-md text-brand-dark">
                        {course.category}
                      </span>
                      {course.popular && (
                        <Badge variant="amber" icon={Sparkles}>Popular</Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 text-white text-xs font-medium">
                      <GraduationCap className="w-4 h-4 text-brand-primary" />
                      <span>{course.university}</span>
                    </div>
                  </div>
                </div>

                {/* Course Main Body */}
                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs font-medium text-brand-gray mb-2.5">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-brand-primary" />
                      <span>{course.duration}</span>
                    </div>
                    <span>•</span>
                    <span>{course.format}</span>
                  </div>

                  <h3 className="text-lg font-bold text-brand-dark leading-snug mb-4 group-hover:text-brand-primary transition-colors">
                    {course.title}
                  </h3>

                  {/* Highlights Bullet List */}
                  <ul className="space-y-2 mb-5">
                    {course.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-brand-gray">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Course Footer Pricing & CTAs */}
              <div className="p-6 pt-0 border-t border-slate-100 mt-auto">
                <div className="py-3 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] text-brand-gray font-medium block">Program Fee</span>
                    <span className="text-xl font-bold text-brand-dark">{course.fee}</span>
                  </div>
                  <span className="text-[11px] font-semibold text-brand-primary bg-brand-tint px-2.5 py-0.5 rounded-lg border border-brand-primary/20">
                    {course.scholarship}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Button
                    variant="secondary"
                    size="sm"
                    icon={Download}
                    onClick={() => setSelectedCourseModal(course)}
                    className="text-xs"
                  >
                    Syllabus
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    icon={ArrowRight}
                    onClick={onOpenReferModal}
                    className="text-xs"
                  >
                    Apply Now
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Syllabus Modal Preview */}
      {selectedCourseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-dark/50 backdrop-blur-md">
          <div className="bg-white rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl border border-slate-200">
            <h3 className="text-lg font-bold text-brand-dark mb-1">{selectedCourseModal.title}</h3>
            <p className="text-xs text-brand-gray mb-4">Brochure & Curriculum syllabus download request</p>
            <div className="space-y-3 mb-6">
              <input type="text" placeholder="Your Full Name" className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 outline-none focus:border-brand-primary" />
              <input type="email" placeholder="Your Email Address" className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 outline-none focus:border-brand-primary" />
            </div>
            <div className="flex items-center gap-3">
              <Button variant="secondary" size="md" onClick={() => setSelectedCourseModal(null)} className="w-full">
                Close
              </Button>
              <Button variant="primary" size="md" onClick={() => setSelectedCourseModal(null)} className="w-full" icon={Download}>
                Download PDF
              </Button>
            </div>
          </div>
        </div>
      )}
    </SectionContainer>
  );
}
