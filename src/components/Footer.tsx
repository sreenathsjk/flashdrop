import React from 'react';
import { PageView } from '../types';
import { Sparkles, Instagram, Youtube, Linkedin, Twitter, ArrowUp, Heart } from 'lucide-react';
import { FlashCutLogo } from './FlashCutLogo';

interface FooterProps {
  setCurrentView: (view: PageView) => void;
  openBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentView, openBooking }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050608] text-neutral-400 border-t border-white/10 pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <FlashCutLogo size="lg" variant="full" />

            <p className="text-xs text-neutral-400 leading-relaxed max-w-sm">
              The world's leading instant professional photoshoot & live event gallery platform. Delivering 45MP photography, 60s reels, and live guest photo matching in real-time.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="p-2.5 rounded-xl bg-white/5 hover:bg-yellow-400/20 text-neutral-300 hover:text-yellow-400 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="p-2.5 rounded-xl bg-white/5 hover:bg-yellow-400/20 text-neutral-300 hover:text-yellow-400 transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2.5 rounded-xl bg-white/5 hover:bg-yellow-400/20 text-neutral-300 hover:text-yellow-400 transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-2.5 rounded-xl bg-white/5 hover:bg-yellow-400/20 text-neutral-300 hover:text-yellow-400 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono-tech uppercase tracking-widest text-white font-bold">Platform</h4>
            <ul className="space-y-2 text-xs">
              <li><button onClick={() => setCurrentView('home')} className="hover:text-yellow-400 transition-colors cursor-pointer">Home</button></li>
              <li><button onClick={() => setCurrentView('portfolio')} className="hover:text-yellow-400 transition-colors cursor-pointer">Portfolio</button></li>
              <li><button onClick={() => setCurrentView('studio')} className="hover:text-yellow-400 transition-colors cursor-pointer">Editing Studio</button></li>
              <li><button onClick={() => setCurrentView('pricing')} className="hover:text-yellow-400 transition-colors cursor-pointer">Pricing</button></li>
            </ul>
          </div>

          {/* Column 3: Portals & Extra */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono-tech uppercase tracking-widest text-white font-bold">Company</h4>
            <ul className="space-y-2 text-xs">
              <li><button onClick={() => setCurrentView('about')} className="hover:text-yellow-400 transition-colors cursor-pointer">About FlashCut</button></li>
              <li><button onClick={() => setCurrentView('blog')} className="hover:text-yellow-400 transition-colors cursor-pointer">Blogs & Insights</button></li>
              <li><button onClick={() => setCurrentView('careers')} className="hover:text-yellow-400 transition-colors cursor-pointer">Careers</button></li>
            </ul>
          </div>

          {/* Column 4: Legal & Contact */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono-tech uppercase tracking-widest text-white font-bold">Legal & Support</h4>
            <ul className="space-y-2 text-xs">
              <li><button onClick={() => setCurrentView('privacy')} className="hover:text-yellow-400 transition-colors cursor-pointer">Privacy Policy</button></li>
              <li><button onClick={() => setCurrentView('terms')} className="hover:text-yellow-400 transition-colors cursor-pointer">Terms of Service</button></li>
              <li><button onClick={() => setCurrentView('contact')} className="hover:text-yellow-400 transition-colors cursor-pointer">Contact Us</button></li>
              <li><button onClick={openBooking} className="text-yellow-400 font-bold hover:underline cursor-pointer">Instant Booking</button></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 font-mono-tech">
          <div>
            © {new Date().getFullYear()} FLASHCUT Inc. All rights reserved. Built for high performance.
          </div>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white flex items-center gap-2 cursor-pointer transition-colors border border-white/10"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-4 h-4 text-yellow-400" />
          </button>
        </div>
      </div>
    </footer>
  );
};

