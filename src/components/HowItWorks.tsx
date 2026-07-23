import React, { useState } from 'react';
import { Upload, MessageSquare, Wand2, CheckCircle2, Download, Sparkles, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const HowItWorks: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      step: '01',
      title: 'Send Your Clips',
      sub: 'Drop Raw Footage via WhatsApp or Drive',
      desc: 'Drop raw footage, video clips, or shoot assets directly via WhatsApp or Google Drive link.',
      icon: Upload,
      detail: 'Instant acknowledgment & quick file intake.',
      badge: 'Step 1 • Drop Clips',
      accentColor: 'from-yellow-400 to-amber-500',
      textColor: 'text-yellow-400'
    },
    {
      step: '02',
      title: 'Discuss the Style',
      sub: 'Reference Reels, Vibe & Music Direction',
      desc: 'Share reference reels, vibe preferences, transition ideas, and music direction with our team.',
      icon: MessageSquare,
      detail: 'Direct alignment with lead creative editor.',
      badge: 'Step 2 • Creative Sync',
      accentColor: 'from-orange-400 to-pink-500',
      textColor: 'text-orange-400'
    },
    {
      step: '03',
      title: 'We Edit',
      sub: 'Cinematic Edit + Motion + Sound Design',
      desc: 'Our video creators apply professional color grading, speed ramps, motion graphics, and sound design.',
      icon: Wand2,
      detail: '4K 60fps vertical reel render.',
      badge: 'Step 3 • Master Edit',
      accentColor: 'from-pink-500 to-rose-500',
      textColor: 'text-pink-400'
    },
    {
      step: '04',
      title: 'Review & Refine',
      sub: 'Request Tweaks Until It Feels Perfect',
      desc: 'Review the preview and request adjustments until the reel matches your vision completely.',
      icon: CheckCircle2,
      detail: 'Fast turnarounds on revision requests.',
      badge: 'Step 4 • Final Tweaks',
      accentColor: 'from-emerald-400 to-teal-500',
      textColor: 'text-emerald-400'
    },
    {
      step: '05',
      title: 'Instant Delivery',
      sub: 'HD/4K Export Ready to Post & Go Viral',
      desc: 'Get your uncompressed HD/4K reel delivered straight to WhatsApp or AirDrop, ready to dominate feeds.',
      icon: Download,
      detail: 'Delivered ready to post instantly.',
      badge: 'Step 5 • Ready to Viral',
      accentColor: 'from-yellow-400 via-orange-400 to-emerald-400',
      textColor: 'text-amber-300'
    }
  ];

  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden bg-[#08090d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-xs font-mono-tech uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
            <span>Seamless Process</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            How FlashCut Delivers{' '}
            <span className="bg-gradient-to-r from-yellow-300 via-amber-400 to-orange-400 bg-clip-text text-transparent">
              Speed & Perfection
            </span>
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            From booking your shoot to receiving 4K retouched photos on your phone in real-time. Experience the 5-step FlashCut workflow.
          </p>
        </div>

        {/* Step Selector Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-12">
          {steps.map((s, idx) => {
            const IconComp = s.icon;
            const isActive = activeStep === idx;
            return (
              <button
                key={s.step}
                onClick={() => setActiveStep(idx)}
                className={`p-4 rounded-2xl text-left transition-all border cursor-pointer relative overflow-hidden ${
                  isActive
                    ? 'bg-[#151722] border-yellow-400/60 shadow-xl shadow-yellow-500/10 scale-105'
                    : 'bg-white/[0.03] hover:bg-white/5 border-white/5 text-neutral-400'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`font-mono-tech font-extrabold text-lg ${isActive ? s.textColor : 'text-neutral-500'}`}>
                    {s.step}
                  </span>
                  <IconComp className={`w-5 h-5 ${isActive ? s.textColor : 'text-neutral-500'}`} />
                </div>
                <h4 className={`font-bold text-xs sm:text-sm ${isActive ? 'text-white' : 'text-neutral-300'}`}>
                  {s.title}
                </h4>
              </button>
            );
          })}
        </div>

        {/* Active Step Content Showcase */}
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-white/10 relative overflow-hidden shadow-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="max-w-3xl mx-auto space-y-6"
            >
              <span className={`inline-block px-3.5 py-1 rounded-full bg-black/60 border border-yellow-400/30 ${steps[activeStep].textColor} text-xs font-mono-tech font-bold uppercase tracking-wider`}>
                {steps[activeStep].badge}
              </span>

              <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-white">
                {steps[activeStep].title}:{' '}
                <span className={`bg-gradient-to-r ${steps[activeStep].accentColor} bg-clip-text text-transparent`}>
                  {steps[activeStep].sub}
                </span>
              </h3>

              <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
                {steps[activeStep].desc}
              </p>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3 text-xs text-neutral-200">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>{steps[activeStep].detail}</span>
              </div>

              <div className="flex items-center gap-4 pt-2">
                <button
                  onClick={() => setActiveStep((prev) => (prev + 1) % steps.length)}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-yellow-400 via-amber-400 to-orange-500 text-black font-extrabold text-xs shadow-lg shadow-yellow-500/20 flex items-center gap-2 hover:scale-105 transition-all cursor-pointer"
                >
                  <span>Next Step ({activeStep === 4 ? 'Loop' : `0${activeStep + 2}`})</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

