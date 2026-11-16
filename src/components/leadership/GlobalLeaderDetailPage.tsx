import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { GlobalLeader, GLOBAL_LEADERS } from '../../data/globalLeadersData';

interface GlobalLeaderDetailPageProps {
  leaderId?: string;
  onNavigate: (path: string) => void;
}

export const GlobalLeaderDetailPage: React.FC<GlobalLeaderDetailPageProps> = ({
  leaderId = 'mark-s-lyon',
  onNavigate,
}) => {
  // Resolve leader with aliasing for various ID variants
  const leader: GlobalLeader =
    GLOBAL_LEADERS.find((l) => l.id === leaderId) ||
    (leaderId === 'suraj-bagla' || leaderId === 'suraj-kumar-bagla'
      ? GLOBAL_LEADERS.find((l) => l.id === 'subhash-babu')
      : undefined) ||
    (leaderId === 'robert-rettby'
      ? GLOBAL_LEADERS.find((l) => l.id === 'c-robert-rettby')
      : undefined) ||
    (leaderId === 'manoj-shah'
      ? GLOBAL_LEADERS.find((l) => l.id === 'dr-manoj-shah')
      : undefined) ||
    GLOBAL_LEADERS[0];

  // Helper functions for consistent executive presentation
  const getLeaderRole = (l: GlobalLeader): string => {
    if (l.id === 'mark-s-lyon') return 'INTERNATIONAL PRESIDENT';
    if (l.id === 'a-p-singh') return 'IMM. PAST INTERNATIONAL PRESIDENT & LCIF CHAIRPERSON';
    if (l.id === 'dr-manoj-shah') return 'INTERNATIONAL FIRST VICE PRESIDENT';
    if (l.id === 'tony-benbow') return 'INTERNATIONAL SECOND VICE PRESIDENT';
    if (l.id === 'c-robert-rettby' || l.id === 'robert-rettby') return 'INTERNATIONAL THIRD VICE PRESIDENT';
    if (l.id === 'subhash-babu' || l.id === 'suraj-kumar-bagla' || l.id === 'suraj-bagla') return 'INTERNATIONAL DIRECTOR';
    return l.roleShort || l.eyebrow || l.roleBadge || 'LIONS INTERNATIONAL LEADER';
  };

  const getLeaderName = (l: GlobalLeader): string => {
    if (l.id === 'mark-s-lyon') return 'MARK S. LYON';
    if (l.id === 'a-p-singh') return 'A. P. SINGH';
    if (l.id === 'dr-manoj-shah') return 'DR. MANOJ SHAH';
    if (l.id === 'tony-benbow') return 'TONY BENBOW';
    if (l.id === 'c-robert-rettby' || l.id === 'robert-rettby') return 'ROBERT RETTBY';
    if (l.id === 'subhash-babu' || l.id === 'suraj-kumar-bagla' || l.id === 'suraj-bagla') return 'SURAJ KUMAR BAGLA';
    return (l.displayNameHeader || l.name).replace(/,\s*\([^)]+\)/, '').toUpperCase();
  };

  const getLeaderCountry = (l: GlobalLeader): string => {
    if (l.id === 'mark-s-lyon') return '(USA)';
    if (l.id === 'a-p-singh') return '(India)';
    if (l.id === 'dr-manoj-shah') return '(India)';
    if (l.id === 'tony-benbow') return '(Australia)';
    if (l.id === 'c-robert-rettby' || l.id === 'robert-rettby') return '(Switzerland)';
    if (l.id === 'subhash-babu' || l.id === 'suraj-kumar-bagla' || l.id === 'suraj-bagla') return '(India)';
    if (l.country) return l.country.startsWith('(') ? l.country : `(${l.country})`;
    return '(Global)';
  };

  const getLeaderImage = (l: GlobalLeader): string => {
    if (l.id === 'dr-manoj-shah') return 'images/leaders/manoj-shah-hq.jpg';
    if (l.id === 'subhash-babu' || l.id === 'suraj-kumar-bagla' || l.id === 'suraj-bagla') return 'images/SURAJ KUMAR BAGLA.png';
    return l.image;
  };

  const getFallbackImage = (l: GlobalLeader): string => {
    if (l.id === 'mark-s-lyon') return 'images/leaders/mark-s-lyon-hq.png';
    if (l.id === 'dr-manoj-shah') return 'images/leaders/manoj-shah.jpg';
    if (l.id === 'subhash-babu' || l.id === 'suraj-kumar-bagla' || l.id === 'suraj-bagla') return 'images/leaders/suraj-bagla.png';
    if (l.id === 'c-robert-rettby' || l.id === 'robert-rettby') return 'images/leaders/robert-rettby.jpg';
    return 'images/Logo-LCI-Transparant.png';
  };

  // Verbatim paragraphs from leader data
  const bioParagraphs: string[] =
    (leader.fullBioParagraphs && leader.fullBioParagraphs.length > 0)
      ? leader.fullBioParagraphs
      : (leader.fullMessage?.paragraphs && leader.fullMessage.paragraphs.length > 0)
        ? leader.fullMessage.paragraphs
        : [leader.bioP1, leader.bioP2, leader.bioP3].filter(Boolean) as string[];

  const leaderRole = getLeaderRole(leader);
  const leaderName = getLeaderName(leader);
  const leaderCountry = getLeaderCountry(leader);
  const leaderImage = getLeaderImage(leader);
  const fallbackImage = getFallbackImage(leader);

  return (
    <div id={`${leader.id}-detail-page`} className="min-h-screen bg-[#fcfcfd] flex flex-col selection:bg-amber-400 selection:text-[#0b1e3b]">
      {/* Top Header Navigation Bar (Identical across all leader profiles) */}
      <header className="bg-[#051833] text-white border-b-2 border-amber-400 sticky top-0 z-40 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 sm:h-20">
          {/* Left: Lions Logo + LIONS INTERNATIONAL DISTRICT 322C4 */}
          <div 
            onClick={() => onNavigate('/')} 
            className="flex items-center gap-3.5 cursor-pointer group"
            role="button"
            tabIndex={0}
            aria-label="Return to homepage"
          >
            <img
              src="images/Logo-LCI-Transparant.png"
              alt="Lions International Logo"
              className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = 'images/Logo-LCI-Transparant.png';
              }}
            />
            <div className="flex flex-col">
              <span className="font-serif font-black text-sm sm:text-base md:text-lg tracking-wider uppercase text-white leading-tight">
                LIONS INTERNATIONAL
              </span>
              <span className="font-sans font-semibold text-[11px] sm:text-xs tracking-widest uppercase text-slate-200">
                DISTRICT 322C4
              </span>
            </div>
          </div>

          {/* Right: Golden Cursive "We Serve" */}
          <div 
            className="flex items-center cursor-pointer" 
            onClick={() => onNavigate('/global-voices')}
            role="button"
            tabIndex={0}
            aria-label="View all global leadership messages"
          >
            <span className="font-serif italic font-extrabold text-amber-300 text-2xl sm:text-3xl md:text-4xl select-none drop-shadow-sm tracking-wide">
              We Serve
            </span>
          </div>
        </div>
      </header>

      {/* Executive Profile Hero Section with Subtle Lion Line-Art Background Watermark */}
      <section className="relative bg-white pt-6 pb-8 sm:pt-8 sm:pb-12 md:pb-14 overflow-hidden border-b border-slate-100">
        {/* Subtle lion watermark in the background center */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-10 overflow-hidden">
          <img
            src="images/lion-portrait.jpg"
            alt=""
            className="w-96 sm:w-[500px] md:w-[600px] h-auto object-cover filter contrast-125 mix-blend-multiply"
          />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Top-Left Back to International Leadership Button */}
          <div className="mb-6 flex justify-start">
            <button
              type="button"
              id="back-to-leadership-top-btn"
              onClick={() => onNavigate('/global-voices')}
              className="inline-flex items-center justify-center gap-2.5 bg-[#061834] hover:bg-[#0b244d] text-white border-2 border-amber-400 rounded-full px-6 py-2.5 text-xs sm:text-sm font-bold shadow-md transition-all cursor-pointer group active:scale-95"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-amber-300" />
              <span>Back to International Leadership</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column: Role Pill, Name, Country, and Gold Logo Divider */}
            <div className="lg:col-span-8 space-y-2 sm:space-y-3">
              {/* Gold bar + Role */}
              <div className="flex items-center gap-3">
                <span className="w-12 sm:w-16 h-1 bg-amber-500 rounded-full inline-block flex-shrink-0" />
                <span className="text-xs sm:text-sm md:text-base font-bold uppercase tracking-wider text-[#0b2553]">
                  {leaderRole}
                </span>
              </div>

              {/* Name */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-black uppercase text-[#0b2553] tracking-wide leading-none pt-1">
                {leaderName}
              </h1>

              {/* Country */}
              {leaderCountry && (
                <p className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-amber-600">
                  {leaderCountry}
                </p>
              )}

              {/* Gold Lines with Lions Logo Centered */}
              <div className="flex items-center gap-3 max-w-md pt-2 sm:pt-3">
                <span className="flex-1 h-1 bg-amber-400 rounded-full" />
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full p-0.5 flex items-center justify-center flex-shrink-0">
                  <img
                    src="images/Logo-LCI-Transparant.png"
                    alt="Lions Logo"
                    className="w-full h-full object-contain drop-shadow-xs"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = 'images/Logo-LCI-Transparant.png';
                    }}
                  />
                </div>
                <span className="flex-1 h-1 bg-amber-400 rounded-full" />
              </div>
            </div>

            {/* Right Column: Framed Portrait of the Leader with Angular Ribbon Graphic */}
            <div className="lg:col-span-4 flex justify-center lg:justify-end relative">
              {/* Diagonal gold corner accent band matching the reference layout */}
              <div className="absolute -bottom-2 -right-2 sm:-bottom-3 sm:-right-3 w-40 h-24 bg-amber-400 transform rotate-12 rounded-lg opacity-90 hidden sm:block pointer-events-none" />
              
              <div className="relative z-10 w-56 sm:w-64 md:w-72 aspect-[4/4.8] rounded-2xl overflow-hidden border-2 border-slate-700/80 shadow-2xl bg-slate-900 group">
                <img
                  src={leaderImage}
                  alt={leader.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-102"
                  loading="eager"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = fallbackImage;
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Message Container with Golden Border (Identical across all leader profiles) */}
      <main className="flex-1 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="rounded-3xl border-2 border-amber-300 bg-white shadow-xs p-6 sm:p-10 md:p-12 relative">
            {/* Message Header with Pencil Icon & Gold Line */}
            <div className="pb-3">
              <div className="flex items-center gap-2.5">
                <span className="text-xl sm:text-2xl text-amber-500" aria-hidden="true">✏️</span>
                <h2 className="text-lg sm:text-xl font-black uppercase tracking-widest text-[#0b2553]">
                  MESSAGE
                </h2>
              </div>
              {/* Full Width Gold Divider Line */}
              <div className="w-full h-0.5 bg-amber-300 mt-2.5 mb-6 sm:mb-8" />
            </div>

            {/* Verbatim Paragraphs in Accurate Order */}
            <div className="space-y-4 sm:space-y-5 text-slate-800 text-sm sm:text-base leading-relaxed text-justify sm:text-left">
              {bioParagraphs.map((para, idx) => (
                <p key={idx}>
                  {para}
                </p>
              ))}
            </div>

            {/* Closing Sign-off if present */}
            {leader.fullMessage?.closing && (
              <div className="mt-8 pt-6 border-t border-slate-100">
                <div className="text-slate-700 text-sm font-serif italic whitespace-pre-line leading-relaxed">
                  {leader.fullMessage.closing}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Bottom District Directory Banner (Identical across all leader profiles) */}
      <footer className="relative bg-[#051833] text-white overflow-hidden border-t-2 border-amber-400 py-4 sm:py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Left Logo */}
          <div className="flex items-center">
            <img
              src="images/Logo-LCI-Transparant.png"
              alt="Lions Logo"
              className="w-10 h-10 sm:w-12 sm:h-12 object-contain opacity-95"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = 'images/Logo-LCI-Transparant.png';
              }}
            />
          </div>

          {/* Center Gold Line & District Directory */}
          <div className="flex items-center gap-3 sm:gap-6 text-center">
            <span className="w-10 sm:w-20 md:w-28 h-0.5 bg-amber-400/80" />
            <span className="text-xs sm:text-sm md:text-base font-serif font-bold tracking-widest text-[#fde047] uppercase whitespace-nowrap">
              DISTRICT DIRECTORY • 2026-27
            </span>
            <span className="w-10 sm:w-20 md:w-28 h-0.5 bg-amber-400/80" />
          </div>

          {/* Right Logo */}
          <div className="flex items-center">
            <img
              src="images/Logo-LCI-Transparant.png"
              alt="Lions Logo"
              className="w-10 h-10 sm:w-12 sm:h-12 object-contain opacity-95"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = 'images/Logo-LCI-Transparant.png';
              }}
            />
          </div>
        </div>
      </footer>
    </div>
  );
};
