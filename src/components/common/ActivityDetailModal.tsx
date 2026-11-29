import React, { useState, useEffect, useCallback, useRef } from 'react';
import { 
  X, ChevronLeft, ChevronRight, Calendar, MapPin, 
  Shield, Award, Users, Image as ImageIcon
} from 'lucide-react';
import { useHistoryBackClose } from '../../hooks/useHistoryBackClose';

export interface ActivityPhotoItem {
  url: string;
  heading?: string;
  subheading?: string;
}

export interface ActivityModalData {
  id: string;
  title: string;
  summary: string;
  date?: string;
  location?: string;
  images: string[];
  photoItems?: ActivityPhotoItem[];
  sourceType: 'club' | 'governor';
  sourceName?: string;
  beneficiariesCount?: string;
}

interface ActivityDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  activity: ActivityModalData | null;
}

export const ActivityDetailModal: React.FC<ActivityDetailModalProps> = ({
  isOpen,
  onClose,
  activity,
}) => {
  useHistoryBackClose(isOpen && Boolean(activity), onClose, 'activity-detail-modal');

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isTextExpanded, setIsTextExpanded] = useState(false);
  const [needsExpansion, setNeedsExpansion] = useState(false);
  const summaryTextRef = useRef<HTMLParagraphElement>(null);

  const DEFAULT_ACTIVITY_IMAGE = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80';

  // Extract images safely, ensuring no empty or whitespace strings
  const validImages = (activity?.images || [])
    .filter((img): img is string => typeof img === 'string' && img.trim().length > 0);

  const images = validImages.length > 0 ? validImages : [DEFAULT_ACTIVITY_IMAGE];

  const hasMultipleImages = images.length > 1;
  const safeIndex = (currentImageIndex >= 0 && currentImageIndex < images.length) ? currentImageIndex : 0;
  const activeImage = images[safeIndex] || images[0] || DEFAULT_ACTIVITY_IMAGE;
  const isGovernor = activity?.sourceType === 'governor';

  // Per-image specific heading and subheading (with fallback to global activity title & summary)
  const currentPhotoItem = activity?.photoItems && activity.photoItems[safeIndex];
  const activeTitle = currentPhotoItem?.heading || activity?.title || 'Lions Club Activity';
  const activeSummary = currentPhotoItem?.subheading || activity?.summary || '';

  // Determine if subheading needs the "See more" expansion toggle:
  // Shows if text exceeds standard 2-line threshold (~75 chars or 12+ words or newline),
  // or if the element is dynamically measured to overflow its container.
  const isSubheadingClamped = Boolean(
    activeSummary && (
      activeSummary.length > 75 ||
      activeSummary.split(/\s+/).filter(Boolean).length > 12 ||
      activeSummary.includes('\n') ||
      needsExpansion
    )
  );

  const handlePrev = useCallback((e?: React.MouseEvent | KeyboardEvent) => {
    e?.stopPropagation();
    setCurrentImageIndex((prev) => (images.length <= 1 ? 0 : (prev <= 0 ? images.length - 1 : prev - 1)));
  }, [images.length]);

  const handleNext = useCallback((e?: React.MouseEvent | KeyboardEvent) => {
    e?.stopPropagation();
    setCurrentImageIndex((prev) => (images.length <= 1 ? 0 : (prev >= images.length - 1 ? 0 : prev + 1)));
  }, [images.length]);

  // Reset index when activity changes or modal opens
  useEffect(() => {
    if (isOpen) {
      setCurrentImageIndex(0);
      setIsTextExpanded(false);
      setNeedsExpansion(false);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, activity?.id]);

  // Dynamic overflow detection: only show "See more" if the subheading actually exceeds clamped bounds
  useEffect(() => {
    if (!isOpen || !activity || !activeSummary) {
      setNeedsExpansion(false);
      return;
    }

    const checkOverflow = () => {
      if (!isTextExpanded && summaryTextRef.current) {
        const el = summaryTextRef.current;
        // Text is truly clamped if scrollHeight exceeds clientHeight
        const isClamped = el.scrollHeight > el.clientHeight + 1;
        if (isClamped) {
          setNeedsExpansion(true);
        }
      }
    };

    setIsTextExpanded(false);
    setNeedsExpansion(false);

    const timer = setTimeout(checkOverflow, 80);
    window.addEventListener('resize', checkOverflow);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', checkOverflow);
    };
  }, [isOpen, activity?.id, safeIndex, activeSummary]);

  // Keyboard controls for escape and left/right arrows
  useEffect(() => {
    if (!isOpen || !activity) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        handlePrev(e);
      } else if (e.key === 'ArrowRight') {
        handleNext(e);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activity, handlePrev, handleNext, onClose]);

  if (!isOpen || !activity) return null;

  return (
    <div 
      className="fixed inset-0 z-50 w-screen h-screen bg-black flex flex-col overflow-hidden select-none animate-in fade-in duration-200"
      onClick={onClose}
    >
      {/* Fullscreen Container */}
      <div 
        className="relative w-full h-full flex flex-col overflow-hidden bg-black"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ========================================================================= */}
        {/* FULLSCREEN IMAGE CANVAS (BLURRED AMBIENT + CRISP MAIN IMAGE)              */}
        {/* ========================================================================= */}
        
        {/* Ambient blurred backdrop for aesthetic full-bleed display */}
        <div 
          className="absolute inset-0 bg-cover bg-center blur-3xl scale-110 opacity-30 pointer-events-none transition-all duration-700"
          style={{ backgroundImage: activeImage ? `url(${activeImage})` : 'none' }}
        />

        {/* Sharp Main Image occupying entire full-screen viewport */}
        {activeImage ? (
          <img
            key={safeIndex}
            src={activeImage}
            alt={`${activity.title || 'Lions Activity'} - Photo ${safeIndex + 1}`}
            className="relative z-10 w-full h-full object-contain transition-opacity duration-300 animate-in fade-in"
            referrerPolicy="no-referrer"
          />
        ) : null}

        {/* Top Gradient for Close Button & Photo Counter */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/85 via-black/40 to-transparent pointer-events-none z-20" />

        {/* Top Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close fullscreen"
          className="absolute top-5 sm:top-6 right-5 sm:right-8 z-30 w-12 h-12 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/25 flex items-center justify-center backdrop-blur-md transition-all hover:scale-110 active:scale-95 cursor-pointer shadow-2xl"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Photo Counter (Top-Left) */}
        {hasMultipleImages && (
          <div className="absolute top-5 sm:top-6 left-5 sm:left-8 z-30 px-4 py-2 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/20 text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-2xl">
            <ImageIcon className="w-4 h-4 text-amber-400" />
            <span>
              {currentImageIndex + 1} / {images.length}
            </span>
          </div>
        )}

        {/* ========================================================================= */}
        {/* SLIDE NAVIGATION ARROWS (IMAGE CENTER LEFT & CENTER RIGHT)                */}
        {/* ========================================================================= */}
        {hasMultipleImages && (
          <>
            {/* Center-Left Arrow Button */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous photo"
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-md border border-white/30 flex items-center justify-center shadow-2xl transition-all duration-200 hover:scale-115 active:scale-90 cursor-pointer"
            >
              <ChevronLeft className="w-7 h-7 sm:w-9 sm:h-9" />
            </button>

            {/* Center-Right Arrow Button */}
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next photo"
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-md border border-white/30 flex items-center justify-center shadow-2xl transition-all duration-200 hover:scale-115 active:scale-90 cursor-pointer"
            >
              <ChevronRight className="w-7 h-7 sm:w-9 sm:h-9" />
            </button>
          </>
        )}

        {/* ========================================================================= */}
        {/* BOTTOM GRADIENT OVERLAY WITH HEADINGS & SUBHEADINGS OVER IMAGE            */}
        {/* ========================================================================= */}
        <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black via-black/85 via-black/50 to-transparent pt-36 pb-8 sm:pb-10 px-6 sm:px-12 md:px-16 lg:px-20 pointer-events-auto">
          
          {/* Thumbnail Dots Indicator */}
          {hasMultipleImages && (
            <div className="flex items-center gap-2 mb-3.5">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentImageIndex(idx)}
                  aria-label={`Jump to photo ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    currentImageIndex === idx
                      ? 'w-8 sm:w-10 bg-amber-400 shadow-md'
                      : 'w-2.5 bg-white/40 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
          )}

          {/* Organizer, Date & Location line */}
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-xs sm:text-sm text-slate-300 font-medium mb-2">
            <span className="inline-flex items-center gap-1.5 font-bold text-amber-400">
              {isGovernor ? (
                <>
                  <Award className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>District Governor</span>
                </>
              ) : (
                <>
                  <Shield className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{activity.sourceName || 'Lions Club'}</span>
                </>
              )}
            </span>

            {activity.date && (
              <>
                <span className="text-white/40">•</span>
                <span className="flex items-center gap-1.5 text-slate-200">
                  <Calendar className="w-4 h-4 text-slate-300" />
                  <span>{activity.date}</span>
                </span>
              </>
            )}

            {activity.location && (
              <>
                <span className="text-white/40">•</span>
                <span className="flex items-center gap-1.5 text-slate-200">
                  <MapPin className="w-4 h-4 text-slate-300" />
                  <span>{activity.location}</span>
                </span>
              </>
            )}

            {activity.beneficiariesCount && (
              <>
                <span className="text-white/40">•</span>
                <span className="flex items-center gap-1.5 text-amber-300 font-semibold">
                  <Users className="w-4 h-4 text-amber-400" />
                  <span>{activity.beneficiariesCount}</span>
                </span>
              </>
            )}
          </div>

          {/* Heading (Title) Over Image */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-serif text-white tracking-tight leading-tight drop-shadow-md mb-2.5">
            {activeTitle}
          </h2>

          {/* Subheading / Description Over Image */}
          {activeSummary && (
            <div className="max-w-5xl">
              <p 
                ref={summaryTextRef}
                className={`text-sm sm:text-base md:text-lg text-slate-200 leading-relaxed font-normal drop-shadow-sm transition-all ${
                  isTextExpanded ? 'max-h-60 overflow-y-auto pr-2' : 'line-clamp-2 sm:line-clamp-3'
                }`}
              >
                {activeSummary}
              </p>

              {/* See more link appears when subheading is long enough to be clamped or is expanded */}
              {(isSubheadingClamped || isTextExpanded) && (
                <div className="mt-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsTextExpanded(!isTextExpanded);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-amber-400 hover:text-amber-300 underline decoration-amber-400/70 underline-offset-4 cursor-pointer drop-shadow-md transition-colors"
                  >
                    <span>{isTextExpanded ? 'See less ↑' : 'See more ↓'}</span>
                  </button>
                </div>
              )}
            </div>
          )}

        </div>

      </div>
    </div>
  );
};

export default ActivityDetailModal;
