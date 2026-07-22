import React, { useState } from 'react';
import { GraduationCap, Mail, Phone, MapPin, Send, CheckCircle2, Share2, Globe, MessageSquare, ExternalLink, ArrowUpRight } from 'lucide-react';

export function Footer({ onOpenReferModal }) {
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setEmailSubmitted(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-brand-dark text-white pt-16 pb-12 relative overflow-hidden">
      {/* Subtle Background Radial Glow */}
      <div className="bg-blob w-[500px] h-[500px] bg-brand-primary/10 top-0 right-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-primary to-brand-accent flex items-center justify-center shadow-md">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-white">
                Accredian<span className="text-brand-primary">.</span>
              </span>
            </div>
            <p className="text-sm text-slate-300 max-w-sm leading-relaxed">
              India's premier executive education institute specializing in Data Science, Artificial Intelligence, Product Management, and Data Analytics in partnership with top IITs and global universities.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <a href="#" aria-label="Share" className="w-9 h-9 rounded-full bg-slate-800 hover:bg-brand-primary flex items-center justify-center text-slate-300 hover:text-white transition-colors">
                <Share2 className="w-4 h-4" />
              </a>
              <a href="#" aria-label="Website" className="w-9 h-9 rounded-full bg-slate-800 hover:bg-brand-primary flex items-center justify-center text-slate-300 hover:text-white transition-colors">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" aria-label="Community" className="w-9 h-9 rounded-full bg-slate-800 hover:bg-brand-primary flex items-center justify-center text-slate-300 hover:text-white transition-colors">
                <MessageSquare className="w-4 h-4" />
              </a>
              <a href="#" aria-label="External" className="w-9 h-9 rounded-full bg-slate-800 hover:bg-brand-primary flex items-center justify-center text-slate-300 hover:text-white transition-colors">
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Programs */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400">Executive Programs</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><a href="#programs" className="hover:text-brand-primary transition-colors flex items-center gap-1">Data Science & AI <ArrowUpRight className="w-3 h-3 text-slate-500" /></a></li>
              <li><a href="#programs" className="hover:text-brand-primary transition-colors flex items-center gap-1">Product Management <ArrowUpRight className="w-3 h-3 text-slate-500" /></a></li>
              <li><a href="#programs" className="hover:text-brand-primary transition-colors flex items-center gap-1">Data Analytics & BI <ArrowUpRight className="w-3 h-3 text-slate-500" /></a></li>
              <li><a href="#programs" className="hover:text-brand-primary transition-colors flex items-center gap-1">Executive MBA <ArrowUpRight className="w-3 h-3 text-slate-500" /></a></li>
              <li><a href="#programs" className="hover:text-brand-primary transition-colors flex items-center gap-1">Generative AI <ArrowUpRight className="w-3 h-3 text-slate-500" /></a></li>
            </ul>
          </div>

          {/* Col 3: Accredian Edge */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400">Why Accredian</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><a href="#track-record" className="hover:text-brand-primary transition-colors">Track Record</a></li>
              <li><a href="#partners" className="hover:text-brand-primary transition-colors">University Partners</a></li>
              <li><a href="#accredian-edge" className="hover:text-brand-primary transition-colors">Accredian Edge</a></li>
              <li><a href="#cat-framework" className="hover:text-brand-primary transition-colors">CAT Framework</a></li>
              <li><button onClick={onOpenReferModal} className="hover:text-brand-primary transition-colors text-left cursor-pointer">Refer & Earn ₹15,000</button></li>
              <li><a href="#faq" className="hover:text-brand-primary transition-colors">Student FAQs</a></li>
            </ul>
          </div>

          {/* Col 4: Newsletter & Contact */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400">Stay Updated</h4>
            <p className="text-xs text-slate-400">Get scholarship alerts & career guidebooks delivered to your inbox.</p>
            {emailSubmitted ? (
              <div className="flex items-center gap-2 p-3 bg-emerald-950/60 border border-emerald-800 text-emerald-300 rounded-xl text-xs">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                <span>Subscribed! Check your inbox.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="Enter email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary outline-none"
                  />
                  <button type="submit" className="absolute right-1.5 top-1.5 p-1.5 rounded-lg bg-brand-primary hover:bg-brand-secondary text-white transition-colors cursor-pointer">
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}

            <div className="pt-3 space-y-2 text-xs text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                <span>Executive Office: Accredian Tower, Tech Park, Gurugram, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-primary shrink-0" />
                <span>admissions@accredian.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-primary shrink-0" />
                <span>+91 8000 123 456</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} Accredian Learning Private Limited. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Refund Policy</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
