import { Compass, Wind, Sparkles, HeartHandshake } from 'lucide-react';

export const Welcome = () => {

  return (
    <section id="welcome" className="py-20 lg:py-28 bg-[#F7F8F4] border-b border-[#DDE7DE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header Label */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-[#176342] font-semibold block mb-3">
            Welcome to Shimla Resort
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#123D2B] font-semibold tracking-tight leading-tight mb-6">
            A Natural Sanctuary Above the City
          </h2>
          <div className="w-16 h-0.5 bg-[#176342] mx-auto mb-6" />
          <p className="text-[#26342D]/85 text-base sm:text-lg leading-relaxed">
            Perched along the peaceful pine slopes of Abbottabad, Shimla Resort welcomes travelers seeking fresh mountain breezes, quiet nights, and the natural charm of Khyber Pakhtunkhwa. Whether visiting for a weekend escape from the plains or a family mountain holiday, our retreat offers comfortable lodging nestled in nature.
          </p>
        </div>

        {/* 2-Column Editorial Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Image with architectural border framing */}
          <div className="lg:col-span-5 relative">
            <div className="relative z-10 rounded-sm overflow-hidden shadow-xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1000&q=80"
                alt="Mountain lodge nestled in pine forest"
                className="w-full h-[420px] object-cover object-center"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#09291F]/90 to-transparent p-5 text-white">
                <span className="text-xs tracking-wider uppercase text-[#DDE7DE]">Atmospheric Hill Setting</span>
                <p className="font-serif text-lg font-medium">Abbottabad Pine Ridge Landscape</p>
              </div>
            </div>
            {/* Subtle decorative background accent */}
            <div className="hidden sm:block absolute -bottom-4 -left-4 w-full h-full border-2 border-[#176342]/30 rounded-sm -z-0" />
          </div>

          {/* Right Column: Values & Highlights */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Pillar 1 */}
              <div className="bg-white p-6 rounded-sm border border-[#DDE7DE] shadow-sm hover:border-[#176342]/50 transition-all duration-200">
                <div className="w-10 h-10 rounded-sm bg-[#DDE7DE]/50 flex items-center justify-center text-[#176342] mb-4">
                  <Wind className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#123D2B] mb-2">
                  Crisp Mountain Air
                </h3>
                <p className="text-sm text-[#26342D]/80 leading-relaxed">
                  Breathe pure mountain air filtered through Abbottabad's native pine forests, with pleasant summers and crisp mountain winters.
                </p>
              </div>

              {/* Pillar 2 */}
              <div className="bg-white p-6 rounded-sm border border-[#DDE7DE] shadow-sm hover:border-[#176342]/50 transition-all duration-200">
                <div className="w-10 h-10 rounded-sm bg-[#DDE7DE]/50 flex items-center justify-center text-[#176342] mb-4">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#123D2B] mb-2">
                  Quiet Hillside Location
                </h3>
                <p className="text-sm text-[#26342D]/80 leading-relaxed">
                  Positioned away from urban congestion, providing peaceful nights and scenic views while remaining convenient to Abbottabad city center.
                </p>
              </div>

              {/* Pillar 3 */}
              <div className="bg-white p-6 rounded-sm border border-[#DDE7DE] shadow-sm hover:border-[#176342]/50 transition-all duration-200">
                <div className="w-10 h-10 rounded-sm bg-[#DDE7DE]/50 flex items-center justify-center text-[#176342] mb-4">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#123D2B] mb-2">
                  Warm Local Hospitality
                </h3>
                <p className="text-sm text-[#26342D]/80 leading-relaxed">
                  Friendly local caretaker support, authentic tea and hot food arrangements, and personalized care throughout your stay.
                </p>
              </div>

              {/* Pillar 4 */}
              <div className="bg-white p-6 rounded-sm border border-[#DDE7DE] shadow-sm hover:border-[#176342]/50 transition-all duration-200">
                <div className="w-10 h-10 rounded-sm bg-[#DDE7DE]/50 flex items-center justify-center text-[#176342] mb-4">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#123D2B] mb-2">
                  Family & Group Friendly
                </h3>
                <p className="text-sm text-[#26342D]/80 leading-relaxed">
                  Accommodations structured to give couples tranquility and families the spacious living areas and private grounds they need.
                </p>
              </div>
            </div>

            {/* Note about authentic information */}
            <div className="p-4 bg-[#DDE7DE]/40 border-l-4 border-[#176342] rounded-r-sm text-xs text-[#26342D]/80">
              <strong className="text-[#123D2B] font-semibold">Resort Policy:</strong> We believe in honest guest expectations. Every room and facility listed on this site reflects our actual property features and on-site caretaker assistance.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
