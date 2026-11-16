import React, { useState, useMemo } from 'react';
import { 
  Search, MapPin, Users, ChevronLeft, ChevronRight, 
  ChevronsLeft, ChevronsRight, Heart, ArrowRight, Sparkles, Building2
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { LionsEmblem } from '../common/LionsEmblem';
import { Club } from '../../types';

interface ClubsPageProps {
  onNavigate: (path: string) => void;
  onSelectClub?: (clubSlug: string, cityId?: string, initialTab?: string) => void;
}

// Curated scenic landscape images for clubs fallback (Odisha hills, waterfalls, lakes, heritage)
const SCENIC_COVERS = [
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80', // Mountain valley
  'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1200&q=80', // Waterfall & lush forest
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80', // Sunset hills
  'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80', // Morning mist valley
  'https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&w=1200&q=80', // Heritage architecture
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80', // Mountain peaks
  'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1200&q=80', // Community service
  'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=80', // Tribal outreach
];

export const ClubsPage: React.FC<ClubsPageProps> = ({ onNavigate, onSelectClub }) => {
  const { clubs } = useData();

  // Search filter state only
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const itemsPerPage = 12;

  // Toggle favorite card
  const toggleFavorite = (clubId: string) => {
    setFavorites(prev => {
      const next = new Set(prev);
      if (next.has(clubId)) {
        next.delete(clubId);
      } else {
        next.add(clubId);
      }
      return next;
    });
  };

  // Filtered and sorted clubs: sorted A to Z by default
  const filteredClubs = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    const matched = clubs.filter((club) => {
      if (!query) return true;
      const matchesName = club.name.toLowerCase().includes(query);
      const matchesCity = (club.cityName || '').toLowerCase().includes(query);
      const matchesId = (club.clubId || '').toLowerCase().includes(query);
      const matchesRegion = (club.region || '').toLowerCase().includes(query);
      const matchesZone = (club.zone || '').toLowerCase().includes(query);
      const matchesAddress = (club.address || '').toLowerCase().includes(query);
      return matchesName || matchesCity || matchesId || matchesRegion || matchesZone || matchesAddress;
    });

    // Sort by name A to Z by default
    return [...matched].sort((a, b) => 
      a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' })
    );
  }, [clubs, searchQuery]);

  // Pagination calculations
  const totalPages = Math.max(1, Math.ceil(filteredClubs.length / itemsPerPage));
  const validCurrentPage = Math.min(currentPage, totalPages);
  
  const paginatedClubs = useMemo(() => {
    const startIndex = (validCurrentPage - 1) * itemsPerPage;
    return filteredClubs.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredClubs, validCurrentPage, itemsPerPage]);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 380, behavior: 'smooth' });
    }
  };

  const handleViewDetails = (slug: string, cityId?: string, tab: string = 'leadership') => {
    if (onSelectClub) {
      onSelectClub(slug, cityId, tab);
    } else {
      onNavigate(`/clubs/${slug}${tab !== 'leadership' ? `?tab=${tab}` : ''}`);
    }
  };

  return (
    <div id="clubs-page" className="min-h-screen bg-[#f8fafc] text-slate-800 flex flex-col">
      {/* 1. HERO HEADER SECTION */}
      <section className="relative bg-gradient-to-br from-[#03142e] via-[#061e3d] to-[#020d20] text-white py-12 sm:py-16 overflow-hidden border-b-4 border-amber-400">
        {/* Ambient background glows */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Roaring Lion Head Subtle Silhouette Watermark on the Right */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 pointer-events-none overflow-hidden flex items-center justify-end">
          <svg viewBox="0 0 200 200" className="w-80 h-80 text-sky-400 fill-current translate-x-10">
            <path d="M100 20 C110 20 120 25 125 35 C135 30 148 35 152 45 C162 45 170 55 170 65 C175 75 172 88 165 95 C170 105 168 118 160 125 C165 135 160 148 150 155 C145 165 132 170 120 170 C110 178 95 180 85 175 C75 180 60 178 50 170 C38 170 25 165 20 155 C10 148 5 135 10 125 C2 118 0 105 5 95 C-2 88 1 75 6 65 C6 55 14 45 24 45 C28 35 41 30 51 35 C56 25 66 20 76 20 C84 15 92 15 100 20 Z" opacity="0.15" />
            <path d="M65,75 C70,60 90,55 110,60 C125,65 140,80 135,100 C130,120 115,130 95,130 C75,130 60,110 65,75 Z" opacity="0.3" />
            <circle cx="85" cy="85" r="5" />
            <circle cx="115" cy="85" r="5" />
            <polygon points="100,95 92,108 108,108" />
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>OUR CLUBS • DISTRICT DIRECTORY 2026–2027</span>
                <span className="w-8 h-[2px] bg-amber-400 hidden sm:inline-block" />
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tight text-white leading-tight">
                Our Clubs. <span className="text-[#f59e0b]">One Mission.</span>
              </h1>

              <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed font-sans pt-1 mx-auto lg:mx-0">
                Lions Clubs International District 322C4 proudly unites chartered clubs across Odisha, dedicated to impactful humanitarian service, leadership development, and community welfare.
              </p>

              {/* Status and Characteristic Pills */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-blue-100 backdrop-blur-xs">
                  <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                  <span>Chartered Clubs Directory</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-blue-100 backdrop-blur-xs">
                  <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                  <span>District 322C4</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-amber-300 backdrop-blur-xs">
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  <span>Centennial Year 2026–2027</span>
                </div>
              </div>
            </div>

            {/* Right Hero Emblems: Official Lions Emblem & District Theme Logo (joinlogo.png) */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-center">
              <div className="flex items-center justify-center gap-6 sm:gap-8">
                {/* 1. Official Lions Clubs International Emblem */}
                <div className="group flex flex-col items-center">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_10px_20px_rgba(0,0,0,0.55)]">
                    <img
                      src="/images/Logo-LCI-Transparant.png"
                      alt="Lions Clubs International Official Emblem"
                      className="w-full h-full object-contain filter drop-shadow-md"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        const target = e.currentTarget;
                        if (target.src.indexOf('Logo-LCI-Transparant.png') === -1) {
                          target.src = '/images/Logo-LCI-Transparant.png';
                        }
                      }}
                    />
                  </div>
                  <span className="mt-2 text-[10px] sm:text-xs font-bold tracking-widest text-blue-200 uppercase">
                    Lions International
                  </span>
                </div>

                {/* Elegant Golden Divider Line */}
                <div className="h-16 sm:h-20 w-px bg-gradient-to-b from-transparent via-amber-400/70 to-transparent" />

                {/* 2. Official District 322C4 Theme Seal (joinlogo.png) */}
                <div className="group flex flex-col items-center">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_10px_20px_rgba(0,0,0,0.55)]">
                    <img
                      src="/images/joinlogo.png"
                      alt="District 322C4 Theme - Join Hands, Serve Hearts"
                      className="w-full h-full object-contain filter drop-shadow-md"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        const target = e.currentTarget;
                        if (target.src.indexOf('joinlogo.png') === -1) {
                          target.src = '/images/joinlogo.png';
                        }
                      }}
                    />
                  </div>
                  <span className="mt-2 text-[10px] sm:text-xs font-bold tracking-widest text-amber-300 uppercase">
                    District 322C4
                  </span>
                </div>
              </div>

              {/* Slogan Motto Callout */}
              <div className="mt-5 text-center lg:text-right">
                <p className="font-serif italic text-base sm:text-lg text-white font-bold tracking-wide drop-shadow-xs">
                  “Together We Serve for a Better Tomorrow”
                </p>
                <div className="inline-flex items-center gap-1.5 mt-1 text-xs text-amber-300/90 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                  <span className="uppercase tracking-wider text-[11px] font-bold">Theme:</span>
                  <span className="italic font-serif text-white">Join Hands, Serve Hearts</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SEARCH CONTROLS BAR (SEARCH FILTER ONLY) */}
      <section className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-8 w-full">
        <div className="bg-white rounded-2xl shadow-md border border-slate-200/90 p-4 sm:p-5">
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              setCurrentPage(1);
            }} 
            className="max-w-2xl mx-auto"
          >
            <div className="flex items-center border border-slate-200 rounded-xl px-4 py-2 focus-within:border-[#061e3d] focus-within:ring-2 focus-within:ring-[#061e3d]/10 transition-all bg-white shadow-2xs">
              <Search className="w-5 h-5 text-slate-400 shrink-0 mr-3" />
              <input
                id="club-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search club by name, club number, region, or city..."
                className="w-full text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-hidden py-1"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setCurrentPage(1);
                  }}
                  className="ml-2 text-xs font-semibold text-slate-400 hover:text-slate-700 px-2 py-1 rounded-md hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
                >
                  Clear
                </button>
              )}
            </div>
          </form>
        </div>
      </section>

      {/* 3. SHOWING COUNT BAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4 w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3">
          {/* Left Count */}
          <div className="flex flex-wrap items-center gap-2.5 text-slate-800 font-bold text-sm sm:text-base">
            <div className="w-7 h-7 rounded-lg bg-blue-50 text-[#061e3d] flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
            <span>
              Showing {paginatedClubs.length} of {filteredClubs.length} {filteredClubs.length === 1 ? 'Club' : 'Clubs'}
            </span>
            <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full border border-slate-200">
              A to Z Order
            </span>
          </div>

          {/* Right Mini Pager */}
          <div className="flex items-center gap-3 self-end sm:self-auto">
            <button
              type="button"
              disabled={validCurrentPage <= 1}
              onClick={() => handlePageChange(validCurrentPage - 1)}
              className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer transition-colors"
              aria-label="Previous page"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <span className="text-xs sm:text-sm font-semibold text-slate-700">
              Page {validCurrentPage} of {totalPages}
            </span>

            <button
              type="button"
              disabled={validCurrentPage >= totalPages}
              onClick={() => handlePageChange(validCurrentPage + 1)}
              className="w-8 h-8 rounded-lg bg-[#061e3d] text-white flex items-center justify-center hover:bg-[#092c57] disabled:opacity-40 disabled:hover:bg-[#061e3d] cursor-pointer transition-colors shadow-2xs"
              aria-label="Next page"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. CLUB CARDS GRID */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1 w-full">
        {paginatedClubs.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center my-8 shadow-xs">
            <div className="w-16 h-16 rounded-2xl bg-amber-50 border border-amber-200/60 text-amber-600 flex items-center justify-center mx-auto mb-4">
              {clubs.length === 0 ? <Building2 className="w-8 h-8 text-[#061e3d]" /> : <Search className="w-8 h-8 text-slate-400" />}
            </div>
            <h3 className="text-xl font-bold text-slate-800 font-serif">
              {clubs.length === 0 ? 'District Clubs Directory Under Update' : 'No clubs found'}
            </h3>
            <p className="text-sm text-slate-500 max-w-md mx-auto mt-2 leading-relaxed">
              {clubs.length === 0
                ? 'The official Lions Clubs International District 322C4 club details, officer rosters, and contact records are currently being compiled with verified administrative records. Complete club profiles will be published here.'
                : 'No clubs match your current search query. Try searching by club name, club ID, or region.'}
            </p>
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="mt-5 px-5 py-2.5 bg-[#061e3d] text-white rounded-xl text-xs font-semibold hover:bg-[#092c57] transition-colors cursor-pointer inline-flex items-center gap-2 shadow-xs"
              >
                <span>Clear Search</span>
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {paginatedClubs.map((club, index) => {
              const isFav = favorites.has(club.id);
              const coverImg = club.coverImage || SCENIC_COVERS[index % SCENIC_COVERS.length];

              return (
                <div
                  key={club.id}
                  className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col group relative"
                >
                  {/* Top Image Banner */}
                  <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-slate-100">
                    <img
                      src={coverImg}
                      alt={club.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />

                    {/* Top Right Heart Favorite Button */}
                    <button
                      type="button"
                      onClick={() => toggleFavorite(club.id)}
                      title={isFav ? 'Remove from favorites' : 'Add to favorites'}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/30 hover:bg-black/50 backdrop-blur-xs flex items-center justify-center text-white transition-all cursor-pointer z-10 active:scale-90"
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500 text-rose-500' : 'text-white'}`} />
                    </button>

                    {/* Club ID Badge */}
                    <div className="absolute top-3 left-3 bg-[#061e3d]/90 backdrop-blur-xs border border-white/20 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg">
                      Club No.: {club.clubId}
                    </div>

                    {/* Floating Lions Emblem in bottom left */}
                    <div className="absolute bottom-3 left-4 z-20 flex items-center justify-center">
                      <LionsEmblem
                        size="lg"
                        className="drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)] [&_img]:w-16 [&_img]:h-16 sm:[&_img]:w-20 sm:[&_img]:h-20"
                      />
                    </div>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Club Name */}
                      <h2 
                        onClick={() => handleViewDetails(club.slug, club.cityId)}
                        className="text-lg font-bold text-[#061e3d] hover:text-[#0066cc] transition-colors leading-snug cursor-pointer"
                      >
                        {club.name}
                      </h2>

                      {/* Region & Zone */}
                      <div className="flex items-center gap-2 text-xs text-amber-700 font-semibold mt-1">
                        {club.region && <span>Region: {club.region}</span>}
                        {club.region && club.zone && <span>•</span>}
                        {club.zone && <span>Zone: {club.zone}</span>}
                      </div>

                      {/* Location with Pin */}
                      <div className="flex items-center gap-1.5 text-xs text-slate-600 font-medium mt-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#0066cc] shrink-0" />
                        <span>{club.cityName}, Odisha</span>
                      </div>

                      {/* Meta Information Bar */}
                      <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-slate-100 text-xs text-slate-600">
                        <div>
                          <span className="text-[10px] uppercase font-bold text-slate-400 block">Members</span>
                          <span className="font-semibold text-slate-800">{club.memberCount} Members</span>
                        </div>
                        <div>
                          <span className="text-[10px] uppercase font-bold text-slate-400 block">Chartered</span>
                          <span className="font-semibold text-slate-800">{club.charterDate}</span>
                        </div>
                      </div>

                      {club.sponsoredBy && (
                        <div className="text-[11px] text-slate-500 mt-2 bg-slate-50 p-2 rounded-lg border border-slate-100">
                          <span className="font-medium text-slate-700">Sponsored by: </span>
                          {club.sponsoredBy}
                        </div>
                      )}
                    </div>

                    {/* View Details Action Button */}
                    <button
                      type="button"
                      onClick={() => handleViewDetails(club.slug, club.cityId)}
                      className="w-full mt-4 py-2.5 px-4 rounded-xl bg-[#061e3d] hover:bg-[#092c57] active:bg-[#03142e] text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs group-hover:bg-[#092c57]"
                    >
                      <span>Explore Club Portal</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* 5. BOTTOM PAGINATION CONTROLS */}
        {totalPages > 1 && (
          <div className="mt-12 flex flex-col items-center justify-center gap-3">
            <div className="flex items-center gap-1.5">
              {/* First Page << */}
              <button
                type="button"
                disabled={validCurrentPage <= 1}
                onClick={() => handlePageChange(1)}
                className="w-9 h-9 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:bg-slate-50 disabled:opacity-30 disabled:hover:bg-white cursor-pointer transition-colors shadow-2xs"
                title="First page"
              >
                <ChevronsLeft className="w-4 h-4" />
              </button>

              {/* Prev Page < */}
              <button
                type="button"
                disabled={validCurrentPage <= 1}
                onClick={() => handlePageChange(validCurrentPage - 1)}
                className="w-9 h-9 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:bg-slate-50 disabled:opacity-30 disabled:hover:bg-white cursor-pointer transition-colors shadow-2xs"
                title="Previous page"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {/* Numbered Page Buttons */}
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
                const isActive = pageNum === validCurrentPage;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => handlePageChange(pageNum)}
                    className={`w-9 h-9 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer shadow-2xs ${
                      isActive
                        ? 'bg-[#061e3d] text-white'
                        : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-[#061e3d]'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              {/* Next Page > */}
              <button
                type="button"
                disabled={validCurrentPage >= totalPages}
                onClick={() => handlePageChange(validCurrentPage + 1)}
                className="w-9 h-9 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:bg-slate-50 disabled:opacity-30 disabled:hover:bg-white cursor-pointer transition-colors shadow-2xs"
                title="Next page"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              {/* Last Page >> */}
              <button
                type="button"
                disabled={validCurrentPage >= totalPages}
                onClick={() => handlePageChange(totalPages)}
                className="w-9 h-9 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:bg-slate-50 disabled:opacity-30 disabled:hover:bg-white cursor-pointer transition-colors shadow-2xs"
                title="Last page"
              >
                <ChevronsRight className="w-4 h-4" />
              </button>
            </div>

            {/* Showing status text */}
            <p className="text-xs text-slate-500 font-medium">
              Showing {paginatedClubs.length} of {filteredClubs.length} clubs
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default ClubsPage;
