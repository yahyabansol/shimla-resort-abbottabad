import { MapPin, Navigation, Compass, Car, Phone, Mail, Clock, ExternalLink } from 'lucide-react';
import { RESORT_CONFIG } from '../data/resortData';

export const LocationSection = () => {
  const googleMapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=Shimla+Hill+Abbottabad+Pakistan`;


  return (
    <section id="location" className="py-20 lg:py-28 bg-[#F7F8F4] border-b border-[#DDE7DE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DDE7DE]/60 text-[#176342] text-xs font-semibold tracking-wider uppercase mb-3">
            <Compass className="w-3.5 h-3.5" />
            <span>Getting Here & Surroundings</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#123D2B] font-semibold tracking-tight leading-tight mb-4">
            Location & Directions
          </h2>
          <div className="w-16 h-0.5 bg-[#176342] mx-auto mb-6" />
          <p className="text-[#26342D]/80 text-base sm:text-lg leading-relaxed">
            Conveniently accessed from Abbottabad city and the Hazara Motorway (M-15). Positioned atop the tranquil slopes of Shimla Hill with panoramic perspectives.
          </p>
        </div>

        {/* 2-Column Map & Travel Guide */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-14">
          {/* Left Column: Interactive Map Embed & Action */}
          <div className="lg:col-span-7 bg-white p-4 sm:p-6 rounded-sm border border-[#DDE7DE] shadow-sm flex flex-col justify-between">
            <div className="relative w-full h-[360px] sm:h-[420px] rounded-sm overflow-hidden border border-[#DDE7DE]">
              {/* Embed OpenStreetMap centered on Abbottabad / Shimla Hill */}
              <iframe
                title="Shimla Resort Abbottabad Location Map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=73.1800%2C34.1400%2C73.2500%2C34.1900&amp;layer=mapnik&amp;marker=34.1688%2C73.2215"
                className="w-full h-full border-0"
                loading="lazy"
              />

              {/* Map floating card */}
              <div className="absolute top-3 left-3 bg-[#123D2B]/95 text-white p-3 rounded-sm text-xs shadow-lg backdrop-blur-sm border border-[#176342] max-w-xs">
                <div className="flex items-center gap-1.5 font-bold mb-1">
                  <MapPin className="w-4 h-4 text-[#DDE7DE]" />
                  <span>Shimla Resort Abbottabad</span>
                </div>
                <p className="text-[11px] text-[#DDE7DE]/90">
                  Shimla Hill Tract, Abbottabad, Khyber Pakhtunkhwa
                </p>
              </div>
            </div>

            {/* Direct Map Action Button */}
            <div className="mt-4 pt-4 border-t border-[#DDE7DE] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <div className="text-xs text-[#26342D]/75">
                Exact coordinates: <strong className="font-mono text-[#123D2B]">34.1688° N, 73.2215° E</strong>
              </div>
              <a
                href={googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#176342] hover:bg-[#123D2B] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-sm transition-colors shadow-sm"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Driving Directions on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Travel Routes & Road Details */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            {/* Verified Address & Contact Box */}
            <div className="bg-white p-6 rounded-sm border border-[#DDE7DE] shadow-sm">
              <h3 className="font-serif text-xl font-bold text-[#123D2B] mb-4">
                Resort Address & Contact
              </h3>
              <div className="space-y-3 text-xs sm:text-sm text-[#26342D]/85">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#176342] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#123D2B]">Physical Address:</strong>
                    <span>{RESORT_CONFIG.address}, {RESORT_CONFIG.city}, {RESORT_CONFIG.province}, {RESORT_CONFIG.country}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2 border-t border-[#DDE7DE]/60">
                  <Phone className="w-4 h-4 text-[#176342] shrink-0" />
                  <div>
                    <strong className="block text-[#123D2B]">Telephone / WhatsApp:</strong>
                    <a href={`tel:${RESORT_CONFIG.phone}`} className="hover:text-[#176342] font-semibold">
                      {RESORT_CONFIG.displayPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2 border-t border-[#DDE7DE]/60">
                  <Mail className="w-4 h-4 text-[#176342] shrink-0" />
                  <div>
                    <strong className="block text-[#123D2B]">Direct Inquiries:</strong>
                    <span>{RESORT_CONFIG.email}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2 border-t border-[#DDE7DE]/60">
                  <Clock className="w-4 h-4 text-[#176342] shrink-0" />
                  <div>
                    <strong className="block text-[#123D2B]">Check-In / Out:</strong>
                    <span>Check-in: {RESORT_CONFIG.checkInTime} · Check-out: {RESORT_CONFIG.checkOutTime}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Driving Times via Major Highways */}
            <div className="bg-white p-6 rounded-sm border border-[#DDE7DE] shadow-sm flex-1">
              <h3 className="font-serif text-lg font-bold text-[#123D2B] mb-3 flex items-center gap-2">
                <Car className="w-5 h-5 text-[#176342]" />
                <span>Estimated Driving Distances</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between items-center py-2 border-b border-[#DDE7DE]/60">
                  <div>
                    <span className="font-semibold text-[#123D2B] block">From Islamabad / Rawalpindi</span>
                    <span className="text-stone-500 text-[11px]">Via Hazara Motorway (M-15)</span>
                  </div>
                  <span className="bg-[#DDE7DE]/50 font-semibold px-2.5 py-1 rounded-sm text-[#176342]">
                    ~2.0 to 2.5 Hours
                  </span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-[#DDE7DE]/60">
                  <div>
                    <span className="font-semibold text-[#123D2B] block">From Peshawar</span>
                    <span className="text-stone-500 text-[11px]">Via Motorways M-1 & M-15</span>
                  </div>
                  <span className="bg-[#DDE7DE]/50 font-semibold px-2.5 py-1 rounded-sm text-[#176342]">
                    ~2.5 to 3.0 Hours
                  </span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-[#DDE7DE]/60">
                  <div>
                    <span className="font-semibold text-[#123D2B] block">From Abbottabad Cantonment</span>
                    <span className="text-stone-500 text-[11px]">Via City / Shimla Hill Road</span>
                  </div>
                  <span className="bg-[#DDE7DE]/50 font-semibold px-2.5 py-1 rounded-sm text-[#176342]">
                    ~10 to 15 Minutes
                  </span>
                </div>

                <div className="flex justify-between items-center py-2">
                  <div>
                    <span className="font-semibold text-[#123D2B] block">From Nathiagali</span>
                    <span className="text-stone-500 text-[11px]">Via Murree-Abbottabad Highway</span>
                  </div>
                  <span className="bg-[#DDE7DE]/50 font-semibold px-2.5 py-1 rounded-sm text-[#176342]">
                    ~50 to 60 Minutes
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mountain Travel Tip Notice */}
        <div className="bg-[#DDE7DE]/40 border border-[#DDE7DE] p-4 rounded-sm flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#26342D]/80">
          <span>
            <strong>Mountain Travel Advisory:</strong> Paved roads lead directly to the property. Vehicles of all sizes (sedans, SUVs, vans) can easily reach the resort. In winter, warm clothing is recommended.
          </span>
          <a
            href={`tel:${RESORT_CONFIG.phone}`}
            className="text-[#176342] font-semibold hover:underline shrink-0"
          >
            Call for Real-Time Road Update →
          </a>
        </div>
      </div>
    </section>
  );
};
