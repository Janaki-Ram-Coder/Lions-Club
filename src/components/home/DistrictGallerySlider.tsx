import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Image as ImageIcon, ChevronLeft, ChevronRight } from 'lucide-react';

export interface GalleryPhoto {
  id: string;
  url: string;
  title: string;
}

export const DISTRICT_GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g1',
    url: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1600&q=85',
    title: 'Health and Vision Outreach',
  },
  {
    id: 'g2',
    url: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1600&q=85',
    title: 'District Convocation and Leadership',
  },
  {
    id: 'g3',
    url: 'https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&w=1600&q=85',
    title: 'Clean Drinking Water Initiative',
  },
  {
    id: 'g4',
    url: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1600&q=85',
    title: 'Green Canopy and Tree Plantation',
  },
  {
    id: 'g5',
    url: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1600&q=85',
    title: 'Youth Education and Nutrition Drive',
  },
  {
    id: 'g6',
    url: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=1600&q=85',
    title: 'Disaster and Community Relief',
  },
  {
    id: 'g7',
    url: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1600&q=85',
    title: 'Leo Youth Empowerment',
  },
];

export const DistrictGallerySlider: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const SLIDE_DURATION = 6000; // 6 seconds auto-slide

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % DISTRICT_GALLERY_PHOTOS.length);
  }, []);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + DISTRICT_GALLERY_PHOTOS.length) % DISTRICT_GALLERY_PHOTOS.length);
  }, []);

  // Automatic slide interval (pauses when user hovers to view or click)
  useEffect(() => {
    if (!isHovered) {
      timerRef.current = setInterval(() => {
        goToNext();
      }, SLIDE_DURATION);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isHovered, goToNext]);

  // Handle touch swipe on mobile devices
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const minSwipeDistance = 50;
    if (distance > minSwipeDistance) {
      goToNext();
    } else if (distance < -minSwipeDistance) {
      goToPrev();
    }
    setTouchStart(null);
    setTouchEnd(null);
  };

  return (
    <section className="pt-10 lg:pt-12 pb-10 lg:pb-12 bg-[#07152b] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-6">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/10 text-[11px] font-bold uppercase tracking-wider text-[#fbbf24] mb-1.5 border border-amber-500/20">
            <ImageIcon className="w-3.5 h-3.5" />
            <span>District Photo Gallery</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-white tracking-tight">
            Moments of Service
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Visual glimpses of Lions District 322C4 humanitarian service and community outreach.
          </p>
        </div>

        {/* Full Clean Image Horizontal Slider Container with Left & Right Nav Icons */}
        <div
          className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-slate-950 group"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Slides Carousel Wrapper */}
          <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] min-h-[300px] sm:min-h-[420px] max-h-[560px] overflow-hidden">
            <div
              className="flex w-full h-full transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {DISTRICT_GALLERY_PHOTOS.map((photo, idx) => (
                <div key={photo.id} className="w-full h-full shrink-0 relative">
                  <img
                    src={photo.url}
                    alt={photo.title}
                    className="w-full h-full object-cover object-center"
                    referrerPolicy="no-referrer"
                    loading={idx === 0 ? 'eager' : 'lazy'}
                  />
                </div>
              ))}
            </div>

            {/* Left Navigation Icon Button on the image box */}
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-black/50 hover:bg-[#f59e0b] hover:text-[#07152b] text-white backdrop-blur-md transition-all cursor-pointer border border-white/20 shadow-xl opacity-90 group-hover:opacity-100 hover:scale-110 active:scale-95 z-20 flex items-center justify-center"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Right Navigation Icon Button on the image box */}
            <button
              type="button"
              onClick={goToNext}
              aria-label="Next photo"
              className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-black/50 hover:bg-[#f59e0b] hover:text-[#07152b] text-white backdrop-blur-md transition-all cursor-pointer border border-white/20 shadow-xl opacity-90 group-hover:opacity-100 hover:scale-110 active:scale-95 z-20 flex items-center justify-center"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Subtle Progress Bar for Auto-Slide */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/15 z-10 overflow-hidden">
              <div
                key={currentIndex}
                className="h-full bg-[#f59e0b]"
                style={{
                  animation: !isHovered ? `galleryProgress ${SLIDE_DURATION}ms linear forwards` : 'none',
                }}
              />
            </div>
          </div>
        </div>

        {/* Minimal Clean Dot Indicators */}
        <div className="mt-4 flex items-center justify-center gap-2">
          {DISTRICT_GALLERY_PHOTOS.map((photo, idx) => (
            <button
              key={photo.id}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to photo ${idx + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                currentIndex === idx
                  ? 'w-7 bg-[#f59e0b]'
                  : 'w-2 bg-white/30 hover:bg-white/60'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Distinct White Separation Line before Next Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 lg:mt-12">
        <div className="border-b border-white/20" />
      </div>

      {/* Embedded CSS Keyframes for Progress Bar */}
      <style>{`
        @keyframes galleryProgress {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
};
