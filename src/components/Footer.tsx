import { MapPin, Phone, Mail, ArrowUp, ShieldCheck, Settings } from 'lucide-react';
import { RESORT_CONFIG } from '../data/resortData';

interface FooterProps {
  onOpenOwnerPortal: () => void;
}

export const Footer = ({ onOpenOwnerPortal }: FooterProps) => {

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="bg-[#09291F] text-white pt-16 pb-12 border-t border-[#176342]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#176342]/60">
          {/* Col 1: Brand & Identity */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-sm bg-[#176342] border border-[#DDE7DE]/30 flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5 text-[#DDE7DE]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2L19 15H5L12 2Z" />
                  <path d="M12 7L17 17H7L12 7Z" />
                  <path d="M12 17V22" />
                </svg>
              </div>
              <div>
                <span className="block font-serif text-2xl font-bold tracking-wider uppercase text-white leading-tight">
                  {RESORT_CONFIG.resortName}
                </span>
                <span className="text-[11px] tracking-widest text-[#DDE7DE]/80 uppercase block">
                  Abbottabad · Pakistan
                </span>
              </div>
            </div>

            <p className="text-sm text-[#DDE7DE]/80 leading-relaxed max-w-sm pt-2">
              A peaceful mountain retreat nestled among the pine-covered hills of Abbottabad, Khyber Pakhtunkhwa. Dedicated to quiet leisure, genuine care, and authentic mountain hospitality.
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs text-[#DDE7DE]/70">
              <ShieldCheck className="w-4 h-4 text-[#DDE7DE]" />
              <span>Verified Information · Honest Hospitality</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DDE7DE] block mb-2">
              Navigation
            </span>
            <ul className="space-y-2 text-sm text-[#DDE7DE]/80">
              <li>
                <a href="#hero" className="hover:text-white transition-colors">
                  Home & Overview
                </a>
              </li>
              <li>
                <a href="#welcome" className="hover:text-white transition-colors">
                  About Shimla Resort
                </a>
              </li>
              <li>
                <a href="#rooms" className="hover:text-white transition-colors">
                  Rooms & Accommodations
                </a>
              </li>
              <li>
                <a href="#facilities" className="hover:text-white transition-colors">
                  Confirmed Facilities
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">
                  Photo Gallery
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-white transition-colors">
                  Location & Driving Guide
                </a>
              </li>
              <li>
                <a href="#inquiry" className="hover:text-white transition-colors">
                  Submit Stay Inquiry
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact & Direct Inquiries */}
          <div className="lg:col-span-4 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DDE7DE] block mb-2">
              Verified Contact
            </span>
            <div className="space-y-2.5 text-sm text-[#DDE7DE]/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#DDE7DE] shrink-0 mt-1" />
                <span>
                  {RESORT_CONFIG.address}, {RESORT_CONFIG.city}, {RESORT_CONFIG.province}, Pakistan
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#DDE7DE] shrink-0" />
                <a href={`tel:${RESORT_CONFIG.phone}`} className="hover:text-white font-medium">
                  {RESORT_CONFIG.displayPhone}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#DDE7DE] shrink-0" />
                <span>{RESORT_CONFIG.email}</span>
              </div>
            </div>

            <div className="pt-4">
              <a
                href={`https://wa.me/${RESORT_CONFIG.whatsapp}?text=Hello%20Shimla%20Resort%20Abbottabad`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#123D2B] hover:bg-[#176342] text-white text-xs font-semibold px-4 py-2.5 rounded-sm border border-[#DDE7DE]/30 transition-colors"
              >
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#DDE7DE]/60">
          <div className="flex items-center gap-1">
            <span>© {new Date().getFullYear()} {RESORT_CONFIG.resortName}. Abbottabad, Khyber Pakhtunkhwa, Pakistan.</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={onOpenOwnerPortal}
              className="hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Inspect submitted guest inquiries & configure resort settings"
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Resort Staff Portal</span>
            </button>

            <span className="text-[#176342]">|</span>

            <button
              onClick={scrollToTop}
              className="hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
              aria-label="Back to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
