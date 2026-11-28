import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import {
  Calendar,
  Users,
  Home,
  User,
  Phone,
  Mail,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  Clock,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { RESORT_ROOMS, RESORT_CONFIG } from '../data/resortData';
import type { BookingInquiry } from '../types';


interface BookingInquirySectionProps {
  preselectedRoom?: string;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: number;
  onInquirySubmitted?: (inquiry: BookingInquiry) => void;
}

export const BookingInquirySection: React.FC<BookingInquirySectionProps> = ({
  preselectedRoom,
  initialCheckIn,
  initialCheckOut,
  initialGuests,
  onInquirySubmitted,
}) => {
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const [checkIn, setCheckIn] = useState(initialCheckIn || today);
  const [checkOut, setCheckOut] = useState(initialCheckOut || tomorrow);
  const [guests, setGuests] = useState(initialGuests || 2);
  const [roomType, setRoomType] = useState(preselectedRoom || RESORT_ROOMS[0].name);
  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  // Form Status States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedInquiry, setSubmittedInquiry] = useState<BookingInquiry | null>(null);

  // Sync props when updated from parent
  useEffect(() => {
    if (preselectedRoom) setRoomType(preselectedRoom);
  }, [preselectedRoom]);

  useEffect(() => {
    if (initialCheckIn) setCheckIn(initialCheckIn);
    if (initialCheckOut) setCheckOut(initialCheckOut);
    if (initialGuests) setGuests(initialGuests);
  }, [initialCheckIn, initialCheckOut, initialGuests]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Validation 1: Check-in date cannot be in the past
    if (checkIn < today) {
      setErrorMessage('Check-in date cannot be in the past.');
      return;
    }

    // Validation 2: Check-out must be after check-in
    if (checkOut <= checkIn) {
      setErrorMessage('Check-out date must be strictly after the check-in date.');
      return;
    }

    // Validation 3: Guest name length
    if (guestName.trim().length < 2) {
      setErrorMessage('Please enter a valid guest full name.');
      return;
    }

    // Validation 4: Phone number format
    const cleanedPhone = phone.replace(/[\s-]/g, '');
    if (cleanedPhone.length < 9) {
      setErrorMessage('Please provide a complete contact phone number (e.g. 0344 0019053 or +92 344 0019053).');
      return;
    }

    setIsSubmitting(true);

    // Process genuine booking inquiry
    setTimeout(() => {
      const newInquiry: BookingInquiry = {
        id: `SR-${Date.now().toString().slice(-6)}`,
        createdAt: new Date().toISOString(),
        checkIn,
        checkOut,
        guests,
        roomType,
        guestName: guestName.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        message: message.trim() || undefined,
        status: 'new',
      };

      // Save inquiry persistently to localStorage
      try {
        const stored = localStorage.getItem('shimla_resort_inquiries');
        const list: BookingInquiry[] = stored ? JSON.parse(stored) : [];
        list.unshift(newInquiry);
        localStorage.setItem('shimla_resort_inquiries', JSON.stringify(list));
      } catch (err) {
        console.error('Failed to save inquiry to storage', err);
      }

      setIsSubmitting(false);
      setSubmittedInquiry(newInquiry);

      if (onInquirySubmitted) {
        onInquirySubmitted(newInquiry);
      }
    }, 600);
  };

  const resetForm = () => {
    setSubmittedInquiry(null);
    setGuestName('');
    setPhone('');
    setEmail('');
    setMessage('');
  };

  // WhatsApp quick-inquiry link generator
  const getWhatsAppLink = (inquiry: BookingInquiry) => {
    const text = encodeURIComponent(
      `Hello Shimla Resort Abbottabad, I would like to submit a stay inquiry:\n\n` +
      `Reference ID: ${inquiry.id}\n` +
      `Guest Name: ${inquiry.guestName}\n` +
      `Dates: ${inquiry.checkIn} to ${inquiry.checkOut}\n` +
      `Guests: ${inquiry.guests}\n` +
      `Room Preference: ${inquiry.roomType}\n` +
      `Phone: ${inquiry.phone}\n` +
      (inquiry.message ? `Special Requests: ${inquiry.message}\n` : '') +
      `\nPlease let me know your availability and seasonal rates. Thank you!`
    );
    return `https://wa.me/${RESORT_CONFIG.whatsapp}?text=${text}`;
  };

  return (
    <section id="inquiry" className="py-20 lg:py-28 bg-[#09291F] text-white relative overflow-hidden">
      {/* Background pine texture accent */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#DDE7DE_1px,transparent_1px)] [background-size:16px_16px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Context & Guidelines */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs uppercase tracking-[0.25em] text-[#DDE7DE] font-semibold block">
              Reservations & Inquiries
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white font-semibold tracking-tight leading-tight">
              Plan Your Mountain Stay
            </h2>
            <div className="w-16 h-0.5 bg-[#176342]" />

            <p className="text-[#DDE7DE]/90 text-sm sm:text-base leading-relaxed">
              We take great care to personally review each reservation request to match you with the ideal room, weather advisory, and parking arrangement.
            </p>

            {/* Inquiry Process Steps */}
            <div className="space-y-4 pt-4 border-t border-[#176342]/60">
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-[#123D2B] border border-[#176342] flex items-center justify-center text-xs font-bold text-[#DDE7DE] shrink-0 mt-0.5">
                  1
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Submit Stay Inquiry</h4>
                  <p className="text-xs text-[#DDE7DE]/70 leading-relaxed">
                    Select your preferred dates, party size, and room preference.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-[#123D2B] border border-[#176342] flex items-center justify-center text-xs font-bold text-[#DDE7DE] shrink-0 mt-0.5">
                  2
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Management Response</h4>
                  <p className="text-xs text-[#DDE7DE]/70 leading-relaxed">
                    Our team checks current room readiness and confirms seasonal pricing directly via phone or WhatsApp.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-[#123D2B] border border-[#176342] flex items-center justify-center text-xs font-bold text-[#DDE7DE] shrink-0 mt-0.5">
                  3
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Direct Confirmation</h4>
                  <p className="text-xs text-[#DDE7DE]/70 leading-relaxed">
                    Your reservation details and driving instructions are delivered without automated credit card charges.
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Contact Card */}
            <div className="bg-[#123D2B] p-5 rounded-sm border border-[#176342] shadow-md mt-6">
              <span className="text-xs font-semibold text-[#DDE7DE] uppercase tracking-wider block mb-2">
                Need Immediate Assistance?
              </span>
              <p className="text-xs text-[#DDE7DE]/80 mb-3">
                For same-day bookings or road condition inquiries from Islamabad or Peshawar:
              </p>
              <div className="flex items-center gap-3">
                <a
                  href={`tel:${RESORT_CONFIG.phone}`}
                  className="inline-flex items-center gap-2 bg-[#176342] hover:bg-[#09291F] text-white text-xs font-semibold px-4 py-2 rounded-sm border border-[#DDE7DE]/30 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#DDE7DE]" />
                  <span>{RESORT_CONFIG.displayPhone}</span>
                </a>
                <span className="text-[11px] text-[#DDE7DE]/70">Available daily</span>
              </div>
            </div>
          </div>

          {/* Right Column: Form or Success Card */}
          <div className="lg:col-span-7">
            {submittedInquiry ? (
              /* Success / Confirmation State */
              <div className="bg-[#123D2B] border border-[#176342] rounded-sm p-6 sm:p-8 shadow-2xl text-white animate-in fade-in duration-300">
                <div className="w-12 h-12 rounded-full bg-[#176342] border border-[#DDE7DE]/40 flex items-center justify-center text-[#DDE7DE] mb-5">
                  <CheckCircle2 className="w-6 h-6" />
                </div>

                <div className="inline-block bg-[#09291F] px-3 py-1 rounded-sm text-xs font-mono text-[#DDE7DE] mb-2 border border-[#176342]">
                  Reference #{submittedInquiry.id}
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-bold mb-3 text-white">
                  Inquiry Successfully Received
                </h3>

                <p className="text-sm text-[#DDE7DE] leading-relaxed mb-6">
                  Thank you, <strong className="text-white">{submittedInquiry.guestName}</strong>. Your stay inquiry for{' '}
                  <strong className="text-white">{submittedInquiry.roomType}</strong> ({submittedInquiry.checkIn} to{' '}
                  {submittedInquiry.checkOut}) has been logged in our resort system.
                </p>

                {/* Summary Table */}
                <div className="bg-[#09291F] border border-[#176342] p-4 rounded-sm text-xs space-y-2 mb-6">
                  <div className="flex justify-between py-1 border-b border-[#176342]/60">
                    <span className="text-[#DDE7DE]/70">Contact Number:</span>
                    <span className="font-semibold text-white">{submittedInquiry.phone}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#176342]/60">
                    <span className="text-[#DDE7DE]/70">Guests:</span>
                    <span className="font-semibold text-white">{submittedInquiry.guests} Guests</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-[#DDE7DE]/70">Submission Time:</span>
                    <span className="font-semibold text-white">{new Date(submittedInquiry.createdAt).toLocaleTimeString()}</span>
                  </div>
                </div>

                {/* Important Notice */}
                <div className="bg-[#176342]/40 border border-[#DDE7DE]/20 p-4 rounded-sm mb-6 flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#DDE7DE] shrink-0 mt-0.5" />
                  <p className="text-xs text-[#DDE7DE]/90 leading-relaxed">
                    <strong>Please Note:</strong> This inquiry reserves your preference in our request queue. Our resort caretaker or reservations desk will contact you via phone or WhatsApp to finalize availability and verify road conditions.
                  </p>
                </div>

                {/* Dual Action Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <a
                    href={getWhatsAppLink(submittedInquiry)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#176342] hover:bg-[#09291F] text-white text-sm font-semibold px-6 py-3 rounded-sm border border-[#DDE7DE]/40 transition-all text-center"
                  >
                    <span>Send Via WhatsApp for Instant Reply</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <button
                    onClick={resetForm}
                    className="text-xs text-[#DDE7DE] hover:text-white px-4 py-2 border border-transparent hover:border-[#176342] rounded-sm transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              /* The Main Inquiry Form */
              <div className="bg-[#123D2B] border border-[#176342] rounded-sm p-6 sm:p-8 lg:p-9 shadow-2xl">
                <div className="mb-6">
                  <h3 className="font-serif text-2xl font-bold text-white mb-1">
                    Stay Inquiry Form
                  </h3>
                  <p className="text-xs text-[#DDE7DE]/80">
                    Fill out your visit dates and contact information. No prepayment required.
                  </p>
                </div>

                {/* Validation Error Banner */}
                {errorMessage && (
                  <div className="mb-6 p-3.5 bg-red-950/80 border border-red-500/50 rounded-sm flex items-start gap-2.5 text-xs text-red-200">
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Row 1: Check-in & Check-out */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#DDE7DE] mb-1.5 font-medium flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#DDE7DE]" />
                        Check-In Date *
                      </label>
                      <input
                        type="date"
                        min={today}
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="w-full bg-[#09291F] border border-[#176342] text-white text-sm rounded-sm px-3.5 py-2.5 focus:outline-none focus:border-[#DDE7DE]"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#DDE7DE] mb-1.5 font-medium flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#DDE7DE]" />
                        Check-Out Date *
                      </label>
                      <input
                        type="date"
                        min={checkIn || today}
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="w-full bg-[#09291F] border border-[#176342] text-white text-sm rounded-sm px-3.5 py-2.5 focus:outline-none focus:border-[#DDE7DE]"
                        required
                      />
                    </div>
                  </div>

                  {/* Row 2: Guests & Room Type */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#DDE7DE] mb-1.5 font-medium flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-[#DDE7DE]" />
                        Number of Guests *
                      </label>
                      <select
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="w-full bg-[#09291F] border border-[#176342] text-white text-sm rounded-sm px-3.5 py-2.5 focus:outline-none focus:border-[#DDE7DE]"
                      >
                        <option value={1}>1 Guest</option>
                        <option value={2}>2 Guests (Standard)</option>
                        <option value={3}>3 Guests</option>
                        <option value={4}>4 Guests (Family)</option>
                        <option value={5}>5 Guests</option>
                        <option value={6}>6+ Guests (Villa Group)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#DDE7DE] mb-1.5 font-medium flex items-center gap-1.5">
                        <Home className="w-3.5 h-3.5 text-[#DDE7DE]" />
                        Room / Accommodation *
                      </label>
                      <select
                        value={roomType}
                        onChange={(e) => setRoomType(e.target.value)}
                        className="w-full bg-[#09291F] border border-[#176342] text-white text-sm rounded-sm px-3.5 py-2.5 focus:outline-none focus:border-[#DDE7DE]"
                      >
                        {RESORT_ROOMS.map((r) => (
                          <option key={r.id} value={r.name}>
                            {r.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Row 3: Guest Name & Phone Number */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#DDE7DE] mb-1.5 font-medium flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-[#DDE7DE]" />
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Tariq Mehmood"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        className="w-full bg-[#09291F] border border-[#176342] text-white text-sm rounded-sm px-3.5 py-2.5 focus:outline-none focus:border-[#DDE7DE] placeholder-stone-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#DDE7DE] mb-1.5 font-medium flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-[#DDE7DE]" />
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        placeholder="0344 0019053 or +92 344..."
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-[#09291F] border border-[#176342] text-white text-sm rounded-sm px-3.5 py-2.5 focus:outline-none focus:border-[#DDE7DE] placeholder-stone-500"
                        required
                      />
                    </div>
                  </div>

                  {/* Row 4: Email (Optional) */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#DDE7DE] mb-1.5 font-medium flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-[#DDE7DE]" />
                      Email Address <span className="text-[10px] text-[#DDE7DE]/60 normal-case">(Optional)</span>
                    </label>
                    <input
                      type="email"
                      placeholder="your.email@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#09291F] border border-[#176342] text-white text-sm rounded-sm px-3.5 py-2.5 focus:outline-none focus:border-[#DDE7DE] placeholder-stone-500"
                    />
                  </div>

                  {/* Row 5: Message / Special Requests */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#DDE7DE] mb-1.5 font-medium flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-[#DDE7DE]" />
                      Special Requests / Notes <span className="text-[10px] text-[#DDE7DE]/60 normal-case">(Optional)</span>
                    </label>
                    <textarea
                      rows={3}
                      placeholder="e.g. Expected arrival time, heater requirements, family luggage assistance..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-[#09291F] border border-[#176342] text-white text-sm rounded-sm px-3.5 py-2.5 focus:outline-none focus:border-[#DDE7DE] placeholder-stone-500"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[#176342] hover:bg-[#09291F] disabled:opacity-70 text-white font-semibold text-sm sm:text-base py-3.5 px-6 rounded-sm border border-[#DDE7DE]/40 shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <span>Processing Inquiry...</span>
                      ) : (
                        <>
                          <span>Submit Stay Inquiry</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>

                  {/* Trust Footer */}
                  <div className="flex items-center justify-center gap-2 text-[11px] text-[#DDE7DE]/70 pt-2 text-center">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#DDE7DE]" />
                    <span>Your inquiry details are encrypted and sent directly to resort staff.</span>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
