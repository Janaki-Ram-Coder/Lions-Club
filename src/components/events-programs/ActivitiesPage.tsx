import React, { useMemo } from 'react';
import { 
  ArrowLeft, 
  Target, 
  CalendarDays, 
  Globe, 
  Users, 
  Star, 
  Calendar, 
  Layers,
  Leaf,
  Eye,
  Sparkles
} from 'lucide-react';
import { PeacePosterContestSection } from './PeacePosterContestSection';
import { NewMembersInductionSection } from './NewMembersInductionSection';

interface ActivitiesPageProps {
  onNavigate: (path: string) => void;
}

interface ServiceGoalItem {
  id: string;
  month: string;
  date: string;
  event: string;
  location?: string;
}

interface FestivalEventItem {
  id: string;
  month: string;
  date: string;
  event: string;
  location?: string;
}

export const ActivitiesPage: React.FC<ActivitiesPageProps> = ({ onNavigate }) => {

  // Exact data from image - Left Column: Service Activity Goals (June 2026 - December 2026)
  const serviceGoalsData: ServiceGoalItem[] = [
    {
      id: 'sg-1',
      month: 'June, 2026',
      date: '1st-5th June',
      event: 'All India Schooling of DGE, at Chennai',
      location: 'Chennai',
    },
    {
      id: 'sg-2',
      month: 'June, 2026',
      date: '14th June',
      event: 'Preparatory Cabinet meeting & Cabinet Schooling at Hotel,Excellency, Bhubaneswar',
      location: 'Bhubaneswar',
    },
    {
      id: 'sg-3',
      month: 'July, 2026',
      date: '1st-3rd July',
      event: 'DGE Seminar, at Hongkong',
      location: 'Hongkong',
    },
    {
      id: 'sg-4',
      month: 'July, 2026',
      date: '3rd-7th July',
      event: 'International Convention at Hongkong',
      location: 'Hongkong',
    },
    {
      id: 'sg-5',
      month: 'August, 2026',
      date: '1st-2nd, August',
      event: 'Cabinet Installation at Hotel Empire, Puri',
      location: 'Puri',
    },
    {
      id: 'sg-6',
      month: 'August, 2026',
      date: '1st-2nd, August',
      event: 'ZC/RC Training at Hotel Empire, Puri',
      location: 'Puri',
    },
    {
      id: 'sg-7',
      month: 'August, 2026',
      date: '1st-2nd, August',
      event: 'PST Training at Hotel Empire, Puri',
      location: 'Puri',
    },
    {
      id: 'sg-8',
      month: 'August, 2026',
      date: '1st-2nd, August',
      event: '1st Cabinet Meeting at Hotel, Empire, Puri',
      location: 'Puri',
    },
    {
      id: 'sg-9',
      month: 'August, 2026',
      date: '25th-26th, August',
      event: 'ZC leadership Academy at Multiple Level, Hotel Mayfair, Bhubaneswar',
      location: 'Bhubaneswar',
    },
    {
      id: 'sg-10',
      month: 'August, 2026',
      date: '26th-27th, August',
      event: '1st Council Meeting, at Hotel Mayfair, Bhubaneswar',
      location: 'Bhubaneswar',
    },
    {
      id: 'sg-11',
      month: 'September 2026',
      date: '12th-13th, September',
      event: 'Annual meeting Lions Council Of India, at Siliguri',
      location: 'Siliguri',
    },
    {
      id: 'sg-12',
      month: 'September 2026',
      date: '23rd-24th, September',
      event: 'Regional Lions Leadership Institute (RLLI), at Hotel Mayfair, Gopalpur',
      location: 'Gopalpur',
    },
    {
      id: 'sg-13',
      month: 'September 2026',
      date: '27th, September',
      event: 'Sight First Conclave at Durgapur',
      location: 'Durgapur',
    },
    {
      id: 'sg-14',
      month: 'September 2026',
      date: '27th, September',
      event: 'First Zonal advisory Committee meeting of 322C4',
      location: '322C4',
    },
    {
      id: 'sg-15',
      month: 'October,2026',
      date: '4th, October',
      event: 'Mission 1.5 Conclave, at Bhubaneswar',
      location: 'Bhubaneswar',
    },
    {
      id: 'sg-16',
      month: 'October,2026',
      date: '11th, October',
      event: '2nd Cabinet meeting at Brahmpur',
      location: 'Brahmpur',
    },
    {
      id: 'sg-17',
      month: 'November 2026',
      date: '15th, November',
      event: 'DLLI',
    },
    {
      id: 'sg-18',
      month: 'November 2026',
      date: '26th-27th, November',
      event: '2nd Council meeting, at Patna',
      location: 'Patna',
    },
    {
      id: 'sg-19',
      month: 'December 2026',
      date: '5th, December',
      event: '2nd Zonal advisory Committee meeting of 322C4',
      location: '322C4',
    },
    {
      id: 'sg-20',
      month: 'December 2026',
      date: '16th-19th, December',
      event: '54rd ISAME Forum, at Kathmandu',
      location: 'Kathmandu',
    },
  ];

  // Exact data from image (Page 46) - Festival Calendar of Events (January 2027 - July 2027)
  const festivalCalendarData: FestivalEventItem[] = [
    {
      id: 'fc-1',
      month: 'January 2027',
      date: '10th, January',
      event: '3rd Cabinet meeting, Similiguda',
      location: 'Similiguda',
    },
    {
      id: 'fc-2',
      month: 'January 2027',
      date: '13th January',
      event: 'Melvin Jones Birthday, Celebration',
      location: 'Worldwide',
    },
    {
      id: 'fc-3',
      month: 'January 2027',
      date: '2nd-3rd February',
      event: '3rd Council Meeting, Ranchi',
      location: 'Ranchi',
    },
    {
      id: 'fc-4',
      month: 'February 2027',
      date: 'Whole month',
      event: 'Honoring PDGs and PPs',
    },
    {
      id: 'fc-5',
      month: 'March, 2027',
      date: '7th March',
      event: '3rd Zonal Advisory Committee Meeting of 322C4',
      location: '322C4',
    },
    {
      id: 'fc-6',
      month: 'March, 2027',
      date: '27th-28th March',
      event: 'Fourth Cabinet Meeting and District Convention, Rayagada',
      location: 'Rayagada',
    },
    {
      id: 'fc-7',
      month: 'April, 2027',
      date: '8th-9th April',
      event: '4th Council meeting, at Kolkata',
      location: 'Kolkata',
    },
    {
      id: 'fc-8',
      month: 'April, 2027',
      date: '10th-11th April',
      event: '54rd Multiple Convention Kolkata',
      location: 'Kolkata',
    },
    {
      id: 'fc-9',
      month: 'April, 2027',
      date: '25th April',
      event: 'World Induction Day',
    },
    {
      id: 'fc-10',
      month: 'May, 2027',
      date: '15th May',
      event: 'PU101 to be submitted',
    },
    {
      id: 'fc-11',
      month: 'June, 2027',
      date: '1st-5th June',
      event: 'All India Schooling, Chennai',
      location: 'Chennai',
    },
    {
      id: 'fc-12',
      month: 'July, 2027',
      date: '2nd-6th July',
      event: '109th International Convention, at Washington D.C',
      location: 'Washington D.C',
    },
  ];

  // Group goals by month to reproduce the clean merged-cell table look
  const groupedGoals = useMemo((): Record<string, ServiceGoalItem[]> => {
    const groups: Record<string, ServiceGoalItem[]> = {};
    serviceGoalsData.forEach((item) => {
      if (!groups[item.month]) {
        groups[item.month] = [];
      }
      groups[item.month].push(item);
    });
    return groups;
  }, []);

  // Group festival calendar by month as well for 100% architectural symmetry
  const groupedFestival = useMemo((): Record<string, FestivalEventItem[]> => {
    const groups: Record<string, FestivalEventItem[]> = {};
    festivalCalendarData.forEach((item) => {
      if (!groups[item.month]) {
        groups[item.month] = [];
      }
      groups[item.month].push(item);
    });
    return groups;
  }, []);

  return (
    <div id="activities-page" className="min-h-screen bg-slate-50 flex flex-col selection:bg-amber-400 selection:text-[#0b1e3b]">
      {/* Top Header Sticky Sub-Navigation */}
      <div className="bg-white/95 backdrop-blur-xs border-b border-slate-200 sticky top-20 z-30 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between">
          <button
            id="back-to-home-btn"
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#061e3d] hover:bg-[#0b2d5a] text-white text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-xs active:scale-95"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>

          <div className="flex items-center gap-2 text-xs font-bold text-[#061e3d]">
            <span className="hidden sm:inline-block px-2.5 py-1 rounded-md bg-blue-50 text-[#0066cc]">
              District Directory 2026-27
            </span>
            <span className="text-slate-400 hidden sm:inline-block">•</span>
            <span className="text-slate-600">Events &amp; Programs</span>
            <span className="text-slate-400 hidden sm:inline-block">•</span>
            <span className="text-amber-600">Activities</span>
          </div>
        </div>
      </div>

      {/* =========================================================================
          HERO BANNER (Full-width edge-to-edge section matching Global Framework)
          ========================================================================= */}
      <section className="bg-gradient-to-br from-[#03142e] via-[#061e3d] to-[#020d20] text-white py-10 sm:py-14 border-b-4 border-amber-400 relative overflow-hidden">
        
        {/* Roaring Lion Head Silhouette Watermark on the Right */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-15 pointer-events-none overflow-hidden flex items-center justify-end">
          <svg viewBox="0 0 200 200" className="w-88 h-88 text-sky-400 fill-current translate-x-10">
            <path d="M100 20 C110 20 120 25 125 35 C135 30 148 35 152 45 C162 45 170 55 170 65 C175 75 172 88 165 95 C170 105 168 118 160 125 C165 135 160 148 150 155 C145 165 132 170 120 170 C110 178 95 180 85 175 C75 180 60 178 50 170 C38 170 25 165 20 155 C10 148 5 135 10 125 C2 118 0 105 5 95 C-2 88 1 75 6 65 C6 55 14 45 24 45 C28 35 41 30 51 35 C56 25 66 20 76 20 C84 15 92 15 100 20 Z" opacity="0.15" />
            <path d="M65,75 C70,60 90,55 110,60 C125,65 140,80 135,100 C130,120 115,130 95,130 C75,130 60,110 65,75 Z" opacity="0.3" />
            <circle cx="85" cy="85" r="5" />
            <circle cx="115" cy="85" r="5" />
            <polygon points="100,95 92,108 108,108" />
          </svg>
        </div>

        {/* Ambient glow */}
        <div className="absolute left-1/4 -top-24 w-96 h-48 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center md:items-start justify-between gap-6 sm:gap-8">
          
          {/* Left: Official Lions Gold & Navy Emblem & Titles */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-6 text-center sm:text-left">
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

            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>OFFICIAL DISTRICT ACTIVITIES &amp; PROGRAM ROADMAP</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-wider text-white uppercase drop-shadow-sm font-sans">
                Lions International
              </h1>
              
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black tracking-wide text-amber-400 uppercase font-sans">
                  District 322C4
                </h2>
                <span className="text-white/40 hidden sm:inline">•</span>
                <span className="text-xs sm:text-sm font-semibold text-blue-200 tracking-wide">
                  Centennial Year 2026 – 2027
                </span>
              </div>

              {/* Pillars */}
              <div className="flex items-center justify-center sm:justify-start gap-2.5 pt-1 text-[11px] sm:text-xs font-bold text-slate-300 tracking-[0.2em] uppercase">
                <span>Service</span>
                <span className="text-amber-400 font-normal">•</span>
                <span>Leadership</span>
                <span className="text-amber-400 font-normal">•</span>
                <span>Fellowship</span>
                <span className="text-amber-400 font-normal">•</span>
                <span>Impact</span>
              </div>
            </div>
          </div>

          {/* Right Slogan: We Serve Together for a Better Tomorrow */}
          <div className="flex items-center gap-4 text-center md:text-right bg-white/5 border border-white/10 rounded-2xl p-4 sm:px-6 backdrop-blur-xs shrink-0">
            <div className="w-1.5 h-16 bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 rounded-full hidden md:block"></div>
            <div>
              <p className="text-xl sm:text-2xl font-serif italic font-black text-white leading-tight drop-shadow-xs">
                “We Serve
              </p>
              <p className="text-lg sm:text-xl font-serif italic font-bold text-amber-300 leading-tight">
                Together for a
              </p>
              <p className="text-xl sm:text-2xl font-serif italic font-black text-white leading-tight drop-shadow-xs">
                Better Tomorrow”
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 1: DISTRICT SCHEDULE & ACTIVITY ROADMAP (Clean borderless layout)
          ========================================================================= */}
      <section id="district-schedule-section" className="py-10 sm:py-14 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Heading */}
          <div className="text-center mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-2 text-amber-600 font-bold text-xs uppercase tracking-widest mb-1.5">
              <span>OFFICIAL DISTRICT DIRECTORY PUBLICATION</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-[#061e3d] uppercase font-sans">
              District Schedule &amp; Activity Roadmap
            </h2>
            <div className="w-24 h-1 bg-amber-400 mx-auto mt-3 rounded-full" />
          </div>

          {/* Content Body: Two Balanced Equal-Width Columns (50% / 50%) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-start">
            
            {/* =========================================================================
                LEFT COLUMN: SERVICE ACTIVITY GOALS (June 2026 – December 2026)
                ========================================================================= */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden flex flex-col h-full">
              
              {/* Header Bar */}
              <div className="bg-[#0b3e77] text-white px-5 py-3.5 flex items-center gap-3.5">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0 shadow-2xs">
                  <Target className="w-4 h-4 text-[#0b3e77]" />
                </div>
                <h3 className="text-base sm:text-lg font-black uppercase tracking-wider text-white font-sans">
                  Service Activity Goals
                </h3>
              </div>

              {/* Table Container */}
              <div className="overflow-x-auto flex-1">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#e8f1fc] text-[#0a386d] font-bold">
                      <th className="py-3 px-4 w-[26%] uppercase text-[11px] sm:text-xs tracking-wider border-r border-slate-200/80">
                        Month
                      </th>
                      <th className="py-3 px-4 w-[30%] uppercase text-[11px] sm:text-xs tracking-wider border-r border-slate-200/80">
                        Date
                      </th>
                      <th className="py-3 px-4 uppercase text-[11px] sm:text-xs tracking-wider">
                        Events
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {(Object.entries(groupedGoals) as [string, ServiceGoalItem[]][]).map(([month, items]) => (
                      <React.Fragment key={month}>
                        {items.map((item, index) => {
                          return (
                            <tr key={item.id} className="hover:bg-blue-50/40 transition-colors bg-white">
                              {/* Merged Month cell */}
                              {index === 0 && (
                                <td 
                                  rowSpan={items.length} 
                                  className="py-3 px-4 font-bold text-[#0a3871] align-top border-r border-slate-100 bg-[#f4f8fd] text-xs sm:text-sm"
                                >
                                  <div className="font-bold tracking-tight">
                                    {month}
                                  </div>
                                </td>
                              )}
                              <td className="py-2.5 px-4 font-medium text-slate-700 border-r border-slate-100 align-middle text-xs sm:text-sm whitespace-nowrap">
                                {item.date}
                              </td>
                              <td className="py-2.5 px-4 text-slate-800 align-middle">
                                <div className="text-xs sm:text-sm font-medium text-slate-900 leading-snug">
                                  {item.event}
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* =========================================================================
                RIGHT COLUMN: FESTIVAL CALENDAR & ONE MULTIPLE ONE ACTIVITY
                ========================================================================= */}
            <div className="flex flex-col gap-6">
              
              {/* 1. FESTIVAL CALENDAR OF EVENTS TABLE (Jan 2027 – July 2027) */}
              <div className="bg-white rounded-2xl shadow-sm overflow-hidden flex flex-col">
                
                {/* Header Bar */}
                <div className="bg-[#0b3e77] text-white px-5 py-3.5 flex items-center gap-3.5">
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0 shadow-2xs">
                    <CalendarDays className="w-4 h-4 text-[#0b3e77]" />
                  </div>
                  <h3 className="text-base sm:text-lg font-black uppercase tracking-wider text-white font-sans">
                    Festival Calendar of Events
                  </h3>
                </div>

                {/* Table Container */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-[#e8f1fc] text-[#0a386d] font-bold">
                        <th className="py-3 px-4 w-[26%] uppercase text-[11px] sm:text-xs tracking-wider border-r border-slate-200/80">
                          Month
                        </th>
                        <th className="py-3 px-4 w-[30%] uppercase text-[11px] sm:text-xs tracking-wider border-r border-slate-200/80">
                          Date
                        </th>
                        <th className="py-3 px-4 uppercase text-[11px] sm:text-xs tracking-wider">
                          Event
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {(Object.entries(groupedFestival) as [string, FestivalEventItem[]][]).map(([month, items]) => (
                        <React.Fragment key={month}>
                          {items.map((item, index) => {
                            return (
                              <tr key={item.id} className="hover:bg-blue-50/40 transition-colors bg-white">
                                {/* Merged Month cell */}
                                {index === 0 && (
                                  <td 
                                    rowSpan={items.length} 
                                    className="py-3 px-4 font-bold text-[#0a3871] align-top border-r border-slate-100 bg-[#f4f8fd] text-xs sm:text-sm"
                                  >
                                    <div className="font-bold tracking-tight">
                                      {month}
                                    </div>
                                  </td>
                                )}
                                <td className="py-2.5 px-4 font-medium text-slate-700 border-r border-slate-100 align-middle text-xs sm:text-sm whitespace-nowrap">
                                  {item.date || '—'}
                                </td>
                                <td className="py-2.5 px-4 text-slate-800 align-middle">
                                  <div className="text-xs sm:text-sm font-medium text-slate-900 leading-snug">
                                    {item.event}
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </React.Fragment>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 2. ONE MULTIPLE ONE ACTIVITY 2026-27 */}
              <div className="bg-white rounded-2xl shadow-sm overflow-hidden flex flex-col">
                
                {/* Header */}
                <div className="bg-[#0b3e77] text-white px-5 py-3.5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0 shadow-2xs overflow-hidden p-0.5">
                      <img 
                        src="/images/Logo-LCI-Transparant.png" 
                        alt="Lion" 
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div>
                      <div className="text-[10px] sm:text-xs font-bold text-amber-300 uppercase tracking-widest">
                        Lions International MD 322
                      </div>
                      <h4 className="text-sm sm:text-base font-black uppercase tracking-wider text-white">
                        One Multiple One Activity 2026-27
                      </h4>
                    </div>
                  </div>
                  <span className="hidden sm:inline-block px-3 py-1 bg-white/10 rounded-full text-[11px] font-semibold text-blue-100 uppercase tracking-wider">
                    Weeks of Service
                  </span>
                </div>

                {/* Subheader banner */}
                <div className="bg-[#082b54] text-amber-400 py-2.5 px-5 text-center text-xs sm:text-sm font-black tracking-wider uppercase">
                  Three Weeks, Three Powerful Causes
                </div>

                {/* Card Body: 3 Structured Causes with their exact dates */}
                <div className="p-4 sm:p-6">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    
                    {/* 1. VISION */}
                    <div className="bg-[#f0f6fd] rounded-xl p-4 flex flex-col items-center text-center shadow-2xs">
                      <div className="w-11 h-11 rounded-xl bg-blue-100 text-[#0b4d8c] flex items-center justify-center mb-2">
                        <Eye className="w-5 h-5 text-[#0b4d8c]" />
                      </div>
                      <span className="text-xs font-black tracking-widest text-[#0a386d] uppercase mb-0.5">
                        VISION
                      </span>
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                        Week of Service
                      </span>
                      <div className="text-xs font-extrabold text-[#0a2e5c] flex items-center gap-1.5 justify-center mt-1 bg-white px-2.5 py-1 rounded-lg shadow-2xs w-full">
                        <Calendar className="w-3.5 h-3.5 text-[#0066cc] shrink-0" />
                        <span>Oct 8–18, 2026</span>
                      </div>
                    </div>

                    {/* 2. YOUTH */}
                    <div className="bg-[#fdf9f0] rounded-xl p-4 flex flex-col items-center text-center shadow-2xs">
                      <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-2">
                        <Users className="w-5 h-5 text-amber-800" />
                      </div>
                      <span className="text-xs font-black tracking-widest text-amber-900 uppercase mb-0.5">
                        YOUTH
                      </span>
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                        Week of Service
                      </span>
                      <div className="text-xs font-extrabold text-[#0a2e5c] flex items-center gap-1.5 justify-center mt-1 bg-white px-2.5 py-1 rounded-lg shadow-2xs w-full">
                        <Calendar className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                        <span>Feb 13–21, 2027</span>
                      </div>
                    </div>

                    {/* 3. ENVIRONMENT */}
                    <div className="bg-[#f0fdf4] rounded-xl p-4 flex flex-col items-center text-center shadow-2xs">
                      <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-2">
                        <Leaf className="w-5 h-5 text-emerald-800" />
                      </div>
                      <span className="text-xs font-black tracking-widest text-emerald-900 uppercase mb-0.5">
                        ENVIRONMENT
                      </span>
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                        Week of Service
                      </span>
                      <div className="text-xs font-extrabold text-[#0a2e5c] flex items-center gap-1.5 justify-center mt-1 bg-white px-2.5 py-1 rounded-lg shadow-2xs w-full">
                        <Calendar className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                        <span>May 29–Jun 6, 2027</span>
                      </div>
                    </div>

                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* Bottom Slogan Footer Bar */}
          <div className="bg-[#0b3e77] text-white py-4 px-6 text-center rounded-2xl shadow-xs mt-8">
            <div className="max-w-4xl mx-auto flex items-center justify-center gap-3 sm:gap-6 flex-wrap text-xs sm:text-sm font-black tracking-[0.18em] uppercase">
              <span className="w-10 h-0.5 bg-blue-300/60 hidden sm:inline-block"></span>
              <span className="text-white">Stronger Clubs</span>
              <span className="text-blue-300/80 font-normal">|</span>
              <span className="text-white">Brighter Communities</span>
              <span className="text-blue-300/80 font-normal">|</span>
              <span className="text-white">A Greater Tomorrow</span>
              <span className="w-10 h-0.5 bg-blue-300/60 hidden sm:inline-block"></span>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 2: PEACE POSTER CONTEST (Full width integrated section)
          ========================================================================= */}
      <PeacePosterContestSection />

      {/* =========================================================================
          SECTION 3: NEW MEMBERS INDUCTION (Full width integrated section)
          ========================================================================= */}
      <NewMembersInductionSection />

    </div>
  );
};

export default ActivitiesPage;
