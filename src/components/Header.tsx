import { useState, useEffect } from 'react';
import { Phone, Menu, X, Calendar, MapPin } from 'lucide-react';
import { RESORT_CONFIG } from '../data/resortData';

interface HeaderProps {
  onOpenInquiry: (roomId?: string) => void;
  onOpenOwnerPortal: () => void;
}

export const Header = ({ onOpenInquiry, onOpenOwnerPortal }: HeaderProps) => {

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'Rooms & Stays', href: '#rooms' },
    { label: 'Facilities', href: '#facilities' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Location', href: '#location' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#123D2B]/95 backdrop-blur-md shadow-lg py-3 border-b border-[#176342]/40'
          : 'bg-gradient-to-b from-[#09291F]/90 via-[#123D2B]/70 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Wordmark & Monogram */}
          <a
            href="#hero"
            className="flex items-center gap-3 text-white group focus:outline-none focus:ring-2 focus:ring-[#DDE7DE] rounded-sm"
          >
            {/* Custom Pine Crest Emblem */}
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-sm bg-[#176342] border border-[#DDE7DE]/30 flex items-center justify-center transition-transform duration-300 group-hover:scale-105 shadow-inner">
              <svg
                viewBox="0 0 24 24"
                className="w-6 h-6 text-[#DDE7DE]"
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
              <span className="block font-serif text-xl sm:text-2xl font-semibold tracking-wider uppercase text-white leading-tight">
                {RESORT_CONFIG.resortName}
              </span>
              <span className="flex items-center gap-1 text-[10px] sm:text-[11px] tracking-widest text-[#DDE7DE]/80 uppercase">
                <MapPin className="w-2.5 h-2.5 inline text-[#DDE7DE]" />
                Abbottabad · Pakistan
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium tracking-wide text-white/90 hover:text-white transition-colors duration-200 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#DDE7DE] hover:after:w-full after:transition-all after:duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`tel:${RESORT_CONFIG.phone}`}
              className="flex items-center gap-2 text-xs font-medium text-[#DDE7DE] hover:text-white px-3 py-2 rounded-sm border border-[#DDE7DE]/25 hover:border-[#DDE7DE]/60 transition-all duration-200 bg-[#09291F]/40"
              title="Direct resort contact"
            >
              <Phone className="w-3.5 h-3.5 text-[#DDE7DE]" />
              <span>{RESORT_CONFIG.displayPhone}</span>
            </a>

            <button
              onClick={() => onOpenInquiry()}
              className="flex items-center gap-2 bg-[#176342] hover:bg-[#123D2B] text-white text-xs sm:text-sm font-semibold px-4 py-2 sm:px-5 sm:py-2.5 rounded-sm border border-[#DDE7DE]/40 shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
            >
              <Calendar className="w-4 h-4" />
              <span>Enquire Stay</span>
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={() => onOpenInquiry()}
              className="bg-[#176342] text-white text-xs font-semibold px-3 py-1.5 rounded-sm border border-[#DDE7DE]/30"
            >
              Book Now
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white hover:text-[#DDE7DE] focus:outline-none focus:ring-2 focus:ring-[#DDE7DE]"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#09291F] border-b border-[#176342] px-4 pt-3 pb-6 shadow-2xl animate-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-white/90 hover:text-white hover:bg-[#123D2B] px-3 py-2.5 rounded-sm transition-colors border-l-2 border-transparent hover:border-[#DDE7DE]"
              >
                {link.label}
              </a>
            ))}

            <div className="pt-3 border-t border-[#176342]/60 flex flex-col gap-2">
              <a
                href={`tel:${RESORT_CONFIG.phone}`}
                className="flex items-center justify-center gap-2 text-sm text-[#DDE7DE] bg-[#123D2B] px-4 py-2.5 rounded-sm border border-[#DDE7DE]/30"
              >
                <Phone className="w-4 h-4" />
                <span>Call {RESORT_CONFIG.displayPhone}</span>
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenInquiry();
                }}
                className="w-full bg-[#176342] text-white font-medium text-sm py-2.5 rounded-sm border border-[#DDE7DE]/40"
              >
                Enquire About a Stay
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenOwnerPortal();
                }}
                className="text-xs text-stone-400 hover:text-white pt-1 text-center"
              >
                Resort Staff Portal
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
