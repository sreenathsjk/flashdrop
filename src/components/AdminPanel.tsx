import React, { useState, useEffect } from 'react';
import { BookingData } from '../types';
import { 
  Shield, Users, DollarSign, Camera, CheckCircle2, Search, Plus, 
  Send, Tag, BarChart3, Clock, AlertCircle, Sparkles
} from 'lucide-react';

export const AdminPanel: React.FC = () => {
  const [bookings, setBookings] = useState<BookingData[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [pushMessage, setPushMessage] = useState('');
  const [pushSent, setPushSent] = useState(false);
  const [coupons, setCoupons] = useState([
    { code: 'FLASH2026', discount: '15% OFF', usage: 48 },
    { code: 'ROYALWEDDING', discount: '₹15,000 Flat', usage: 12 },
  ]);
  const [newCouponCode, setNewCouponCode] = useState('');

  useEffect(() => {
    fetch('/api/bookings')
      .then(res => res.json())
      .then(data => {
        if (data.success) setBookings(data.bookings);
      })
      .catch(err => console.error(err));
  }, []);

  const totalRevenue = bookings.reduce((sum, b) => sum + b.totalPrice, 0);

  const handleSendPush = (e: React.FormEvent) => {
    e.preventDefault();
    setPushSent(true);
    setTimeout(() => {
      setPushSent(false);
      setPushMessage('');
    }, 2500);
  };

  const handleAddCoupon = () => {
    if (newCouponCode) {
      setCoupons(prev => [...prev, { code: newCouponCode.toUpperCase(), discount: '10% OFF', usage: 0 }]);
      setNewCouponCode('');
    }
  };

  return (
    <section className="pt-32 pb-24 min-h-screen bg-[#07080b] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Admin Header */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 mb-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-fuchsia-500/20 border border-fuchsia-400/30 text-fuchsia-400 flex items-center justify-center font-bold">
              <Shield className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display text-2xl font-extrabold text-white">FLASHCUT Admin Suite</h2>
                <span className="px-2.5 py-0.5 rounded-full bg-fuchsia-500/20 text-fuchsia-300 text-[10px] font-mono-tech border border-fuchsia-500/30">
                  Super Admin
                </span>
              </div>
              <p className="text-xs text-neutral-400">Live Operation Dashboard & Booking Control Center</p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono-tech text-emerald-400 bg-emerald-500/10 px-4 py-2 rounded-xl border border-emerald-500/20">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span>High-Speed Processing Servers Normal (99.98% Uptime)</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="glass-card p-6 rounded-2xl border border-white/10">
            <div className="flex items-center justify-between text-neutral-400 text-xs font-mono-tech mb-2">
              <span>TOTAL REVENUE</span>
              <DollarSign className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-3xl font-extrabold text-white">
              ₹{totalRevenue.toLocaleString('en-IN')}
            </div>
            <span className="text-[10px] text-emerald-400 font-mono-tech mt-1 block">+28% vs last month</span>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-white/10">
            <div className="flex items-center justify-between text-neutral-400 text-xs font-mono-tech mb-2">
              <span>ACTIVE BOOKINGS</span>
              <Camera className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="text-3xl font-extrabold text-white">{bookings.length}</div>
            <span className="text-[10px] text-cyan-400 font-mono-tech mt-1 block">3 Shoots Live Today</span>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-white/10">
            <div className="flex items-center justify-between text-neutral-400 text-xs font-mono-tech mb-2">
              <span>PHOTOGRAPHERS</span>
              <Users className="w-4 h-4 text-indigo-400" />
            </div>
            <div className="text-3xl font-extrabold text-white">24</div>
            <span className="text-[10px] text-indigo-400 font-mono-tech mt-1 block">18 Available on Slot</span>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-white/10">
            <div className="flex items-center justify-between text-neutral-400 text-xs font-mono-tech mb-2">
              <span>DELIVERY SPEED AVG</span>
              <Clock className="w-4 h-4 text-fuchsia-400" />
            </div>
            <div className="text-3xl font-extrabold text-white">14.8 Sec</div>
            <span className="text-[10px] text-fuchsia-400 font-mono-tech mt-1 block">Live QR Gallery Engine</span>
          </div>
        </div>

        {/* Bookings Management Table */}
        <div className="glass-card rounded-3xl p-6 border border-white/10 mb-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
            <h3 className="font-display text-xl font-bold text-white">Live Bookings Directory</h3>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search booking ID, client or venue..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-neutral-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono-tech">
              <thead>
                <tr className="border-b border-white/10 text-neutral-400 uppercase">
                  <th className="py-3 px-4">Booking ID</th>
                  <th className="py-3 px-4">Client</th>
                  <th className="py-3 px-4">Event Type</th>
                  <th className="py-3 px-4">Date & Slot</th>
                  <th className="py-3 px-4">Photographer</th>
                  <th className="py-3 px-4">Amount</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {bookings.map((b) => (
                  <tr key={b.id} className="hover:bg-white/[0.02]">
                    <td className="py-3.5 px-4 text-cyan-400 font-bold">{b.id}</td>
                    <td className="py-3.5 px-4 font-bold text-white">{b.clientName}</td>
                    <td className="py-3.5 px-4 text-neutral-300">{b.eventType}</td>
                    <td className="py-3.5 px-4 text-neutral-400">{b.date} ({b.timeSlot.split(' ')[0]})</td>
                    <td className="py-3.5 px-4 text-indigo-300">{b.photographerName}</td>
                    <td className="py-3.5 px-4 font-bold text-white">₹{b.totalPrice.toLocaleString('en-IN')}</td>
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] border border-emerald-500/30">
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Coupons & Push Notification Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Push Notification Simulator */}
          <div className="glass-card rounded-3xl p-6 border border-white/10">
            <h3 className="font-display text-lg font-bold text-white mb-2 flex items-center gap-2">
              <Send className="w-5 h-5 text-cyan-400" /> Broadcast Push Notification
            </h3>
            <p className="text-xs text-neutral-400 mb-4">Send instant alert to live event guests and booked clients.</p>

            <form onSubmit={handleSendPush} className="space-y-4">
              <textarea
                rows={3}
                placeholder="e.g. Your Sangeet 4K Photos & Reels are now ready in your live QR gallery!"
                value={pushMessage}
                onChange={(e) => setPushMessage(e.target.value)}
                className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none"
              ></textarea>

              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-cyan-500 text-white font-bold text-xs flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" /> Send Push Broadcast
              </button>

              {pushSent && (
                <div className="text-emerald-400 text-xs font-bold font-mono-tech flex items-center gap-1.5 animate-pulse">
                  <CheckCircle2 className="w-4 h-4" /> Broadcast sent to 1,250 active guest devices!
                </div>
              )}
            </form>
          </div>

          {/* Coupon Manager */}
          <div className="glass-card rounded-3xl p-6 border border-white/10">
            <h3 className="font-display text-lg font-bold text-white mb-2 flex items-center gap-2">
              <Tag className="w-5 h-5 text-fuchsia-400" /> Coupon & Promo Codes
            </h3>

            <div className="flex gap-2 mb-4">
              <input
                type="text"
                placeholder="New Coupon Code"
                value={newCouponCode}
                onChange={(e) => setNewCouponCode(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white"
              />
              <button
                onClick={handleAddCoupon}
                className="px-4 py-2 rounded-xl bg-fuchsia-500 text-white font-bold text-xs"
              >
                Add Code
              </button>
            </div>

            <div className="space-y-2">
              {coupons.map((c, i) => (
                <div key={i} className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs font-mono-tech">
                  <span className="font-bold text-fuchsia-300">{c.code}</span>
                  <span className="text-neutral-400">{c.discount}</span>
                  <span className="text-emerald-400">{c.usage} Uses</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
