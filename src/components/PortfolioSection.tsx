import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/mockData';
import { PortfolioItem } from '../types';
import { 
  Camera, Download, Heart, X, Sparkles, MapPin
} from 'lucide-react';

export const PortfolioSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeItem, setActiveItem] = useState<PortfolioItem | null>(null);
  const [highResEnabled, setHighResEnabled] = useState(false);
  const [likedItems, setLikedItems] = useState<Record<string, boolean>>({});

  const categories = ['All', 'Wedding', 'Corporate', 'Birthday', 'Fashion', 'Drone', 'Events'];

  // Filter items by category
  const displayedItems = useMemo(() => {
    if (selectedCategory === 'All') return PORTFOLIO_DATA;
    return PORTFOLIO_DATA.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="portfolio" className="py-24 relative overflow-hidden bg-[#08090d]">
      {/* Background glow accents */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-yellow-500/10 rounded-full blur-[180px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-xs font-mono-tech uppercase tracking-widest mb-4">
            <Camera className="w-3.5 h-3.5 text-yellow-400" />
            <span>Curated High-Res Showcase</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Visual Stories Captured in{' '}
            <span className="bg-gradient-to-r from-yellow-300 via-amber-400 to-orange-400 bg-clip-text text-transparent">
              45 Megapixel Perfection
            </span>
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            Filter our gallery by category to explore our high-resolution portfolio.
          </p>
        </div>

        {/* Category Pills Filter Bar */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-yellow-400 text-black font-extrabold shadow-lg shadow-yellow-500/25 scale-105'
                  : 'bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Animated Reordering Masonry Gallery Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {displayedItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                onClick={() => setActiveItem(item)}
                className="glass-card glass-card-hover rounded-2xl overflow-hidden group cursor-pointer relative border-white/10 flex flex-col justify-between"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08090d] via-transparent to-transparent opacity-85"></div>

                  {/* Featured Badge */}
                  {item.featured && (
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md border border-yellow-400/50 text-yellow-300 text-[10px] font-mono-tech font-bold shadow-md">
                      <Sparkles className="w-3 h-3 text-yellow-400" />
                      <span>Featured Shoot</span>
                    </div>
                  )}

                  {/* Like Button */}
                  <button
                    onClick={(e) => toggleLike(item.id, e)}
                    className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-transform active:scale-125 ${
                      likedItems[item.id] ? 'bg-pink-500 text-white' : 'bg-black/60 text-neutral-300 hover:text-white'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${likedItems[item.id] ? 'fill-white' : ''}`} />
                  </button>

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono-tech text-neutral-300">
                    <span className="px-2.5 py-1 rounded-full bg-yellow-400 text-black font-extrabold uppercase text-[10px]">
                      {item.category}
                    </span>
                    <span className="flex items-center gap-1 text-neutral-300">
                      <MapPin className="w-3 h-3 text-yellow-400" /> {item.location}
                    </span>
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <div>
                    <h3 className="font-bold text-white text-base group-hover:text-yellow-300 transition-colors line-clamp-1">
                      {item.title}
                    </h3>
                  </div>

                  <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono-tech text-neutral-500">
                    <span>{item.camera} • {item.lens}</span>
                    <span className="text-yellow-400 font-semibold">{item.photoCount} Photos</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Fullscreen Lightroom Telemetry Preview Modal */}
      {activeItem && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-8 overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <span className="text-xs font-mono-tech text-yellow-400 uppercase tracking-widest block font-bold">
                EXIF Telemetry & Professional Color Analysis
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white">{activeItem.title}</h3>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setHighResEnabled(!highResEnabled)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer border ${
                  highResEnabled
                    ? 'bg-yellow-400 text-black border-yellow-300 shadow-lg shadow-yellow-500/30'
                    : 'bg-white/5 text-neutral-300 border-white/10'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{highResEnabled ? '8K High-Res View ON' : 'Toggle 8K High-Res View'}</span>
              </button>

              <button
                onClick={() => setActiveItem(null)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-neutral-200 cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Main Image View */}
          <div className="flex-1 my-6 flex items-center justify-center relative min-h-[380px]">
            <img
              src={activeItem.imageUrl}
              alt={activeItem.title}
              referrerPolicy="no-referrer"
              className={`max-h-[68vh] max-w-full object-contain rounded-2xl shadow-2xl transition-all duration-500 ${
                highResEnabled ? 'brightness-110 contrast-105 saturate-110 shadow-yellow-500/30 ring-2 ring-yellow-400/60' : ''
              }`}
            />
          </div>

          {/* Footer EXIF & Parameters Bar */}
          <div className="bg-[#10121a] rounded-2xl p-4 sm:p-6 border border-white/10 grid grid-cols-2 sm:grid-cols-6 gap-4 text-xs font-mono-tech">
            <div>
              <span className="text-neutral-500 block uppercase">Camera & Lens</span>
              <span className="text-white font-bold block">{activeItem.camera}</span>
              <span className="text-yellow-400">{activeItem.lens}</span>
            </div>
            <div>
              <span className="text-neutral-500 block uppercase">Exposure EXIF</span>
              <span className="text-white font-bold block">ISO {activeItem.iso} • {activeItem.shutter}</span>
            </div>
            <div>
              <span className="text-neutral-500 block uppercase">Lighting Style</span>
              <span className="text-amber-300 font-bold block">{activeItem.lightingStyle || 'Natural Softbox'}</span>
            </div>
            <div>
              <span className="text-neutral-500 block uppercase">Mood & Resolution</span>
              <span className="text-white font-bold block">{activeItem.mood || 'Dramatic'}</span>
              <span className="text-neutral-400">{activeItem.resolution || '45MP RAW'}</span>
            </div>
            <div>
              <span className="text-neutral-500 block uppercase">Delivery Speed</span>
              <span className="text-yellow-400 font-bold block">{activeItem.deliveredTime}</span>
            </div>
            <div className="col-span-2 sm:col-span-1 flex items-center justify-end">
              <a
                href={activeItem.imageUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-gradient-to-r from-yellow-400 via-amber-400 to-orange-500 text-black font-extrabold flex items-center justify-center gap-2 shadow-md"
              >
                <Download className="w-4 h-4" /> Download Sample
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};


