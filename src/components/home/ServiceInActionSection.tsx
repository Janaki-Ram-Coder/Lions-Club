import React, { useState } from 'react';
import { Play, Pause, RotateCcw, HeartHandshake } from 'lucide-react';

interface ServiceInActionSectionProps {
  onNavigate?: (path: string) => void;
}

export const ServiceInActionSection: React.FC<ServiceInActionSectionProps> = ({ onNavigate }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section id="service-in-action-section" className="py-14 sm:py-20 lg:py-28 bg-[#040e1e] text-white relative overflow-hidden">
      {/* 
        Full Logo Background for the Section:
        - Desktop: Prominent, high-clarity watermark centered in the section background behind the card
        - Tablet & Mobile: Scaled watermark with balanced opacity
      */}
      <div 
        className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden z-0"
        aria-hidden="true"
      >
        {/* Main Central Full Lions Logo Watermark */}
        <div className="relative w-full h-full flex items-center justify-center">
          <img
            src="/images/Logo-LCI-Transparant.png"
            alt=""
            className="w-[320px] sm:w-[520px] md:w-[720px] lg:w-[920px] xl:w-[1100px] max-w-none opacity-[0.14] lg:opacity-[0.18] xl:opacity-[0.22] select-none object-contain transition-all duration-700 filter drop-shadow-[0_0_50px_rgba(245,158,11,0.15)]"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'images/Logo-LCI-Transparant.png';
            }}
          />
        </div>

        {/* Ambient radial lighting to highlight the watermark */}
        <div className="absolute inset-0 bg-radial from-blue-600/15 via-transparent to-[#040e1e]/90 pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Reference Card: Deep Royal Blue Gradient with Golden Accents */}
        <div className="w-full max-w-[440px] sm:max-w-md md:max-w-lg mx-auto rounded-[28px] sm:rounded-[32px] bg-gradient-to-b from-[#0d3b7e]/90 via-[#082a5c]/95 to-[#04142e]/95 border border-blue-400/30 p-6 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.7)] backdrop-blur-md flex flex-col items-center text-center relative overflow-hidden transition-all duration-300 hover:border-blue-400/50">
          
          {/* Subtle Ambient Radial Glow */}
          <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-48 h-48 sm:w-64 sm:h-64 bg-blue-400/20 rounded-full blur-3xl pointer-events-none" />

          {/* 1. Lions International Logo (images/Logo-LCI-Transparant.png) */}
          <div className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-[#f59e0b]/20 to-[#fbbf24]/10 border-2 border-[#f59e0b] flex items-center justify-center p-2 shadow-[0_0_20px_rgba(245,158,11,0.35)] mb-4 sm:mb-5">
            <img
              src="/images/Logo-LCI-Transparant.png"
              alt="Lions Club International Emblem"
              className="w-full h-full object-contain drop-shadow-md"
              onError={(e) => {
                // Fallback in case relative base path differs
                (e.target as HTMLImageElement).src = 'images/Logo-LCI-Transparant.png';
              }}
            />
          </div>

          {/* 2. Heading: "Service in Action" */}
          <h2 className="relative z-10 text-2xl sm:text-3xl font-bold font-sans text-white tracking-tight mb-3">
            Service in Action
          </h2>

          {/* 3. Description text matching reference typography */}
          <p className="relative z-10 text-sm sm:text-[15px] text-slate-100/90 leading-relaxed max-w-[340px] sm:max-w-[380px] font-normal mb-6 sm:mb-7">
            From eye care to education, from hunger relief to environment — our service reaches every corner of the community.
          </p>

          {/* 4. Inline Video Player (Plays right on the card without popups) */}
          <div className="relative z-10 w-full aspect-[16/11] rounded-[20px] sm:rounded-[22px] overflow-hidden shadow-2xl border border-white/20 bg-black">
            {isPlaying ? (
              <div className="relative w-full h-full">
                <iframe
                  src="https://www.youtube-nocookie.com/embed/fA8N4BvJ-kM?autoplay=1&rel=0&modestbranding=1"
                  title="Lions District 322C4 - Service In Action"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
                <button
                  type="button"
                  onClick={() => setIsPlaying(false)}
                  className="absolute top-2.5 right-2.5 z-20 px-2.5 py-1 rounded-lg bg-black/80 hover:bg-black text-white text-[11px] font-medium border border-white/30 backdrop-blur-xs flex items-center gap-1 transition-all cursor-pointer"
                  title="Stop and return to preview"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              </div>
            ) : (
              <div 
                onClick={() => setIsPlaying(true)}
                className="relative w-full h-full group cursor-pointer active:scale-[0.99] transition-transform duration-200"
              >
                {/* Thumbnail Image: Volunteers planting trees/community service */}
                <img
                  src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=900&q=80"
                  alt="Lions District Volunteers in Action"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-[0.95]"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />

                {/* Dark translucent vignette layer */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent group-hover:bg-black/30 transition-colors duration-300" />

                {/* Centered Play Button Matching Reference */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-13 h-13 sm:w-16 sm:h-16 rounded-full bg-black/60 backdrop-blur-xs border border-white/50 flex items-center justify-center text-white shadow-2xl group-hover:scale-110 group-hover:bg-[#f59e0b] group-hover:text-[#0b1e3b] group-hover:border-[#f59e0b] transition-all duration-300 pl-1">
                    <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-current" />
                  </div>
                </div>

                {/* Subtle duration tag */}
                <div className="absolute bottom-2.5 right-3 px-2 py-0.5 rounded bg-black/60 backdrop-blur-xs text-[10px] sm:text-xs text-white font-medium">
                  3:45 mins
                </div>
              </div>
            )}
          </div>

          {/* Quick link button to view projects */}
          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('/activities')}
              className="mt-5 text-xs text-amber-400 hover:text-amber-300 font-medium tracking-wide flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <HeartHandshake className="w-3.5 h-3.5" />
              <span>Explore All District Service Projects</span>
            </button>
          )}
        </div>

      </div>
    </section>
  );
};
