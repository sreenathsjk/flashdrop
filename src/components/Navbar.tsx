import React, { useState, useEffect } from 'react';
import { PageView } from '../types';
import { Sparkles, ChevronRight, Menu, X } from 'lucide-react';
import { FlashCutLogo } from './FlashCutLogo';

interface NavbarProps {
  currentView: PageView;
  setCurrentView: (view: PageView) => void;
  openBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, setCurrentView, openBooking }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { label: string; view: PageView }[] = [
    { label: 'Home', view: 'home' },
    { label: 'Portfolio', view: 'portfolio' },
    { label: 'Editing Studio', view: 'studio' },
    { label: 'Pricing', view: 'pricing' },
    { label: 'About', view: 'about' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-3' : 'py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between rounded-2xl px-5 py-3 transition-all duration-300 ${
          scrolled 
            ? 'bg-[#08090d]/90 backdrop-blur-xl border border-yellow-500/20 shadow-2xl shadow-black/90' 
            : 'bg-[#0e1017]/60 backdrop-blur-md border border-white/10'
        }`}>
          {/* Logo */}
          <button 
            onClick={() => { setCurrentView('home'); setMobileMenuOpen(false); }}
            className="flex items-center gap-3 group text-left cursor-pointer"
          >
            <FlashCutLogo size="md" variant="full" />
          </button>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-1 bg-black/60 border border-white/10 rounded-full px-3 py-1.5 shadow-inner">
            {navItems.map((item) => {
              const isActive = currentView === item.view;
              return (
                <button
                  key={item.view}
                  onClick={() => setCurrentView(item.view)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-yellow-400 text-black shadow-[0_0_15px_rgba(250,204,21,0.4)] font-extrabold'
                      : 'text-neutral-300 hover:text-yellow-300 hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Secondary Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={openBooking}
              className="relative group overflow-hidden rounded-xl bg-gradient-to-r from-yellow-400 via-amber-400 to-orange-500 p-[1.5px] shadow-lg shadow-yellow-500/20 hover:shadow-yellow-400/40 hover:scale-105 transition-all cursor-pointer"
            >
              <div className="relative px-4 py-2 bg-[#0a0b10] rounded-[10px] flex items-center gap-2 group-hover:bg-transparent transition-colors">
                <Sparkles className="w-4 h-4 text-yellow-400 group-hover:text-black transition-colors" />
                <span className="text-xs font-extrabold text-white group-hover:text-black tracking-wide transition-colors">Book Photoshoot</span>
                <ChevronRight className="w-3.5 h-3.5 text-yellow-400 group-hover:text-black group-hover:translate-x-0.5 transition-all" />
              </div>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-white/5 border border-yellow-500/20 text-yellow-400 hover:bg-yellow-500/10"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-4 top-20 z-50 p-6 rounded-2xl bg-[#08090d]/95 backdrop-blur-2xl border border-yellow-500/30 shadow-2xl space-y-4">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <button
                key={item.view}
                onClick={() => { setCurrentView(item.view); setMobileMenuOpen(false); }}
                className={`text-left px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                  currentView === item.view
                    ? 'bg-yellow-400 text-black font-extrabold shadow-md'
                    : 'text-neutral-300 hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-col gap-2.5">
            <button
              onClick={() => { openBooking(); setMobileMenuOpen(false); }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-yellow-400 via-amber-400 to-orange-500 text-black font-extrabold text-sm text-center shadow-lg shadow-yellow-500/30"
            >
              Book Photoshoot Instantly
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

