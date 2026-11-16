import React, { useState } from 'react';
import {
  ArrowLeft,
  Home,
  ChevronRight,
  ChevronDown,
  ArrowRight,
  X,
  Compass,
  Award,
  Calendar,
  MapPin,
  Globe,
  FileText,
  Eye,
  Target,
} from 'lucide-react';

interface HeritageFoundationPageProps {
  onNavigate: (path: string) => void;
}

// Milestone interface for Section 1: "His Legacy"
interface FounderMilestone {
  year: string;
  title: string;
  desc: string;
}

// Milestone interface for Section 2: "History of Lionism"
interface HistoryMilestone {
  year: string;
  text: string;
}

export const HeritageFoundationPage: React.FC<HeritageFoundationPageProps> = ({ onNavigate }) => {
  // Mobile accordion state for Founder of Lionism -> His Legacy
  const [expandedFounderMilestones, setExpandedFounderMilestones] = useState<{ [key: string]: boolean }>({
    '1917': true,
  });

  // Modal for "Learn More About Lions" (Birthplace)
  const [isBirthplaceModalOpen, setIsBirthplaceModalOpen] = useState(false);

  const toggleFounderMilestone = (year: string) => {
    setExpandedFounderMilestones((prev) => ({
      ...prev,
      [year]: !prev[year],
    }));
  };

  // Section 1: His Legacy Milestones
  const founderMilestones: FounderMilestone[] = [
    {
      year: '1917',
      title: 'Lions Clubs International',
      desc: 'In 1917 after pursuing this thought for four years they formed what is now known as LIONS CLUBS INTERNATIONAL with 27 clubs from around the United States.',
    },
    {
      year: '1920',
      title: 'International Association',
      desc: 'The Association became international in 1920, when the Lions of Detroit, chartered the Windsor Ontario Lions Club in Canada.',
    },
    {
      year: '1950',
      title: 'Title of Secretary General',
      desc: 'In 1950, Melvin Jones was conferred the title of SECRETARY GENERAL of LIONS INTERNATIONAL for life.',
    },
    {
      year: '1961',
      title: "Founder's Philosophy",
      desc: 'Since that time Lions organizations have grown to over 1.45 million members in over 49,000 clubs. Melvin Jones, the founder of this great service organization, died in 1961. His philosophy of life, "You can\'t get very far until you start doing something for somebody else," lives in our motto "WE SERVE."',
    },
    {
      year: '1999',
      title: 'Melvin Jones Memorial',
      desc: 'In 1961 the International Board of Directors proclaimed January 13 (the birthday of our founder, Melvin Jones) as a day of memory each year through out the world of Lionism. Founder\'s and Rededication month traditionally observed in January, shall thereafter be designated as Melvin Jones Memorial month.',
    },
  ];

  // Section 2: History of Lionism Milestones
  const historyMilestones: HistoryMilestone[] = [
    {
      year: '1917',
      text: 'The International Association of Lions Clubs began as the dream of Chicago business man Melvin Jones. He believed that local business Clubs should expand their horizons from purely professional concerns to the betterment of their communities and the world at large. Jones’s own group, the Business Circle of Chicago, agreed.',
    },
    {
      year: '1917',
      text: 'After contacting similar groups around the country, an organizational meeting was held on June 7, 1917, at the Lasalle Hotel in Chicago. The new group took the name from one of the groups invited, the “Association of Lions Clubs” and a national convention was held in Dallas in October of that year. A constitution, bye laws, objects and code of ethics were approved. Among the official objects adopted in those early years was one which read, “No Club shall hold out the financial betterment of its members as its object.” This object was the beginning of unselfish service to others and has remained one of the Association’s main tenets ever since.',
    },
    {
      year: '1920',
      text: 'Just three years after its formation, the organization became International when the first Club in Canada was chartered in 1920. Major International expansion continue as clubs were established, particularly throughout Europe, Asia and Africa during the 1950s and 60s. Perhaps the single event having the greatest impact on the Association’s service commitment occurred in 1925, when Helen Keller addressed the Lions at their International Convention in Cedar Point, Ohio USA. It was there that she challenged Lions to become “knights of the blind in the crusade against darkness.”',
    },
    {
      year: '1990',
      text: 'In 1990, Lions launched their most aggressive sight preservation effort, SightFirst. The More than US$140 million-plus programme strives to rid the world of preventable and reversible blindness by closing the gap between existing health care services and those that remain desperately needed. Broadening its role in International understanding, the Association helped the United Nations form the Non Governmental Organisation sections in 1945, and continues to hold consultative status till today.',
    },
    {
      year: 'Today',
      text: 'Since those first years, the Association has grown to include 1.45 million men and women in more than 49,000 Clubs located in 210 countries and geographical areas.',
    },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col selection:bg-amber-400 selection:text-[#0b1e3b]">
      {/* 0. Top Navigation Bar: Back to Main Page & Breadcrumbs */}
      <div className="bg-white border-b border-slate-200 sticky top-20 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
          {/* Back to Main Page Button */}
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#0b1e3b] hover:bg-[#07152b] text-white text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-xs active:scale-95"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Main Page</span>
          </button>

          {/* Breadcrumb Trail */}
          <nav className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 font-medium">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="hover:text-[#0b1e3b] flex items-center gap-1 cursor-pointer transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>
            <span className="text-slate-300">/</span>
            <span className="text-slate-500">About Us</span>
            <span className="text-slate-300">/</span>
            <span className="text-[#0b1e3b] font-semibold">Heritage and Foundation</span>
          </nav>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SECTION 1: FOUNDER OF LIONISM (FIRST SECTION) */}
      {/* ========================================================================= */}
      <section id="founder" className="scroll-mt-32">
        {/* Banner */}
        <div className="relative bg-[#061733] text-white py-8 sm:py-10 overflow-hidden border-b border-slate-800 shadow-md">
          <div className="absolute -right-10 -bottom-12 md:right-16 md:-bottom-16 w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 pointer-events-none opacity-10 select-none overflow-hidden">
            <img
              src="images/Logo-LCI-Transparant.png"
              alt="Lions Emblem Watermark"
              className="w-full h-full object-contain filter invert"
            />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 sm:gap-8">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-6 sm:w-8 h-1 bg-amber-400 rounded-full inline-block" />
                  <span className="text-xs font-bold tracking-widest text-slate-200 uppercase">
                    ABOUT US
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight">
                  Founder of Lionism
                </h1>

                <p className="text-xs sm:text-sm md:text-base text-slate-300 font-sans mt-3 leading-relaxed max-w-xl">
                  A visionary leader, a man of integrity, and the founder of a global movement for service — Melvin Jones.
                </p>
              </div>

              <div className="shrink-0 flex flex-col items-start md:items-end self-start md:self-center pt-2 md:pt-0">
                <div className="text-left md:text-right transform md:-rotate-3">
                  <span className="font-['Caveat',cursive] text-3xl sm:text-4xl lg:text-5xl font-bold text-amber-300 leading-tight block drop-shadow-sm tracking-wide">
                    Service<br />Builds a<br />Better World
                  </span>
                  <div className="w-24 sm:w-32 h-1 bg-amber-400 rounded-full mt-1.5 md:ml-auto transform -rotate-1" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Founder Body */}
        <div className="py-8 sm:py-10 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left: Melvin Jones Portrait Card */}
              <div className="lg:col-span-3 w-full flex justify-center lg:justify-start">
                <div className="w-full max-w-[260px] sm:max-w-[280px] lg:max-w-none rounded-2xl p-1 bg-[#071a38] border-2 border-amber-400 shadow-xl overflow-hidden flex flex-col">
                  <div className="rounded-xl overflow-hidden bg-slate-900 aspect-3/4 w-full relative group flex items-center justify-center">
                    <img
                      src="images/melvin-jones.jpg"
                      alt="Melvin Jones - Founder of Lionism"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 filter drop-shadow-md"
                      onError={(e) => {
                        const target = e.currentTarget;
                        if (target.getAttribute('src') !== '/images/melvin-jones.jpg') {
                          target.src = '/images/melvin-jones.jpg';
                        }
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  </div>
                  <div className="py-2.5 bg-[#071a38] text-center">
                    <span className="text-white font-bold tracking-widest text-xs uppercase font-sans">
                      MELVIN JONES
                    </span>
                  </div>
                </div>
              </div>

              {/* Middle: The Inspiring Journey */}
              <div className="lg:col-span-6 space-y-3 sm:space-y-4">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-1 bg-amber-400 rounded-full inline-block" />
                  <span className="text-xs font-bold tracking-wider text-amber-600 uppercase">
                    THE INSPIRING JOURNEY
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#0b1e3b] tracking-tight">
                  Melvin Jones
                </h2>

                <p className="text-xs sm:text-sm md:text-base text-slate-700 leading-relaxed text-justify sm:text-left">
                  Melvin Jones was born on January 13, 1879, at Fort Thomas Arizona at a time when the west remained unsettled because the Apache Indians were making their last stand against the White man’s encroachment on their land. At the age of 33 he was the sole owner of his own insurance agency in Chicago, Illinois and became a member of the local business circle. After two years, he felt that as influential MELVIN JONES businessmen, their talents could be better utilized in other areas of community life.
                </p>
              </div>

              {/* Right: Quote Card */}
              <div className="lg:col-span-3 w-full">
                <div className="bg-[#f0f6ff] border border-blue-100 rounded-2xl p-6 sm:p-7 relative text-center shadow-xs flex flex-col items-center justify-center min-h-[220px]">
                  <div className="text-4xl font-serif text-[#0b1e3b] font-bold leading-none mb-2 select-none opacity-80">
                    “
                  </div>
                  <blockquote className="font-serif italic text-sm sm:text-base md:text-lg text-[#0b1e3b] font-medium leading-relaxed">
                    You can’t get very far until you start doing something for somebody else.
                  </blockquote>
                  <div className="w-8 h-0.5 bg-amber-400 rounded-full my-3" />
                  <cite className="not-italic text-xs font-bold tracking-wider text-[#0b1e3b] uppercase">
                    – MELVIN JONES
                  </cite>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* His Legacy Timeline */}
        <div className="py-8 sm:py-10 bg-[#f8fafc] border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 mb-8 sm:mb-10">
              <span className="w-6 h-1 bg-amber-400 rounded-full inline-block" />
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0b1e3b] tracking-tight">
                His Legacy
              </h2>
            </div>

            {/* Desktop View: Horizontal Timeline */}
            <div className="hidden md:block relative">
              <div className="absolute top-6 left-6 right-6 h-0.5 bg-slate-200 -z-0" />
              <div className="grid grid-cols-5 gap-4 lg:gap-6 relative z-10">
                {founderMilestones.map((milestone) => (
                  <div key={milestone.year} className="flex flex-col items-start text-left">
                    <div className="w-12 h-12 rounded-full bg-[#0b1e3b] text-white flex items-center justify-center font-bold text-xs sm:text-sm shadow-md ring-4 ring-white shrink-0 mb-3.5 transition-transform hover:scale-110 duration-200">
                      {milestone.year}
                    </div>
                    <h3 className="font-bold text-sm sm:text-base text-[#0b1e3b] leading-snug mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {milestone.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile View: Interactive Collapsible Accordion */}
            <div className="block md:hidden space-y-2.5">
              {founderMilestones.map((milestone) => {
                const isExpanded = !!expandedFounderMilestones[milestone.year];
                return (
                  <div
                    key={milestone.year}
                    className={`border rounded-xl transition-all duration-200 overflow-hidden ${
                      isExpanded
                        ? 'border-amber-300 bg-white shadow-sm ring-1 ring-amber-200/50'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleFounderMilestone(milestone.year)}
                      className="w-full flex items-center justify-between p-3.5 text-left cursor-pointer transition-colors active:bg-slate-50"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-9 h-9 rounded-full bg-[#0b1e3b] text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-xs">
                          {milestone.year}
                        </span>
                        <span className="text-sm font-bold text-[#0b1e3b] leading-tight">
                          {milestone.title}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 pl-2 shrink-0">
                        <span className="text-[11px] font-semibold text-amber-600 hidden sm:inline">
                          {isExpanded ? 'See Less' : 'See More'}
                        </span>
                        <ChevronRight
                          className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                            isExpanded ? 'rotate-90 text-amber-500' : ''
                          }`}
                        />
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="px-4 pb-3.5 pt-1 border-t border-slate-100 bg-slate-50/50 animate-in fade-in-50 duration-150">
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {milestone.desc}
                        </p>
                        <button
                          type="button"
                          onClick={() => toggleFounderMilestone(milestone.year)}
                          className="mt-2 text-[11px] font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1"
                        >
                          <span>Hide Details</span>
                          <ChevronDown className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Section 1 Birthplace Banner */}
            <div className="mt-8 sm:mt-10 rounded-2xl bg-[#071a38] text-white p-6 sm:p-8 shadow-xl border-b-4 border-amber-400 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="absolute -left-6 -bottom-8 w-36 h-36 pointer-events-none opacity-15 select-none">
                <img
                  src="images/Logo-LCI-Transparant.png"
                  alt="Lions Emblem Watermark"
                  className="w-full h-full object-contain filter invert"
                />
              </div>

              <div className="relative z-10 text-center md:text-left max-w-xl md:pl-10">
                <p className="font-serif italic text-sm sm:text-base md:text-lg text-slate-200 leading-relaxed">
                  “If you are visiting the southwestern United States, take the opportunity to visit your founders birthplace.”
                </p>
                <div className="w-12 h-0.5 bg-amber-400 rounded-full mt-2 mx-auto md:mx-0" />
              </div>

              <div className="relative z-10 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsBirthplaceModalOpen(true)}
                  className="inline-flex items-center gap-2 bg-[#fbbf24] hover:bg-[#f59e0b] text-[#071a38] font-bold px-6 py-3 rounded-full text-xs sm:text-sm transition-all shadow-md hover:shadow-lg active:scale-95 cursor-pointer"
                >
                  <span>Learn More About Lions</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2: HISTORY OF LIONISM */}
      {/* ========================================================================= */}
      <section id="history" className="scroll-mt-32">
        <div className="relative bg-[#061733] text-white py-8 sm:py-10 overflow-hidden border-b border-slate-800 shadow-md">
          <div className="absolute -right-10 -bottom-12 md:right-16 md:-bottom-16 w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 pointer-events-none opacity-10 select-none overflow-hidden">
            <img
              src="images/Logo-LCI-Transparant.png"
              alt="Lions Emblem Watermark"
              className="w-full h-full object-contain filter invert"
            />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight">
                History of Lionism
              </h2>

              <p className="text-xs sm:text-sm md:text-base text-slate-300 font-sans mt-3 leading-relaxed max-w-xl">
                The story of a global movement built on service, friendship and a vision for a better tomorrow.
              </p>
            </div>
          </div>
        </div>

        {/* History Body */}
        <div className="py-8 sm:py-10 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* MOBILE ONLY: Melvin Jones Card at top on mobile */}
              <div className="block lg:hidden w-full max-w-[280px] mx-auto mb-2">
                <div className="rounded-2xl p-1 bg-[#071a38] border-2 border-amber-400 shadow-xl overflow-hidden flex flex-col">
                  <div className="rounded-xl overflow-hidden bg-slate-900 aspect-[4/4.5] w-full relative flex items-center justify-center">
                    <img
                      src="images/melvin-jones.jpg"
                      alt="Melvin Jones - Founder of Lionism"
                      className="w-full h-full object-cover object-top filter drop-shadow-md"
                      onError={(e) => {
                        const target = e.currentTarget;
                        if (target.getAttribute('src') !== '/images/melvin-jones.jpg') {
                          target.src = '/images/melvin-jones.jpg';
                        }
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  </div>
                  <div className="py-2.5 bg-[#071a38] text-center">
                    <span className="text-white font-bold tracking-wider text-xs uppercase block font-sans">
                      MELVIN JONES
                    </span>
                    <span className="text-slate-300 text-[11px] block mt-0.5">
                      Founder of Lionism
                    </span>
                  </div>
                </div>
              </div>

              {/* LEFT COLUMN: Vertical Timeline with ALL Years */}
              <div className="lg:col-span-7 relative">
                <div className="absolute left-[7px] sm:left-[7px] top-3 bottom-6 w-0.5 bg-[#002b66]/30" />

                <div className="space-y-8 sm:space-y-10">
                  {historyMilestones.map((milestone, idx) => (
                    <div key={idx} className="relative flex items-start gap-4 sm:gap-6 group">
                      <div className="relative z-10 mt-1 shrink-0">
                        <div className="w-3.5 h-3.5 rounded-full bg-[#002b66] ring-4 ring-white shadow-xs group-hover:scale-125 transition-transform duration-200" />
                      </div>

                      <div className="flex-1 flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4">
                        <span className="font-bold text-[#002b66] text-sm sm:text-base shrink-0 sm:min-w-[65px] pt-0.5">
                          {milestone.year}
                        </span>

                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-sans text-justify sm:text-left flex-1">
                          {milestone.text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* RIGHT COLUMN: Melvin Jones Portrait + Quote Box */}
              <div className="lg:col-span-5 flex flex-col gap-6 sm:gap-8 w-full max-w-md mx-auto lg:max-w-none">
                {/* DESKTOP ONLY: Melvin Jones Card */}
                <div className="hidden lg:block w-full rounded-2xl p-1 bg-[#071a38] border-2 border-amber-400 shadow-xl overflow-hidden">
                  <div className="rounded-xl overflow-hidden bg-slate-900 aspect-[4/4.5] w-full relative group flex items-center justify-center">
                    <img
                      src="images/melvin-jones.jpg"
                      alt="Melvin Jones - Founder of Lionism"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 filter drop-shadow-md"
                      onError={(e) => {
                        const target = e.currentTarget;
                        if (target.getAttribute('src') !== '/images/melvin-jones.jpg') {
                          target.src = '/images/melvin-jones.jpg';
                        }
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  </div>
                  <div className="py-3 bg-[#071a38] text-center">
                    <span className="text-white font-bold tracking-wider text-xs sm:text-sm uppercase block font-sans">
                      MELVIN JONES
                    </span>
                    <span className="text-slate-300 text-xs block mt-0.5">
                      Founder of Lionism
                    </span>
                  </div>
                </div>

                {/* Quote Card */}
                <div className="bg-[#edf4fe] border border-blue-100 rounded-2xl p-6 sm:p-8 relative text-center shadow-xs flex flex-col items-center justify-center">
                  <div className="self-start text-3xl sm:text-4xl font-serif text-[#0b1e3b] font-bold leading-none select-none opacity-80 mb-1">
                    “
                  </div>

                  <blockquote className="font-serif italic text-sm sm:text-base lg:text-lg text-[#0b1e3b] font-medium leading-relaxed px-2 sm:px-4">
                    In 1917, Melvin Jones founded the Association of Lions Clubs, with a vision to bring together people of all walks of life to serve humanity.
                  </blockquote>

                  <div className="self-end text-3xl sm:text-4xl font-serif text-[#0b1e3b] font-bold leading-none select-none opacity-80 mt-1">
                    ”
                  </div>

                  <div className="mt-2">
                    <cite className="not-italic text-xs font-bold tracking-wider text-[#0b1e3b] uppercase block">
                      — MELVIN JONES
                    </cite>
                    <div className="w-10 h-1 bg-amber-400 rounded-full mx-auto mt-2" />
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Banner */}
            <div className="mt-8 sm:mt-10 rounded-2xl bg-[#061733] text-white p-6 sm:p-8 shadow-xl border-b-4 border-amber-400 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="absolute -left-6 -bottom-8 w-36 h-36 pointer-events-none opacity-15 select-none">
                <img
                  src="images/Logo-LCI-Transparant.png"
                  alt="Lions Emblem Watermark"
                  className="w-full h-full object-contain filter invert"
                />
              </div>

              <div className="relative z-10 text-center md:text-left max-w-xl md:pl-10">
                <p className="font-serif italic text-base sm:text-lg md:text-xl text-slate-100 leading-relaxed">
                  “A legacy of service. A vision for a better tomorrow.”
                </p>
              </div>

              <div className="relative z-10 shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate('/join')}
                  className="inline-flex items-center gap-2 bg-[#fbbf24] hover:bg-[#f59e0b] text-[#071a38] font-bold px-6 py-3 rounded-full text-xs sm:text-sm transition-all shadow-md hover:shadow-lg active:scale-95 cursor-pointer"
                >
                  <span>Join Our Journey</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 3: OUR VISION & MISSION (MATCHING NEW UPLOADED DESIGN IMAGE) */}
      {/* ========================================================================= */}
      <section id="vision-mission" className="scroll-mt-32 relative bg-[#f8fafc] overflow-hidden">
        {/* Navy Header with Curved Wave Divider */}
        <div className="relative bg-[#061733] text-white pt-8 sm:pt-10 pb-10 sm:pb-14 overflow-hidden">
          {/* Lions Emblem Watermark on the Right */}
          <div className="absolute -right-8 -bottom-10 md:right-12 md:-bottom-12 w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 pointer-events-none opacity-12 select-none">
            <img
              src="images/Logo-LCI-Transparant.png"
              alt="Lions Watermark"
              className="w-full h-full object-contain filter invert"
            />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Main Title: Our Vision & Mission */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Our Vision <span className="text-amber-400">&amp;</span> Mission
            </h2>

            {/* Subtitle */}
            <p className="text-xs sm:text-sm md:text-base text-slate-300 font-sans mt-3 leading-relaxed max-w-xl">
              Guided by our values, driven by our purpose —<br className="hidden sm:inline" />
              building stronger communities, together.
            </p>
          </div>

          {/* Smooth Golden Curved Bottom Wave */}
          <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none">
            <svg
              viewBox="0 0 1440 60"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-6 sm:h-10 md:h-14 preserve-3d"
              preserveAspectRatio="none"
            >
              <path
                d="M0,60 C400,20 1040,20 1440,60 L1440,60 L0,60 Z"
                fill="#f8fafc"
              />
              <path
                d="M0,60 C400,20 1040,20 1440,60"
                stroke="#f59e0b"
                strokeWidth="4"
                fill="none"
              />
            </svg>
          </div>
        </div>

        {/* Content Area */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Desktop Left Side: Medallion with Laurel Wreath & "Together We Serve" */}
            <div className="hidden lg:flex lg:col-span-4 flex-col items-center justify-center text-center">
              <div className="relative w-56 h-56 flex items-center justify-center">
                {/* Soft Radial Ambient Glow */}
                <div className="absolute inset-2 rounded-full bg-blue-100/50 blur-sm pointer-events-none" />

                {/* Laurel Wreath Graphic Elements */}
                <svg
                  viewBox="0 0 200 200"
                  className="absolute inset-0 w-full h-full text-blue-200/90 pointer-events-none"
                  fill="currentColor"
                >
                  {/* Left Wreath Leaves */}
                  <path d="M45,145 C35,120 35,80 60,50 C55,60 52,75 56,90 C45,95 40,105 42,120 C36,128 38,138 45,145 Z" opacity="0.5" />
                  <path d="M35,125 C25,105 28,75 50,45 C48,58 48,70 54,82 C42,88 38,98 39,112 Z" opacity="0.4" />
                  <path d="M58,160 C48,142 42,120 46,95 C52,108 60,118 72,125 C62,135 58,148 58,160 Z" opacity="0.5" />
                  <path d="M75,172 C62,160 54,142 56,120 C64,130 75,138 88,142 C78,154 75,164 75,172 Z" opacity="0.5" />

                  {/* Right Wreath Leaves */}
                  <path d="M155,145 C165,120 165,80 140,50 C145,60 148,75 144,90 C155,95 160,105 158,120 C164,128 162,138 155,145 Z" opacity="0.5" />
                  <path d="M165,125 C175,105 172,75 150,45 C152,58 152,70 146,82 C158,88 162,98 161,112 Z" opacity="0.4" />
                  <path d="M142,160 C152,142 158,120 154,95 C148,108 140,118 128,125 C138,135 142,148 142,160 Z" opacity="0.5" />
                  <path d="M125,172 C138,160 146,142 144,120 C136,130 125,138 112,142 C122,154 125,164 125,172 Z" opacity="0.5" />
                </svg>

                {/* Lions International Center Emblem */}
                <div className="relative z-10 w-32 h-32 flex items-center justify-center">
                  <img
                    src="images/Logo-LCI-Transparant.png"
                    alt="Lions International Official Crest"
                    className="w-full h-full object-contain filter drop-shadow-sm hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>

              {/* Text Beneath Emblem */}
              <div className="mt-2">
                <h3 className="text-[#0b1e3b] font-bold text-lg tracking-wide">
                  Together We Serve
                </h3>
                <div className="w-10 h-0.5 bg-amber-400 rounded-full mx-auto mt-2" />
              </div>
            </div>

            {/* Right Side (Desktop 8 cols / Mobile 12 cols): 3 Styled Cards */}
            <div className="lg:col-span-8 flex flex-col gap-5 sm:gap-6">
              
              {/* Top Subgrid: Pledge & Vision */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                
                {/* CARD 1: LIONS PLEDGE */}
                <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow duration-200 flex flex-col items-start text-left">
                  {/* Icon */}
                  <div className="w-10 h-10 rounded-full bg-[#e1effe] text-[#1d4ed8] flex items-center justify-center shrink-0 mb-3 shadow-2xs">
                    <FileText className="w-5 h-5" />
                  </div>

                  {/* Yellow Dash */}
                  <div className="w-6 h-0.5 bg-amber-400 rounded-full mb-2" />

                  {/* Title */}
                  <h3 className="text-sm font-bold text-[#0b1e3b] tracking-wider uppercase mb-2.5 font-sans">
                    LIONS PLEDGE
                  </h3>

                  {/* Body Text */}
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-serif italic">
                    “Not Above You<br />
                    Not Beneath You<br />
                    But Always with You”
                  </p>
                </div>

                {/* CARD 2: LCI VISION STATEMENT */}
                <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow duration-200 flex flex-col items-start text-left">
                  {/* Icon */}
                  <div className="w-10 h-10 rounded-full bg-[#e1effe] text-[#1d4ed8] flex items-center justify-center shrink-0 mb-3 shadow-2xs">
                    <Eye className="w-5 h-5" />
                  </div>

                  {/* Yellow Dash */}
                  <div className="w-6 h-0.5 bg-amber-400 rounded-full mb-2" />

                  {/* Title */}
                  <h3 className="text-sm font-bold text-[#0b1e3b] tracking-wider uppercase mb-2.5 font-sans">
                    LCI VISION STATEMENT
                  </h3>

                  {/* Body Text */}
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    “To be the global leader in community and humanitarian service”.
                  </p>
                </div>

              </div>

              {/* CARD 3: LCI MISSION STATEMENT */}
              <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow duration-200 flex flex-col sm:flex-row items-start gap-4 sm:gap-5 text-left">
                {/* Icon */}
                <div className="w-10 h-10 rounded-full bg-[#e1effe] text-[#1d4ed8] flex items-center justify-center shrink-0 shadow-2xs">
                  <Target className="w-5 h-5" />
                </div>

                <div className="flex-1">
                  {/* Yellow Dash */}
                  <div className="w-6 h-0.5 bg-amber-400 rounded-full mb-2" />

                  {/* Title */}
                  <h3 className="text-sm font-bold text-[#0b1e3b] tracking-wider uppercase mb-2.5 font-sans">
                    LCI MISSION STATEMENT
                  </h3>

                  {/* Body Text */}
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    “To empower volunteers to serve their communities, meet humanitarian needs, encourage peace and promote international understanding through Lions Clubs”.
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* MOBILE ONLY: Bottom Wave Banner with Lions Emblem & Together We Serve */}
          <div className="block lg:hidden mt-8 rounded-2xl bg-[#061733] text-white p-6 relative overflow-hidden text-center border-t-4 border-amber-400 shadow-xl">
            <div className="flex items-center justify-center gap-3 mb-2">
              <span className="w-10 sm:w-16 h-0.5 bg-amber-400 rounded-full" />
              <div className="w-10 h-10 rounded-full bg-amber-400/20 p-1 flex items-center justify-center">
                <img
                  src="images/Logo-LCI-Transparant.png"
                  alt="Lions Emblem"
                  className="w-8 h-8 object-contain"
                />
              </div>
              <span className="w-10 sm:w-16 h-0.5 bg-amber-400 rounded-full" />
            </div>
            <p className="font-bold text-white text-sm tracking-wide">
              Together We Serve
            </p>
          </div>

        </div>

        {/* Desktop Bottom Subtle Navy Wave with Golden Stroke */}
        <div className="hidden lg:block w-full overflow-hidden leading-none">
          <svg
            viewBox="0 0 1440 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-8 md:h-12 preserve-3d"
            preserveAspectRatio="none"
          >
            <path
              d="M0,60 C400,20 1040,20 1440,60 L1440,60 L0,60 Z"
              fill="#061733"
            />
            <path
              d="M0,60 C400,20 1040,20 1440,60"
              stroke="#f59e0b"
              strokeWidth="4"
              fill="none"
            />
          </svg>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 4: THE LION'S EMBLEM SECTION                                      */}
      {/* ========================================================================= */}
      <section id="emblem" className="scroll-mt-32 py-8 lg:py-10 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Eyebrow and Section Heading */}
          <div className="flex items-center gap-2.5 mb-2">
            <span className="w-8 sm:w-10 h-0.75 bg-[#e5a93c] rounded-full inline-block" />
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-700">
              THE LION&apos;S EMBLEM
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0a2540] tracking-tight mb-8">
            The Lion&apos;s Emblem
          </h2>

          {/* Desktop Layout: 2 Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Description */}
            <div className="lg:col-span-5 space-y-4 text-slate-700 leading-relaxed font-sans text-sm sm:text-base">
              <p>
                The word &lsquo;LIONS&rsquo; consists of 5 letters in which &lsquo;L&rsquo; stands for Liberty, &lsquo;I&rsquo; for Intelligence, &lsquo;O&rsquo; for Our Nation&apos;s Safety, &lsquo;N&rsquo; for National, and &lsquo;S&rsquo; for Service.
              </p>
              <p>
                Besides the above letter &lsquo;L&rsquo;, LION, stands for LOVE, LOYALTY, LIFE, LABOUR and LIBOUR. The Lion with its stands for loyalty and service, and the emblem is the symbol of Lions project.
              </p>
            </div>

            {/* Right Column: Official Emblem Graphic */}
            <div className="lg:col-span-7">
              <div className="bg-white flex items-center justify-center">
                <img
                  src="images/emblem.png"
                  onError={(e) => {
                    e.currentTarget.src = '/images/emblem.png';
                  }}
                  alt="Lions International Official Emblem"
                  className="w-full h-auto max-h-[460px] object-contain"
                />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* HISTORICAL DETAILS MODAL: "Learn More About Lions & Melvin Jones Birthplace" */}
      {isBirthplaceModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden border border-slate-200 max-h-[90vh] flex flex-col animate-in zoom-in-95 duration-200">
            <div className="bg-[#0b1e3b] text-white p-5 sm:p-6 flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-400/20 text-amber-300 rounded-lg">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold font-serif text-white">
                    Melvin Jones Historic Birthplace &amp; Heritage
                  </h3>
                  <p className="text-xs text-slate-300">Fort Thomas, Graham County, Arizona</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsBirthplaceModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <div className="flex items-start gap-3 p-3.5 bg-amber-50 rounded-xl border border-amber-200 text-amber-900">
                <MapPin className="w-5 h-5 text-[#b45309] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-xs sm:text-sm">Fort Thomas Memorial Spire</p>
                  <p className="text-xs text-amber-800 mt-0.5">
                    Located along U.S. Route 70 in Fort Thomas, Arizona, a 50-foot commemorative stone spire marks the birthplace of Lions founder Melvin Jones. Lions from around the world visit this historic monument each year.
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-[#0b1e3b] text-sm flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-amber-500" />
                  The Melvin Jones Fellowship (MJF)
                </h4>
                <p className="text-slate-600">
                  Created in 1973, the Melvin Jones Fellowship is the backbone of Lions Clubs International Foundation (LCIF). It is an honor presented to individuals who have demonstrated an extraordinary commitment to humanitarian service.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <div className="flex items-center gap-2 text-[#0b1e3b] font-bold text-xs mb-1">
                    <Calendar className="w-3.5 h-3.5 text-amber-500" />
                    Melvin Jones Day
                  </div>
                  <p className="text-slate-600 text-[11px]">
                    Observed worldwide on January 13th annually to commemorate the founder’s birth and rededicate Lions to the motto “We Serve.”
                  </p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <div className="flex items-center gap-2 text-[#0b1e3b] font-bold text-xs mb-1">
                    <Globe className="w-3.5 h-3.5 text-amber-500" />
                    Global Reach Today
                  </div>
                  <p className="text-slate-600 text-[11px]">
                    Over 1.4 million members across 200+ countries and geographic areas carry forward Melvin Jones’ founding dream every day.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  setIsBirthplaceModalOpen(false);
                  onNavigate('/traditions-code');
                }}
                className="text-xs font-bold text-[#0b1e3b] hover:text-amber-600 flex items-center gap-1 transition-colors"
              >
                <span>View Tradition &amp; Code</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setIsBirthplaceModalOpen(false)}
                className="px-4 py-2 bg-[#0b1e3b] text-white rounded-lg text-xs font-semibold hover:bg-[#07152b] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
