import { useState } from 'react';
import { Users, BedDouble, Eye, CheckCircle2, ArrowRight, Info } from 'lucide-react';
import { RESORT_ROOMS } from '../data/resortData';
import type { Room } from '../types';

interface RoomsSectionProps {
  onSelectRoomForInquiry: (roomName: string) => void;
}

export const RoomsSection = ({ onSelectRoomForInquiry }: RoomsSectionProps) => {

  const [activeImageIndex, setActiveImageIndex] = useState<{ [roomId: string]: number }>({});

  const handleThumbnailClick = (roomId: string, index: number) => {
    setActiveImageIndex((prev) => ({ ...prev, [roomId]: index }));
  };

  return (
    <section id="rooms" className="py-20 lg:py-28 bg-white border-b border-[#DDE7DE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-[#176342] font-semibold block mb-3">
            Accommodations
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#123D2B] font-semibold tracking-tight leading-tight mb-4">
            Rooms & Stays
          </h2>
          <div className="w-16 h-0.5 bg-[#176342] mx-auto mb-6" />
          <p className="text-[#26342D]/80 text-base sm:text-lg leading-relaxed">
            Rest in quiet comfort surrounded by the pine-crested ridges of Abbottabad. Each room is arranged to provide peace, warmth, and natural daylight.
          </p>
        </div>

        {/* Room Showcase List */}
        <div className="space-y-16">
          {RESORT_ROOMS.map((room: Room, index: number) => {
            const allImages = [room.image, ...(room.additionalImages || [])];
            const currentImgIndex = activeImageIndex[room.id] || 0;
            const isReversed = index % 2 === 1;

            return (
              <div
                key={room.id}
                className="bg-[#F7F8F4] border border-[#DDE7DE] rounded-sm overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className={`grid grid-cols-1 lg:grid-cols-12 ${isReversed ? 'lg:flex-row-reverse' : ''}`}>
                  {/* Imagery Column */}
                  <div className={`lg:col-span-6 relative flex flex-col ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="relative h-72 sm:h-96 lg:h-full min-h-[320px] overflow-hidden group">
                      <img
                        src={allImages[currentImgIndex]}
                        alt={`${room.name} - ${room.tagline}`}
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute top-4 left-4 bg-[#09291F]/80 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-sm border border-white/20">
                        {room.capacity}
                      </div>
                      <div className="absolute bottom-4 right-4 bg-[#123D2B]/90 text-[#DDE7DE] text-xs px-2.5 py-1 rounded-sm">
                        Photo {currentImgIndex + 1} of {allImages.length}
                      </div>
                    </div>

                    {/* Image Thumbnails */}
                    {allImages.length > 1 && (
                      <div className="flex gap-2 p-3 bg-[#09291F]/10 border-t border-[#DDE7DE]">
                        {allImages.map((thumbUrl, thumbIdx) => (
                          <button
                            key={thumbIdx}
                            onClick={() => handleThumbnailClick(room.id, thumbIdx)}
                            className={`w-16 h-12 rounded-sm overflow-hidden border-2 transition-all cursor-pointer ${
                              currentImgIndex === thumbIdx
                                ? 'border-[#176342] ring-1 ring-[#176342]'
                                : 'border-transparent opacity-70 hover:opacity-100'
                            }`}
                            aria-label={`View photo ${thumbIdx + 1} of ${room.name}`}
                          >
                            <img src={thumbUrl} alt="" className="w-full h-full object-cover" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Details Column */}
                  <div className={`lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div>
                      {/* Subtitle / Tagline */}
                      <span className="text-xs uppercase tracking-wider text-[#176342] font-semibold block mb-2">
                        {room.view}
                      </span>

                      {/* Room Title */}
                      <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#123D2B] mb-3">
                        {room.name}
                      </h3>

                      {/* Description */}
                      <p className="text-sm sm:text-base text-[#26342D]/85 leading-relaxed mb-6">
                        {room.description}
                      </p>

                      {/* Key Specs Grid */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 bg-white rounded-sm border border-[#DDE7DE] mb-6">
                        <div className="flex items-center gap-2 text-xs text-[#26342D]">
                          <Users className="w-4 h-4 text-[#176342] shrink-0" />
                          <div>
                            <span className="text-[10px] uppercase text-stone-500 block">Occupancy</span>
                            <span className="font-medium">{room.capacity}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 text-xs text-[#26342D]">
                          <BedDouble className="w-4 h-4 text-[#176342] shrink-0" />
                          <div>
                            <span className="text-[10px] uppercase text-stone-500 block">Bed Setup</span>
                            <span className="font-medium">{room.bedType}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 text-xs text-[#26342D] col-span-2 sm:col-span-1">
                          <Eye className="w-4 h-4 text-[#176342] shrink-0" />
                          <div>
                            <span className="text-[10px] uppercase text-stone-500 block">Vista</span>
                            <span className="font-medium truncate">{room.view}</span>
                          </div>
                        </div>
                      </div>

                      {/* Amenities Checklist */}
                      <div className="mb-6">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#123D2B] block mb-3">
                          Confirmed Room Amenities:
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {room.amenities.map((amenity, aIdx) => (
                            <div key={aIdx} className="flex items-center gap-2 text-xs text-[#26342D]/80">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#176342] shrink-0" />
                              <span>{amenity}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Footer Actions & Note */}
                    <div className="pt-6 border-t border-[#DDE7DE] space-y-4">
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                        <div className="flex items-start gap-2 text-xs text-stone-600">
                          <Info className="w-4 h-4 text-[#176342] shrink-0 mt-0.5" />
                          <span>Rates confirmed directly per season & guest count.</span>
                        </div>

                        <button
                          onClick={() => onSelectRoomForInquiry(room.name)}
                          className="inline-flex items-center justify-center gap-2 bg-[#176342] hover:bg-[#123D2B] text-white text-sm font-semibold px-6 py-3 rounded-sm border border-[#DDE7DE]/40 shadow-md transition-all hover:shadow-lg cursor-pointer shrink-0"
                        >
                          <span>Enquire About This Room</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
