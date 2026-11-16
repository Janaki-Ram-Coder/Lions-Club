import React from 'react';

export const CouncilLeaderHeroBanner: React.FC = () => {
  return (
    <div 
      id="council-leader-hero-banner" 
      className="relative w-full bg-[#081a38] text-white overflow-hidden select-none border-b border-amber-500/30 shadow-xl"
    >
      {/* Background Radiance */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 75% 65% at 50% 45%, #0f2d5e 0%, #081a38 65%, #051024 100%)'
        }}
      />

      {/* Main Banner Content */}
      <div className="relative max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-6 pb-8 sm:pt-10 sm:pb-12 md:pt-12 md:pb-14 flex items-center justify-between gap-2 sm:gap-6 md:gap-8">
        
        {/* LEFT: Lions International Official Logo */}
        <div className="flex-shrink-0 flex items-center justify-center">
          <div className="w-16 h-16 sm:w-24 sm:h-24 md:w-32 md:h-32 lg:w-36 lg:h-36 drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)] transition-transform duration-300 hover:scale-105">
            <img
              src="images/Logo-LCI-Transparant.png"
              alt="Lions International Logo"
              className="w-full h-full object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/images/Logo-LCI-Transparant.png';
              }}
            />
          </div>
        </div>

        {/* CENTER: Typography Hierarchy */}
        <div className="flex-1 text-center space-y-1 sm:space-y-2 md:space-y-2.5 z-10 min-w-0 px-1">
          
          {/* Top Line: LIONS INTERNATIONAL */}
          <p className="text-[10px] sm:text-xs md:text-sm lg:text-base font-semibold text-slate-200 tracking-[0.2em] sm:tracking-[0.28em] uppercase">
            LIONS INTERNATIONAL
          </p>

          {/* Main Title: DISTRICT 322 C4 */}
          <h1 className="font-serif font-black text-xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl tracking-wider text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] leading-tight">
            DISTRICT 322 C4
          </h1>

          {/* Subtitle with Horizontal Golden Divider Rules */}
          <div className="flex items-center justify-center gap-1.5 sm:gap-3 md:gap-4 pt-0.5">
            <div className="h-[1.5px] sm:h-[2px] w-4 sm:w-10 md:w-16 lg:w-24 bg-gradient-to-r from-transparent via-amber-400 to-amber-300 rounded-full flex-shrink-0" />
            <span className="text-[9px] sm:text-xs md:text-sm lg:text-base font-bold text-amber-300 sm:text-slate-100 tracking-[0.14em] sm:tracking-[0.2em] uppercase whitespace-nowrap">
              COUNCIL LEADERS &amp; COUNCIL
            </span>
            <div className="h-[1.5px] sm:h-[2px] w-4 sm:w-10 md:w-16 lg:w-24 bg-gradient-to-l from-transparent via-amber-400 to-amber-300 rounded-full flex-shrink-0" />
          </div>

          {/* Bottom Motto Line in Elegant Italic Serif */}
          <p className="font-serif italic text-[9px] sm:text-xs md:text-sm lg:text-base text-slate-200 tracking-wide pt-0.5 sm:pt-1">
            <span>Together We Serve</span>
            <span className="mx-1.5 sm:mx-2 text-amber-400 font-normal">|</span>
            <span>Stronger Communities</span>
            <span className="mx-1.5 sm:mx-2 text-amber-400 font-normal">|</span>
            <span>A Brighter Future</span>
          </p>

        </div>

        {/* RIGHT: District 322 C4 Official Seal Badge (joinlogo.png) */}
        <div className="flex-shrink-0 flex items-center justify-center">
          <div className="w-16 h-16 sm:w-24 sm:h-24 md:w-32 md:h-32 lg:w-36 lg:h-36 drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)] transition-transform duration-300 hover:scale-105">
            <img
              src="images/joinlogo.png"
              alt="Lions District 322 C4 Official Seal"
              className="w-full h-full object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/images/joinlogo.png';
              }}
            />
          </div>
        </div>

      </div>

      {/* BOTTOM ELEGANT GOLD WAVE ACCENTS (EXACT TO ATTACHED IMAGE) */}
      <div className="absolute bottom-0 left-0 right-0 w-full h-4 sm:h-7 md:h-9 pointer-events-none overflow-hidden">
        <svg
          viewBox="0 0 1440 50"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="waveGoldL" x1="0%" y1="0%" x2="60%" y2="100%">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="50%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#b45309" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="waveGoldR" x1="100%" y1="0%" x2="40%" y2="100%">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="50%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#b45309" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Left Swoop Ribbon */}
          <path
            d="M 0,10 C 220,50 480,45 720,25 C 440,36 180,24 0,10 Z"
            fill="url(#waveGoldL)"
          />
          <path
            d="M 0,32 C 200,52 400,48 600,32 C 360,44 160,38 0,32 Z"
            fill="#fbbf24"
            opacity="0.85"
          />

          {/* Right Swoop Ribbon */}
          <path
            d="M 1440,10 C 1220,50 960,45 720,25 C 1000,36 1260,24 1440,10 Z"
            fill="url(#waveGoldR)"
          />
          <path
            d="M 1440,32 C 1240,52 1040,48 840,32 C 1080,44 1280,38 1440,32 Z"
            fill="#fbbf24"
            opacity="0.85"
          />
        </svg>
      </div>
    </div>
  );
};
