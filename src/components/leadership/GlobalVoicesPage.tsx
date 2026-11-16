import React from 'react';
import { ArrowLeft, Home } from 'lucide-react';
import { GLOBAL_LEADERS } from '../../data/globalLeadersData';
import { GlobalLeaderCard } from './GlobalLeaderCard';

interface GlobalVoicesPageProps {
  onNavigate: (path: string) => void;
}

export const GlobalVoicesPage: React.FC<GlobalVoicesPageProps> = ({ onNavigate }) => {
  return (
    <div id="global-voices-page" className="min-h-screen bg-slate-50/60 flex flex-col selection:bg-amber-400 selection:text-[#0b1e3b]">
      {/* Sticky Top Navigation Bar */}
      <div className="bg-white border-b border-slate-200 sticky top-20 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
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
            <span className="text-slate-600">Global Voices</span>
            <span className="text-slate-300">/</span>
            <span className="text-[#0b1e3b] font-bold">International Leadership Messages</span>
          </nav>
        </div>
      </div>

      {/* Hero Banner: Single Header for the Whole Section */}
      <header className="relative bg-[#061733] text-white py-12 sm:py-16 md:py-20 overflow-hidden border-b border-slate-800 shadow-md">
        {/* Roaring Lion Watermark / Art on Right */}
        <div className="absolute right-0 top-0 bottom-0 w-full sm:w-2/3 md:w-1/2 pointer-events-none opacity-20 overflow-hidden flex items-center justify-end">
          <img
            src="images/lion-portrait.jpg"
            alt=""
            className="h-full w-auto object-cover mix-blend-luminosity filter brightness-125"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        </div>

        {/* Script "We Serve" on Right */}
        <div className="hidden md:block absolute right-12 lg:right-24 bottom-6 lg:bottom-8 select-none pointer-events-none -rotate-6">
          <span className="font-serif italic font-extrabold text-amber-400/90 text-4xl lg:text-5xl drop-shadow-md tracking-wider">
            We Serve
          </span>
        </div>

        {/* Banner Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Pill / Accent */}
          <div className="flex items-center gap-2 mb-3">
            <span className="w-8 h-1 bg-amber-400 rounded-full inline-block" />
            <span className="text-amber-400 font-bold uppercase tracking-wider text-xs sm:text-sm">
              GLOBAL VOICES
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-serif text-white tracking-tight leading-tight">
            International Leadership <span className="text-amber-400">Messages</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-3 text-slate-300 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed">
            Inspiring words from global leaders, guiding us towards a stronger and more compassionate tomorrow.
          </p>
        </div>
      </header>

      {/* Single Continuous Section for all 6 Presidents & Global Leaders */}
      <main id="international-leadership-messages" className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Continuous List of the Leaders */}
        <div className="space-y-6 sm:space-y-8">
          {GLOBAL_LEADERS.map((leader) => (
            <GlobalLeaderCard
              key={leader.id}
              leader={leader}
              onSelect={(l) => onNavigate(`/global-voices/${l.id}`)}
            />
          ))}
        </div>

        {/* Bottom Navigation / Return Button */}
        <div className="mt-12 sm:mt-16 pt-8 border-t border-slate-200/80 flex items-center justify-center">
          <button
            id="bottom-back-btn"
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-slate-300 hover:border-slate-400 bg-white hover:bg-slate-100 text-[#0b1e3b] text-sm font-bold shadow-xs hover:shadow-md transition-all cursor-pointer active:scale-95"
          >
            <ArrowLeft className="w-4 h-4 text-amber-500" />
            <span>Back to Main Page</span>
          </button>
        </div>
      </main>
    </div>
  );
};
