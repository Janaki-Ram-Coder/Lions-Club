import React from 'react';
import { ArrowLeft, Home } from 'lucide-react';
import { CouncilLeaderHeroBanner } from './CouncilLeaderHeroBanner';
import { CouncilOfficersSection } from './CouncilOfficersSection';
import { ImmediatePastDistrictGovernorSection } from './ImmediatePastDistrictGovernorSection';
import { DistrictGovernorSection } from './DistrictGovernorSection';
import { FirstViceDistrictGovernorSection } from './FirstViceDistrictGovernorSection';
import { SecondViceDistrictGovernorSection } from './SecondViceDistrictGovernorSection';
import { Multiple322DistrictsSection } from './Multiple322DistrictsSection';

interface PastCouncilLeadersPageProps {
  onNavigate: (path: string) => void;
}

export const PastCouncilLeadersPage: React.FC<PastCouncilLeadersPageProps> = ({ onNavigate }) => {
  return (
    <div id="past-council-leaders-page" className="min-h-screen bg-white flex flex-col selection:bg-amber-400 selection:text-[#0b1e3b]">
      {/* Top Navigation Bar: Back to Main Page & Breadcrumbs */}
      <div className="bg-white border-b border-slate-200 sticky top-20 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3">
          {/* Back to Main Page Button */}
          <button
            id="back-to-home-btn"
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#0b1e3b] hover:bg-[#07152b] text-white text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-xs active:scale-95"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Main Page</span>
          </button>

          {/* Breadcrumb Trail */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 font-medium">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="hover:text-[#0b1e3b] flex items-center gap-1 cursor-pointer transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>
            <span className="text-slate-300">/</span>
            <span className="text-slate-500">Leadership</span>
            <span className="text-slate-300">/</span>
            <span className="text-[#0b1e3b] font-semibold">Council and Leaders</span>
          </nav>
        </div>
      </div>

      {/* Top Section: Official Header Banner */}
      <CouncilLeaderHeroBanner />

      {/* Main Content Area */}
      <main className="flex-1 w-full space-y-4 sm:space-y-6 pb-12">
        {/* 1. Council Officers Section */}
        <CouncilOfficersSection showHeaderBanner={false} />

        {/* 2. Immediate Past District Governor (2025-26) Profile & Message Section */}
        <ImmediatePastDistrictGovernorSection onNavigate={onNavigate} />

        {/* 3. District Governor (2026-27) Profile & Message Section */}
        <DistrictGovernorSection onNavigate={onNavigate} />

        {/* 4. First Vice District Governor (2026-27) Profile & Message Section */}
        <FirstViceDistrictGovernorSection onNavigate={onNavigate} />

        {/* 5. Second Vice District Governor (2025-26) Profile & Message Section */}
        <SecondViceDistrictGovernorSection onNavigate={onNavigate} />

        {/* 6. Areas of Different Districts of Multiple 322 Section */}
        <Multiple322DistrictsSection onNavigate={onNavigate} showHeaderBanner={false} />
      </main>
    </div>
  );
};

