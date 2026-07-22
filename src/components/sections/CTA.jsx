import { ArrowRight, CheckCircle2, Gift, Sparkles } from 'lucide-react';
import { Button } from '../layout/Button';

export function CTA({ onOpenReferModal }) {
  return (
    <section className="relative py-20 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 md:p-14 rounded-3xl bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent text-white border border-white shadow-2xl text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8">

          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wider backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Exclusive Referral & Scholarship Program</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              Refer a Friend & Earn <span className="text-amber-300">₹15,000</span> Cash Reward
            </h2>

            <p className="text-base text-blue-100 font-normal leading-relaxed">
              Help your peers elevate their tech careers with IIT-certified executive programs while unlocking guaranteed monetary referral rewards.
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2 text-xs font-semibold text-white/90">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-300" />
                <span>Instant Cash Transfer</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-300" />
                <span>Scholarship for Referee</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-300" />
                <span>No Referral Limit</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0 w-full sm:w-auto">
            <Button
              variant="secondary"
              size="lg"
              icon={Gift}
              onClick={onOpenReferModal}
              className="bg-white text-brand-primary hover:bg-slate-100 shadow-xl"
            >
              Refer Now & Earn
            </Button>
            <Button
              variant="outline"
              size="lg"
              icon={ArrowRight}
              onClick={() => {
                const el = document.getElementById('programs');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="border-white text-white hover:bg-white/10"
            >
              Explore Programs
            </Button>
          </div>

        </div>
      </div>
    </section>
  );
}
