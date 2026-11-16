import React from 'react';
import { 
  ArrowLeft, 
  Handshake, 
  Users, 
  HeartHandshake, 
  Target, 
  Quote, 
  FileText, 
  UserCheck, 
  Sparkles,
  ShieldAlert,
  Award
} from 'lucide-react';

interface GlobalFrameworkPageProps {
  onNavigate: (path: string) => void;
}

export const GlobalFrameworkPage: React.FC<GlobalFrameworkPageProps> = ({ onNavigate }) => {
  const foundationObjectives = [
    'Major Disaster & Emergency Relief',
    'Vocational Assistance Abroad',
    'Heating Aids',
    'Eye-care & Research',
    'Cancer Eradication',
    'Humanitarian services'
  ];

  return (
    <div id="global-framework-page" className="min-h-screen bg-[#f8fafc] text-slate-800 flex flex-col selection:bg-amber-400 selection:text-[#061e3d]">
      
      {/* Top Header Sticky Sub-Navigation */}
      <div className="bg-white/95 backdrop-blur-xs border-b border-slate-200 sticky top-20 z-30 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between">
          <button
            id="back-to-home-btn"
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#061e3d] hover:bg-[#092c57] text-white text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-xs active:scale-95"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>

          <div className="flex items-center gap-2 text-xs font-bold text-[#061e3d]">
            <span className="hidden sm:inline-block px-2.5 py-1 rounded-md bg-blue-50 text-[#0066cc]">
              District Directory 2026-27
            </span>
            <span className="text-slate-400 hidden sm:inline-block">•</span>
            <span className="text-slate-600">Global Framework & Resolutions</span>
          </div>
        </div>
      </div>

      {/* =========================================================================
          HERO SECTION: FULL WIDTH LIONS INTERNATIONAL DISTRICT 322C4
          ========================================================================= */}
      <section className="relative bg-gradient-to-r from-[#03142e] via-[#061e3d] to-[#020d20] text-white py-10 sm:py-14 overflow-hidden border-b-4 border-amber-400">
        
        {/* Roaring Lion Head Silhouette Watermark on the Right */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-20 pointer-events-none overflow-hidden flex items-center justify-end">
          <svg viewBox="0 0 200 200" className="w-80 h-80 text-sky-400 fill-current translate-x-10">
            <path d="M100 20 C110 20 120 25 125 35 C135 30 148 35 152 45 C162 45 170 55 170 65 C175 75 172 88 165 95 C170 105 168 118 160 125 C165 135 160 148 150 155 C145 165 132 170 120 170 C110 178 95 180 85 175 C75 180 60 178 50 170 C38 170 25 165 20 155 C10 148 5 135 10 125 C2 118 0 105 5 95 C-2 88 1 75 6 65 C6 55 14 45 24 45 C28 35 41 30 51 35 C56 25 66 20 76 20 C84 15 92 15 100 20 Z" opacity="0.15" />
            <path d="M65,75 C70,60 90,55 110,60 C125,65 140,80 135,100 C130,120 115,130 95,130 C75,130 60,110 65,75 Z" opacity="0.3" />
            <circle cx="85" cy="85" r="5" />
            <circle cx="115" cy="85" r="5" />
            <polygon points="100,95 92,108 108,108" />
          </svg>
        </div>

        {/* Ambient glow */}
        <div className="absolute left-1/4 -top-24 w-96 h-48 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8">
          {/* Official Lions Gold & Navy Emblem */}
          <div className="relative shrink-0">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-b from-amber-300 via-amber-400 to-amber-600 p-1 shadow-xl">
              <div className="w-full h-full rounded-full bg-[#082348] p-1.5 flex items-center justify-center overflow-hidden shadow-inner">
                <img
                  src="/images/Logo-LCI-Transparant.png"
                  alt="Lions Clubs International Emblem"
                  className="w-full h-full object-contain filter drop-shadow-md"
                />
              </div>
            </div>
          </div>

          {/* Header Titles & Theme Motto */}
          <div className="text-center sm:text-left flex-1 space-y-1.5">
            <div className="inline-flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-widest">
              <span>OFFICIAL PROTOCOL &amp; RESOLUTIONS</span>
              <span className="w-8 h-[2px] bg-amber-400 inline-block" />
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-wider text-white uppercase drop-shadow-sm font-sans">
              Lions International
            </h1>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-black tracking-wide text-amber-400 uppercase font-sans">
              District 322C4
            </h2>
            
            {/* Motto with extending gold line */}
            <div className="pt-2 flex items-center justify-center sm:justify-start gap-4">
              <p className="text-sm sm:text-base lg:text-lg font-serif italic text-white/95 tracking-wide whitespace-nowrap">
                We Serve Together for a Better Tomorrow
              </p>
              <div className="hidden sm:block h-[2px] bg-gradient-to-r from-amber-400 via-amber-300 to-transparent flex-1 max-w-md" />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 1: MODEL RESOLUTIONS & LCIF (Integrated into page)
          ========================================================================= */}
      <section className="py-10 sm:py-14 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            
            {/* ---------------------------------------------------------------------
                LEFT COLUMN (7 cols): MODEL RESOLUTIONS & LCIF
                --------------------------------------------------------------------- */}
            <div className="lg:col-span-7 space-y-8">
              
              {/* 1. MODEL RESOLUTIONS */}
              <div className="space-y-5">
                {/* Section Title */}
                <div className="flex items-center gap-3.5 pb-1">
                  <div className="w-11 h-11 rounded-xl bg-[#061e3d] text-white flex items-center justify-center shrink-0 shadow-sm">
                    <Handshake className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-[#061e3d] uppercase font-sans">
                      Model Resolutions
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">Standard official resolutions adopted by District 322C4</p>
                  </div>
                </div>

                {/* Resolution 1: Ruling District Governor */}
                <div className="bg-white rounded-2xl p-6 shadow-sm space-y-3 relative group transition-shadow hover:shadow-md">
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="text-sm sm:text-base font-bold text-[#061e3d] uppercase tracking-wide leading-snug">
                      Appreciating the Services of the Ruling District Governor
                    </h4>
                  </div>

                  <p className="text-sm text-slate-700 leading-relaxed text-justify pt-1">
                    “Whereas, we, the members of the Lions Club of <span className="font-mono text-slate-400 font-bold">......................</span> wish to place on record our profound appreciation of the services so ably and unselfishly rendered by our esteemed District Governor Lion <span className="font-mono text-slate-400 font-bold">.............</span> for his/her able leadership and selfless duties. We wish to assure him/her our unstinted co-operation in his/her endeavours to maintain and promote actively the cause of Lionism during his period of stewardship. We therefore hereby unanimously resolve to express our deep sense of admiration and pledge our loyal support in his/her effort to make this year's administration an outstanding one in the history of our District!”
                  </p>
                </div>

                {/* Resolution 2: Past District Governors */}
                <div className="bg-white rounded-2xl p-6 shadow-sm space-y-3 relative group transition-shadow hover:shadow-md">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#061e3d] flex items-center justify-center shrink-0">
                      <Users className="w-4 h-4 text-[#061e3d]" />
                    </div>
                    <h4 className="text-sm sm:text-base font-bold text-[#061e3d] uppercase tracking-wide leading-snug">
                      Appreciating the Services of the Past District Governors
                    </h4>
                  </div>

                  <p className="text-sm text-slate-700 leading-relaxed text-justify pt-1">
                    (Where the PDG is physically present) Resolved to place on record our high sense of appreciation of the devotion and dedication with which Lion<span className="font-mono text-slate-400 font-bold">.................</span> served the District during his/her tenure as the District Governor sacrificing his/her valuable time and wealth. We assure him/her that the torch of Lionism he/she has handed down to us shall always be kept burning and aloft and passed on to the future leaders to brighten the homes with the light of Lionism and heat up the hearts of the poor and needy.
                  </p>
                </div>
              </div>

              {/* 2. LCIF (LIONS CLUBS INTERNATIONAL FOUNDATION) */}
              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-3.5 pb-1">
                  <div className="w-11 h-11 rounded-xl bg-[#061e3d] text-white flex items-center justify-center shrink-0 shadow-sm">
                    <HeartHandshake className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-[#061e3d] uppercase font-sans">
                      LCIF
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">Lions Clubs International Foundation</p>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4 text-sm text-slate-700 leading-relaxed text-justify">
                  <p>
                    Through the years the dedicated members of Lions Clubs International have distinguished themselves by rendering selfless community service. Their efforts to serve the less fortunate have been praised throughout the free world. Lions Clubs International, as the world's largest service organisation, has continually sought means whereby its ever expanding programme of humanitarian endeavours can be carried out with increasingly greater effectiveness. In 1968 Lions took another step along this path by creating the Lions Clubs International Foundation.
                  </p>
                  <p>
                    Lions Clubs International Foundation is a public, non-profit, tax exempted corporation. Its purpose is to promote human welfare by careful application of funds contributed to it. Such contributions may take the form of presents, gift of real or personal property or to be quest, legacy or devise under one’s will.
                  </p>
                </div>
              </div>

            </div>

            {/* ---------------------------------------------------------------------
                RIGHT COLUMN (5 cols): OBJECTIVES & WHO MAY CONTRIBUTE
                --------------------------------------------------------------------- */}
            <div className="lg:col-span-5 space-y-6 flex flex-col justify-start">
              
              {/* CARD 1: OBJECTIVES */}
              <div className="bg-white rounded-2xl p-6 sm:p-7 shadow-sm space-y-5">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#061e3d] text-white flex items-center justify-center shrink-0 shadow-sm">
                    <Target className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-[#061e3d] uppercase font-sans">
                      Objectives
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">Foundation Focus Areas</p>
                  </div>
                </div>

                <p className="text-sm font-semibold text-[#061e3d] leading-snug">
                  Six major objectives have been adopted for the Lions Clubs International Foundation which are as under:
                </p>

                {/* The 6 numbered items without harsh borders */}
                <div className="space-y-2.5">
                  {foundationObjectives.map((obj, index) => (
                    <div 
                      key={index} 
                      className="flex items-center gap-3.5 bg-slate-50 hover:bg-blue-50/60 px-4 py-3 rounded-xl transition-colors"
                    >
                      <span className="w-7 h-7 rounded-full bg-[#061e3d] text-white text-xs font-bold flex items-center justify-center shrink-0 shadow-2xs">
                        {index + 1}
                      </span>
                      <span className="text-sm font-semibold text-slate-800">
                        {obj}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-2 text-justify bg-slate-50 p-4 rounded-xl">
                  When a contribution is made to the Foundation, the donor may either earmark it for use towards one of these objectives or leave it to the discretion of the Foundation.
                </p>
              </div>

              {/* CARD 2: WHO MAY CONTRIBUTE */}
              <div className="bg-white rounded-2xl p-6 sm:p-7 shadow-sm space-y-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#061e3d] text-white flex items-center justify-center shrink-0 shadow-sm">
                    <Users className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black tracking-tight text-[#061e3d] uppercase font-sans">
                      Who May Contribute
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">Open Support Network</p>
                  </div>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed text-justify">
                  Any Lion, Lions Club or District, Non-Lion Group, Association, Corporation, Partnership Firm, Trust, Foundation or other type of organisation is welcome to contribute. Every Lion and Lions Clubs is asked to make the Foundation a part of its programme of humanitarian service by offering their vigorous and generous support.
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: NEW MEMBER INDUCTION (Full width section integrated into page)
          ========================================================================= */}
      <section className="py-12 sm:py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header: NEW MEMBER INDUCTION */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 text-amber-500 font-bold text-xs uppercase tracking-widest mb-1.5">
              <span>OFFICIAL CLUB CEREMONIALS</span>
            </div>
            <h3 className="text-2xl sm:text-4xl font-black tracking-tight text-[#061e3d] uppercase font-sans">
              New Member Induction
            </h3>
            <div className="w-24 h-1 bg-amber-400 mx-auto mt-3 rounded-full" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            
            {/* Left Column (4 cols): Official Ceremony Flag with Lion Holding Banner */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center">
              <div className="relative w-full max-w-sm rounded-2xl overflow-hidden bg-gradient-to-br from-[#061e3d] via-[#0a2f64] to-[#04142b] p-6 text-white shadow-md flex flex-col items-center text-center justify-between min-h-[380px]">
                
                {/* Subtle golden halo glow */}
                <div className="absolute -top-12 -left-12 w-48 h-48 bg-amber-400/20 rounded-full blur-2xl pointer-events-none" />
                <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-blue-400/20 rounded-full blur-2xl pointer-events-none" />

                {/* Top Flag Cap */}
                <div className="relative z-10 w-full flex items-center justify-between pb-3 border-b border-white/10 text-[11px] font-bold tracking-widest uppercase text-amber-300">
                  <span>District 322C4</span>
                  <span>Ceremony Banner</span>
                </div>

                {/* Golden Yellow Satin Ceremony Flag Visual */}
                <div className="relative z-10 my-4 flex flex-col items-center">
                  <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-2xl bg-gradient-to-br from-amber-300 via-amber-400 to-amber-600 p-2 shadow-xl border-2 border-amber-200 transform -rotate-1 hover:rotate-0 transition-transform duration-300">
                    <div className="w-full h-full rounded-xl bg-[#09244c] p-2 flex flex-col items-center justify-center text-center shadow-inner relative overflow-hidden">
                      
                      {/* Waving Satin Sheen reflection */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/15 to-transparent pointer-events-none" />
                      
                      <img
                        src="/images/Logo-LCI-Transparant.png"
                        alt="Lions Official Flag Emblem"
                        className="w-24 h-24 sm:w-28 sm:h-28 object-contain filter drop-shadow-lg"
                      />
                      <div className="mt-1 text-[10px] font-black tracking-widest text-amber-300 uppercase">
                        We Serve
                      </div>
                    </div>
                  </div>
                  {/* Gold Fringe Tassels Graphic */}
                  <div className="flex gap-1 mt-1 justify-center">
                    {[...Array(9)].map((_, i) => (
                      <div key={i} className="w-1.5 h-3 bg-amber-400 rounded-b-xs shadow-2xs" />
                    ))}
                  </div>
                </div>

                {/* Bottom Ribbon */}
                <div className="relative z-10 pt-2 text-xs font-serif italic text-blue-100">
                  “Liberty, Intelligence, Our Nation's Safety”
                </div>
              </div>
            </div>

            {/* Right Column (8 cols): Induction Ceremony, Member's Pledge, Sponsor's Pledge & Slogan */}
            <div className="lg:col-span-8 space-y-6 flex flex-col justify-between">
              
              {/* 1. CEREMONY PROTOCOL & MEMBER'S PLEDGE ROW */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                
                {/* Item 1: NEW MEMBER INDUCTION CEREMONY */}
                <div className="bg-[#f8fafc] rounded-2xl p-6 shadow-sm space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#061e3d] text-white flex items-center justify-center shrink-0 shadow-2xs">
                      <UserCheck className="w-5 h-5 text-amber-400" />
                    </div>
                    <h4 className="text-sm font-bold text-[#061e3d] uppercase tracking-wide">
                      New Member Induction Ceremony
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed text-justify">
                    The induction ceremony is an impressive occasion on which the new member is allowed membership in Lions International and welcomed into the fellowship of the Club. The Induction of a new member should always be conducted before the full membership of the club. During the ceremony the sponsors and candidates rise and remain standing.
                  </p>
                </div>

                {/* Item 2: NEW MEMBER'S PLEDGE */}
                <div className="bg-[#f8fafc] rounded-2xl p-6 shadow-sm space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#061e3d] text-white flex items-center justify-center shrink-0 shadow-2xs">
                      <FileText className="w-5 h-5 text-amber-400" />
                    </div>
                    <h4 className="text-sm font-bold text-[#061e3d] uppercase tracking-wide">
                      New Member's Pledge
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed text-justify">
                    I (name) do hereby accept membership in the Lions Club of <span className="font-mono text-slate-400 font-bold">................................</span> knowing of the membership obligations me to participate in all functions of the Club. To the best of my ability I will abide by the Lions Code of Ethics, attend meetings regularly, accept the assignments as are given to me and contribute my share to the programmes of my Club, District and Lions International.
                  </p>
                </div>

              </div>

              {/* 2. SPONSOR'S PLEDGE & MOTTO CARD ROW */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
                
                {/* SPONSOR'S PLEDGE (8 cols) */}
                <div className="md:col-span-8 bg-[#f8fafc] rounded-2xl p-6 shadow-sm space-y-3 relative">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#061e3d] text-white flex items-center justify-center shrink-0 shadow-2xs">
                      <Quote className="w-5 h-5 text-amber-400" />
                    </div>
                    <h4 className="text-sm font-bold text-[#061e3d] uppercase tracking-wide">
                      Sponsor's Pledge
                    </h4>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed text-justify">
                    I give your name) having sponsored (give new member's name) as a member of the Club of <span className="font-mono text-slate-400 font-bold">................................</span> do hereby pledge myself to see that he is properly indoctrinated in the activities and functions of the Club and Lionism. I further pledge myself to the best of my ability to see to it that he attends all meetings and that he becomes a good Lion.
                  </p>
                </div>

                {/* TOGETHER WE BUILD A STRONGER COMMUNITY CARD (4 cols) */}
                <div className="md:col-span-4 rounded-2xl p-6 bg-gradient-to-br from-[#061e3d] to-[#0a2e5c] text-white shadow-sm flex flex-col justify-center items-center text-center relative overflow-hidden group">
                  {/* Subtle Lion watermark */}
                  <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none">
                    <svg viewBox="0 0 100 100" className="w-28 h-28 text-amber-400 fill-current">
                      <circle cx="50" cy="50" r="40" />
                    </svg>
                  </div>

                  <div className="relative z-10 space-y-1">
                    <div className="font-serif italic font-bold text-lg sm:text-xl text-white/90 leading-tight">
                      Together
                    </div>
                    <div className="font-serif italic font-bold text-lg sm:text-xl text-white/90 leading-tight">
                      We Build
                    </div>
                    <div className="font-serif italic font-black text-xl sm:text-2xl text-amber-400 leading-tight">
                      A Stronger
                    </div>
                    <div className="font-serif italic font-black text-xl sm:text-2xl text-white leading-tight">
                      Community
                    </div>
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          BOTTOM ACCENT BAR: DISTRICT DIRECTORY - 2026-27 (Seamless with page)
          ========================================================================= */}
      <div className="bg-[#04142e] text-white py-4 px-6 text-center border-t-2 border-amber-400">
        <div className="max-w-xl mx-auto flex items-center justify-center gap-4">
          <span className="h-[1.5px] bg-gradient-to-r from-transparent via-amber-400 to-amber-300 flex-1 max-w-[80px] sm:max-w-[140px]" />
          <span className="text-xs sm:text-sm font-black tracking-[0.25em] text-white uppercase font-sans">
            District Directory - 2026-27
          </span>
          <span className="h-[1.5px] bg-gradient-to-l from-transparent via-amber-400 to-amber-300 flex-1 max-w-[80px] sm:max-w-[140px]" />
        </div>
      </div>

    </div>
  );
};

export default GlobalFrameworkPage;
