import React from 'react';
import { Sparkles, ArrowRight, Zap, CheckCircle2, Flame } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  openBooking: () => void;
  setCurrentView?: (view: any) => void;
}

export const Hero: React.FC<HeroProps> = ({ openBooking }) => {
  return (
    <section className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center overflow-hidden bg-[#07080c]">
      {/* Background Multi-Color Glow Meshes (Yellow, Orange, Pink, Green) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[450px] bg-gradient-to-tr from-yellow-500/20 via-orange-500/15 to-pink-500/15 rounded-full blur-[140px] pointer-events-none animate-pulse-slow"></div>
      <div className="absolute top-1/3 right-10 w-[420px] h-[420px] bg-emerald-500/15 rounded-full blur-[130px] pointer-events-none animate-float"></div>
      <div className="absolute bottom-20 left-10 w-[380px] h-[380px] bg-pink-500/15 rounded-full blur-[120px] pointer-events-none animate-float-reverse"></div>
      
      {/* Tech Grid Pattern Background Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Floating Feature Badges */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/80 border border-yellow-400/40 text-xs font-mono-tech shadow-[0_0_20px_rgba(250,204,21,0.25)]">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-yellow-400 font-bold uppercase tracking-wider">Next-Gen Live Studio</span>
            <span className="text-neutral-500">•</span>
            <span className="text-pink-400 font-semibold">Face Match QR Delivery</span>
          </div>
        </motion.div>

        {/* Main Hero Typography */}
        <div className="text-center max-w-4xl mx-auto mb-10">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.08] mb-6"
          >
            Capture. Edit. Deliver.{' '}
            <span className="bg-gradient-to-r from-yellow-300 via-amber-400 to-orange-400 bg-clip-text text-transparent underline decoration-yellow-400/50 decoration-wavy decoration-2">
              Instantly.
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-2xl font-light tracking-wide max-w-2xl mx-auto leading-relaxed mb-4"
          >
            <span className="text-yellow-400 font-bold">Instant Photos.</span>{' '}
            <span className="text-pink-400 font-bold">Instant Reels.</span>{' '}
            <span className="text-emerald-400 font-bold">Instant Memories.</span>
          </motion.p>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-sm sm:text-base text-neutral-300 max-w-xl mx-auto leading-relaxed"
          >
            The world's fastest photography experience. Live face-recognition guest galleries, 60-second edited reels, and high-speed photo printing for weddings, summits & luxury shoots.
          </motion.p>
        </div>

        {/* Dynamic Highlight Tags */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-10 text-xs font-mono-tech"
        >
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-yellow-500/10 border border-yellow-500/30 text-yellow-300">
            <Zap className="w-3.5 h-3.5 text-yellow-400" />
            <span>0.8s Face-Match Delivery</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-500/10 border border-orange-500/30 text-orange-300">
            <Flame className="w-3.5 h-3.5 text-orange-400" />
            <span>Cinematic Color Grading</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-pink-500/10 border border-pink-500/30 text-pink-300">
            <Sparkles className="w-3.5 h-3.5 text-pink-400" />
            <span>Instant Reel Delivery</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Live Guest QR Portals</span>
          </div>
        </motion.div>

        {/* CTA Button */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex items-center justify-center"
        >
          <button
            onClick={openBooking}
            className="w-full sm:w-auto px-9 py-4 rounded-2xl bg-gradient-to-r from-yellow-400 via-amber-400 to-orange-500 text-black font-extrabold text-base shadow-[0_0_30px_rgba(250,204,21,0.4)] hover:shadow-[0_0_45px_rgba(250,204,21,0.6)] hover:scale-[1.04] active:scale-[0.98] transition-all flex items-center justify-center gap-3 cursor-pointer group"
          >
            <Sparkles className="w-5 h-5 text-black group-hover:rotate-180 transition-transform duration-500" />
            <span>Book Photoshoot</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

