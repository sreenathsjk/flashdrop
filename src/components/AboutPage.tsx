import React, { useState } from 'react';
import { Camera, ShieldCheck, Sparkles, Zap, Award, Globe, Heart, MessageCircle } from 'lucide-react';
import { FlashCutLogo } from './FlashCutLogo';
import { motion } from 'motion/react';

export const AboutPage: React.FC = () => {
  const [likeCount, setLikeCount] = useState(11700);
  const [isLiked, setIsLiked] = useState(false);
  const [commentCount, setCommentCount] = useState(12);

  const handleLikeToggle = () => {
    if (isLiked) {
      setLikeCount(prev => prev - 1);
      setIsLiked(false);
    } else {
      setLikeCount(prev => prev + 1);
      setIsLiked(true);
    }
  };

  return (
    <section className="pt-32 pb-24 min-h-screen bg-[#08090d] text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header Hero */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto space-y-4 flex flex-col items-center"
        >
          <FlashCutLogo size="xl" variant="badge" className="mb-4" />
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-xs font-mono-tech uppercase tracking-widest">
            <Camera className="w-3.5 h-3.5 text-yellow-400" />
            <span>The FlashCut Story</span>
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight">
            Redefining Photography with{' '}
            <span className="bg-gradient-to-r from-yellow-300 via-amber-400 to-orange-400 bg-clip-text text-transparent">
              Speed & Craftsmanship
            </span>
          </h1>
          <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
            FlashCut was founded with a singular mission: Eliminate the 6-week waiting period for event photos while maintaining high-end medium-format image quality.
          </p>
        </motion.div>

        {/* Meet the Editors Behind the Cuts Section */}
        <div className="space-y-8 pt-6 border-t border-white/10">
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Meet the{' '}
            <span className="bg-gradient-to-r from-yellow-300 via-orange-400 to-pink-500 bg-clip-text text-transparent">
              editors & founders
            </span>{' '}
            behind the cuts.
          </h2>

          {/* Featured Editors Photo Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl overflow-hidden border border-white/15 bg-[#10121a] shadow-2xl group max-w-2xl mx-auto"
          >
            {/* Top Left Badge */}
            <div className="absolute top-4 left-4 z-20 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-yellow-500/30 text-white text-xs font-bold shadow-lg">
              <span className="text-yellow-400">⚡</span>
              <span>Flash Cut · Snap Studio</span>
            </div>

            {/* Top Right Logo Badge */}
            <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 px-3 py-1 rounded-xl bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-mono-tech text-white uppercase tracking-wider">
              <span className="text-yellow-400 font-black">FLASHCUT</span>
              <span className="text-neutral-400">FOUNDERS</span>
            </div>

            {/* Main Photo */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-b from-neutral-900 to-black">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
                alt="Meet the founders & editors behind FlashCut"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-95 contrast-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30"></div>

              {/* Bottom Right Social Overlay */}
              <div className="absolute bottom-6 right-6 z-20 flex flex-col items-center gap-3">
                <button
                  onClick={handleLikeToggle}
                  className="flex flex-col items-center gap-1 text-white hover:scale-110 active:scale-95 transition-all cursor-pointer group/heart"
                >
                  <Heart
                    className={`w-7 h-7 transition-colors ${
                      isLiked ? 'text-pink-500 fill-pink-500' : 'text-pink-500 fill-pink-500 hover:text-pink-400'
                    }`}
                  />
                  <span className="text-xs font-mono-tech font-bold text-white shadow-sm">
                    {(likeCount / 1000).toFixed(1)}K
                  </span>
                </button>

                <button 
                  onClick={() => setCommentCount(prev => prev + 1)}
                  className="flex flex-col items-center gap-1 text-white hover:scale-110 active:scale-95 transition-all cursor-pointer"
                >
                  <MessageCircle className="w-7 h-7 text-white stroke-[2]" />
                  <span className="text-xs font-mono-tech font-bold text-white shadow-sm">
                    {commentCount}
                  </span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Section Description Copy */}
          <div className="space-y-4 max-w-3xl pt-4">
            <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-white leading-tight">
              A crew of storytellers, colorists & motion designers.
            </h3>
            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
              We're a tight team obsessed with pacing, sound and pixel-perfect grading. Every reel we ship is treated like a mini short film — designed to grab attention in the first 0.8 seconds and keep it till the last frame.
            </p>
          </div>
        </div>

        {/* Brand Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
          <div className="glass-card rounded-3xl p-8 border border-white/10 space-y-4 hover:border-yellow-500/30 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-yellow-500/20 text-yellow-400 flex items-center justify-center font-bold border border-yellow-500/30">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="font-display text-xl font-bold text-white">Sub-15 Second Processing</h3>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Our mobile edge computing nodes connect directly to mirrorless camera bodies over 5G, applying color profiles in seconds.
            </p>
          </div>

          <div className="glass-card rounded-3xl p-8 border border-white/10 space-y-4 hover:border-orange-500/30 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-orange-500/20 text-orange-400 flex items-center justify-center font-bold border border-orange-500/30">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-display text-xl font-bold text-white">Top 1% Master Photographers</h3>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Every FlashCut lead photographer undergoes rigorous testing in lighting composition, wedding pacing, and client hospitality.
            </p>
          </div>

          <div className="glass-card rounded-3xl p-8 border border-white/10 space-y-4 hover:border-pink-500/30 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-pink-500/20 text-pink-400 flex items-center justify-center font-bold border border-pink-500/30">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="font-display text-xl font-bold text-white">Global Event Coverage</h3>
            <p className="text-xs text-neutral-400 leading-relaxed">
              From Udaipur destination weddings to Dubai corporate summits, our teams deploy worldwide with standardized gear rigs.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};


