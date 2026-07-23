import React from 'react';
import { Check, X, Zap, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export const WhyFlashCut: React.FC = () => {
  const comparisons = [
    {
      feature: 'Photo Delivery Speed',
      traditional: '2 to 6 Weeks Delay',
      flashcut: 'Real-Time (15 Sec - Live)',
      isHighlight: true
    },
    {
      feature: 'Instagram / TikTok Reels',
      traditional: '7-14 Days After Event',
      flashcut: 'Delivered On-Site (60 Mins)',
      isHighlight: true
    },
    {
      feature: 'Guest Photo Access',
      traditional: 'Manual ZIP drive search or Email links',
      flashcut: 'Instant Face-Recognition QR Code',
      isHighlight: true
    },
    {
      feature: 'Color Grading & Retouching',
      traditional: 'Manual Lightroom batching',
      flashcut: 'Custom LUT Color Engine + Pro Retouch',
      isHighlight: false
    },
    {
      feature: 'Live Camera View',
      traditional: 'Back of camera LCD screen only',
      flashcut: 'Real-Time iPad Wireless Tethering',
      isHighlight: false
    },
    {
      feature: 'On-Site Photo Printing',
      traditional: 'Extra cost / Slow inkjet lab',
      flashcut: 'Sub-8 Second Dye-Sub Printing Bar',
      isHighlight: false
    },
    {
      feature: 'Pricing Transparency',
      traditional: 'Hidden fees, per-photo upcharges',
      flashcut: 'Upfront Fixed All-Inclusive Pricing',
      isHighlight: true
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-[#08090d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-xs font-mono-tech uppercase tracking-widest mb-4">
            <Zap className="w-3.5 h-3.5 text-yellow-400" />
            <span>The FlashCut Advantage</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Traditional Photography{' '}
            <span className="text-neutral-500 line-through">VS</span>{' '}
            <span className="bg-gradient-to-r from-yellow-300 via-amber-400 to-orange-400 bg-clip-text text-transparent">
              FLASHCUT
            </span>
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            See why high-profile clients, brides, and corporate brands choose FlashCut over outdated traditional agency setups.
          </p>
        </div>

        {/* Comparison Table Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-3xl overflow-hidden border border-white/10 shadow-2xl max-w-5xl mx-auto"
        >
          <div className="grid grid-cols-12 bg-black/60 border-b border-white/10 p-4 sm:p-6 text-xs sm:text-sm font-bold font-mono-tech">
            <div className="col-span-5 text-neutral-300 uppercase tracking-wider">Feature / Capability</div>
            <div className="col-span-3 text-neutral-500 uppercase tracking-wider">Traditional Shoot</div>
            <div className="col-span-4 text-yellow-400 font-black uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-yellow-400" /> FLASHCUT
            </div>
          </div>

          <div className="divide-y divide-white/5">
            {comparisons.map((item, idx) => (
              <div 
                key={idx}
                className={`grid grid-cols-12 p-4 sm:p-6 items-center text-xs sm:text-sm transition-colors ${
                  item.isHighlight ? 'bg-yellow-500/[0.04]' : 'hover:bg-white/[0.02]'
                }`}
              >
                <div className="col-span-5 font-semibold text-white flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-yellow-400"></span>
                  {item.feature}
                </div>

                <div className="col-span-3 text-neutral-400 flex items-center gap-1.5 line-through decoration-red-500/50">
                  <X className="w-4 h-4 text-red-400 shrink-0 hidden sm:inline" />
                  <span>{item.traditional}</span>
                </div>

                <div className="col-span-4 text-yellow-300 font-bold flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-yellow-400 text-black font-extrabold flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span className="bg-gradient-to-r from-yellow-300 via-amber-300 to-orange-300 bg-clip-text text-transparent font-extrabold">
                    {item.flashcut}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

