import React, { useState } from 'react';
import { SERVICES_DATA } from '../data/mockData';
import { ServiceItem } from '../types';
import { ThreeDServiceViewer } from './ThreeDServiceViewer';
import { 
  Camera, Sparkles, Video, Briefcase, Heart, Compass, Printer, Wand2, 
  ArrowRight, Check, Zap, X, Clock, Box, Grid
} from 'lucide-react';
import { motion } from 'motion/react';

interface ServicesSectionProps {
  openBookingForService: (serviceId: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ openBookingForService }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'grid' | '3d'>('3d');
  const [active3dServiceId, setActive3dServiceId] = useState<string>('drone-photography');

  const categories = ['All', 'Events', 'Portrait & Lifestyle', 'Video', 'Corporate', 'Wedding', 'Aerial'];

  const filteredServices = activeCategory === 'All'
    ? SERVICES_DATA
    : SERVICES_DATA.filter(s => s.category === activeCategory);

  const active3dService = SERVICES_DATA.find(s => s.id === active3dServiceId) || SERVICES_DATA[0];

  const getIcon = (name: string) => {
    switch (name) {
      case 'Camera': return Camera;
      case 'Sparkles': return Sparkles;
      case 'Video': return Video;
      case 'Briefcase': return Briefcase;
      case 'Heart': return Heart;
      case 'Compass': return Compass;
      case 'Printer': return Printer;
      default: return Wand2;
    }
  };

