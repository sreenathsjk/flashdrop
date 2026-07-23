import React, { useState } from 'react';
import { QrCode, Smartphone, Sparkles, Download, Share2, Search, CheckCircle, Play, Heart, Eye } from 'lucide-react';
import { motion } from 'motion/react';

export const InstantDeliveryShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'gallery' | 'qr' | 'reels'>('gallery');
  const [faceSearching, setFaceSearching] = useState(false);
  const [photosFound, setPhotosFound] = useState<number | null>(null);

  const mockGalleryPhotos = [
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=600',
  ];

  const handleFaceMatchSim = () => {
    setFaceSearching(true);
    setPhotosFound(null);
    setTimeout(() => {
      setFaceSearching(false);
      setPhotosFound(14);
    }, 1200);
  };

  return (
    <section className="py-24 relative overflow-hidden bg-[#08090d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Description Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-xs font-mono-tech uppercase tracking-widest">
              <Smartphone className="w-3.5 h-3.5 text-yellow-400" />
              <span>Live Guest Experience</span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Instant Event Gallery in the{' '}
              <span className="bg-gradient-to-r from-yellow-300 via-amber-400 to-orange-400 bg-clip-text text-transparent">
                Palm of Your Hand
              </span>
            </h2>

            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
              No app downloads required. Guests scan a single QR code, take a selfie for face matching, and immediately receive every high-res photo and reel they appear in.
            </p>

            {/* Feature Pills */}
            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-yellow-500/30 transition-all">
                <div className="w-9 h-9 rounded-xl bg-yellow-500/20 text-yellow-400 flex items-center justify-center shrink-0 font-bold border border-yellow-500/30">
                  <QrCode className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white mb-0.5">Zero Friction QR Entrance</h4>
                  <p className="text-xs text-neutral-400">Works directly inside mobile browser on iOS & Android.</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-orange-500/30 transition-all">
                <div className="w-9 h-9 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center shrink-0 font-bold border border-orange-500/30">
                  <Search className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white mb-0.5">Instant Selfie Face Matching</h4>
                  <p className="text-xs text-neutral-400">Filters 1000+ event photos in under 1 second.</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-pink-500/30 transition-all">
                <div className="w-9 h-9 rounded-xl bg-pink-500/20 text-pink-400 flex items-center justify-center shrink-0 font-bold border border-pink-500/30">
                  <Download className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white mb-0.5">1-Tap 4K Download & Social Share</h4>
                  <p className="text-xs text-neutral-400">Save uncompressed RAW-rendered photos straight to Camera Roll.</p>
                </div>
              </div>
            </div>

            {/* Interactive Tab Controls */}
            <div className="flex flex-wrap items-center gap-2 pt-4">
              <button
                onClick={() => setActiveTab('gallery')}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'gallery'
                    ? 'bg-yellow-400 text-black shadow-lg shadow-yellow-500/30 font-extrabold'
                    : 'bg-white/5 text-neutral-400 hover:text-white'
                }`}
              >
                Live Gallery View
              </button>
              <button
                onClick={() => setActiveTab('qr')}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'qr'
                    ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30 font-extrabold'
                    : 'bg-white/5 text-neutral-400 hover:text-white'
                }`}
              >
                QR Code Portal
              </button>
              <button
                onClick={() => setActiveTab('reels')}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'reels'
                    ? 'bg-pink-500 text-white shadow-lg shadow-pink-500/30 font-extrabold'
                    : 'bg-white/5 text-neutral-400 hover:text-white'
                }`}
              >
                Instant Reels Player
              </button>
            </div>
          </div>

          {/* Right Interactive Smartphone Mockup */}
          <div className="lg:col-span-6 flex justify-center">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="relative w-full max-w-[340px] sm:max-w-[380px] h-[680px] rounded-[48px] bg-[#12141e] p-4 border-4 border-[#2b2e42] shadow-[0_0_80px_rgba(250,204,21,0.2)] flex flex-col justify-between overflow-hidden"
            >
              {/* iPhone Notch Header */}
              <div className="w-full flex items-center justify-between px-6 pt-2 pb-3 text-[11px] font-mono-tech text-neutral-400">
                <span>9:41 AM</span>
                <div className="w-24 h-4 bg-black rounded-full mx-auto"></div>
                <span className="text-yellow-400 font-bold">5G</span>
              </div>

              {/* Smartphone Inner Screen Content */}
              <div className="flex-1 bg-[#090a10] rounded-[36px] p-4 overflow-y-auto space-y-4 border border-white/5 relative">
                {/* Header branding inside screen */}
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-yellow-400 text-black border border-yellow-300 flex items-center justify-center font-black text-xs">
                      FC
                    </div>
                    <span className="font-display text-sm font-extrabold text-white">
                      FLASHCUT <span className="text-yellow-400 text-xs">LIVE</span>
                    </span>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-mono-tech">
                    Live Event
                  </span>
                </div>

                {activeTab === 'gallery' && (
                  <div className="space-y-3">
                    {/* Face Match Search Simulator */}
                    <div className="p-3 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                      <div className="flex items-center justify-between text-xs text-neutral-300">
                        <span className="font-bold">Face Recognition Search</span>
                        <span className="text-[10px] text-yellow-400 font-mono-tech">Auto Match</span>
                      </div>

                      <button
                        onClick={handleFaceMatchSim}
                        disabled={faceSearching}
                        className="w-full py-2.5 rounded-xl bg-gradient-to-r from-yellow-400 via-amber-400 to-orange-500 text-black text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer hover:opacity-95"
                      >
                        <Search className="w-3.5 h-3.5" />
                        {faceSearching ? 'Scanning 650 Photos...' : 'Scan Selfie & Find My Photos'}
                      </button>

                      {photosFound && (
                        <div className="p-2 rounded-lg bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-[11px] font-bold text-center flex items-center justify-center gap-1.5 animate-pulse">
                          <CheckCircle className="w-3.5 h-3.5" /> Matched {photosFound} Photos of You!
                        </div>
                      )}
                    </div>

                    {/* Photos Grid */}
                    <div className="grid grid-cols-2 gap-2">
                      {mockGalleryPhotos.map((src, i) => (
                        <div key={i} className="relative aspect-square rounded-xl overflow-hidden group">
                          <img src={src} alt="Event photo" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                            <button className="p-1.5 rounded-full bg-white/20 text-white">
                              <Heart className="w-4 h-4 fill-white" />
                            </button>
                            <button className="p-1.5 rounded-full bg-yellow-400 text-black">
                              <Download className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'qr' && (
                  <div className="text-center py-6 space-y-4">
                    <h4 className="text-sm font-bold text-white">Taj Palace Gala QR Portal</h4>
                    <p className="text-xs text-neutral-400">Scan code to open your event album</p>
                    <div className="p-4 bg-white rounded-2xl max-w-[180px] mx-auto shadow-xl">
                      <img
                        src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=https://flashcut.studio/g/taj-gala"
                        alt="QR Code"
                        className="w-full h-full"
                      />
                    </div>
                    <span className="text-[10px] text-yellow-400 font-mono-tech block">
                      https://flashcut.studio/g/taj-gala
                    </span>
                  </div>
                )}

                {activeTab === 'reels' && (
                  <div className="relative aspect-[9/16] rounded-2xl overflow-hidden group">
                    <img
                      src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=600"
                      alt="Reel Preview"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40 p-4 flex flex-col justify-between">
                      <div className="flex justify-between text-white text-xs font-bold">
                        <span className="px-2 py-0.5 rounded bg-pink-500 text-[10px] text-white">REEL 01</span>
                        <span className="flex items-center gap-1 text-[10px]"><Eye className="w-3 h-3 text-yellow-400" /> 14.2K</span>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Play className="w-8 h-8 text-yellow-400 fill-yellow-400 cursor-pointer" />
                          <span className="text-xs font-bold text-white">Udaipur Sangeet Highlights 4K</span>
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-neutral-300">
                          <span>🎵 Trending Sangeet Beat</span>
                          <button className="px-3 py-1 rounded-full bg-yellow-400 text-black font-extrabold text-[10px]">
                            Download Reel
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Smartphone Home Indicator */}
              <div className="w-32 h-1 bg-white/20 rounded-full mx-auto my-2"></div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

