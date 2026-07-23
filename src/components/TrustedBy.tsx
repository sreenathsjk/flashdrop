import React from 'react';
import { TRUSTED_LOGOS } from '../data/mockData';
import { Award, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const TrustedBy: React.FC = () => {
  return (
    <section className="py-12 border-y border-white/5 bg-[#08090d]/90 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <div className="flex items-center justify-center sm:justify-start gap-2 text-yellow-400 text-xs font-mono-tech tracking-widest uppercase font-extrabold mb-1">
              <Award className="w-4 h-4 text-yellow-400" /> Trusted By Industry Leaders
            </div>
            <p className="text-xs text-neutral-400">
              Chosen by Fortune 500 brands, royal wedding planners & luxury venues globally.
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs font-medium text-neutral-300">
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> 100% On-Time Guarantee</span>
            <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-pink-400" /> Commercial Rights</span>
          </div>
        </div>
      </div>

      {/* Infinite Logo Marquee */}
      <div className="relative w-full overflow-hidden flex items-center py-2">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#08090d] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#08090d] to-transparent z-10 pointer-events-none"></div>

        <div className="animate-marquee flex items-center gap-12 sm:gap-16">
          {[...TRUSTED_LOGOS, ...TRUSTED_LOGOS, ...TRUSTED_LOGOS].map((logo, index) => (
            <div
              key={index}
              className="flex items-center gap-3 px-6 py-2.5 rounded-xl bg-white/[0.02] border border-white/5 hover:border-yellow-400/40 transition-all cursor-default group"
            >
              <div className="w-2 h-2 rounded-full bg-yellow-400/40 group-hover:bg-yellow-400 transition-colors"></div>
              <span className="font-display font-bold text-sm tracking-widest text-neutral-400 group-hover:text-yellow-300 transition-colors uppercase whitespace-nowrap">
                {logo}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

