import { useState } from 'react';
import type { FormEvent } from 'react';
import { MapPin, ArrowRight, ShieldCheck, Calendar, Users, Home } from 'lucide-react';
import { RESORT_ROOMS } from '../data/resortData';

interface HeroProps {
  onQuickInquiry: (searchParams: { checkIn: string; checkOut: string; guests: number; roomType: string }) => void;
  onExploreRooms: () => void;
}

export const Hero = ({ onQuickInquiry, onExploreRooms }: HeroProps) => {

  // Tomorrow's date helper for default
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(tomorrow);
  const [guests, setGuests] = useState(2);
  const [roomType, setRoomType] = useState(RESORT_ROOMS[0].name);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onQuickInquiry({ checkIn, checkOut, guests, roomType });
  };

  return (
    <section id="hero" className="relative min-h-[92vh] lg:min-h-screen flex flex-col justify-between pt-28 pb-12 overflow-hidden">
      {/* Background Cinematic Mountain Photography */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=2000&q=85"
          alt="Atmospheric pine-covered hills and mountains of Abbottabad, Pakistan"
          className="w-full h-full object-cover object-center filter brightness-[0.92] contrast-[1.05] transform scale-[1.01]"
        />
        {/* Subtle cinematic gradient overlay prioritizing text legibility on the left */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#09291F]/90 via-[#123D2B]/70 to-[#09291F]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09291F] via-transparent to-black/30" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-center">
        <div className="max-w-2xl lg:max-w-3xl text-left pt-6 sm:pt-12">
          {/* Location Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#123D2B]/80 border border-[#DDE7DE]/30 backdrop-blur-sm text-[#DDE7DE] text-xs font-medium tracking-wider uppercase mb-5">
            <MapPin className="w-3.5 h-3.5 text-[#DDE7DE]" />
            <span>Abbottabad, Khyber Pakhtunkhwa, Pakistan</span>
          </div>

          {/* Editorial Headline */}
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.1] mb-6">
            Escape to the Serenity of the Hills
          </h1>

          {/* Supporting Text */}
          <p className="text-base sm:text-lg md:text-xl text-[#F7F8F4]/90 font-light leading-relaxed max-w-2xl mb-8">
            Discover a peaceful mountain retreat in Abbottabad, where comfort, nature, and warm hospitality come together.
          </p>

          {/* Primary and Secondary CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10">
            <button
              onClick={onExploreRooms}
              className="inline-flex items-center justify-center gap-3 bg-[#176342] hover:bg-[#123D2B] text-white text-base font-semibold px-7 py-3.5 rounded-sm border border-[#DDE7DE]/50 shadow-xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-0.5"
            >
              <span>Explore Our Rooms</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="#inquiry"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-[#F7F8F4] hover:text-white text-base font-medium px-6 py-3.5 rounded-sm border border-white/30 backdrop-blur-sm transition-all duration-300"
            >
              <span>Enquire About a Stay</span>
            </a>
          </div>

          {/* Quality Assurance Note */}
          <div className="flex items-center gap-2 text-xs text-[#DDE7DE]/80">
            <ShieldCheck className="w-4 h-4 text-[#DDE7DE]" />
            <span>Verified Property Details · Direct Inquiries · Honest Mountain Stays</span>
          </div>
        </div>
      </div>

      {/* Integrated Stay Inquiry Panel */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-8">
        <div className="bg-[#123D2B]/95 backdrop-blur-md rounded-sm border border-[#DDE7DE]/25 shadow-2xl p-4 sm:p-5">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 items-end">
            {/* Check-In Date */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#DDE7DE] mb-1 font-medium flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#DDE7DE]" />
                Check-In Date
              </label>
              <input
                type="date"
                min={today}
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full bg-[#09291F] border border-[#176342] text-white text-sm rounded-sm px-3 py-2.5 focus:outline-none focus:border-[#DDE7DE]"
                required
              />
            </div>

            {/* Check-Out Date */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#DDE7DE] mb-1 font-medium flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#DDE7DE]" />
                Check-Out Date
              </label>
              <input
                type="date"
                min={checkIn || today}
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full bg-[#09291F] border border-[#176342] text-white text-sm rounded-sm px-3 py-2.5 focus:outline-none focus:border-[#DDE7DE]"
                required
              />
            </div>

            {/* Guests */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#DDE7DE] mb-1 font-medium flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#DDE7DE]" />
                Guests
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full bg-[#09291F] border border-[#176342] text-white text-sm rounded-sm px-3 py-2.5 focus:outline-none focus:border-[#DDE7DE]"
              >
                <option value={1}>1 Guest</option>
                <option value={2}>2 Guests</option>
                <option value={3}>3 Guests</option>
                <option value={4}>4 Guests</option>
                <option value={5}>5 Guests</option>
                <option value={6}>6+ Family Group</option>
              </select>
            </div>

            {/* Room Preference */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#DDE7DE] mb-1 font-medium flex items-center gap-1.5">
                <Home className="w-3.5 h-3.5 text-[#DDE7DE]" />
                Room Type
              </label>
              <select
                value={roomType}
                onChange={(e) => setRoomType(e.target.value)}
                className="w-full bg-[#09291F] border border-[#176342] text-white text-sm rounded-sm px-3 py-2.5 focus:outline-none focus:border-[#DDE7DE]"
              >
                {RESORT_ROOMS.map((r) => (
                  <option key={r.id} value={r.name}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Submit Action */}
            <div>
              <button
                type="submit"
                className="w-full bg-[#176342] hover:bg-[#09291F] text-white text-sm font-semibold py-2.5 px-4 rounded-sm border border-[#DDE7DE]/40 transition-colors shadow flex items-center justify-center gap-2 cursor-pointer h-[42px]"
              >
                <span>Check Stay Details</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
