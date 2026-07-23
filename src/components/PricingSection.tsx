import React, { useState } from 'react';
import { PRICING_TIERS, ADDONS_DATA } from '../data/mockData';
import { PricingTier } from '../types';
import { 
  Check, Sparkles, ArrowRight, Zap, Clock, Rocket, MapPin, 
  Bike, Car, PartyPopper, Sun, Heart, Crown, ShieldCheck, MessageSquare 
} from 'lucide-react';
import { motion } from 'motion/react';

interface PricingSectionProps {
  openBookingWithPackage: (tierName: string, price: number) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ openBookingWithPackage }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Packages' },
    { id: 'Personal & Quick Entry', label: 'Personal & Quick Entry' },
    { id: 'Haldi & Wedding', label: 'Haldi & Wedding Specials' },
    { id: 'Birthday & Events', label: 'Birthday & Events' }
  ];

  const filteredTiers = selectedCategory === 'all' 
    ? PRICING_TIERS 
    : PRICING_TIERS.filter(t => t.category === selectedCategory);

  const getTierIcon = (iconName?: string) => {
    switch (iconName) {
      case 'Bike':
        return <Bike className="w-5 h-5 text-yellow-400" />;
      case 'Car':
        return <Car className="w-5 h-5 text-orange-400" />;
      case 'PartyPopper':
        return <PartyPopper className="w-5 h-5 text-pink-400" />;
      case 'Sun':
        return <Sun className="w-5 h-5 text-amber-400" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-emerald-400" />;
      case 'Heart':
        return <Heart className="w-5 h-5 text-pink-500" />;
      case 'Crown':
        return <Crown className="w-5 h-5 text-yellow-300" />;
      default:
        return <Sparkles className="w-5 h-5 text-yellow-400" />;
    }
  };

  const getAddonIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap':
        return <Zap className="w-6 h-6 text-yellow-400" />;
      case 'Clock':
        return <Clock className="w-6 h-6 text-orange-400" />;
      case 'Rocket':
        return <Rocket className="w-6 h-6 text-pink-400" />;
      default:
        return <Zap className="w-6 h-6 text-yellow-400" />;
    }
  };

  return (
    <section id="pricing" className="py-24 relative overflow-hidden bg-[#08090d]">
      {/* Background glow accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-yellow-500/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-pink-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-xs font-mono-tech uppercase tracking-widest mb-4">
            <Zap className="w-3.5 h-3.5 text-yellow-400" />
            <span>Official FlashCut Packages</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Transparent Pricing.{' '}
            <span className="bg-gradient-to-r from-yellow-300 via-orange-400 to-pink-500 bg-clip-text text-transparent">
              Instant Delivery.
            </span>
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            Choose from our curated packages for quick reels, entry moments, Haldi specials, and royal wedding combos.
          </p>
        </motion.div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer border ${
                selectedCategory === cat.id
                  ? 'bg-yellow-400 text-black border-yellow-300 font-extrabold shadow-lg shadow-yellow-500/20 scale-105'
                  : 'bg-white/5 border-white/10 text-neutral-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch mb-20">
          {filteredTiers.map((tier, idx) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`glass-card rounded-3xl p-7 flex flex-col justify-between relative transition-all duration-300 border ${
                tier.isPopular
                  ? 'border-yellow-400/80 shadow-[0_0_50px_rgba(250,204,21,0.2)] bg-[#10121a]/95'
                  : 'border-white/10 hover:border-white/20 bg-[#0d0f17]/80'
              }`}
            >
              {/* Badge Tag */}
              {tier.badgeTag && (
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-yellow-400/20 border border-yellow-400/40 text-yellow-300 text-[10px] font-mono-tech font-extrabold uppercase tracking-wider">
                    {tier.badgeTag}
                  </span>
                </div>
              )}

              <div>
                {/* Header with Title and Custom Icon */}
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-display text-2xl font-bold text-white">{tier.name}</h3>
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 shrink-0">
                    {getTierIcon(tier.iconName)}
                  </div>
                </div>

                <p className="text-xs text-neutral-400 mb-6 leading-relaxed min-h-[36px]">
                  {tier.tagline}
                </p>

                {/* Price Display */}
                <div className="mb-6 pb-6 border-b border-white/10">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                      ₹{tier.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs text-neutral-400 font-mono-tech">/{tier.billingPeriod}</span>
                  </div>
                </div>

                {/* Features List */}
                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3 text-xs text-neutral-200">
                      <div className="w-4 h-4 rounded-full bg-yellow-500/20 text-yellow-400 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </div>
                      <span className="leading-snug">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Button */}
              <button
                onClick={() => openBookingWithPackage(tier.name, tier.price)}
                className={`w-full py-3.5 rounded-xl font-extrabold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer mt-4 ${
                  tier.isPopular
                    ? 'bg-gradient-to-r from-yellow-400 via-amber-400 to-orange-400 text-black shadow-lg shadow-yellow-500/30 hover:scale-[1.02]'
                    : 'bg-white/5 hover:bg-white/10 border border-white/10 text-white hover:border-yellow-400/40'
                }`}
              >
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>Book via WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Extra Add-Ons Section */}
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-white/15 bg-[#10121a]/90 shadow-2xl relative overflow-hidden">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-xs font-mono-tech uppercase tracking-widest mb-3">
              <Zap className="w-3.5 h-3.5 text-yellow-400" />
              <span>EXTRA ADD-ONS</span>
            </div>
            <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-white">
              Customize Your Package
            </h3>
            <p className="text-neutral-400 text-xs sm:text-sm mt-2">
              Add extra reels, extend coverage duration, or request urgent same-day turnaround.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {ADDONS_DATA.map((addon) => (
              <div
                key={addon.id}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-yellow-400/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 w-fit mb-4">
                    {getAddonIcon(addon.iconName)}
                  </div>
                  <h4 className="font-bold text-lg text-white mb-1">{addon.title}</h4>
                  <p className="text-xs text-neutral-400 mb-4">{addon.description}</p>
                </div>
                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-2xl font-extrabold text-yellow-400">
                    ₹{addon.price.toLocaleString('en-IN')}
                  </span>
                  <span className="text-[11px] font-mono-tech text-neutral-400">Add to booking</span>
                </div>
              </div>
            ))}
          </div>

          {/* Location & Travel Disclaimer Note */}
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-300">
            <div className="flex items-center gap-2 text-yellow-400 font-mono-tech font-bold">
              <MapPin className="w-4 h-4 shrink-0 text-yellow-400" />
              <span>NOTE: Available in Anantapur only.</span>
            </div>
            <span className="text-neutral-400 text-[11px]">
              Extra travel charges apply beyond 30KM.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

