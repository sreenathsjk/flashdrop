import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, Instagram, CheckCircle2, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: 'Royal Wedding',
    eventDate: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Also allow sending directly via WhatsApp
    const messageText = `*FlashCut Website Contact Inquiry* 📩\n\n` +
      `👤 *Name:* ${formData.name}\n` +
      `📧 *Email:* ${formData.email}\n` +
      `📱 *Phone:* ${formData.phone}\n` +
      `🎉 *Event Type:* ${formData.eventType}\n` +
      `💬 *Message:* ${formData.message}`;

    const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(messageText)}`;
    window.open(whatsappUrl, '_blank');

    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#08090d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <span className="inline-block px-3.5 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-xs font-mono-tech uppercase tracking-widest mb-4 font-bold">
                Get In Touch
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
                Let's Create Magic{' '}
                <span className="bg-gradient-to-r from-yellow-300 via-orange-400 to-pink-500 bg-clip-text text-transparent">
                  Instantly.
                </span>
              </h2>
              <p className="text-neutral-400 text-sm leading-relaxed">
                Have a wedding, corporate summit, or luxury brand shoot coming up? Reach out to our concierge team 24/7.
              </p>
            </div>

            <div className="space-y-4">
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-all group hover:border-emerald-500/40"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono-tech text-emerald-400 uppercase font-bold block">WhatsApp Instant Desk</span>
                  <span className="font-bold text-sm text-white">+91 98765 43210</span>
                </div>
              </a>

              <a
                href="mailto:concierge@flashcut.studio"
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-all group hover:border-yellow-400/40"
              >
                <div className="w-12 h-12 rounded-xl bg-yellow-500/20 text-yellow-400 flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono-tech text-yellow-400 uppercase font-bold block">Concierge Email</span>
                  <span className="font-bold text-sm text-white">concierge@flashcut.studio</span>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 text-white">
                <div className="w-12 h-12 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono-tech text-orange-400 uppercase font-bold block">Flagship Studios</span>
                  <span className="font-bold text-sm text-white">Anantapur • Hyderabad • Bengaluru • Udaipur • Dubai</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Luxury Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="glass-card rounded-3xl p-8 sm:p-10 border border-white/10 shadow-2xl relative bg-[#0e1017]/90">
              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400 text-emerald-400 flex items-center justify-center mx-auto animate-bounce">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Inquiry Received & Sent to WhatsApp!</h3>
                  <p className="text-neutral-300 text-sm max-w-md mx-auto">
                    Thank you! Our senior event concierge will contact you on WhatsApp and Email within 15 minutes.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-6 py-2.5 rounded-xl bg-yellow-400 text-black text-xs font-extrabold cursor-pointer hover:bg-yellow-300 transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-mono-tech uppercase text-neutral-400 mb-2">Your Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Radhika Merchant"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white text-sm focus:outline-none focus:border-yellow-400"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono-tech uppercase text-neutral-400 mb-2">Email Address</label>
                      <input
                        type="email"
                        required
                        placeholder="radhika@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white text-sm focus:outline-none focus:border-yellow-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-mono-tech uppercase text-neutral-400 mb-2">Phone / WhatsApp</label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white text-sm focus:outline-none focus:border-yellow-400"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono-tech uppercase text-neutral-400 mb-2">Event Type</label>
                      <select
                        value={formData.eventType}
                        onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#161823] border border-white/15 text-white text-sm focus:outline-none focus:border-yellow-400"
                      >
                        <option>Royal Wedding</option>
                        <option>Corporate Summit</option>
                        <option>Birthday Gala</option>
                        <option>Fashion & Brand Shoot</option>
                        <option>Instant Reels Coverage</option>
                        <option>Drone Photography</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono-tech uppercase text-neutral-400 mb-2">Event Location & Specific Requests</label>
                    <textarea
                      rows={4}
                      placeholder="Share details about venue location, guest count, and desired speed requirements..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white text-sm focus:outline-none focus:border-yellow-400"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 text-white font-extrabold text-sm shadow-xl shadow-emerald-500/20 hover:scale-[1.01] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <MessageSquare className="w-5 h-5" />
                    <span>Send Inquiry via WhatsApp</span>
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

