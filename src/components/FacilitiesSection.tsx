import type { ElementType } from 'react';
import {
  Car,
  Mountain,
  Flame,
  Wifi,
  Coffee,
  UtensilsCrossed,
  Clock,
  Zap,
  CheckCircle,
  MapPin,
  ExternalLink,
} from 'lucide-react';
import { RESORT_AMENITIES, NEARBY_ATTRACTIONS } from '../data/resortData';

// Map icon names to Lucide icons
const iconMap: { [key: string]: ElementType } = {
  Car,
  Mountain,
  Flame,
  Wifi,
  Coffee,
  UtensilsCrossed,
  Clock,
  Zap,
};

export const FacilitiesSection = () => {

  return (
    <section id="facilities" className="py-20 lg:py-28 bg-[#F7F8F4] border-b border-[#DDE7DE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DDE7DE]/60 text-[#176342] text-xs font-semibold tracking-wider uppercase mb-3">
            <CheckCircle className="w-3.5 h-3.5" />
            <span>Verified Property Amenities</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#123D2B] font-semibold tracking-tight leading-tight mb-4">
            Facilities & Comforts
          </h2>
          <div className="w-16 h-0.5 bg-[#176342] mx-auto mb-6" />
          <p className="text-[#26342D]/80 text-base sm:text-lg leading-relaxed">
            We list only confirmed, active facilities available at Shimla Resort. Enjoy peaceful amenities tailored for mountain leisure and family ease.
          </p>
        </div>

        {/* Verified Amenities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {RESORT_AMENITIES.map((amenity) => {
            const IconComponent = iconMap[amenity.iconName] || Coffee;
            return (
              <div
                key={amenity.id}
                className="bg-white p-6 rounded-sm border border-[#DDE7DE] shadow-sm hover:border-[#176342]/60 hover:shadow-md transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-sm bg-[#F7F8F4] border border-[#DDE7DE] flex items-center justify-center text-[#176342] mb-4">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#123D2B] mb-2">
                    {amenity.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#26342D]/75 leading-relaxed">
                    {amenity.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#DDE7DE]/50 flex items-center gap-1.5 text-[11px] font-medium text-[#176342]">
                  <CheckCircle className="w-3 h-3" />
                  <span>Verified On-Site Facility</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Experiences Around Abbottabad */}
        <div className="bg-[#123D2B] text-white rounded-sm p-8 sm:p-12 border border-[#176342] shadow-xl">
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DDE7DE] block mb-2">
              Explore The Region
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-semibold mb-4 text-white">
              Scenic Highlights Near Shimla Resort
            </h3>
            <p className="text-sm sm:text-base text-[#DDE7DE]/85 leading-relaxed">
              Abbottabad is celebrated for its pleasant hill climate, colonial history, pine trails, and easy connectivity to the higher Galiyat mountains.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {NEARBY_ATTRACTIONS.map((attraction, idx) => (
              <div
                key={idx}
                className="bg-[#09291F]/70 border border-[#176342] p-5 rounded-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-[#DDE7DE] font-medium mb-2">
                    <MapPin className="w-3.5 h-3.5 text-[#DDE7DE]" />
                    <span>{attraction.distance}</span>
                  </div>
                  <h4 className="font-serif text-lg font-semibold text-white mb-2">
                    {attraction.name}
                  </h4>
                  <p className="text-xs text-[#DDE7DE]/80 leading-relaxed">
                    {attraction.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-[#176342]/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#DDE7DE]/80">
            <span>Our caretakers are happy to provide local driving tips and directions for sightseeing.</span>
            <a
              href="#location"
              className="inline-flex items-center gap-1.5 text-white hover:text-[#DDE7DE] font-semibold underline underline-offset-4"
            >
              <span>View Location & Driving Guide</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
