import React, { useState, useEffect } from 'react';
import { BookingData } from '../types';
import { 
  UserCheck, Download, Share2, QrCode, Sparkles, Clock, CheckCircle2, 
  Search, Heart, RefreshCw, FileText, ExternalLink, Camera
} from 'lucide-react';

export const ClientDashboard: React.FC = () => {
  const [bookings, setBookings] = useState<BookingData[]>([]);
  const [selectedBooking, setSelectedBooking] = useState<BookingData | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'gallery' | 'invoices'>('overview');
  const [revisionRequested, setRevisionRequested] = useState(false);

  useEffect(() => {
    fetch('/api/bookings')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.bookings.length > 0) {
          setBookings(data.bookings);
          setSelectedBooking(data.bookings[0]);
        }
      })
      .catch(err => console.error(err));
  }, []);

  const mockClientPhotos = [
    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800',
  ];

  return (
    <section className="pt-32 pb-24 min-h-screen bg-[#0b0c10] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Profile */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 mb-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-fuchsia-500 p-[2px] shadow-xl">
              <div className="w-full h-full bg-[#0b0c10] rounded-[14px] flex items-center justify-center font-bold text-xl text-cyan-400">
                AS
              </div>
            </div>
            <div>
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <h2 className="font-display text-2xl font-bold text-white">Aarav Sharma & Neha Mehta</h2>
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-[10px] font-mono-tech border border-cyan-500/30">
                  VIP Client
                </span>
              </div>
              <p className="text-xs text-neutral-400 mt-0.5">aarav.mehta@example.com • Client Portal ID: FC-MEM-9921</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'overview' ? 'bg-cyan-500 text-white' : 'bg-white/5 text-neutral-400'
              }`}
            >
              Bookings History
            </button>
            <button
              onClick={() => setActiveTab('gallery')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'gallery' ? 'bg-cyan-500 text-white' : 'bg-white/5 text-neutral-400'
              }`}
            >
              Live Gallery Access
            </button>
          </div>
        </div>

        {/* Selected Booking Details */}
        {selectedBooking && activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-6">
              <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div>
                    <span className="text-xs font-mono-tech text-cyan-400 block font-bold">Active Booking ID: {selectedBooking.id}</span>
                    <h3 className="font-display text-2xl font-bold text-white">{selectedBooking.eventType}</h3>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-mono-tech font-bold">
                    {selectedBooking.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono-tech">
                  <div>
                    <span className="text-neutral-500 block uppercase">Date & Time</span>
                    <span className="text-white font-bold">{selectedBooking.date}</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 block uppercase">Venue</span>
                    <span className="text-white font-bold">{selectedBooking.location}</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 block uppercase">Photographer</span>
                    <span className="text-cyan-300 font-bold">{selectedBooking.photographerName}</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 block uppercase">Photos Delivered</span>
                    <span className="text-emerald-400 font-bold">{selectedBooking.photosDelivered || 420} Photos</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-mono-tech text-cyan-400 font-bold block">Live Guest QR Link</span>
                    <a href={selectedBooking.galleryUrl} target="_blank" rel="noreferrer" className="text-xs text-neutral-300 underline flex items-center gap-1">
                      {selectedBooking.galleryUrl} <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setActiveTab('gallery')}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 text-white font-bold text-xs"
                    >
                      Open Gallery
                    </button>
                  </div>
                </div>

                {/* Revision Request Widget */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <div className="text-xs text-neutral-400">
                    Need additional retouching adjustments on specific photos?
                  </div>
                  <button
                    onClick={() => setRevisionRequested(true)}
                    className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-cyan-300 font-bold flex items-center gap-1.5"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>{revisionRequested ? 'Revision Pending' : 'Request Color Revision'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Bookings List Sidebar */}
            <div className="lg:col-span-4 space-y-4">
              <h3 className="font-mono-tech text-xs uppercase tracking-widest text-neutral-400 font-bold">Your Bookings List</h3>
              {bookings.map((b) => (
                <div
                  key={b.id}
                  onClick={() => setSelectedBooking(b)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    selectedBooking?.id === b.id
                      ? 'bg-cyan-500/20 border-cyan-400 shadow-lg'
                      : 'bg-white/5 border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex justify-between text-xs font-mono-tech mb-1">
                    <span className="text-cyan-400 font-bold">{b.id}</span>
                    <span className="text-neutral-400">{b.date}</span>
                  </div>
                  <h4 className="font-bold text-sm text-white">{b.eventType}</h4>
                  <span className="text-[10px] text-neutral-400 block mt-1">₹{b.totalPrice.toLocaleString('en-IN')} • {b.status}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Live Gallery Tab */}
        {activeTab === 'gallery' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl font-bold text-white">Delivered Gallery Photos</h3>
              <button className="px-4 py-2 rounded-xl bg-cyan-500 text-white font-bold text-xs flex items-center gap-2">
                <Download className="w-4 h-4" /> Download All (High-Res 4K ZIP)
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {mockClientPhotos.map((src, idx) => (
                <div key={idx} className="relative aspect-square rounded-2xl overflow-hidden group">
                  <img src={src} alt="Client photo" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-between">
                    <div className="flex justify-end">
                      <button className="p-2 rounded-full bg-fuchsia-500 text-white">
                        <Heart className="w-4 h-4 fill-white" />
                      </button>
                    </div>
                    <a
                      href={src}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-2 rounded-xl bg-cyan-500 text-white text-xs font-bold text-center block"
                    >
                      Download Photo
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
