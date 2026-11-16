import React from 'react';
import { 
  Users, 
  Handshake, 
  Heart, 
  Eye, 
  Leaf, 
  Globe, 
  ShieldCheck
} from 'lucide-react';

export const NewMembersInductionSection: React.FC = () => {
  // Formatted pledge text for member
  const memberPledgeDisplay = (
    <>
      I <strong className="text-[#0a2e5c]">(name)</strong> do hereby accept membership in the Lions Club of{' '}
      <strong className="text-[#0a2e5c]">................................</strong>{' '}
      knowing of the membership obligations me to participate in all functions of the Club. To the best of my ability I will abide by the Lions Code of Ethics, attend meetings regularly, accept the assignments as are given to me and contribute my share to the programmes of my Club, District and Lions International.
    </>
  );

  // Formatted pledge text for sponsor
  const sponsorPledgeDisplay = (
    <>
      I <strong className="text-[#0a2e5c]">(give your name)</strong> having sponsored{' '}
      <strong className="text-[#0a2e5c]">(give new member's name)</strong> as a member of the Club of{' '}
      <strong className="text-[#0a2e5c]">................................</strong>{' '}
      do hereby pledge myself to see that he is properly indoctrinated in the activities and functions of the Club and Lionsism. I further pledge myself to the best of my ability to see to it that he attends all meetings and that he becomes a good Lion.
    </>
  );

  return (
    <section id="new-members-induction-section" className="py-12 sm:py-16 bg-[#03142e] text-white border-t border-slate-200 relative overflow-hidden print:bg-white print:text-slate-900 print:border-none print:py-0">
      
      {/* Background Subtle Gradient & Watermark */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#061d3d] via-[#03142e] to-[#020b18] pointer-events-none print:hidden" />
      <div className="absolute -right-16 -top-16 w-96 h-96 rounded-full bg-blue-600/10 blur-3xl pointer-events-none print:hidden" />
      <div className="absolute -left-16 bottom-0 w-80 h-80 rounded-full bg-amber-500/5 blur-3xl pointer-events-none print:hidden" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* =========================================================================
            TOP HEADER BANNER (Exact Directory Blueprint Recreation)
            ========================================================================= */}
        <div className="pb-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Left: Official Lions Emblem & District 322C4 Title */}
            <div className="flex items-center gap-4 sm:gap-5 text-center md:text-left">
              <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 flex items-center justify-center p-1 rounded-full bg-gradient-to-b from-amber-300 to-amber-500 shadow-lg border-2 border-amber-200">
                <img
                  src="/images/Logo-LCI-Transparant.png"
                  alt="Lions Clubs International Emblem"
                  className="w-full h-full object-contain filter drop-shadow"
                />
              </div>
              <div>
                <h3 className="text-lg sm:text-2xl font-serif font-black tracking-wide text-white uppercase leading-none drop-shadow-sm">
                  Lions International
                </h3>
                <h4 className="text-base sm:text-xl font-sans font-black tracking-wider text-amber-400 uppercase mt-1">
                  District 322C4
                </h4>
              </div>
            </div>

            {/* Right: "We Serve Together for a Better Tomorrow" with Divider */}
            <div className="flex items-center gap-4">
              <div className="w-[2px] h-12 bg-amber-400/80 rounded-full hidden md:block" />
              <div className="text-center md:text-left">
                <p className="text-base sm:text-lg font-serif italic text-blue-100 font-medium leading-tight">
                  “We Serve
                </p>
                <p className="text-base sm:text-lg font-serif italic text-amber-300 font-medium leading-tight">
                  Together for a
                </p>
                <p className="text-base sm:text-lg font-serif italic text-blue-100 font-medium leading-tight">
                  Better Tomorrow”
                </p>
              </div>
            </div>

          </div>

          {/* Golden Wave Divider Graphic */}
          <div className="w-full overflow-hidden mt-6 mb-2">
            <svg viewBox="0 0 1200 40" preserveAspectRatio="none" className="w-full h-6 sm:h-8">
              <defs>
                <linearGradient id="goldWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#d97706" stopOpacity="0.2" />
                  <stop offset="25%" stopColor="#fbbf24" stopOpacity="0.9" />
                  <stop offset="50%" stopColor="#fef08a" stopOpacity="1" />
                  <stop offset="75%" stopColor="#fbbf24" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#d97706" stopOpacity="0.2" />
                </linearGradient>
              </defs>
              <path 
                d="M0,20 C300,38 600,0 900,28 C1050,42 1150,15 1200,20 L1200,40 L0,40 Z" 
                fill="url(#goldWaveGrad)" 
                opacity="0.2"
              />
              <path 
                d="M0,24 C300,36 600,6 900,26 C1050,36 1150,16 1200,22" 
                fill="none" 
                stroke="url(#goldWaveGrad)" 
                strokeWidth="2.5" 
              />
            </svg>
          </div>

          {/* Centered Main Title: NEW MEMBERS INDUCTION */}
          <div className="text-center mt-2 mb-1">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tight text-white drop-shadow-md">
              NEW MEMBERS{' '}
              <span className="text-amber-400 drop-shadow-[0_2px_10px_rgba(251,191,36,0.3)]">
                INDUCTION
              </span>
            </h1>
            
            {/* Subtitle with Horizontal Golden Accent Lines */}
            <div className="flex items-center justify-center gap-3 sm:gap-6 mt-3 max-w-xl mx-auto">
              <span className="h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-amber-300 flex-1" />
              <h2 className="text-xs sm:text-sm font-sans font-black tracking-[0.25em] text-amber-200 uppercase whitespace-nowrap">
                Welcome to the Lions Family
              </h2>
              <span className="h-0.5 bg-gradient-to-l from-transparent via-amber-400 to-amber-300 flex-1" />
            </div>
          </div>
        </div>

        {/* =========================================================================
            MIDDLE SECTION: 3 KEY INDUCTION CARDS (Ceremony, Member's Pledge, Sponsor's Pledge)
            ========================================================================= */}
        <div className="space-y-5">
          
          {/* CARD 1: NEW MEMBER INDUCTION CEREMONY */}
          <div className="bg-white text-slate-900 rounded-2xl p-6 sm:p-7 shadow-sm transition-all flex flex-col md:flex-row items-start md:items-center gap-5 sm:gap-7">
            {/* Left Circular Medallion Icon */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#09244c] border-2 sm:border-[3px] border-amber-400 flex items-center justify-center shrink-0 shadow-md p-2">
              <Users className="w-8 h-8 sm:w-10 sm:h-10 text-amber-400" />
            </div>

            {/* Right Content */}
            <div className="flex-1 space-y-2">
              <h3 className="text-lg sm:text-2xl font-serif font-black tracking-wide text-[#082348] uppercase leading-tight">
                New Member Induction Ceremony
              </h3>
              <p className="text-xs sm:text-base text-slate-700 leading-relaxed font-normal">
                The induction ceremony is an impressive occasion on which the new member is allowed membership in Lions International and welcomed into the fellowship of the Club. The Induction of a new member should always be conducted before the full membership of the club. During the ceremony the sponsors and candidates rise and remain standing.
              </p>
            </div>
          </div>

          {/* CARD 2: NEW MEMBER’S PLEDGE */}
          <div className="bg-white text-slate-900 rounded-2xl p-6 sm:p-7 shadow-sm transition-all flex flex-col md:flex-row items-start md:items-center gap-5 sm:gap-7 relative group">
            {/* Left Circular Medallion Icon */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#09244c] border-2 sm:border-[3px] border-amber-400 flex items-center justify-center shrink-0 shadow-md p-2">
              <Handshake className="w-8 h-8 sm:w-10 sm:h-10 text-amber-400" />
            </div>

            {/* Right Content */}
            <div className="flex-1 space-y-2">
              <h3 className="text-lg sm:text-2xl font-serif font-black tracking-wide text-[#082348] uppercase leading-tight">
                New Member’s Pledge
              </h3>

              <p className="text-xs sm:text-base text-slate-700 leading-relaxed font-normal">
                {memberPledgeDisplay}
              </p>
            </div>
          </div>

          {/* CARD 3: SPONSOR’S PLEDGE */}
          <div className="bg-white text-slate-900 rounded-2xl p-6 sm:p-7 shadow-sm transition-all flex flex-col md:flex-row items-start md:items-center gap-5 sm:gap-7 relative group">
            {/* Left Circular Medallion Icon */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#09244c] border-2 sm:border-[3px] border-amber-400 flex items-center justify-center shrink-0 shadow-md p-2">
              {/* Hand Holding Heart Graphic */}
              <div className="relative flex items-center justify-center">
                <Heart className="w-8 h-8 sm:w-10 sm:h-10 text-amber-400 fill-amber-400/30" />
              </div>
            </div>

            {/* Right Content */}
            <div className="flex-1 space-y-2">
              <h3 className="text-lg sm:text-2xl font-serif font-black tracking-wide text-[#082348] uppercase leading-tight">
                Sponsor’s Pledge
              </h3>

              <p className="text-xs sm:text-base text-slate-700 leading-relaxed font-normal">
                {sponsorPledgeDisplay}
              </p>
            </div>
          </div>

        </div>

        {/* =========================================================================
            BOTTOM BOX: OUR MISSION & 4 FOCUS PILLARS + LAPEL PIN FEATURE
            ========================================================================= */}
        <div className="rounded-2xl overflow-hidden bg-white/5 backdrop-blur-xs border border-white/10 shadow-sm mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            
            {/* Left Column (5 cols): Official Lapel Pin on Navy Blazer Visual */}
            <div className="lg:col-span-5 relative p-6 sm:p-8 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#071d3d] via-[#05162e] to-[#020b18] border-b lg:border-b-0 lg:border-r border-white/10">
              
              {/* Textured suit twill fabric pattern */}
              <div 
                className="absolute inset-0 opacity-20 pointer-events-none" 
                style={{
                  backgroundImage: `radial-gradient(circle at 50% 50%, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                  backgroundSize: '8px 8px'
                }} 
              />
              
              {/* Blazer Lapel Fold & Gold Ribbon Motif */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/10 rounded-bl-full blur-xl pointer-events-none" />
              <div className="absolute -left-10 top-0 bottom-0 w-16 bg-gradient-to-r from-amber-500/20 to-transparent pointer-events-none" />

              {/* Lapel Ribbon accent */}
              <div className="absolute -top-12 left-8 w-24 h-44 bg-gradient-to-b from-amber-400/30 via-amber-300/10 to-transparent -rotate-45 pointer-events-none" />

              {/* The Gleaming Golden Lapel Pin Presentation */}
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="relative w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center p-3">
                  
                  {/* Outer glowing halo */}
                  <div className="absolute inset-0 rounded-full bg-amber-400/20 blur-lg animate-pulse" />

                  {/* Golden metallic badge bevel rim */}
                  <div className="relative w-full h-full rounded-full p-2 bg-gradient-to-tr from-amber-600 via-amber-200 to-amber-500 shadow-[0_10px_25px_rgba(0,0,0,0.8),inset_0_2px_6px_rgba(255,255,255,0.6)] border-2 border-amber-300 flex items-center justify-center">
                    
                    {/* Inner navy enameled circle */}
                    <div className="w-full h-full rounded-full bg-[#0a2e5c] p-2 flex items-center justify-center shadow-inner relative overflow-hidden border border-amber-400/60">
                      
                      {/* Lion Crest Emblem */}
                      <img
                        src="/images/Logo-LCI-Transparant.png"
                        alt="Official Lions International Lapel Pin Emblem"
                        className="w-full h-full object-contain filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.7)] transform hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  </div>

                  {/* Pin clasp shadow reflection underneath */}
                  <div className="absolute -bottom-2 w-24 h-3 bg-black/60 rounded-full blur-xs" />
                </div>

                {/* Subtitle tag */}
                <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-300 text-[11px] font-bold tracking-widest uppercase">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                  <span>The Official Lions Lapel Pin</span>
                </div>
              </div>
            </div>

            {/* Right Column (7 cols): OUR MISSION & 4 FOCUS PILLARS */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-9 flex flex-col justify-between space-y-6">
              
              {/* Mission Header */}
              <div className="space-y-3">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-amber-400/20 border border-amber-400 flex items-center justify-center shrink-0 shadow-sm">
                    <Users className="w-6 h-6 text-amber-400" />
                  </div>
                  <h3 className="text-xl sm:text-3xl font-serif font-black tracking-wider text-white uppercase leading-none">
                    Our Mission
                  </h3>
                </div>
                
                <p className="text-sm sm:text-lg text-blue-100/95 font-medium leading-relaxed max-w-xl">
                  To bring people together to create positive, lasting change in our communities and around the world.
                </p>
              </div>

              {/* Thin Golden Divider */}
              <div className="w-full h-px bg-gradient-to-r from-amber-400/60 via-amber-300/40 to-transparent" />

              {/* 4 Pillars in a Responsive Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-2">
                
                {/* Pillar 1: Community Service */}
                <div className="flex flex-col items-center text-center p-2 rounded-xl hover:bg-white/5 transition-colors group">
                  <div className="w-11 h-11 rounded-full border border-amber-400/80 bg-white/5 flex items-center justify-center mb-2 text-amber-400 group-hover:scale-110 group-hover:bg-amber-400/20 group-hover:border-amber-300 transition-all shadow-xs">
                    <Eye className="w-5 h-5" />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-white leading-tight">
                    Community
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-amber-300 leading-tight">
                    Service
                  </span>
                </div>

                {/* Pillar 2: Youth Empowerment */}
                <div className="flex flex-col items-center text-center p-2 rounded-xl hover:bg-white/5 transition-colors group border-l-0 sm:border-l border-white/10">
                  <div className="w-11 h-11 rounded-full border border-amber-400/80 bg-white/5 flex items-center justify-center mb-2 text-amber-400 group-hover:scale-110 group-hover:bg-amber-400/20 group-hover:border-amber-300 transition-all shadow-xs">
                    <Heart className="w-5 h-5" />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-white leading-tight">
                    Youth
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-amber-300 leading-tight">
                    Empowerment
                  </span>
                </div>

                {/* Pillar 3: Health & Well-being */}
                <div className="flex flex-col items-center text-center p-2 rounded-xl hover:bg-white/5 transition-colors group border-l-0 sm:border-l border-white/10">
                  <div className="w-11 h-11 rounded-full border border-amber-400/80 bg-white/5 flex items-center justify-center mb-2 text-amber-400 group-hover:scale-110 group-hover:bg-amber-400/20 group-hover:border-amber-300 transition-all shadow-xs">
                    <Leaf className="w-5 h-5" />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-white leading-tight">
                    Health &
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-amber-300 leading-tight">
                    Well-being
                  </span>
                </div>

                {/* Pillar 4: Global Impact */}
                <div className="flex flex-col items-center text-center p-2 rounded-xl hover:bg-white/5 transition-colors group border-l-0 sm:border-l border-white/10">
                  <div className="w-11 h-11 rounded-full border border-amber-400/80 bg-white/5 flex items-center justify-center mb-2 text-amber-400 group-hover:scale-110 group-hover:bg-amber-400/20 group-hover:border-amber-300 transition-all shadow-xs">
                    <Globe className="w-5 h-5" />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-white leading-tight">
                    Global
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-amber-300 leading-tight">
                    Impact
                  </span>
                </div>

              </div>

            </div>

          </div>
        </div>

        {/* =========================================================================
            BOTTOM FOOTER BAR: DISTRICT DIRECTORY - 2026-27
            ========================================================================= */}
        <div className="py-6 text-center">
          <div className="max-w-xl mx-auto flex items-center justify-center gap-3 sm:gap-5">
            <span className="h-px bg-gradient-to-r from-transparent via-amber-400/80 to-amber-300 flex-1" />
            <span className="text-xs sm:text-sm font-bold tracking-[0.25em] text-amber-300 uppercase">
              District Directory - 2026-27
            </span>
            <span className="h-px bg-gradient-to-l from-transparent via-amber-400/80 to-amber-300 flex-1" />
          </div>
        </div>

      </div>
    </section>
  );
};

export default NewMembersInductionSection;
