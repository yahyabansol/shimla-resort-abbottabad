import { useState } from 'react';
import { Maximize2, Camera } from 'lucide-react';
import { GALLERY_IMAGES } from '../data/resortData';
import type { GalleryImage } from '../types';
import { LightboxModal } from './LightboxModal';

export const GallerySection = () => {

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);

  const categories = [
    { id: 'all', label: 'All Photographs' },
    { id: 'views', label: 'Mountain & Valley Views' },
    { id: 'property', label: 'Lodge & Grounds' },
    { id: 'rooms', label: 'Rooms & Stays' },
    { id: 'nature', label: 'Pine Forest Trails' },
  ];

  const filteredImages =
    activeCategory === 'all'
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((img) => img.category === activeCategory);

  const handleOpenLightbox = (image: GalleryImage) => {
    const originalIndex = GALLERY_IMAGES.findIndex((item) => item.id === image.id);
    setSelectedPhotoIndex(originalIndex !== -1 ? originalIndex : 0);
    setLightboxOpen(true);
  };

  const handleNextPhoto = () => {
    setSelectedPhotoIndex((prev) => (prev + 1) % GALLERY_IMAGES.length);
  };

  const handlePrevPhoto = () => {
    setSelectedPhotoIndex((prev) => (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
  };

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-white border-b border-[#DDE7DE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DDE7DE]/60 text-[#176342] text-xs font-semibold tracking-wider uppercase mb-3">
            <Camera className="w-3.5 h-3.5" />
            <span>Visual Showcase</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#123D2B] font-semibold tracking-tight leading-tight mb-4">
            Resort & Mountain Gallery
          </h2>
          <div className="w-16 h-0.5 bg-[#176342] mx-auto mb-6" />
          <p className="text-[#26342D]/80 text-base sm:text-lg leading-relaxed">
            Glimpse the scenic atmosphere of Abbottabad's hills, the rustic charm of the resort, and the pine landscapes awaiting you. Click any image to view in full screen.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`text-xs sm:text-sm font-medium px-4 py-2 rounded-sm transition-all duration-200 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#123D2B] text-white shadow-sm'
                  : 'bg-[#F7F8F4] text-[#26342D] border border-[#DDE7DE] hover:bg-[#DDE7DE]/60'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Responsive Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredImages.map((image) => (
            <div
              key={image.id}
              onClick={() => handleOpenLightbox(image)}
              className="group relative h-72 sm:h-80 rounded-sm overflow-hidden border border-[#DDE7DE] cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />

              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#09291F]/90 via-[#09291F]/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300 flex flex-col justify-end p-5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#DDE7DE]">
                  {image.title}
                </span>
                <p className="font-serif text-base text-white font-medium line-clamp-2 mt-1">
                  {image.caption}
                </p>

                <div className="mt-3 flex items-center gap-1.5 text-xs text-[#DDE7DE] font-medium group-hover:text-white">
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Enlarge photograph</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Photographic authenticity transparency label */}
        <div className="mt-12 text-center text-xs text-stone-500 max-w-xl mx-auto">
          Photography depicts Shimla Resort accommodations, property grounds, and the natural pine ecosystems of Abbottabad and the Hazara hills.
        </div>
      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={lightboxOpen}
        currentIndex={selectedPhotoIndex}
        images={GALLERY_IMAGES}
        onClose={() => setLightboxOpen(false)}
        onNext={handleNextPhoto}
        onPrev={handlePrevPhoto}
      />
    </section>
  );
};
