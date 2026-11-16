import React, { useState } from 'react';
import { Image as ImageIcon, ArrowRight, X, ChevronRight, ChevronLeft } from 'lucide-react';

interface MomentsOfServiceSectionProps {
  onNavigate: (path: string) => void;
}

interface GalleryCardItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  aspectClass?: string;
}

export const MomentsOfServiceSection: React.FC<MomentsOfServiceSectionProps> = ({ onNavigate }) => {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  // Left Column Photos: 1 Portrait (4:5) + 3 Landscapes (16:10) -> Total height = 1.25 + 3*(0.625) = 3.125
  const leftColumnPhotos: GalleryCardItem[] = [
    {
      id: 'm-left-1',
      title: 'Green Canopy & Tree Plantation Drive',
      category: 'Environment',
      imageUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
      aspectClass: 'aspect-[4/5]',
    },
    {
      id: 'm-left-2',
      title: 'Free Vision Screening & Health Care Camp',
      category: 'Vision Care',
      imageUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80',
      aspectClass: 'aspect-[16/10]',
    },
    {
      id: 'm-left-3',
      title: 'Clean Water & School Project Inauguration',
      category: 'Community',
      imageUrl: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80',
      aspectClass: 'aspect-[16/10]',
    },
    {
      id: 'm-left-4',
      title: 'District Cabinet Installation Ceremony',
      category: 'Leadership',
      imageUrl: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=800&q=80',
      aspectClass: 'aspect-[16/10]',
    },
  ];

  // Right Column Photos: 4 Landscapes (16:10) + 1 Overlay card (16:10) -> Total height = 5*(0.625) = 3.125
  const rightColumnPhotos: GalleryCardItem[] = [
    {
      id: 'm-right-1',
      title: 'Executive Council Fellowship & Press Meet',
      category: 'Fellowship',
      imageUrl: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=800&q=80',
      aspectClass: 'aspect-[16/10]',
    },
    {
      id: 'm-right-2',
      title: 'Lions District Flag Presentation & Meet',
      category: 'District Event',
      imageUrl: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80',
      aspectClass: 'aspect-[16/10]',
    },
    {
      id: 'm-right-3',
      title: 'Youth Leadership & Awards Stage Convocation',
      category: 'Youth',
      imageUrl: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=800&q=80',
      aspectClass: 'aspect-[16/10]',
    },
    {
      id: 'm-right-4',
      title: 'Community Relief & Nutrition Distribution',
      category: 'Hunger Relief',
      imageUrl: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80',
      aspectClass: 'aspect-[16/10]',
    },
  ];

  const overlayPhotoUrl = 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=800&q=80';

  // All photos for lightbox navigation
  const allPhotos: GalleryCardItem[] = [
    ...leftColumnPhotos,
    ...rightColumnPhotos,
    {
      id: 'm-right-5',
      title: 'District Service Archives & Moments',
      category: 'District Gallery',
      imageUrl: overlayPhotoUrl,
    },
  ];

  // Desktop organized items (7 photos + 1 "+1200 More Photos" card)
  const desktopPhotos: GalleryCardItem[] = [
    leftColumnPhotos[0],
    rightColumnPhotos[0],
    leftColumnPhotos[1],
    rightColumnPhotos[1],
    leftColumnPhotos[2],
    rightColumnPhotos[2],
    leftColumnPhotos[3],
  ];

  const openLightbox = (index: number) => {
    setSelectedPhotoIndex(index);
  };

  const closeLightbox = () => {
    setSelectedPhotoIndex(null);
  };

  const nextPhoto = () => {
    if (selectedPhotoIndex !== null) {
      setSelectedPhotoIndex((prev) => ((prev ?? 0) + 1) % allPhotos.length);
    }
  };

  const prevPhoto = () => {
    if (selectedPhotoIndex !== null) {
      setSelectedPhotoIndex((prev) => ((prev ?? 0) === 0 ? allPhotos.length - 1 : (prev ?? 0) - 1));
    }
  };

  return (
    <section id="moments-of-service-section" className="py-8 sm:py-12 lg:py-16 bg-[#07152b] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 sm:mb-8 gap-3">
          <div className="space-y-1.5 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/10 text-[11px] font-bold uppercase tracking-wider text-[#fbbf24] border border-amber-500/20">
              <ImageIcon className="w-3.5 h-3.5" />
              <span>District Photo Gallery</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif text-white tracking-tight">
              Moments of Service
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              Capturing heartfelt compassion, active volunteer service, and impactful community outreach across Lions District 322C4.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/gallery')}
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs tracking-wide transition-all cursor-pointer hover:border-[#f59e0b] hover:text-[#fbbf24] shrink-0"
          >
            <span>View All Gallery Photos</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 1. MOBILE & TABLET 2-COLUMN BALANCED LAYOUT (< md) */}
        <div className="block md:hidden max-w-lg mx-auto">
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3 items-start">
            
            {/* Left Column: 1 Portrait (4:5) + 3 Landscapes (16:10) */}
            <div className="flex flex-col gap-2.5 sm:gap-3">
              {leftColumnPhotos.map((item, idx) => (
                <div
                  key={item.id}
                  onClick={() => openLightbox(idx)}
                  className={`relative overflow-hidden rounded-xl sm:rounded-2xl shadow-[0_4px_14px_rgba(0,0,0,0.25)] bg-slate-900 cursor-pointer ${item.aspectClass} group active:scale-[0.98] transition-all`}
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover block transition-transform duration-350 ease-out group-hover:scale-105"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-2 sm:p-2.5">
                    <span className="text-[10px] sm:text-xs text-white font-medium truncate drop-shadow-sm">
                      {item.title}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column: 4 Landscapes (16:10) + 1 Overlay Card (16:10) */}
            <div className="flex flex-col gap-2.5 sm:gap-3">
              {rightColumnPhotos.map((item, idx) => (
                <div
                  key={item.id}
                  onClick={() => openLightbox(4 + idx)}
                  className={`relative overflow-hidden rounded-xl sm:rounded-2xl shadow-[0_4px_14px_rgba(0,0,0,0.25)] bg-slate-900 cursor-pointer ${item.aspectClass} group active:scale-[0.98] transition-all`}
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover block transition-transform duration-350 ease-out group-hover:scale-105"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-2 sm:p-2.5">
                    <span className="text-[10px] sm:text-xs text-white font-medium truncate drop-shadow-sm">
                      {item.title}
                    </span>
                  </div>
                </div>
              ))}

              {/* 5th Item: Overlay Card with "+1200 More Photos" */}
              <div
                onClick={() => onNavigate('/gallery')}
                className="relative overflow-hidden rounded-xl sm:rounded-2xl shadow-[0_4px_14px_rgba(0,0,0,0.25)] bg-[#051124] border border-amber-500/30 cursor-pointer aspect-[16/10] group active:scale-[0.98] transition-all"
              >
                <img
                  src={overlayPhotoUrl}
                  alt="More Photos"
                  className="w-full h-full object-cover opacity-30 block transition-transform duration-350 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/60 hover:bg-black/70 backdrop-blur-[2px] flex flex-col justify-center items-center text-white text-center transition-colors duration-300 p-2">
                  <span className="text-xl sm:text-2xl font-bold tracking-[0.5px] text-[#fbbf24]">
                    +1200
                  </span>
                  <span className="text-xs sm:text-[0.95rem] font-medium mt-0.5 opacity-90">
                    More Photos
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* 2. DESKTOP 4-COLUMN RESPONSIVE GRID (>= md) */}
        <div className="hidden md:grid md:grid-cols-4 gap-4 lg:gap-5">
          {desktopPhotos.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => openLightbox(idx)}
              className="relative overflow-hidden rounded-2xl shadow-sm hover:shadow-xl bg-slate-900 border border-white/10 hover:border-amber-400/60 cursor-pointer aspect-[16/11] group transition-all duration-300"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover block transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#fbbf24] mb-0.5">
                  {item.category}
                </span>
                <span className="text-white text-xs lg:text-sm font-semibold leading-tight line-clamp-1 drop-shadow-sm">
                  {item.title}
                </span>
              </div>
            </div>
          ))}

          {/* Desktop 8th card: "+1200 More Photos" */}
          <div
            onClick={() => onNavigate('/gallery')}
            className="relative overflow-hidden rounded-2xl shadow-sm hover:shadow-xl bg-[#051124] border border-amber-500/40 hover:border-amber-400 cursor-pointer aspect-[16/11] group transition-all duration-300 flex flex-col items-center justify-center text-center p-4"
          >
            <img
              src={overlayPhotoUrl}
              alt="Archive background"
              className="absolute inset-0 w-full h-full object-cover opacity-25 group-hover:opacity-35 group-hover:scale-105 transition-all duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="relative z-10 flex flex-col items-center space-y-1">
              <span className="text-3xl lg:text-4xl font-black font-sans tracking-tight text-[#f59e0b] drop-shadow-md">
                +1200
              </span>
              <span className="text-sm font-semibold text-white">
                More Photos
              </span>
              <span className="text-[11px] text-slate-300 flex items-center gap-1 group-hover:text-amber-300 transition-colors pt-1">
                <span>Open Archive</span>
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>
          </div>
        </div>

        {/* Mobile View Complete Gallery Link Button */}
        <div className="mt-6 flex justify-center md:hidden">
          <button
            type="button"
            onClick={() => onNavigate('/gallery')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs tracking-wide transition-all cursor-pointer active:scale-95"
          >
            <span>Explore Complete Gallery</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedPhotoIndex !== null && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white hover:text-amber-400 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer z-10"
            aria-label="Close lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prevPhoto();
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-amber-400 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer z-10"
            aria-label="Previous photo"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div 
            className="max-w-4xl max-h-[85vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={allPhotos[selectedPhotoIndex]?.imageUrl}
              alt={allPhotos[selectedPhotoIndex]?.title}
              className="max-h-[75vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="mt-3 text-center text-white">
              <h4 className="text-base font-bold">{allPhotos[selectedPhotoIndex]?.title}</h4>
              <p className="text-xs text-amber-300 font-medium">{allPhotos[selectedPhotoIndex]?.category}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              nextPhoto();
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-amber-400 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer z-10"
            aria-label="Next photo"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
};


