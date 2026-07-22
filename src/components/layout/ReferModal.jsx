import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Gift, Sparkles, CheckCircle2, User, Mail, Phone, BookOpen, Send } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Button } from './Button';

export function ReferModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    referrerName: '',
    referrerEmail: '',
    refereeName: '',
    refereeEmail: '',
    refereePhone: '',
    program: 'Executive PGP in Data Science & AI',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setStep(2);

    // Trigger celebratory confetti
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch (err) {
      // fallback
    }
  };

  const handleReset = () => {
    setStep(1);
    setFormData({
      referrerName: '',
      referrerEmail: '',
      refereeName: '',
      refereeEmail: '',
      refereePhone: '',
      program: 'Executive PGP in Data Science & AI',
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-brand-dark/50 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl shadow-brand-primary/20 border border-slate-200 overflow-hidden"
        >
          {/* Header Bar */}
          <div className="bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent p-6 text-white relative">
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3">
              <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
                <Gift className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                  Accredian Referral Reward Program
                </span>
                <h3 className="text-xl font-bold">Refer a Friend & Earn ₹15,000</h3>
              </div>
            </div>
          </div>

          {/* Modal Body */}
          <div className="p-6 md:p-8">
            {step === 1 ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-1">
                      Your Full Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-brand-gray absolute left-3 top-3" />
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.referrerName}
                        onChange={(e) => setFormData({ ...formData, referrerName: e.target.value })}
                        className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-slate-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-1">
                      Your Email
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-brand-gray absolute left-3 top-3" />
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={formData.referrerEmail}
                        onChange={(e) => setFormData({ ...formData, referrerEmail: e.target.value })}
                        className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-slate-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none"
                      />
                    </div>
                  </div>
                </div>

                <hr className="border-slate-100 my-2" />

                <div>
                  <label className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-1">
                    Friend's Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-brand-gray absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      placeholder="Jane Smith"
                      value={formData.refereeName}
                      onChange={(e) => setFormData({ ...formData, refereeName: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-slate-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-1">
                      Friend's Email
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-brand-gray absolute left-3 top-3" />
                      <input
                        type="email"
                        required
                        placeholder="jane@example.com"
                        value={formData.refereeEmail}
                        onChange={(e) => setFormData({ ...formData, refereeEmail: e.target.value })}
                        className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-slate-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-1">
                      Friend's Phone
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-brand-gray absolute left-3 top-3" />
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.refereePhone}
                        onChange={(e) => setFormData({ ...formData, refereePhone: e.target.value })}
                        className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-slate-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-1">
                    Select Recommended Program
                  </label>
                  <div className="relative">
                    <BookOpen className="w-4 h-4 text-brand-gray absolute left-3 top-3" />
                    <select
                      value={formData.program}
                      onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-slate-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none bg-white"
                    >
                      <option value="Executive PGP in Data Science & AI">Executive PGP in Data Science & AI</option>
                      <option value="Global Advanced Certificate in Product Management">Global Advanced Certificate in Product Management</option>
                      <option value="Executive Program in Data Analytics">Executive Program in Data Analytics</option>
                      <option value="Executive MBA in Technology Leadership">Executive MBA in Technology Leadership</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2">
                  <Button type="submit" variant="primary" size="lg" className="w-full" icon={Send}>
                    Submit Referral & Claim Bonus
                  </Button>
                </div>
              </form>
            ) : (
              <div className="text-center py-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="text-2xl font-bold text-brand-dark">Referral Submitted Successfully!</h4>
                <p className="text-sm text-brand-gray max-w-sm mx-auto">
                  We have sent an exclusive scholarship invitation to <strong>{formData.refereeEmail}</strong>. You will receive your ₹15,000 cash reward as soon as your friend enrolls!
                </p>
                <div className="pt-4">
                  <Button onClick={handleReset} variant="secondary" size="md">
                    Done & Close
                  </Button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
