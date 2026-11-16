import React from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface ImageLightboxModalProps {
  images: string[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const ImageLightboxModal: React.FC<ImageLightboxModalProps> = ({
  images,
  currentIndex,
  isOpen,
  onClose,
  onPrev,
  onNext,
}) => {
  const validImages = (images || []).filter(
    (img): img is string => typeof img === 'string' && img.trim().length > 0
  );

  if (!isOpen || validImages.length === 0) return null;

  const safeIndex = (currentIndex >= 0 && currentIndex < validImages.length) ? currentIndex : 0;
  const currentImg = validImages[safeIndex] || validImages[0];

  if (!currentImg) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm animate-in fade-in duration-200">
      {/* Close button */}
      <button
        type="button"
        onClick={onClose}
        className="absolute top-5 right-5 p-2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors z-50 cursor-pointer"
        aria-label="Close Lightbox"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Main image */}
      <div className="relative max-w-5xl max-h-[85vh] flex items-center justify-center">
        <img
          src={currentImg}
          alt={`Gallery image ${safeIndex + 1}`}
          className="max-h-[80vh] max-w-full object-contain rounded-lg shadow-2xl"
          referrerPolicy="no-referrer"
        />

        {/* Prev / Next controls if multiple images */}
        {validImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={onPrev}
              className="absolute left-4 p-3 text-white bg-black/50 hover:bg-black/80 rounded-full transition-colors cursor-pointer"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              type="button"
              onClick={onNext}
              className="absolute right-4 p-3 text-white bg-black/50 hover:bg-black/80 rounded-full transition-colors cursor-pointer"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}
      </div>

      {/* Bottom Counter */}
      <div className="absolute bottom-5 text-white/75 text-sm font-medium">
        {currentIndex + 1} / {images.length}
      </div>
    </div>
  );
};
