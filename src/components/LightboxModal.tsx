import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { GalleryImage } from '../types';

interface LightboxModalProps {
  isOpen: boolean;
  currentIndex: number;
  images: GalleryImage[];
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export const LightboxModal = ({
  isOpen,
  currentIndex,
  images,
  onClose,
  onNext,
  onPrev,
}: LightboxModalProps) => {

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    // Prevent background scrolling while modal is open
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose, onNext, onPrev]);

  if (!isOpen || images.length === 0) return null;

  const currentImage = images[currentIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image Lightbox"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md animate-in fade-in duration-200"
    >
      {/* Top Header Bar */}
      <div className="absolute top-0 inset-x-0 p-4 sm:p-6 flex items-center justify-between z-10 bg-gradient-to-b from-black/80 to-transparent">
        <div className="text-white text-xs sm:text-sm font-medium tracking-wider">
          <span className="text-[#DDE7DE] uppercase mr-2 tracking-widest">{currentImage.title}</span>
          <span className="text-white/60">
            ({currentIndex + 1} of {images.length})
          </span>
        </div>

        <button
          onClick={onClose}
          className="p-2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors cursor-pointer"
          aria-label="Close Lightbox"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={onPrev}
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 p-3 text-white/90 hover:text-white bg-black/50 hover:bg-[#123D2B] rounded-full transition-all border border-white/20 z-10 cursor-pointer"
        aria-label="Previous image"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={onNext}
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-3 text-white/90 hover:text-white bg-black/50 hover:bg-[#123D2B] rounded-full transition-all border border-white/20 z-10 cursor-pointer"
        aria-label="Next image"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Main Image Container */}
      <div className="max-w-6xl max-h-[82vh] p-4 flex flex-col items-center justify-center">
        <img
          src={currentImage.src}
          alt={currentImage.alt}
          className="max-h-[72vh] max-w-full object-contain rounded-sm shadow-2xl transition-transform duration-200 select-none"
        />

        {/* Caption Area */}
        <div className="mt-4 text-center max-w-2xl px-4">
          <p className="text-white/90 text-sm sm:text-base font-medium">
            {currentImage.caption}
          </p>
          <span className="text-[11px] text-[#DDE7DE]/70 uppercase tracking-widest mt-1 block">
            Shimla Resort & Surrounding Abbottabad Scenery
          </span>
        </div>
      </div>
    </div>
  );
};
