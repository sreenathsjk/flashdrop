import React, { useState } from 'react';
import { PHOTOGRAPHERS, PRICING_TIERS } from '../data/mockData';
import { BookingData } from '../types';
import { 
  X, Calendar, Clock, MapPin, Camera, Sparkles, Check, Download, 
  CreditCard, ShieldCheck, ArrowRight, ArrowLeft, Upload, CheckCircle2, MessageSquare
} from 'lucide-react';
import { motion } from 'motion/react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedServiceId?: string;
  preselectedTier?: { name: string; price: number };
  onBookingConfirmed?: (booking: BookingData) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  preselectedTier,
  onBookingConfirmed
}) => {
  const [step, setStep] = useState<number>(1);

  // Form State
  const [eventType, setEventType] = useState<string>('Royal Wedding Photography & Instant Reels');
  const [selectedDate, setSelectedDate] = useState<string>('2026-08-25');
  const [selectedSlot, setSelectedSlot] = useState<string>('16:00 - 22:00');
  const [selectedPhotographer, setSelectedPhotographer] = useState<string>(PHOTOGRAPHERS[0].name);
  const [selectedPackage, setSelectedPackage] = useState<string>(preselectedTier?.name || PRICING_TIERS[1].name);
  const [totalPrice, setTotalPrice] = useState<number>(preselectedTier?.price || PRICING_TIERS[1].price);
  
  const [clientName, setClientName] = useState<string>('');
  const [clientEmail, setClientEmail] = useState<string>('');
  const [clientPhone, setClientPhone] = useState<string>('');
  const [location, setLocation] = useState<string>('Taj Lake Palace, Udaipur');
  const [referenceFile, setReferenceFile] = useState<string | null>(null);

  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<BookingData | null>(null);

  if (!isOpen) return null;

  const timeSlots = [
    '09:00 - 13:00 (Morning Session)',
    '14:00 - 18:00 (Sunset Session)',
    '16:00 - 22:00 (Evening Gala & Reception)',
    'Full Day (08:00 - 23:00)'
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setReferenceFile(file.name);
    }
  };

  const handlePayment = async () => {
    setIsProcessing(true);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName: clientName || 'Aarav & Neha',
          clientEmail: clientEmail || 'client@flashcut.studio',
          clientPhone: clientPhone || '+91 98765 43210',
          eventType,
          date: selectedDate,
          timeSlot: selectedSlot,
          location,
          photographerName: selectedPhotographer,
          packageTier: selectedPackage,
          totalPrice
        })
      });

      const data = await res.json();
      setIsProcessing(false);

      if (data.success && data.booking) {
        setConfirmedBooking(data.booking);
        if (onBookingConfirmed) onBookingConfirmed(data.booking);
        setStep(5); // Confirmation step
      }
    } catch (err) {
      console.error(err);
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl overflow-y-auto">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ duration: 0.3 }}
        className="glass-card rounded-3xl max-w-2xl w-full p-6 sm:p-8 border border-white/15 relative shadow-2xl bg-[#0e1017]/95 my-8"
      >
        {/* Header Close */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-neutral-300 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Progress Bar */}
        <div className="mb-6 pb-4 border-b border-white/10">
          <div className="flex items-center justify-between text-xs font-mono-tech text-neutral-400 mb-2">
            <span>FLASHCUT BOOKING WIZARD</span>
            <span className="text-yellow-400 font-extrabold">STEP {step} OF 5</span>
          </div>
          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-500 transition-all duration-300"
              style={{ width: `${(step / 5) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* STEP 1: Service & Event Type */}
        {step === 1 && (
          <div className="space-y-6">
            <h3 className="font-display text-2xl font-bold text-white">1. Choose Event & Service</h3>

            <div>
              <label className="block text-xs font-mono-tech uppercase text-neutral-400 mb-2">Event Category</label>
              <select
                value={eventType}
                onChange={(e) => setEventType(e.target.value)}
                className="w-full p-3.5 rounded-xl bg-[#12141d] border border-white/15 text-white text-sm focus:outline-none focus:border-yellow-400"
              >
                <option>Royal Wedding Photography & Instant Reels</option>
                <option>Corporate Summit & Live QR Gallery</option>
                <option>Birthday Gala & Photo Printing Bar</option>
                <option>Fashion Runway & Instant Headshots</option>
                <option>Drone Aerial Photography Session</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono-tech uppercase text-neutral-400 mb-2">Package Tier</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {PRICING_TIERS.map((tier) => (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => {
                      setSelectedPackage(tier.name);
                      setTotalPrice(tier.price);
                    }}
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                      selectedPackage === tier.name
                        ? 'bg-yellow-400/20 border-yellow-400 text-white shadow-lg shadow-yellow-500/10'
                        : 'bg-white/5 border-white/10 text-neutral-400 hover:border-white/20'
                    }`}
                  >
                    <span className="font-bold text-xs block text-white">{tier.name}</span>
                    <span className="text-sm font-extrabold text-yellow-400 block mt-1">₹{tier.price.toLocaleString('en-IN')}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <button
                onClick={() => setStep(2)}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-yellow-400 via-amber-400 to-orange-400 text-black font-extrabold text-xs flex items-center gap-2 cursor-pointer shadow-lg hover:scale-105 transition-all"
              >
                <span>Next: Date & Time</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Date & Time Slot */}
        {step === 2 && (
          <div className="space-y-6">
            <h3 className="font-display text-2xl font-bold text-white">2. Select Date & Time Slot</h3>

            <div>
              <label className="block text-xs font-mono-tech uppercase text-neutral-400 mb-2">Shoot Date</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full p-3.5 rounded-xl bg-[#12141d] border border-white/15 text-white text-sm focus:outline-none focus:border-yellow-400"
              />
            </div>

            <div>
              <label className="block text-xs font-mono-tech uppercase text-neutral-400 mb-2">Time Slot</label>
              <div className="space-y-2">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`w-full p-3.5 rounded-xl border text-left text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${
                      selectedSlot === slot
                        ? 'bg-yellow-400/20 border-yellow-400 text-yellow-300'
                        : 'bg-white/5 border-white/10 text-neutral-300 hover:border-white/20'
                    }`}
                  >
                    <span>{slot}</span>
                    {selectedSlot === slot && <Check className="w-4 h-4 text-yellow-400" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <button
                onClick={() => setStep(1)}
                className="px-5 py-3 rounded-xl bg-white/5 text-neutral-300 text-xs font-bold flex items-center gap-2 cursor-pointer hover:bg-white/10"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-yellow-400 via-amber-400 to-orange-400 text-black font-extrabold text-xs flex items-center gap-2 cursor-pointer shadow-lg hover:scale-105 transition-all"
              >
                <span>Next: Photographer & Venue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Photographer & Venue Details */}
        {step === 3 && (
          <div className="space-y-6">
            <h3 className="font-display text-2xl font-bold text-white">3. Photographer & Venue</h3>

            <div>
              <label className="block text-xs font-mono-tech uppercase text-neutral-400 mb-2">Lead Photographer</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {PHOTOGRAPHERS.map((ph) => (
                  <button
                    key={ph.id}
                    type="button"
                    onClick={() => setSelectedPhotographer(ph.name)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      selectedPhotographer === ph.name
                        ? 'bg-yellow-400/20 border-yellow-400 text-white'
                        : 'bg-white/5 border-white/10 text-neutral-400 hover:border-white/20'
                    }`}
                  >
                    <img src={ph.avatarUrl} alt={ph.name} className="w-10 h-10 rounded-full object-cover mb-2" />
                    <span className="font-bold text-xs block text-white">{ph.name}</span>
                    <span className="text-[10px] text-yellow-400 block">{ph.specialty}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono-tech uppercase text-neutral-400 mb-2">Client Full Name</label>
                <input
                  type="text"
                  placeholder="e.g. Aarav Sharma"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full p-3 rounded-xl bg-[#12141d] border border-white/15 text-white text-sm focus:outline-none focus:border-yellow-400"
                />
              </div>

              <div>
                <label className="block text-xs font-mono-tech uppercase text-neutral-400 mb-2">WhatsApp Phone</label>
                <input
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  className="w-full p-3 rounded-xl bg-[#12141d] border border-white/15 text-white text-sm focus:outline-none focus:border-yellow-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono-tech uppercase text-neutral-400 mb-2">Venue Address / Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full p-3 rounded-xl bg-[#12141d] border border-white/15 text-white text-sm focus:outline-none focus:border-yellow-400"
              />
            </div>

            <div className="p-4 rounded-xl border-2 border-dashed border-white/15 text-center bg-white/5">
              <Upload className="w-6 h-6 text-neutral-400 mx-auto mb-2" />
              <span className="text-xs text-neutral-300 font-bold block">Upload Moodboard / Outfit References</span>
              <input type="file" onChange={handleFileUpload} className="hidden" id="ref-file" />
              <label htmlFor="ref-file" className="text-[11px] text-yellow-400 cursor-pointer underline mt-1 block font-bold">
                {referenceFile ? `Attached: ${referenceFile}` : 'Click to select image file'}
              </label>
            </div>

            <div className="flex justify-between pt-4">
              <button
                onClick={() => setStep(2)}
                className="px-5 py-3 rounded-xl bg-white/5 text-neutral-300 text-xs font-bold flex items-center gap-2 cursor-pointer hover:bg-white/10"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              <button
                onClick={() => setStep(4)}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 text-white font-extrabold text-xs flex items-center gap-2 shadow-lg shadow-emerald-500/20 hover:scale-105 transition-all cursor-pointer"
              >
                <span>Next: Send via WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: Review Details & Send via WhatsApp */}
        {step === 4 && (
          <div className="space-y-6">
            <h3 className="font-display text-2xl font-bold text-white flex items-center gap-2">
              <MessageSquare className="w-6 h-6 text-emerald-400" />
              4. Send Details via WhatsApp
            </h3>

            {/* Summary Card of Selected Features & Filled Details */}
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3 text-xs font-mono-tech">
              <div className="flex justify-between text-neutral-400 pb-2 border-b border-white/10">
                <span>Client Full Name:</span>
                <span className="text-white font-bold">{clientName || 'Aarav Sharma'}</span>
              </div>
              <div className="flex justify-between text-neutral-400 pb-2 border-b border-white/10">
                <span>WhatsApp Phone:</span>
                <span className="text-emerald-400 font-bold">{clientPhone || '+91 98765 43210'}</span>
              </div>
              <div className="flex justify-between text-neutral-400 pb-2 border-b border-white/10">
                <span>Venue Location:</span>
                <span className="text-white font-bold">{location || 'Taj Lake Palace, Udaipur'}</span>
              </div>
              <div className="flex justify-between text-neutral-400 pb-2 border-b border-white/10">
                <span>Event Category:</span>
                <span className="text-yellow-400 font-bold">{eventType}</span>
              </div>
              <div className="flex justify-between text-neutral-400 pb-2 border-b border-white/10">
                <span>Selected Package:</span>
                <span className="text-white font-bold">{selectedPackage} (₹{totalPrice.toLocaleString('en-IN')})</span>
              </div>
              <div className="flex justify-between text-neutral-400 pb-2 border-b border-white/10">
                <span>Shoot Date & Slot:</span>
                <span className="text-white font-bold">{selectedDate} ({selectedSlot})</span>
              </div>
              <div className="flex justify-between text-neutral-400 pb-2 border-b border-white/10">
                <span>Lead Photographer:</span>
                <span className="text-yellow-400 font-bold">{selectedPhotographer}</span>
              </div>
              {referenceFile && (
                <div className="flex justify-between text-neutral-400 pb-2 border-b border-white/10">
                  <span>Reference Attachment:</span>
                  <span className="text-orange-400 font-bold">{referenceFile}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-extrabold text-white pt-2">
                <span>Estimated Total</span>
                <span className="text-emerald-400">₹{totalPrice.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300 flex items-center gap-3">
              <MessageSquare className="w-5 h-5 shrink-0 text-emerald-400" />
              <span>
                Clicking below sends your filled booking details & selected features directly to our WhatsApp desk for instant confirmation!
              </span>
            </div>

            <div className="flex justify-between pt-4">
              <button
                onClick={() => setStep(3)}
                className="px-5 py-3 rounded-xl bg-white/5 text-neutral-300 text-xs font-bold flex items-center gap-2 cursor-pointer hover:bg-white/10"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>

              <button
                onClick={() => {
                  const messageText = `*FlashCut Shoot Booking Inquiry* 📸\n\n` +
                    `👤 *Client Name:* ${clientName || 'Aarav Sharma'}\n` +
                    `📱 *WhatsApp Phone:* ${clientPhone || '+91 98765 43210'}\n` +
                    `📍 *Venue Location:* ${location || 'Taj Lake Palace, Udaipur'}\n\n` +
                    `🎉 *Event Category:* ${eventType}\n` +
                    `📦 *Selected Package:* ${selectedPackage} (₹${totalPrice.toLocaleString('en-IN')})\n` +
                    `📅 *Shoot Date:* ${selectedDate}\n` +
                    `⏰ *Time Slot:* ${selectedSlot}\n` +
                    `📷 *Lead Photographer:* ${selectedPhotographer}\n` +
                    `${referenceFile ? `📁 *Reference Attached:* ${referenceFile}\n` : ''}\n` +
                    `Please confirm availability and booking details!`;

                  const cleanPhone = clientPhone ? clientPhone.replace(/[^0-9]/g, '') : '919876543210';
                  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(messageText)}`;
                  
                  window.open(whatsappUrl, '_blank');
                  handlePayment();
                }}
                disabled={isProcessing}
                className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 text-white font-extrabold text-sm shadow-xl shadow-emerald-500/30 hover:scale-105 transition-all flex items-center gap-2 cursor-pointer"
              >
                {isProcessing ? (
                  <span>Preparing Details...</span>
                ) : (
                  <>
                    <MessageSquare className="w-5 h-5" />
                    <span>Send Details via WhatsApp</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* STEP 5: Instant Booking Confirmation */}
        {step === 5 && confirmedBooking && (
          <div className="text-center space-y-6 py-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400 text-emerald-400 flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-2xl font-extrabold text-white">Shoot Inquiry Sent via WhatsApp!</h3>
            <p className="text-xs text-neutral-300 font-mono-tech">
              Booking Ref: <span className="text-yellow-400 font-bold">{confirmedBooking.id}</span>
            </p>

            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 text-left space-y-2 text-xs font-mono-tech text-neutral-300">
              <div className="flex justify-between">
                <span>Client Name:</span>
                <span className="text-white font-bold">{confirmedBooking.clientName}</span>
              </div>
              <div className="flex justify-between">
                <span>Event Date:</span>
                <span className="text-white font-bold">{confirmedBooking.date}</span>
              </div>
              <div className="flex justify-between">
                <span>Lead Photographer:</span>
                <span className="text-yellow-400 font-bold">{confirmedBooking.photographerName}</span>
              </div>
              <div className="flex justify-between">
                <span>Live Guest QR Gallery:</span>
                <a href={confirmedBooking.galleryUrl} target="_blank" rel="noreferrer" className="text-yellow-400 underline font-bold">
                  {confirmedBooking.galleryUrl}
                </a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <a
                href={`https://wa.me/?text=My%20FlashCut%20Shoot%20is%20Confirmed!%20Booking%20ID:%20${confirmedBooking.id}`}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-5 py-3 rounded-xl bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 hover:bg-emerald-600 transition-colors"
              >
                <MessageSquare className="w-4 h-4" /> Share on WhatsApp
              </a>

              <button
                onClick={onClose}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-yellow-400 text-black font-extrabold text-xs hover:bg-yellow-300 transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
};

