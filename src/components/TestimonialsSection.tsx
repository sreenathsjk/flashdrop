import React from 'react';
import { TESTIMONIALS_DATA } from '../data/mockData';
import { Star, Quote, ShieldCheck, Play } from 'lucide-react';
import { motion } from 'motion/react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-[#08090d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-400 text-xs font-mono-tech uppercase tracking-widest mb-4">
            <Quote className="w-3.5 h-3.5 text-pink-400" />
            <span>Verified Client Feedback</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Loved by Brides, Executives &{' '}
            <span className="bg-gradient-to-r from-yellow-300 via-orange-400 to-pink-500 bg-clip-text text-transparent">
              Event Planners
            </span>
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            Rated 4.9/5 stars across 5,000+ covered events. Here is what our clients say about FlashCut instant delivery.
          </p>
        </motion.div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {TESTIMONIALS_DATA.map((t, idx) => (
            <motion.div 
              key={t.id} 
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="glass-card glass-card-hover rounded-3xl p-8 border-white/10 flex flex-col justify-between relative group bg-[#0e1017]/80 hover:border-yellow-400/40"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-white/5 group-hover:text-yellow-400/20 transition-colors pointer-events-none" />

              <div>
                <div className="flex items-center gap-1 mb-4 text-yellow-400">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <p className="text-neutral-200 text-sm leading-relaxed mb-6 italic">
                  "{t.comment}"
                </p>
              </div>

              <div className="pt-6 border-t border-white/5 flex items-center gap-4">
                <img
                  src={t.avatarUrl}
                  alt={t.name}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover border-2 border-yellow-400/50"
                />
                <div>
                  <h4 className="font-bold text-white text-sm">{t.name}</h4>
                  <p className="text-xs text-neutral-400">{t.role}</p>
                  <span className="inline-flex items-center gap-1 text-[10px] text-yellow-400 font-mono-tech mt-1 font-bold">
                    <ShieldCheck className="w-3 h-3 text-yellow-400" /> {t.verifiedEvent}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google Reviews Metric Banner */}
        <div className="glass-card rounded-2xl p-6 border border-white/10 max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left bg-[#0f1118]/90">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-yellow-400 text-black flex items-center justify-center font-extrabold text-2xl">
              G
            </div>
            <div>
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <span className="font-display font-extrabold text-2xl text-white">4.9 / 5.0</span>
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
              <span className="text-xs text-neutral-400 font-mono-tech">Based on 1,420+ Verified Google Reviews</span>
            </div>
          </div>

          <div className="px-5 py-2.5 rounded-xl bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 text-xs font-mono-tech font-bold">
            98.4% Repeat & Referral Rate
          </div>
        </div>
      </div>
    </section>
  );
};

