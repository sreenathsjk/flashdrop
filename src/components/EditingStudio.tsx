import React, { useState } from 'react';
import { 
  Sliders, Film, Search, FileText, CheckCircle2, ArrowRight, RefreshCw, Copy, Check, Camera
} from 'lucide-react';
import { motion } from 'motion/react';

export const EditingStudio: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'enhancer' | 'caption' | 'search' | 'summary'>('enhancer');
  
  // Color Grading Slider State
  const [sliderPos, setSliderPos] = useState<number>(50);

  // Reel Script & Caption State
  const [captionEvent, setCaptionEvent] = useState('Udaipur Palace Wedding');
  const [captionVibe, setCaptionVibe] = useState('Cinematic Luxury');
  const [loadingCaption, setLoadingCaption] = useState(false);
  const [generatedCaption, setGeneratedCaption] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  // Gallery Search State
  const [searchQuery, setSearchQuery] = useState('bride smiling in sunset golden hour lighting');
  const [loadingSearch, setLoadingSearch] = useState(false);
  const [searchResults, setSearchResults] = useState<any>(null);

  // Event Summary State
  const [eventName, setEventName] = useState('Sequoia Capital Annual Founder Summit');
  const [loadingSummary, setLoadingSummary] = useState(false);
  const [summaryResult, setSummaryResult] = useState<any>(null);

  const handleGenerateCaption = async () => {
    setLoadingCaption(true);
    try {
      const res = await fetch('/api/ai/caption', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventType: captionEvent,
          vibe: captionVibe,
          keyMoments: 'Royal entrance, live QR photo downloads, drone sweep'
        })
      });
      const data = await res.json();
      setLoadingCaption(false);
      if (data.success) {
        setGeneratedCaption(data);
      }
    } catch (err) {
      console.error(err);
      setLoadingCaption(false);
    }
  };

  const handlePhotoSearch = async () => {
    setLoadingSearch(true);
    try {
      const res = await fetch('/api/ai/photo-search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: searchQuery })
      });
      const data = await res.json();
      setLoadingSearch(false);
      if (data.success) {
        setSearchResults(data);
      }
    } catch (err) {
      console.error(err);
      setLoadingSearch(false);
    }
  };

  const handleGenerateSummary = async () => {
    setLoadingSummary(true);
    try {
      const res = await fetch('/api/ai/event-summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventName,
          guestCount: 350,
          photoCount: 620,
          reelsCount: 14
        })
      });
      const data = await res.json();
      setLoadingSummary(false);
      if (data.success) {
        setSummaryResult(data);
      }
    } catch (err) {
      console.error(err);
      setLoadingSummary(false);
    }
  };

  const handleCopyCaption = () => {
    if (generatedCaption?.caption) {
      navigator.clipboard.writeText(generatedCaption.caption);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section className="pt-32 pb-24 min-h-screen bg-[#08090d] text-white relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-yellow-500/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-500/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Studio Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-xs font-mono-tech uppercase tracking-widest mb-4">
            <Camera className="w-3.5 h-3.5 text-yellow-400" />
            <span>High-Speed Photography & Color Studio</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            FLASHCUT Media{' '}
            <span className="bg-gradient-to-r from-yellow-300 via-orange-400 to-pink-500 bg-clip-text text-transparent">
              Editing Studio
            </span>
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            Experience our color grading comparison slider, reel script helper, smart gallery search, and instant event coverage report tool.
          </p>
        </motion.div>

        {/* Feature Navigation Tabs */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-12">
          <button
            onClick={() => setActiveTab('enhancer')}
            className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 border ${
              activeTab === 'enhancer'
                ? 'bg-yellow-400 text-black border-yellow-300 font-extrabold shadow-xl shadow-yellow-500/20'
                : 'bg-white/5 border-white/10 text-neutral-300 hover:bg-white/10'
            }`}
          >
            <Sliders className="w-4 h-4" /> Color Grade Comparison
          </button>

          <button
            onClick={() => setActiveTab('caption')}
            className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 border ${
              activeTab === 'caption'
                ? 'bg-yellow-400 text-black border-yellow-300 font-extrabold shadow-xl shadow-yellow-500/20'
                : 'bg-white/5 border-white/10 text-neutral-300 hover:bg-white/10'
            }`}
          >
            <Film className="w-4 h-4" /> Reel Script & Caption Helper
          </button>

          <button
            onClick={() => setActiveTab('search')}
            className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 border ${
              activeTab === 'search'
                ? 'bg-yellow-400 text-black border-yellow-300 font-extrabold shadow-xl shadow-yellow-500/20'
                : 'bg-white/5 border-white/10 text-neutral-300 hover:bg-white/10'
            }`}
          >
            <Search className="w-4 h-4" /> Smart Gallery Search
          </button>

          <button
            onClick={() => setActiveTab('summary')}
            className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 border ${
              activeTab === 'summary'
                ? 'bg-yellow-400 text-black border-yellow-300 font-extrabold shadow-xl shadow-yellow-500/20'
                : 'bg-white/5 border-white/10 text-neutral-300 hover:bg-white/10'
            }`}
          >
            <FileText className="w-4 h-4" /> Event Report Tool
          </button>
        </div>

        {/* TAB 1: Photo Color Grade Comparison Slider */}
        {activeTab === 'enhancer' && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="glass-card rounded-3xl p-8 border border-white/10 max-w-4xl mx-auto space-y-6 bg-[#0f1118]/90"
          >
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div>
                <h3 className="font-display text-xl font-bold text-white">Interactive Color Grade Comparison</h3>
                <p className="text-xs text-neutral-400">Drag the slider to compare Raw Camera File vs FlashCut Master Grade</p>
              </div>
              <span className="px-3 py-1 rounded-full bg-yellow-400/20 text-yellow-300 border border-yellow-400/30 text-xs font-mono-tech font-bold">
                Sub-15s Delivery
              </span>
            </div>

            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl select-none border border-white/10">
              {/* After Image */}
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1600"
                alt="FlashCut Master Grade"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover brightness-110 contrast-105 saturate-110"
              />

              {/* Before Image (Clipped) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${sliderPos}%` }}
              >
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1600"
                  alt="Raw Photo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale opacity-90 brightness-90 max-w-none"
                  style={{ width: '100%', height: '100%' }}
                />
              </div>

              {/* Slider Line Divider */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-yellow-400 cursor-ew-resize flex items-center justify-center shadow-[0_0_15px_rgba(250,204,21,0.8)]"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="w-8 h-8 rounded-full bg-yellow-400 text-black flex items-center justify-center font-extrabold text-xs shadow-lg">
                  ↔
                </div>
              </div>

              {/* Badges */}
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/70 text-neutral-300 text-xs font-mono-tech backdrop-blur-md border border-white/10">
                RAW UNEDITED
              </span>
              <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-yellow-400 text-black font-extrabold text-xs font-mono-tech backdrop-blur-md">
                FLASHCUT MASTER GRADE
              </span>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono-tech text-neutral-400 block text-center">
                Slider Position: {sliderPos}%
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                className="w-full accent-yellow-400 cursor-pointer"
              />
            </div>
          </motion.div>
        )}

        {/* TAB 2: Caption & Reel Generator */}
        {activeTab === 'caption' && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="glass-card rounded-3xl p-8 border border-white/10 max-w-3xl mx-auto space-y-6 bg-[#0f1118]/90"
          >
            <h3 className="font-display text-xl font-bold text-white">Reel Script & Social Caption Helper</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono-tech uppercase text-neutral-400 mb-2">Event Title</label>
                <input
                  type="text"
                  value={captionEvent}
                  onChange={(e) => setCaptionEvent(e.target.value)}
                  className="w-full p-3 rounded-xl bg-white/5 border border-white/15 text-white text-xs focus:outline-none focus:border-yellow-400"
                />
              </div>

              <div>
                <label className="block text-xs font-mono-tech uppercase text-neutral-400 mb-2">Desired Vibe</label>
                <input
                  type="text"
                  value={captionVibe}
                  onChange={(e) => setCaptionVibe(e.target.value)}
                  className="w-full p-3 rounded-xl bg-white/5 border border-white/15 text-white text-xs focus:outline-none focus:border-yellow-400"
                />
              </div>
            </div>

            <button
              onClick={handleGenerateCaption}
              disabled={loadingCaption}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-yellow-400 via-amber-400 to-orange-400 text-black font-extrabold text-xs flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.01] transition-all"
            >
              <Film className="w-4 h-4" />
              <span>{loadingCaption ? 'Writing Caption & Script...' : 'Generate Caption & Reel Script'}</span>
            </button>

            {generatedCaption && (
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-4 text-xs">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono-tech text-yellow-400 font-bold">GENERATED CAPTION</span>
                    <button onClick={handleCopyCaption} className="text-yellow-400 flex items-center gap-1 font-mono-tech font-bold cursor-pointer">
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <p className="text-neutral-200 whitespace-pre-line leading-relaxed p-3 rounded-xl bg-black/50 border border-white/10 font-sans">
                    {generatedCaption.caption}
                  </p>
                </div>

                {generatedCaption.reelScript && (
                  <div>
                    <span className="font-mono-tech text-orange-400 font-bold block mb-1">REEL TIMELINE SCRIPT</span>
                    <p className="text-neutral-300 whitespace-pre-line leading-relaxed p-3 rounded-xl bg-black/50 border border-white/10">
                      {generatedCaption.reelScript}
                    </p>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        )}

        {/* TAB 3: Smart Photo Search */}
        {activeTab === 'search' && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="glass-card rounded-3xl p-8 border border-white/10 max-w-3xl mx-auto space-y-6 bg-[#0f1118]/90"
          >
            <h3 className="font-display text-xl font-bold text-white">Smart Gallery Search</h3>

            <div className="space-y-3">
              <label className="block text-xs font-mono-tech uppercase text-neutral-400">Describe What You Want to Find</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 p-3.5 rounded-xl bg-white/5 border border-white/15 text-white text-xs focus:outline-none focus:border-yellow-400"
                />
                <button
                  onClick={handlePhotoSearch}
                  disabled={loadingSearch}
                  className="px-6 py-3.5 rounded-xl bg-yellow-400 text-black font-extrabold text-xs flex items-center gap-2 cursor-pointer hover:bg-yellow-300"
                >
                  <Search className="w-4 h-4" />
                  <span>{loadingSearch ? 'Searching...' : 'Search'}</span>
                </button>
              </div>
            </div>

            {searchResults && (
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3 text-xs">
                <div className="flex items-center justify-between text-emerald-400 font-mono-tech font-bold">
                  <span>Match Confidence: {(searchResults.confidence * 100).toFixed(0)}%</span>
                  <span>Tags Identified</span>
                </div>

                <div className="flex gap-2 flex-wrap">
                  {searchResults.matchedTags?.map((tag: string, i: number) => (
                    <span key={i} className="px-2.5 py-1 rounded-full bg-yellow-400/20 text-yellow-300 text-[11px] font-mono-tech border border-yellow-400/30 font-bold">
                      #{tag}
                    </span>
                  ))}
                </div>

                <p className="text-neutral-300 leading-relaxed pt-2 border-t border-white/10">
                  {searchResults.description}
                </p>
              </div>
            )}
          </motion.div>
        )}

        {/* TAB 4: Event Report */}
        {activeTab === 'summary' && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="glass-card rounded-3xl p-8 border border-white/10 max-w-3xl mx-auto space-y-6 bg-[#0f1118]/90"
          >
            <h3 className="font-display text-xl font-bold text-white">Generate Event Coverage Summary</h3>

            <div>
              <label className="block text-xs font-mono-tech uppercase text-neutral-400 mb-2">Event Name</label>
              <input
                type="text"
                value={eventName}
                onChange={(e) => setEventName(e.target.value)}
                className="w-full p-3 rounded-xl bg-white/5 border border-white/15 text-white text-xs focus:outline-none focus:border-yellow-400"
              />
            </div>

            <button
              onClick={handleGenerateSummary}
              disabled={loadingSummary}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-yellow-400 via-amber-400 to-orange-400 text-black font-extrabold text-xs cursor-pointer hover:scale-[1.01] transition-all"
            >
              {loadingSummary ? 'Writing Report...' : 'Generate Executive Summary & Guest Note'}
            </button>

            {summaryResult && (
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-4 text-xs">
                <div>
                  <span className="font-mono-tech text-yellow-400 font-bold block mb-1">EXECUTIVE EVENT SUMMARY</span>
                  <p className="text-neutral-200 leading-relaxed p-3 rounded-xl bg-black/50 border border-white/10">{summaryResult.summary}</p>
                </div>
                <div>
                  <span className="font-mono-tech text-orange-400 font-bold block mb-1">GUEST THANK YOU NOTE</span>
                  <p className="text-neutral-200 leading-relaxed p-3 rounded-xl bg-black/50 border border-white/10">{summaryResult.guestThankYouNote}</p>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
};

