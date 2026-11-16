import React, { useState, useRef, useMemo } from 'react';
import { 
  Users, Shield, User, Award,
  Calendar, MapPin, ChevronLeft, ChevronRight, Images
} from 'lucide-react';
import { ActivityDetailModal, ActivityModalData } from '../common/ActivityDetailModal';
import { useData } from '../../context/DataContext';

interface ActivitiesImpactSectionProps {
  onNavigate?: (path: string) => void;
}

interface ActivityCard {
  id: string;
  sourceType: 'club' | 'governor';
  clubName?: string;
  date: string;
  title: string;
  summary: string;
  location: string;
  image: string;
  images: string[];
  photoItems?: { url: string; caption?: string }[];
  scope: 'clubs' | 'governor';
  beneficiariesCount?: string;
}

export const ActivitiesImpactSection: React.FC<ActivitiesImpactSectionProps> = () => {
  const { welfareProjects } = useData();
  const [filter, setFilter] = useState<'all' | 'clubs' | 'governor'>('all');
  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedActivity, setSelectedActivity] = useState<ActivityModalData | null>(null);
  const [expandedSummaries, setExpandedSummaries] = useState<Record<string, boolean>>({});
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const toggleSummaryExpand = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedSummaries(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const activities: ActivityCard[] = useMemo(() => {
    return welfareProjects.map((p) => {
      const organizerType = (p as any).organizerType === 'governor' ? 'governor' : 'club';
      const rawImages: string[] = Array.isArray((p as any).images) && (p as any).images.length > 0
        ? (p as any).images
        : Array.isArray(p.galleryImages) && p.galleryImages.length > 0
        ? p.galleryImages
        : (p.heroImage || p.imageUrl)
        ? [p.heroImage || p.imageUrl!]
        : [];
      const primaryImage = p.heroImage || p.imageUrl || rawImages[0] || '';

      return {
        id: p.id,
        sourceType: organizerType,
        clubName: p.clubName,
        date: p.date || '',
        title: p.title,
        summary: p.summary || p.description || '',
        location: p.location || '',
        image: primaryImage,
        images: rawImages,
        photoItems: (p as any).photoItems,
        scope: organizerType === 'governor' ? 'governor' : 'clubs',
        beneficiariesCount: p.beneficiariesCount,
      };
    });
  }, [welfareProjects]);

  const filteredActivities = activities.filter((act) => {
    if (filter === 'all') return true;
    return act.scope === filter;
  });

  const handlePrev = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -320, behavior: 'smooth' });
    }
    setActiveSlide((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 320, behavior: 'smooth' });
    }
    setActiveSlide((prev) => Math.min(2, prev + 1));
  };

  return (
    <section className="relative bg-[#f8fafc] pt-16 pb-0 overflow-hidden border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* TOP ROW: Header, Subtitle & Artistic Branding with Watermark */}
        <div className="relative flex flex-col md:flex-row md:items-start justify-between gap-6 pb-6">
          {/* Left Title & Description */}
          <div className="max-w-2xl space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-extrabold tracking-widest text-[#0a2540] uppercase">
                OUR WORK
              </span>
              <span className="w-8 h-0.5 bg-amber-400 rounded-full" />
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#0a2540] tracking-tight leading-tight">
              Activities & Impact
            </h2>

            <p className="text-slate-600 text-xs sm:text-sm lg:text-base leading-relaxed pt-1">
              From service projects to community development, our clubs and district governor work together to create a lasting impact in the lives of people across Odisha.
            </p>
          </div>

          {/* Right Script Slogan & Background Lions Watermark */}
          <div className="relative hidden md:flex flex-col items-end pr-2 pt-2 select-none pointer-events-none">
            {/* Soft LCI Watermark */}
            <div className="absolute -top-10 -right-8 opacity-10 pointer-events-none">
              <img
                src="/images/Logo-LCI-Transparant.png"
                alt=""
                className="w-56 h-56 object-contain"
                aria-hidden="true"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Handwritten / Script Style Motto */}
            <div className="relative z-10 text-right transform -rotate-3 text-[#1e3a8a]/85">
              <p className="font-serif italic text-xl lg:text-2xl font-semibold tracking-wide">
                Service<br />
                <span className="pl-4">Builds Stronger</span><br />
                <span className="pl-8 text-amber-600/90">Communities</span>
              </p>
              <svg className="w-40 h-3 text-amber-500/70 ml-auto mt-0.5" viewBox="0 0 160 12" fill="none">
                <path d="M2 9C45 3 115 2 158 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </div>

        {/* FILTER TAB PILLS (All Activities / Clubs / District Governor) */}
        <div className="mb-8 flex items-center">
          <div className="inline-flex items-center bg-white p-1 rounded-full border border-slate-200 shadow-xs">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                filter === 'all'
                  ? 'bg-[#0a2540] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#0a2540]'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>All Activities</span>
            </button>

            <button
              type="button"
              onClick={() => setFilter('clubs')}
              className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                filter === 'clubs'
                  ? 'bg-[#0a2540] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#0a2540]'
              }`}
            >
              <Shield className="w-4 h-4" />
              <span>Clubs</span>
            </button>

            <button
              type="button"
              onClick={() => setFilter('governor')}
              className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                filter === 'governor'
                  ? 'bg-[#0a2540] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#0a2540]'
              }`}
            >
              <User className="w-4 h-4" />
              <span>District Governor</span>
            </button>
          </div>
        </div>

        {/* CARDS SLIDER OR EMPTY STATE */}
        {filteredActivities.length === 0 ? (
          <div className="pb-14">
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-2xs">
              <Award className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-[#0a2540] font-serif">
                No Activities Recorded Yet
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-md mx-auto">
                Service activities published by clubs and the District Governor will appear here once added.
              </p>
            </div>
          </div>
        ) : (
          <div className="relative group">
            {/* Left Arrow Button */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous activities"
              className="absolute -left-3 sm:-left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white border border-slate-200 shadow-md text-slate-700 hover:text-[#0a2540] hover:bg-slate-50 flex items-center justify-center transition-all cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Right Arrow Button */}
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next activities"
              className="absolute -right-3 sm:-right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white border border-slate-200 shadow-md text-slate-700 hover:text-[#0a2540] hover:bg-slate-50 flex items-center justify-center transition-all cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Scrollable Cards Track */}
            <div
              ref={scrollContainerRef}
              className="flex items-stretch gap-5 sm:gap-6 overflow-x-auto scrollbar-none pb-4 pt-1 snap-x scroll-smooth"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {filteredActivities.map((card) => {
                const isGovernor = card.sourceType === 'governor';
                return (
                  <div
                    key={card.id}
                    onClick={() => setSelectedActivity({
                      id: card.id,
                      title: card.title,
                      summary: card.summary,
                      date: card.date,
                      location: card.location,
                      images: card.images,
                      photoItems: card.photoItems,
                      sourceType: card.sourceType,
                      sourceName: card.clubName,
                      beneficiariesCount: card.beneficiariesCount,
                    })}
                    className="w-[280px] sm:w-[310px] md:w-[270px] lg:w-[280px] xl:w-[290px] shrink-0 bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden snap-start group/card cursor-pointer"
                  >
                    {/* Card Image Banner */}
                    <div className="relative h-44 sm:h-48 overflow-hidden bg-slate-100">
                      {card.image ? (
                        <img
                          src={card.image}
                          alt={card.title}
                          className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-400">
                          <Images className="w-8 h-8" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover/card:opacity-40 transition-opacity" />

                      {/* View Photos Overlay Indicator */}
                      {card.images.length > 0 && (
                        <div className="absolute top-3 right-3 opacity-0 group-hover/card:opacity-100 transition-opacity duration-200 bg-black/60 backdrop-blur-xs text-white text-[11px] font-bold px-2.5 py-1 rounded-full border border-white/20 flex items-center gap-1.5 shadow-sm">
                          <Images className="w-3.5 h-3.5 text-amber-400" />
                          <span>{card.images.length} Photos</span>
                        </div>
                      )}

                      {/* Club Name or District Governor Badge */}
                      <div className="absolute bottom-3 left-3">
                        {isGovernor ? (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black shadow-md bg-amber-400 text-slate-950 border border-amber-300">
                            <Award className="w-3.5 h-3.5 text-slate-950 shrink-0" />
                            <span>District Governor</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold shadow-md bg-[#0a2540]/95 backdrop-blur-xs text-white border border-white/20">
                            <Shield className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                            <span>{card.clubName || 'Lions Club'}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Card Content Body */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-3.5 text-left">
                      <div className="space-y-2">
                        {/* Date */}
                        <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          <span>{card.date}</span>
                        </div>

                        {/* Title */}
                        <h3 className="text-base font-bold text-slate-900 leading-snug group-hover/card:text-[#0a2540] transition-colors">
                          {card.title}
                        </h3>

                        {/* Summary / Subheading */}
                        <div>
                          <p className={`text-xs sm:text-[13px] text-slate-600 leading-relaxed transition-all ${expandedSummaries[card.id] ? '' : 'line-clamp-3'}`}>
                            {card.summary}
                          </p>
                          {card.summary && (card.summary.length > 70 || card.summary.split(/\s+/).filter(Boolean).length > 12) && (
                            <div className="mt-1.5">
                              <button
                                type="button"
                                onClick={(e) => toggleSummaryExpand(card.id, e)}
                                className="text-[11px] font-bold text-blue-700 hover:text-blue-900 underline decoration-blue-300 underline-offset-2 flex items-center gap-1 cursor-pointer"
                              >
                                <span>{expandedSummaries[card.id] ? 'See less ↑' : 'See more ↓'}</span>
                              </button>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Location Pin */}
                      <div className="pt-2 border-t border-slate-100 flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{card.location}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Dots Indicator */}
            <div className="flex items-center justify-center gap-2 pt-5 pb-12 sm:pb-14">
              <button
                type="button"
                onClick={() => setActiveSlide(0)}
                aria-label="Slide 1"
                className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                  activeSlide === 0 ? 'bg-[#0a2540] w-6' : 'bg-slate-300'
                }`}
              />
              <button
                type="button"
                onClick={() => setActiveSlide(1)}
                aria-label="Slide 2"
                className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                  activeSlide === 1 ? 'bg-[#0a2540] w-6' : 'bg-slate-300'
                }`}
              />
              <button
                type="button"
                onClick={() => setActiveSlide(2)}
                aria-label="Slide 3"
                className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                  activeSlide === 2 ? 'bg-[#0a2540] w-6' : 'bg-slate-300'
                }`}
              />
            </div>
          </div>
        )}

      </div>

      {/* Activity Detail Photo Slider Modal */}
      <ActivityDetailModal
        isOpen={!!selectedActivity}
        onClose={() => setSelectedActivity(null)}
        activity={selectedActivity}
      />
    </section>
  );
};

export default ActivitiesImpactSection;
