import React, { useState } from 'react';
import { 
  MapPin, 
  ChevronDown, 
  ChevronUp, 
  Users, 
  Globe, 
  HeartHandshake, 
  ShieldCheck, 
  Maximize2,
  X
} from 'lucide-react';
import { MULTIPLE_322_DISTRICTS, DistrictAreaInfo } from '../../data/multiple322DistrictsData';
import { CouncilLeaderHeroBanner } from './CouncilLeaderHeroBanner';

interface Multiple322DistrictsSectionProps {
  onNavigate?: (path: string) => void;
  showHeaderBanner?: boolean;
}

export const Multiple322DistrictsSection: React.FC<Multiple322DistrictsSectionProps> = ({
  onNavigate,
  showHeaderBanner = true,
}) => {
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});
  const [activeModalDistrict, setActiveModalDistrict] = useState<DistrictAreaInfo | null>(null);

  // Toggle single card expansion
  const toggleCard = (id: string) => {
    setExpandedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div id="multiple-322-districts-section" className="w-full bg-[#f8fafc] text-slate-900 selection:bg-amber-400 selection:text-[#0b1e3b]">
      {/* 1. HERO BANNER: EXACT REPLICATION OF THE ATTACHED IMAGE BANNER */}
      {showHeaderBanner && <CouncilLeaderHeroBanner />}

      {/* 2. SECTION HEADER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-6 sm:pt-8 sm:pb-8">
        {/* Eyebrow & Title */}
        <div className="text-center space-y-2 mb-8 sm:mb-10">
          <div className="flex items-center justify-center gap-3">
            <span className="w-8 sm:w-16 h-0.5 bg-amber-400 rounded-full" />
            <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-amber-600">
              DISTRICTS &amp; AREAS
            </span>
            <span className="w-8 sm:w-16 h-0.5 bg-amber-400 rounded-full" />
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-black text-[#0b1e3b] uppercase tracking-wide">
            Areas of Different Districts of Multiple 322
          </h2>

          <p className="text-sm sm:text-base text-slate-600 font-medium">
            Serving communities. Building a better tomorrow.
          </p>
        </div>

        {/* 3. 12 DISTRICT CARDS IN BALANCED 4-COLUMN GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-start">
          {MULTIPLE_322_DISTRICTS.map((district) => {
            const isExpanded = !!expandedCards[district.id];
            const isHost = district.isHostDistrict;

              return (
                <div
                  key={district.id}
                  id={`card-${district.id}`}
                  className={`rounded-2xl transition-all duration-200 flex flex-col h-full bg-white relative overflow-hidden group ${
                    isHost
                      ? 'border-2 border-amber-400 shadow-md ring-2 ring-amber-400/20'
                      : 'border border-slate-200 shadow-2xs hover:shadow-md hover:border-slate-300'
                  }`}
                >
                  {/* Host District Ribbon Badge */}
                  {isHost && (
                    <div className="bg-amber-500 text-[#0b1e3b] py-1 px-3 text-[11px] font-extrabold tracking-wider uppercase flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>Our District • 322C4 Host</span>
                      </span>
                      <span className="text-[10px] bg-[#0b1e3b] text-amber-300 px-1.5 py-0.5 rounded-sm font-black">
                        HOME
                      </span>
                    </div>
                  )}

                  <div className="p-5 flex flex-col flex-1">
                    {/* Top Navy Pill with Emblem + District Code */}
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2 bg-[#081f44] text-white px-3.5 py-1.5 rounded-xl shadow-2xs">
                        <img
                          src="images/Logo-LCI-Transparant.png"
                          alt=""
                          className="w-4 h-4 object-contain"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'images/emblem.png';
                          }}
                        />
                        <span className="font-serif font-black text-xs sm:text-sm tracking-wider uppercase text-white">
                          {district.name}
                        </span>
                      </div>

                      {/* Modal Quick View Icon */}
                      <button
                        type="button"
                        onClick={() => setActiveModalDistrict(district)}
                        title="View Full Boundaries Modal"
                        className="w-7 h-7 rounded-lg text-slate-400 hover:text-[#0b1e3b] hover:bg-slate-100 flex items-center justify-center transition-colors cursor-pointer"
                        aria-label={`View full details for ${district.name}`}
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Areas Covered Label with Golden MapPin */}
                    <div className="flex items-center gap-2 mb-2.5">
                      <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-3.5 h-3.5 text-amber-600" />
                      </div>
                      <span className="font-sans font-bold text-xs sm:text-sm text-[#0b1e3b] uppercase tracking-wide">
                        Areas Covered
                      </span>
                    </div>

                    {/* Description Text Container with Clean Structure and Read More */}
                    <div className="flex-1 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                      {isExpanded ? (
                        <p className="text-slate-800 animate-in fade-in duration-200">
                          {district.fullAreasCovered}
                        </p>
                      ) : (
                        <p className="line-clamp-3 text-slate-700">
                          {district.fullAreasCovered}
                        </p>
                      )}
                    </div>

                    {/* State Tag & Read More / Show Less Action Footer */}
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                      {/* State badge */}
                      <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                        {district.states.slice(0, 2).join(', ')}
                      </span>

                      {/* Read More / Show Less Link button */}
                      <button
                        type="button"
                        onClick={() => toggleCard(district.id)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-amber-600 hover:text-amber-700 cursor-pointer transition-colors group/btn"
                      >
                        <span>{isExpanded ? 'Show less' : 'Read more...'}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5 transition-transform group-hover/btn:-translate-y-0.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-y-0.5" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        {/* 4. BOTTOM IMPACT & JURISDICTION STATISTICAL BAR (MATCHING THE ATTACHED IMAGE) */}
        <div className="mt-12 rounded-3xl bg-[#061834] text-white p-6 sm:p-8 shadow-xl border-t-2 border-amber-400">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 items-center divide-y sm:divide-y-0 sm:divide-x divide-slate-700/60">
            {/* Stat 1: 11 Sub-Districts */}
            <div className="flex items-center gap-4 pt-4 sm:pt-0 sm:pl-4 first:pl-0">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-amber-400 flex items-center justify-center flex-shrink-0 shadow-md">
                <Users className="w-6 h-6 sm:w-7 sm:h-7 text-[#061834]" />
              </div>
              <div>
                <span className="block font-serif font-black text-2xl sm:text-3xl text-white leading-none">
                  11
                </span>
                <span className="text-xs sm:text-sm text-slate-300 font-semibold uppercase tracking-wider">
                  Sub-Districts
                </span>
              </div>
            </div>

            {/* Stat 2: Multiple 322 */}
            <div className="flex items-center gap-4 pt-4 sm:pt-0 sm:pl-6">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-amber-400 flex items-center justify-center flex-shrink-0 shadow-md">
                <MapPin className="w-6 h-6 sm:w-7 sm:h-7 text-[#061834]" />
              </div>
              <div>
                <span className="block font-serif font-bold text-base sm:text-lg text-white leading-tight">
                  Multiple 322
                </span>
                <span className="text-xs sm:text-sm text-amber-300 font-medium">
                  Stronger Together
                </span>
              </div>
            </div>

            {/* Stat 3: Lions International District 322C4 */}
            <div className="flex items-center gap-4 pt-4 sm:pt-0 sm:pl-6">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-amber-400 flex items-center justify-center flex-shrink-0 shadow-md p-2">
                <img
                  src="images/Logo-LCI-Transparant.png"
                  alt="Lions Logo"
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'images/emblem.png';
                  }}
                />
              </div>
              <div>
                <span className="block font-serif font-bold text-sm sm:text-base text-white leading-tight">
                  Lions International
                </span>
                <span className="text-xs sm:text-sm text-amber-300 font-semibold tracking-wider uppercase">
                  District 322C4
                </span>
              </div>
            </div>

            {/* Stat 4: More Service, More Impact */}
            <div className="flex items-center gap-4 pt-4 sm:pt-0 sm:pl-6">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-amber-400 flex items-center justify-center flex-shrink-0 shadow-md">
                <HeartHandshake className="w-6 h-6 sm:w-7 sm:h-7 text-[#061834]" />
              </div>
              <div>
                <span className="block font-serif font-bold text-base sm:text-lg text-white leading-tight">
                  More Service
                </span>
                <span className="text-xs sm:text-sm text-amber-300 font-medium">
                  More Impact
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5. DISTRICT DETAILS MODAL POPUP (OPTIONAL FULL READ) */}
      {activeModalDistrict && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
          onClick={() => setActiveModalDistrict(null)}
        >
          <div 
            className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border-2 border-amber-400 relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setActiveModalDistrict(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-3 mb-4">
              <img
                src="images/Logo-LCI-Transparant.png"
                alt=""
                className="w-10 h-10 object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'images/emblem.png';
                }}
              />
              <div>
                <span className="text-xs font-bold text-amber-600 uppercase tracking-wider block">
                  MULTIPLE 322 JURISDICTION
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-black text-[#0b1e3b] uppercase">
                  {activeModalDistrict.name}
                </h3>
              </div>
            </div>

            {/* State Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {activeModalDistrict.states.map((st) => (
                <span key={st} className="px-2.5 py-1 bg-amber-100 text-amber-900 rounded-full text-xs font-bold">
                  {st}
                </span>
              ))}
              {activeModalDistrict.isHostDistrict && (
                <span className="px-2.5 py-1 bg-[#0b1e3b] text-amber-300 rounded-full text-xs font-bold">
                  Our District • Host
                </span>
              )}
            </div>

            {/* Full Areas Covered */}
            <div className="space-y-2 mb-6">
              <span className="font-sans font-bold text-xs uppercase tracking-wide text-slate-500 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-600" />
                <span>Complete Areas &amp; Revenue Districts Covered</span>
              </span>
              <p className="text-slate-800 text-sm leading-relaxed text-justify bg-slate-50 p-4 rounded-xl border border-slate-200">
                {activeModalDistrict.fullAreasCovered}
              </p>
            </div>

            {/* Key Cities if present */}
            {activeModalDistrict.keyCities && (
              <div className="mb-6">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wide block mb-2">
                  Prominent Cities / Centers:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {activeModalDistrict.keyCities.map((city) => (
                    <span key={city} className="px-2.5 py-1 bg-slate-100 text-slate-700 text-xs rounded-lg font-medium">
                      {city}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Close Button */}
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setActiveModalDistrict(null)}
                className="px-6 py-2.5 bg-[#0b1e3b] hover:bg-[#07152b] text-white text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer"
              >
                Close Window
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