  return (
    <section id="services" className="py-24 relative overflow-hidden bg-[#08090d]">
      {/* Background glow accents */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-yellow-500/10 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-xs font-mono-tech uppercase tracking-widest mb-4">
            <Zap className="w-3.5 h-3.5 text-yellow-400" />
            <span>Interactive Core Offerings</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Bespoke Services Powered by{' '}
            <span className="bg-gradient-to-r from-yellow-300 via-amber-400 to-orange-400 bg-clip-text text-transparent">
              Speed & Precision
            </span>
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            Every service is engineered to eliminate post-production delays. Explore our gear & production hardware in real-time interactive 3D.
          </p>
        </div>

        {/* View Mode Toggle Switch */}
        <div className="flex items-center justify-center gap-3 mb-10">
          <div className="p-1 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-1 backdrop-blur-md">
            <button
              onClick={() => setViewMode('3d')}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-2 cursor-pointer ${
                viewMode === '3d'
                  ? 'bg-yellow-400 text-black shadow-lg shadow-yellow-500/25'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Box className="w-4 h-4" />
              <span>Interactive 3D Studio</span>
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-2 cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-yellow-400 text-black shadow-lg shadow-yellow-500/25'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Grid className="w-4 h-4" />
              <span>Card Grid View</span>
            </button>
          </div>
        </div>

        {/* Interactive 3D Product Showcase Mode */}
        {viewMode === '3d' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-start">
            {/* Left 3D Viewer Canvas */}
            <div className="lg:col-span-7">
              <ThreeDServiceViewer
                selectedType={active3dService.model3DType || 'drone'}
                title={`${active3dService.title}`}
                subtitle={active3dService.modelSubtitle || 'Interactive Three.js & GSAP 3D Gear Model'}
              />
            </div>

            {/* Right Service Selector Cards List */}
            <div className="lg:col-span-5 space-y-3 max-h-[520px] overflow-y-auto pr-1">
              <span className="text-xs font-mono-tech text-yellow-400 uppercase tracking-widest block mb-2 font-bold">
                Select Service Gear Model:
              </span>
              {SERVICES_DATA.map((srv) => {
                const IconComp = getIcon(srv.iconName);
                const isActive = srv.id === active3dServiceId;
                return (
                  <div
                    key={srv.id}
                    onClick={() => setActive3dServiceId(srv.id)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between group ${
                      isActive
                        ? 'bg-yellow-500/10 border-yellow-400/60 shadow-lg shadow-yellow-500/15 scale-[1.01]'
                        : 'bg-white/5 hover:bg-white/10 border-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                        isActive ? 'bg-yellow-400 text-black border-yellow-300 font-extrabold' : 'bg-black/40 text-neutral-300 border-white/10'
                      }`}>
                        <IconComp className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono-tech text-yellow-400 font-bold uppercase block">
                          {srv.category}
                        </span>
                        <h4 className="text-sm font-bold text-white group-hover:text-yellow-300 transition-colors">
                          {srv.title}
                        </h4>
                        <span className="text-[11px] text-neutral-400 font-mono-tech">
                          {srv.modelSubtitle || '3D Model Available'}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedService(srv);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-yellow-400 hover:text-black text-xs font-bold text-neutral-200 transition-all shrink-0 cursor-pointer"
                    >
                      Details
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Category Pills (for Grid View) */}
        {viewMode === 'grid' && (
          <div className="flex items-center justify-center gap-2 flex-wrap mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-yellow-400 text-black font-extrabold shadow-lg shadow-yellow-500/20 scale-105'
                    : 'bg-white/5 hover:bg-white/10 border border-white/5 text-neutral-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Services Grid View */}
        {viewMode === 'grid' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {filteredServices.map((service) => {
              const IconComponent = getIcon(service.iconName);
              return (
                <div
                  key={service.id}
                  className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between relative group cursor-pointer border-white/10"
                  onClick={() => setSelectedService(service)}
                >
                  {service.popularTag && (
                    <div className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-yellow-400 text-black text-[10px] font-mono-tech font-black uppercase tracking-wider shadow-md">
                      {service.popularTag}
                    </div>
                  )}

                  <div>
                    {/* Service Image / Banner */}
                    <div className="relative h-44 rounded-xl overflow-hidden mb-5 group-hover:scale-[1.02] transition-transform duration-300">
                      <img
                        src={service.imageUrl}
                        alt={service.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#08090d] via-transparent to-transparent opacity-80"></div>
                      
                      <div className="absolute bottom-3 left-3 w-10 h-10 rounded-xl bg-black/80 backdrop-blur-md border border-white/20 flex items-center justify-center text-yellow-400 shadow-md">
                        <IconComponent className="w-5 h-5" />
                      </div>
                    </div>

                    <span className="text-[11px] font-mono-tech text-yellow-400 uppercase tracking-wider font-bold">
                      {service.category}
                    </span>
                    <h3 className="text-lg font-bold text-white mt-1 mb-2 group-hover:text-yellow-300 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs text-neutral-400 leading-relaxed line-clamp-2 mb-4">
                      {service.shortDesc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/5 space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono-tech">
                      <span className="text-neutral-500 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-neutral-400" /> Speed:
                      </span>
                      <span className="text-yellow-400 font-bold">{service.deliveryTime}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-neutral-500 uppercase font-mono-tech block">Starting at</span>
                        <span className="text-base font-extrabold text-white flex items-center">
                          ₹{service.priceStarting.toLocaleString('en-IN')}
                        </span>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openBookingForService(service.id);
                        }}
                        className="px-3.5 py-2 rounded-xl bg-yellow-400/10 hover:bg-yellow-400 border border-yellow-500/30 text-yellow-400 hover:text-black text-xs font-extrabold transition-all flex items-center gap-1.5"
                      >
                        Book <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Expanded Service Details Modal with 3D Preview Viewport */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl">
          <div className="glass-card rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 border border-white/15 relative shadow-2xl">
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-neutral-300 hover:text-white transition-colors z-30"
            >
              <X className="w-5 h-5" />
            </button>

            {/* 3D Model Viewport in Modal */}
            <div className="mb-6">
              <ThreeDServiceViewer
                selectedType={selectedService.model3DType || 'drone'}
                title={`${selectedService.title} 3D Asset`}
                subtitle="360° Gear Preview Model"
                className="h-[320px]"
              />
            </div>

            <p className="text-neutral-300 text-sm leading-relaxed mb-6">
              {selectedService.fullDesc}
            </p>

            <div className="bg-white/5 rounded-2xl p-5 border border-white/10 mb-6">
              <h4 className="text-xs font-mono-tech uppercase tracking-widest text-yellow-400 font-bold mb-3">
                Key Deliverables & Tech Inclusions
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedService.features.map((feat, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-xs text-neutral-200">
                    <div className="w-4 h-4 rounded-full bg-yellow-400 text-black font-extrabold flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10">
              <div>
                <span className="text-xs text-neutral-400 font-mono-tech block">Estimated Starting Cost</span>
                <span className="text-2xl font-extrabold text-white">
                  ₹{selectedService.priceStarting.toLocaleString('en-IN')}{' '}
                  <span className="text-xs font-normal text-neutral-400">/ package</span>
                </span>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  onClick={() => setSelectedService(null)}
                  className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-300 text-xs font-semibold w-1/2 sm:w-auto"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    const id = selectedService.id;
                    setSelectedService(null);
                    openBookingForService(id);
                  }}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-yellow-400 via-amber-400 to-orange-500 text-black font-black text-xs shadow-lg shadow-yellow-500/25 hover:scale-105 transition-all w-1/2 sm:w-auto cursor-pointer"
                >
                  Book This Service
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};


