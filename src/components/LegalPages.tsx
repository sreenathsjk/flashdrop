import React from 'react';
import { Shield, Lock, FileText } from 'lucide-react';

export const PrivacyPage: React.FC = () => (
  <section className="pt-32 pb-24 min-h-screen bg-[#0b0c10] text-white">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <div className="space-y-2">
        <span className="text-xs font-mono-tech text-cyan-400 font-bold uppercase">Legal & Compliance</span>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white">Privacy Policy & AI Data Ethics</h1>
        <p className="text-xs text-neutral-400 font-mono-tech">Effective Date: January 1, 2026</p>
      </div>

      <div className="glass-card rounded-3xl p-8 border border-white/10 space-y-6 text-xs text-neutral-300 leading-relaxed font-sans">
        <h3 className="text-base font-bold text-white">1. Face Recognition & Biometric Selfie Data</h3>
        <p>
          FlashCut utilizes local face recognition models to match event attendees with photos in real-time. Selfie uploads provided by guests during event QR scanning are processed in memory and encrypted. Biometric descriptors are purged automatically 30 days after the event concludes unless explicitly saved in a permanent client vault.
        </p>

        <h3 className="text-base font-bold text-white">2. High-Resolution Gallery Storage</h3>
        <p>
          All high-resolution 4K photos and 60s video reels are backed up across geographically redundant cloud instances with 256-bit AES encryption at rest.
        </p>

        <h3 className="text-base font-bold text-white">3. Commercial Rights & Usage</h3>
        <p>
          Clients receive full non-exclusive commercial reproduction rights for all photos and reels delivered under booked packages.
        </p>
      </div>
    </div>
  </section>
);

export const TermsPage: React.FC = () => (
  <section className="pt-32 pb-24 min-h-screen bg-[#0b0c10] text-white">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <div className="space-y-2">
        <span className="text-xs font-mono-tech text-cyan-400 font-bold uppercase">Agreement</span>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white">Terms of Service</h1>
        <p className="text-xs text-neutral-400 font-mono-tech">Effective Date: January 1, 2026</p>
      </div>

      <div className="glass-card rounded-3xl p-8 border border-white/10 space-y-6 text-xs text-neutral-300 leading-relaxed font-sans">
        <h3 className="text-base font-bold text-white">1. Service SLA & Instant Delivery Guarantee</h3>
        <p>
          FlashCut guarantees live photo delivery through the event QR portal within 15 seconds of capture under standard 5G / Wi-Fi tethering conditions.
        </p>

        <h3 className="text-base font-bold text-white">2. Booking Deposits & Rescheduling</h3>
        <p>
          Bookings require a 30% advance deposit. Rescheduling is supported up to 14 days prior to the shoot date with zero penalty fees.
        </p>
      </div>
    </div>
  </section>
);
