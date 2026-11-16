import React from 'react';
import { 
  Globe, 
  Palette, 
  Users, 
  Trophy, 
  Gavel, 
  PackageCheck, 
  Star, 
  Calendar,
  Sparkles,
  Award
} from 'lucide-react';

export const PeacePosterContestSection: React.FC = () => {
  return (
    <section id="peace-poster-contest-section" className="py-12 sm:py-16 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Headline Banner with Majestic Royal Navy & Gold Theme, Dove & Palette */}
        <div className="relative bg-gradient-to-br from-[#051c38] via-[#092953] to-[#041226] text-white rounded-2xl px-6 sm:px-10 py-7 overflow-hidden shadow-md mb-8">
          {/* Subtle background ambient lights & watermark */}
          <div className="absolute -right-10 -top-10 w-80 h-80 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />
          <div className="absolute left-1/4 -bottom-10 w-96 h-36 bg-amber-400/10 blur-2xl pointer-events-none" />
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Left: Branding, Badges & Titles */}
            <div className="text-center md:text-left space-y-2">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold text-amber-300 uppercase tracking-widest backdrop-blur-xs">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>International Youth Arts Initiative</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/40 text-[11px] font-bold text-amber-300 uppercase tracking-wider">
                  <Award className="w-3.5 h-3.5 text-amber-400" />
                  <span>Ages 11 – 13 Worldwide</span>
                </div>
              </div>

              <div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black tracking-tight text-white uppercase drop-shadow-md">
                  Peace Poster{' '}
                  <span className="text-amber-400 drop-shadow-[0_2px_10px_rgba(251,191,36,0.3)]">
                    Contest
                  </span>
                </h2>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 mt-1.5 text-xs sm:text-sm font-sans font-bold text-blue-200">
                  <span className="text-amber-300 uppercase tracking-wider">Lions International</span>
                  <span className="text-white/40">•</span>
                  <span className="uppercase tracking-wider">District 322C4</span>
                  <span className="text-white/40">•</span>
                  <span className="text-slate-300 font-medium">Lionistic Year 2026 – 2027</span>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 pt-1 text-xs text-slate-300 font-medium">
                <Palette className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Empowering young minds across 100+ nations to express visual visions of peace</span>
              </div>
            </div>

            {/* Right: Dove & Peace Symbol Golden Medallion Card */}
            <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-4 sm:px-6 backdrop-blur-xs shrink-0">
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 shrink-0 flex items-center justify-center rounded-2xl bg-gradient-to-b from-amber-300 via-amber-400 to-amber-600 p-1 shadow-md border border-amber-200">
                <div className="w-full h-full rounded-xl bg-[#082348] p-1.5 flex items-center justify-center overflow-hidden">
                  <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
                    {/* Olive branch */}
                    <path
                      d="M32,48 C28,42 22,40 16,42 C20,47 26,48 30,50"
                      fill="none"
                      stroke="#4ade80"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                    <ellipse cx="20" cy="42" rx="4.5" ry="2.2" fill="#22c55e" transform="rotate(-20 20 42)" />
                    <ellipse cx="26" cy="45" rx="4" ry="2" fill="#4ade80" transform="rotate(-15 26 45)" />
                    {/* Dove Body & Wings */}
                    <path
                      d="M34,48 C42,42 54,34 68,22 C70,20 74,24 72,28 C66,40 58,46 54,49 C64,48 76,50 84,54 C87,56 85,60 81,60 C73,61 63,58 56,58 C52,65 44,72 36,78 C33,80 30,78 32,74 C34,68 38,62 38,58 C32,58 26,55 24,52 C22,50 25,48 29,48 Z"
                      fill="#ffffff"
                      stroke="#fcd34d"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                    {/* Eye */}
                    <circle cx="28" cy="50" r="1.8" fill="#0a2f64" />
                  </svg>
                </div>
              </div>

              <div className="text-left">
                <div className="text-[11px] font-bold uppercase tracking-widest text-amber-300">
                  Global Theme
                </div>
                <div className="text-base sm:text-lg font-serif italic font-black text-white leading-tight mt-0.5">
                  “Harmony in Humanity”
                </div>
                <div className="text-[11px] text-blue-200 mt-1 font-medium">
                  35+ Years of Global Impact
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Content Body: 3-Column Top Grid + 2-Column Bottom Cards */}
        <div className="space-y-6">
          
          {/* =========================================================================
              TOP SECTION: 3 EQUAL/RESPONSIVE COLUMNS
              ========================================================================= */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
            
            {/* COLUMN 1: Overview & Promoting the Arts */}
            <div className="space-y-6 flex flex-col h-full">
              
              {/* 1. Overview Card */}
              <div className="bg-slate-50/80 rounded-2xl p-5 sm:p-6 shadow-xs hover:shadow-sm transition-shadow">
                <div className="flex items-center gap-3.5 mb-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#0b3e77] text-white flex items-center justify-center shrink-0 shadow-2xs">
                    <Globe className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-serif font-bold text-[#082348]">
                    Overview
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                  An annual art contest for kids each year, Lions Clubs around the world proudly sponsor the Lions International Peace Poster Contest in local schools and youth groups. This art contest for kids encourages young people worldwide to express their visions of peace. For 26 years, more than eight million children from nearly 100 countries have participated in the contest.
                </p>
              </div>

              {/* 2. Promoting the Arts Card */}
              <div className="bg-slate-50/80 rounded-2xl p-5 sm:p-6 shadow-xs hover:shadow-sm transition-shadow flex-1">
                <div className="flex items-center gap-3.5 mb-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#0b3e77] text-white flex items-center justify-center shrink-0 shadow-2xs">
                    <Palette className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-serif font-bold text-[#082348]">
                    Promoting the Arts
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                  Each year's art contest for kids consists of an original theme incorporating peace. Participant use a variety of mediums, including charcoal, crayon, pencil and paint, to express the theme. The works created are unique and express the young artists, life experiences and culture. Twenty-four international Peace Poster entries are selected each year, representing the work of approximately 400,000 young participants worldwide. Posters are shared globally via the internet, the media and exhibits around the world.
                </p>
              </div>

            </div>

            {/* COLUMN 2: Eligibility & Theme + Central Theme Banner Card */}
            <div className="space-y-6 flex flex-col h-full">
              
              {/* 1. Eligibility & Theme Card */}
              <div className="bg-slate-50/80 rounded-2xl p-5 sm:p-6 shadow-xs hover:shadow-sm transition-shadow">
                <div className="flex items-center gap-3.5 mb-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#0b3e77] text-white flex items-center justify-center shrink-0 shadow-2xs">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-serif font-bold text-[#082348]">
                    Eligibility & Theme
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                  The theme of the Peace Poster Contest chosen by Lions International every year. Boys & girls of ages 11 to 13 as on November 15, are eligible to participate.
                </p>
              </div>

              {/* 2. Central Gold/Navy Hero Theme Card */}
              <div className="bg-[#082348] rounded-2xl p-6 text-center text-white shadow-sm relative overflow-hidden flex-1 flex flex-col justify-center">
                
                {/* Golden dove crest icon */}
                <div className="flex justify-center mb-1">
                  <div className="w-10 h-10 rounded-full bg-amber-400/15 border border-amber-400/40 flex items-center justify-center text-amber-300 shadow-inner">
                    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
                      <path d="M12 2C11.5 2 11 2.4 11 3C11 3.2 11.1 3.4 11.2 3.6L9.5 5.3C8.6 4.5 7.4 4 6 4C3.8 4 2 5.8 2 8C2 9.8 3.2 11.3 4.9 11.8L3.1 13.6C2.7 14 2.7 14.6 3.1 15C3.5 15.4 4.1 15.4 4.5 15L6.3 13.2C6.8 14.9 8.3 16.1 10.1 16.1C10.7 16.1 11.3 15.9 11.8 15.6L14.4 18.2C14.8 18.6 15.4 18.6 15.8 18.2C16.2 17.8 16.2 17.2 15.8 16.8L13.2 14.2C13.5 13.7 13.7 13.1 13.7 12.5C13.7 10.7 12.5 9.2 10.8 8.7L12.6 6.9C12.8 7 13 7.1 13.2 7.1C13.8 7.1 14.2 6.7 14.2 6.1C14.2 4.4 13.1 2 12 2Z" />
                    </svg>
                  </div>
                </div>

                {/* 2026 - 2027 */}
                <div className="text-amber-400 font-bold tracking-[0.2em] text-xs sm:text-sm uppercase mb-1">
                  2026 – 2027
                </div>

                {/* Main Heading */}
                <h4 className="text-lg sm:text-xl font-black tracking-wide text-white uppercase mb-2">
                  Peace Poster Contest
                </h4>

                {/* Theme Pill Badge */}
                <div className="my-1.5">
                  <span className="inline-block bg-amber-400 text-[#072146] font-black text-[11px] sm:text-xs px-4 py-0.5 rounded-full uppercase tracking-wider shadow-2xs">
                    Theme
                  </span>
                </div>

                {/* Theme Name */}
                <div className="text-xl sm:text-2xl font-serif italic font-bold text-amber-300 my-2 tracking-wide">
                  “Harmony in Humanity”
                </div>

                <div className="w-3/4 mx-auto h-px bg-amber-400/40 my-3"></div>

                {/* Participant Details */}
                <div className="space-y-1.5 text-xs sm:text-sm">
                  <div className="flex items-center justify-center gap-2 text-slate-200 font-medium">
                    <Users className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>For young people ages 11 to 13</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-amber-300 font-bold">
                    <Calendar className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Submit by 15 November 2026</span>
                  </div>
                </div>

              </div>

            </div>

            {/* COLUMN 3: Peace Poster Artwork & Judging */}
            <div className="space-y-4 flex flex-col md:col-span-2 lg:col-span-1">
              
              {/* 1. Official Peace Poster Contest Artwork */}
              <div className="bg-slate-50/80 rounded-2xl p-3 shadow-xs overflow-hidden flex flex-col items-center justify-center">
                <img 
                  src="/images/poster.png" 
                  alt="Peace Poster Contest 2026-2027 Official Poster" 
                  className="w-full h-auto max-h-[340px] sm:max-h-[370px] object-contain rounded-xl shadow-xs"
                  loading="lazy"
                />
              </div>

              {/* 2. Judging Card */}
              <div className="bg-slate-50/80 rounded-2xl p-5 shadow-xs hover:shadow-sm transition-shadow">
                <div className="flex items-center gap-3 mb-2.5">
                  <div className="w-9 h-9 rounded-full bg-[#0b3e77] text-white flex items-center justify-center shrink-0 shadow-2xs">
                    <Gavel className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="text-base sm:text-lg font-serif font-bold text-[#082348]">
                    Judging
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                  Each poster is judged on originality, artistic merit and expression of the theme. Posters advance through several judging levels : local, district and international. At the international level, judges from multiple district and international communities select one grand prize winner and 23 merit award winners.
                </p>
              </div>

            </div>

          </div>

          {/* =========================================================================
              BOTTOM SECTION: 2 BALANCED WIDE FEATURE CARDS (50% / 50%)
              ========================================================================= */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            
            {/* 1. Awards Card */}
            <div className="bg-slate-50/80 rounded-2xl p-6 sm:p-7 shadow-xs hover:shadow-sm transition-shadow flex flex-col">
              <div className="flex items-center gap-3.5 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#0b3e77] text-white flex items-center justify-center shrink-0 shadow-2xs">
                  <Trophy className="w-5 h-5 text-amber-300" />
                </div>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#082348]">
                  Awards
                </h3>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed flex-1">
                
                {/* Grand Prize */}
                <div className="flex items-start gap-3 bg-amber-50/80 p-4 rounded-xl">
                  <Star className="w-5 h-5 text-amber-500 fill-amber-400 shrink-0 mt-0.5" />
                  <p>
                    <strong className="text-[#082348] font-bold">The international grand prize winner</strong> receives <span className="font-bold text-amber-700 bg-white px-2 py-0.5 rounded shadow-2xs">US$5,000</span> and a trip to a special award ceremony with the sponsoring club president and two family members at Lions Day with the United Nations, subject to change.
                  </p>
                </div>

                {/* Merit Award Winners */}
                <div className="flex items-start gap-3 bg-amber-50/80 p-4 rounded-xl">
                  <Star className="w-5 h-5 text-amber-500 fill-amber-400 shrink-0 mt-0.5" />
                  <p>
                    Each of the <strong className="text-[#082348] font-bold">23 merit award winners</strong> will receive a cash award of <span className="font-bold text-amber-700 bg-white px-2 py-0.5 rounded shadow-2xs">US$5,000</span> and a certificate of achievement.
                  </p>
                </div>

              </div>
            </div>

            {/* 2. Requisition / Process Card */}
            <div className="bg-slate-50/80 rounded-2xl p-6 sm:p-7 shadow-xs hover:shadow-sm transition-shadow flex flex-col">
              <div className="flex items-center gap-3.5 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#0b3e77] text-white flex items-center justify-center shrink-0 shadow-2xs">
                  <PackageCheck className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#082348]">
                  Requisition
                </h3>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed flex-1">
                <p>
                  Participants will order the official Peace Poster Contest Kit through the Club Supplies Sales Department. A kit is available for each contest that a club sponsors.
                </p>
                <div className="bg-blue-50/80 p-4 rounded-xl text-[#0a3875] font-medium">
                  Clubs will purchase a separate kit for each separate contest. The contest kit costs <span className="font-bold text-[#0b3e77] bg-white px-2 py-0.5 rounded shadow-2xs">US$11.95</span> plus shipping and landing charges.
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Bottom Slogan Footer Bar */}
        <div className="bg-[#0b3e77] text-white py-3.5 px-6 sm:px-10 rounded-2xl shadow-xs mt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
            
            {/* Left: Peace Through Service */}
            <div className="font-serif italic text-base sm:text-lg text-amber-300 font-bold text-center sm:text-left">
              Peace Through Service
            </div>

            {/* Center: District Directory 2026-27 with horizontal lines */}
            <div className="flex items-center gap-3 text-slate-200 font-bold tracking-[0.2em] text-[11px] sm:text-xs uppercase">
              <span className="w-8 sm:w-12 h-px bg-amber-400/60"></span>
              <span>District Directory • 2026-27</span>
              <span className="w-8 sm:w-12 h-px bg-amber-400/60"></span>
            </div>

            {/* Right: Lions Emblem Badge */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full border border-amber-400/50 bg-[#0a2f64] flex items-center justify-center p-1">
                <img
                  src="/images/Logo-LCI-Transparant.png"
                  alt="Lions Logo"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default PeacePosterContestSection;
