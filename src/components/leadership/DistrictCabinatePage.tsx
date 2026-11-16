import React, { useState, useMemo } from 'react';
import { 
  ArrowLeft, 
  Home, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  User, 
  Users, 
  CreditCard, 
  ExternalLink, 
  Sparkles, 
  Printer, 
  Briefcase,
  Search,
  Bookmark,
  Shield,
  Layers
} from 'lucide-react';
import { ALL_DISTRICT_CABINET_PROFILES, DistrictCabinetProfile } from '../../data/districtCabinetDirectoryData';

interface DistrictCabinatePageProps {
  onNavigate: (path: string) => void;
}

export const DistrictCabinatePage: React.FC<DistrictCabinatePageProps> = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'executive' | 'secretariat' | 'gat' | 'advisor'>('all');

  // Split top 4 executive leaders
  const top4Leaders = useMemo(() => {
    return ALL_DISTRICT_CABINET_PROFILES.filter(p => p.isExecutiveTop4);
  }, []);

  // Remaining directory profiles (36 officers & advisors)
  const directoryProfiles = useMemo(() => {
    return ALL_DISTRICT_CABINET_PROFILES.filter(p => !p.isExecutiveTop4);
  }, []);

  // Filtered directory profiles - Directory showcases cabinet officers & advisors without duplicating top 4
  const filteredProfiles = useMemo(() => {
    // If search is active, search across all cabinet profiles
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      return ALL_DISTRICT_CABINET_PROFILES.filter(p => 
        p.name.toLowerCase().includes(q) ||
        p.designation.toLowerCase().includes(q) ||
        p.homeClub.toLowerCase().includes(q) ||
        p.memberId.includes(q) ||
        p.spouse.toLowerCase().includes(q) ||
        p.address.toLowerCase().includes(q) ||
        p.mobile.includes(q) ||
        p.email.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (selectedCategory === 'all') {
      return directoryProfiles;
    }
    return ALL_DISTRICT_CABINET_PROFILES.filter(p => p.category === selectedCategory);
  }, [selectedCategory, searchQuery, directoryProfiles]);

  // Color Theme Helper
  const getCardThemeClasses = (theme: DistrictCabinetProfile['badgeColorTheme'], isTopGovernor?: boolean) => {
    if (isTopGovernor) {
      return {
        cardBorder: 'border-2 border-[#f5b82e] ring-4 ring-amber-400/20 shadow-lg',
        avatarBorder: 'border-2 border-[#f5b82e]',
        badge: 'bg-[#f5b82e] text-[#0b1e3b] font-bold',
        avatarBg: 'bg-amber-50 text-amber-900',
        subtleHighlight: 'bg-amber-50/40'
      };
    }

    switch (theme) {
      case 'blue':
        return {
          cardBorder: 'border border-blue-200 hover:border-blue-400 shadow-sm hover:shadow-md',
          avatarBorder: 'border-2 border-[#0b1e3b]',
          badge: 'bg-[#0b1e3b] text-white font-semibold',
          avatarBg: 'bg-blue-50 text-[#0b1e3b]',
          subtleHighlight: 'bg-blue-50/30'
        };
      case 'green':
        return {
          cardBorder: 'border border-emerald-200 hover:border-emerald-400 shadow-sm hover:shadow-md',
          avatarBorder: 'border-2 border-emerald-700',
          badge: 'bg-emerald-800 text-white font-semibold',
          avatarBg: 'bg-emerald-50 text-emerald-900',
          subtleHighlight: 'bg-emerald-50/30'
        };
      case 'pink':
        return {
          cardBorder: 'border border-rose-200 hover:border-rose-400 shadow-sm hover:shadow-md',
          avatarBorder: 'border-2 border-rose-600',
          badge: 'bg-rose-800 text-white font-semibold',
          avatarBg: 'bg-rose-50 text-rose-900',
          subtleHighlight: 'bg-rose-50/30'
        };
      case 'peach':
        return {
          cardBorder: 'border border-amber-200 hover:border-amber-400 shadow-sm hover:shadow-md',
          avatarBorder: 'border-2 border-amber-700',
          badge: 'bg-amber-800 text-white font-semibold',
          avatarBg: 'bg-amber-50 text-amber-900',
          subtleHighlight: 'bg-amber-50/30'
        };
      default:
        return {
          cardBorder: 'border border-slate-200 hover:border-slate-400 shadow-sm hover:shadow-md',
          avatarBorder: 'border-2 border-slate-700',
          badge: 'bg-slate-800 text-white font-semibold',
          avatarBg: 'bg-slate-50 text-slate-900',
          subtleHighlight: 'bg-slate-50/30'
        };
    }
  };

  // Get leader monogram initials
  const getInitials = (name: string) => {
    const clean = name.replace(/^(Lion|Ln\.|Ln|Dr\.|Er\.|Adv\.|Maj)\s+/gi, '').trim();
    const parts = clean.split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return clean.slice(0, 2).toUpperCase();
  };

  return (
    <div id="district-cabinate-page" className="min-h-screen bg-white flex flex-col selection:bg-amber-400 selection:text-[#0b1e3b]">
      
      {/* Top Header Breadcrumbs & Quick Bar */}
      <div className="bg-white border-b border-slate-200 sticky top-20 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              id="back-to-home-btn"
              type="button"
              onClick={() => onNavigate('/')}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#0b1e3b] hover:bg-[#07152b] text-white text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-xs active:scale-95"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Main Page</span>
            </button>

            <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-2 text-xs sm:text-sm text-slate-500 font-medium">
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="hover:text-[#0b1e3b] flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Home</span>
              </button>
              <span className="text-slate-300">/</span>
              <span className="text-slate-500">District Leadership</span>
              <span className="text-slate-300">/</span>
              <span className="text-[#0b1e3b] font-bold">District Cabinets</span>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
              <Shield className="w-3.5 h-3.5 text-[#0b1e3b]" />
              <span>Official District Directory 2026–27</span>
            </span>

            <button
              type="button"
              onClick={() => window.print()}
              title="Print Cabinet Directory"
              className="p-2 rounded-lg text-slate-600 hover:text-[#0b1e3b] hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* PAGE HEADER HERO (Specified by User):                                      */}
      {/* LIONS INTERNATIONAL • DISTRICT-322C4                                      */}
      {/* DISTRICT CABINET 2026-27                                                  */}
      {/* LEADERSHIP • SERVICE • A BRIGHTER TOMORROW                                */}
      {/* ========================================================================= */}
      <header 
        id="district-cabinet-page-header" 
        className="relative bg-gradient-to-b from-[#05142b] via-[#091f42] to-[#06152e] text-white py-10 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-8 border-b-4 border-amber-400 overflow-hidden shadow-lg"
      >
        {/* Subtle Watermarks & Light FX */}
        <div className="absolute top-0 right-0 w-80 sm:w-96 h-80 sm:h-96 pointer-events-none opacity-10 overflow-hidden">
          <img 
            src="/images/emblem.png" 
            alt="" 
            className="w-full h-full object-contain filter invert"
          />
        </div>
        <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            
            {/* Left Emblem: Lions Clubs International Roundel */}
            <div className="shrink-0 flex items-center justify-center">
              <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full bg-[#071b38] p-1.5 shadow-xl border-2 border-amber-400/50">
                <img 
                  src="/images/Logo-LCI-Transparant.png" 
                  alt="Lions Clubs International Emblem" 
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.currentTarget.src = '/images/icon.png';
                  }}
                />
              </div>
            </div>

            {/* Center Main Heraldic Typography */}
            <div className="flex-1 text-center px-2">
              <p className="text-xs sm:text-sm md:text-base font-semibold tracking-[0.2em] sm:tracking-[0.25em] text-slate-200 uppercase mb-2">
                LIONS INTERNATIONAL &bull; DISTRICT-322C4
              </p>

              {/* Lion Crest Divider */}
              <div className="flex items-center justify-center gap-3 sm:gap-4 my-2 sm:my-3">
                <div className="h-[1.5px] w-12 sm:w-28 bg-gradient-to-r from-transparent via-[#f5b82e] to-[#f5b82e]" />
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#f5b82e]/20 border border-[#f5b82e] flex items-center justify-center p-1 shadow-xs">
                  <Sparkles className="w-4 h-4 text-[#f5b82e]" />
                </div>
                <div className="h-[1.5px] w-12 sm:w-28 bg-gradient-to-l from-transparent via-[#f5b82e] to-[#f5b82e]" />
              </div>

              {/* Main Title */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-black tracking-wide leading-tight drop-shadow-md">
                <span className="text-white">DISTRICT CABINET </span>
                <span className="text-[#f5b82e] font-extrabold">2026-27</span>
              </h1>

              {/* Subtitle Slogan */}
              <p className="text-[11px] sm:text-xs md:text-sm font-medium tracking-[0.2em] sm:tracking-[0.28em] text-slate-300 uppercase mt-3">
                LEADERSHIP &bull; SERVICE &bull; A BRIGHTER TOMORROW
              </p>
            </div>

            {/* Right Emblem: District Theme Logo (joinlogo.png) */}
            <div className="shrink-0 flex items-center justify-center">
              <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full bg-white/10 backdrop-blur-xs p-1 shadow-xl border-2 border-amber-400/60 flex items-center justify-center overflow-hidden">
                <img 
                  src="/images/joinlogo.png" 
                  alt="District Theme Logo" 
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.currentTarget.src = '/images/emblem.png';
                  }}
                />
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* ========================================================================= */}
      {/* REMAINING PROFILES SECTION: CLEAN WHITE BACKGROUND AS REQUESTED           */}
      {/* ========================================================================= */}
      <main className="flex-1 bg-white py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16">

          {/* ------------------------------------------------------------------- */}
          {/* 1. EXECUTIVE COUNCIL (Top 4 Leaders from Reference Image)           */}
          {/* ------------------------------------------------------------------- */}
          <section id="executive-leadership-section" className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b-2 border-slate-100 pb-4">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold uppercase tracking-wider mb-2">
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                  <span>Executive Directorate</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0b1e3b]">
                  District Executive Officers
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  District Governor, Immediate Past District Governor, First & Second Vice District Governors
                </p>
              </div>

              <div className="text-xs text-slate-500 font-medium">
                Official Leadership 2026–2027
              </div>
            </div>

            {/* 2x2 Responsive Grid for the 4 Core Executive Officers */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              {top4Leaders.map((leader) => {
                const theme = getCardThemeClasses(leader.badgeColorTheme, leader.isExecutiveTop4 && leader.id === 'dg-aswini');
                
                return (
                  <div
                    key={leader.id}
                    id={`profile-card-${leader.id}`}
                    className={`rounded-2xl bg-white p-5 sm:p-6 transition-all duration-300 ${theme.cardBorder}`}
                  >
                    {/* Governor badge */}
                    {leader.id === 'dg-aswini' && (
                      <div className="flex justify-end mb-2 -mt-2">
                        <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-[#f5b82e] text-[#0b1e3b] text-[10px] font-extrabold uppercase tracking-wider shadow-2xs">
                          <Sparkles className="w-3 h-3" />
                          <span>District Head</span>
                        </span>
                      </div>
                    )}

                    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-5">
                      {/* Photo Portrait Frame */}
                      <div className="shrink-0 flex flex-col items-center">
                        <div className={`relative w-32 h-40 sm:w-36 sm:h-44 rounded-xl overflow-hidden ${theme.avatarBorder} shadow-sm bg-slate-100`}>
                          {leader.photoUrl && leader.photoUrl.trim() !== '' ? (
                            <img 
                              src={leader.photoUrl} 
                              alt={leader.name}
                              className="w-full h-full object-cover object-top"
                              onError={(e) => {
                                e.currentTarget.style.display = 'none';
                                const fallback = e.currentTarget.parentElement?.querySelector('.avatar-fallback');
                                if (fallback) fallback.classList.remove('hidden');
                              }}
                            />
                          ) : null}
                          <div className={`avatar-fallback ${leader.photoUrl && leader.photoUrl.trim() !== '' ? 'hidden' : 'flex'} w-full h-full items-center justify-center bg-slate-100 text-[#0b1e3b] font-bold text-2xl`}>
                            {getInitials(leader.name)}
                          </div>
                        </div>

                        {/* Direct link to profile message */}
                        <button
                          type="button"
                          onClick={() => {
                            if (leader.id === 'dg-aswini') onNavigate('/district-governor-message');
                            else if (leader.id === 'ipdg-hemant') onNavigate('/ipdg-message');
                            else if (leader.id === 'fvdg-lalitendu') onNavigate('/first-vice-district-governor-message');
                            else if (leader.id === 'svdg-sangita') onNavigate('/second-vice-district-governor-message');
                          }}
                          className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-bold text-[#0b1e3b] hover:text-amber-600 transition-colors cursor-pointer group"
                        >
                          <span>Full Bio</span>
                          <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                        </button>
                      </div>

                      {/* Details Matrix */}
                      <div className="flex-1 w-full space-y-2.5 text-left">
                        <div>
                          <h3 className="text-lg sm:text-xl font-serif font-bold text-[#0b1e3b] leading-tight">
                            {leader.name}
                          </h3>
                          <div className="mt-1">
                            <span className={`inline-block px-3 py-0.5 rounded-full text-xs sm:text-[13px] ${theme.badge} shadow-2xs`}>
                              {leader.designation}
                            </span>
                          </div>
                        </div>

                        <div className="space-y-1.5 text-[12px] sm:text-[13px] text-slate-700 pt-1 border-t border-slate-100">
                          {/* Member ID */}
                          <div className="flex items-center gap-2">
                            <CreditCard className="w-4 h-4 text-[#0b1e3b] shrink-0" />
                            <span className="font-semibold text-slate-800 min-w-[76px]">Member ID</span>
                            <span className="text-slate-400">:</span>
                            <span className="font-bold text-[#0b1e3b]">{leader.memberId}</span>
                          </div>

                          {/* D.O.B. & D.O.M. */}
                          <div className="flex items-center gap-2 flex-wrap">
                            <Calendar className="w-4 h-4 text-[#0b1e3b] shrink-0" />
                            <span className="font-semibold text-slate-800 min-w-[76px]">D.O.B.</span>
                            <span className="text-slate-400">:</span>
                            <span className="text-slate-900 font-medium">{leader.dob}</span>

                            <div className="flex items-center gap-1.5 ml-1 pl-2 border-l border-slate-200">
                              <span className="font-semibold text-slate-800">D.O.M.</span>
                              <span className="text-slate-400">:</span>
                              <span className="text-slate-900 font-medium">{leader.dom}</span>
                            </div>
                          </div>

                          {/* Spouse */}
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-[#0b1e3b] shrink-0" />
                            <span className="font-semibold text-slate-800 min-w-[76px]">Spouse</span>
                            <span className="text-slate-400">:</span>
                            <span className="text-slate-900 font-medium">{leader.spouse}</span>
                          </div>

                          {/* Home Club */}
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-[#0b1e3b] shrink-0" />
                            <span className="font-semibold text-slate-800 min-w-[76px]">H. Club</span>
                            <span className="text-slate-400">:</span>
                            <span className="text-slate-900 font-semibold">{leader.homeClub}</span>
                          </div>

                          {/* Address */}
                          <div className="flex items-start gap-2">
                            <MapPin className="w-4 h-4 text-[#0b1e3b] shrink-0 mt-0.5" />
                            <span className="font-semibold text-slate-800 min-w-[76px]">Address</span>
                            <span className="text-slate-400">:</span>
                            <span className="text-slate-700 leading-snug">{leader.address}</span>
                          </div>

                          {/* Mobile */}
                          <div className="flex items-center gap-2 pt-0.5">
                            <Phone className="w-4 h-4 text-[#0b1e3b] shrink-0" />
                            <span className="font-semibold text-slate-800 min-w-[76px]">Mobile No.</span>
                            <span className="text-slate-400">:</span>
                            <div className="flex flex-wrap items-center gap-1 font-medium">
                              {leader.mobile.split(',').map((phone, idx, arr) => {
                                const clean = phone.trim();
                                return (
                                  <React.Fragment key={clean}>
                                    <a 
                                      href={`tel:${clean}`} 
                                      className="text-[#0b1e3b] hover:text-amber-600 font-semibold hover:underline"
                                    >
                                      {clean}
                                    </a>
                                    {idx < arr.length - 1 && <span>,</span>}
                                  </React.Fragment>
                                );
                              })}
                            </div>
                          </div>

                          {/* Email */}
                          <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4 text-[#0b1e3b] shrink-0" />
                            <span className="font-semibold text-slate-800 min-w-[76px]">Email</span>
                            <span className="text-slate-400">:</span>
                            <div className="flex items-center gap-1.5 truncate">
                              <a 
                                href={`mailto:${leader.email}`} 
                                className="text-[#0b1e3b] hover:text-amber-600 hover:underline truncate"
                              >
                                {leader.email}
                              </a>
                            </div>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="pt-2 flex items-center gap-2 border-t border-slate-100">
                          <a
                            href={`tel:${leader.mobile.split(',')[0].trim()}`}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 hover:bg-[#0b1e3b] text-slate-700 hover:text-white text-xs font-semibold transition-colors"
                          >
                            <Phone className="w-3 h-3" />
                            <span>Call</span>
                          </a>
                          <a
                            href={`mailto:${leader.email}`}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 hover:bg-[#0b1e3b] text-slate-700 hover:text-white text-xs font-semibold transition-colors"
                          >
                            <Mail className="w-3 h-3" />
                            <span>Email</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* ------------------------------------------------------------------- */}
          {/* 2. COMPLETE CABINET OFFICERS & ADVISORS DIRECTORY                    */}
          {/* ------------------------------------------------------------------- */}
          <section id="cabinet-directory-section" className="space-y-6 pt-6 border-t-2 border-slate-100">
            
            {/* Header & Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50 p-4 sm:p-6 rounded-2xl border border-slate-200">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#0b1e3b] text-white text-[11px] font-bold uppercase tracking-wider mb-1.5">
                  <Layers className="w-3 h-3 text-amber-400" />
                  <span>District Cabinet Directory</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#0b1e3b]">
                  Cabinet Officers & Advisors 2026–27
                </h2>
              </div>

              {/* Search Bar */}
              <div className="w-full sm:w-80">
                <div className="relative w-full">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by name, designation, club, phone..."
                    className="w-full pl-9 pr-8 py-2 rounded-xl bg-white border border-slate-300 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-[#0b1e3b] focus:border-transparent transition-all"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === 'all' 
                    ? 'bg-[#0b1e3b] text-white shadow-xs' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                All Officers & Advisors ({directoryProfiles.length})
              </button>

              <button
                type="button"
                onClick={() => setSelectedCategory('secretariat')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === 'secretariat' 
                    ? 'bg-[#0b1e3b] text-white shadow-xs' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Secretariat & Treasury ({ALL_DISTRICT_CABINET_PROFILES.filter(p => p.category === 'secretariat').length})
              </button>

              <button
                type="button"
                onClick={() => setSelectedCategory('gat')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === 'gat' 
                    ? 'bg-[#0b1e3b] text-white shadow-xs' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Global Action Team & LCIF ({ALL_DISTRICT_CABINET_PROFILES.filter(p => p.category === 'gat').length})
              </button>

              <button
                type="button"
                onClick={() => setSelectedCategory('advisor')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === 'advisor' 
                    ? 'bg-[#0b1e3b] text-white shadow-xs' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                District Advisors & Mentors ({ALL_DISTRICT_CABINET_PROFILES.filter(p => p.category === 'advisor').length})
              </button>
            </div>

            {/* Profiles Cards Grid */}
            {filteredProfiles.length === 0 ? (
              <div className="text-center py-16 px-4 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
                <p className="text-slate-500 text-sm">No profiles found matching &ldquo;{searchQuery}&rdquo;</p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                  className="mt-3 text-xs font-bold text-[#0b1e3b] hover:underline"
                >
                  Reset all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                {filteredProfiles.map((profile) => {
                  const theme = getCardThemeClasses(profile.badgeColorTheme, profile.isExecutiveTop4 && profile.id === 'dg-aswini');

                  return (
                    <div
                      key={profile.id}
                      id={`directory-card-${profile.id}`}
                      className={`rounded-2xl bg-white p-4 sm:p-5 transition-all duration-300 hover:shadow-md ${theme.cardBorder}`}
                    >
                      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
                        
                        {/* Portrait / Avatar Frame */}
                        <div className="shrink-0 flex flex-col items-center">
                          <div className={`relative w-28 h-36 sm:w-32 sm:h-40 rounded-xl overflow-hidden ${theme.avatarBorder} shadow-xs ${theme.avatarBg} flex items-center justify-center`}>
                            {profile.photoUrl ? (
                              <img 
                                src={profile.photoUrl} 
                                alt={profile.name}
                                className="w-full h-full object-cover object-top"
                                onError={(e) => {
                                  e.currentTarget.style.display = 'none';
                                  const fallback = e.currentTarget.parentElement?.querySelector('.avatar-text');
                                  if (fallback) fallback.classList.remove('hidden');
                                }}
                              />
                            ) : null}
                            <div className={`avatar-text ${profile.photoUrl ? 'hidden' : 'flex'} flex-col items-center justify-center text-center p-2`}>
                              <span className="text-2xl font-serif font-black tracking-wider">
                                {getInitials(profile.name)}
                              </span>
                              <span className="text-[10px] font-semibold mt-1 opacity-70 uppercase tracking-widest">
                                Lions 322C4
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Profile Info */}
                        <div className="flex-1 w-full space-y-2 text-left">
                          <div>
                            <h3 className="text-base sm:text-lg font-serif font-bold text-[#0b1e3b] leading-tight">
                              {profile.name}
                            </h3>
                            
                            <div className="mt-1">
                              <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${theme.badge}`}>
                                {profile.designation}
                              </span>
                            </div>
                          </div>

                          {/* Data Table */}
                          <div className="space-y-1 text-xs text-slate-700 pt-1.5 border-t border-slate-100">
                            {/* Member ID */}
                            <div className="flex items-center gap-2">
                              <CreditCard className="w-3.5 h-3.5 text-[#0b1e3b] shrink-0" />
                              <span className="font-semibold text-slate-800 min-w-[70px]">Member ID</span>
                              <span className="text-slate-400">:</span>
                              <span className="font-bold text-[#0b1e3b]">{profile.memberId}</span>
                            </div>

                            {/* D.O.B. & D.O.M. */}
                            <div className="flex items-center gap-2 flex-wrap">
                              <Calendar className="w-3.5 h-3.5 text-[#0b1e3b] shrink-0" />
                              <span className="font-semibold text-slate-800 min-w-[70px]">D.O.B.</span>
                              <span className="text-slate-400">:</span>
                              <span className="text-slate-900 font-medium">{profile.dob}</span>

                              <div className="flex items-center gap-1.5 ml-1 pl-2 border-l border-slate-200">
                                <span className="font-semibold text-slate-800">D.O.M.</span>
                                <span className="text-slate-400">:</span>
                                <span className="text-slate-900 font-medium">{profile.dom}</span>
                              </div>
                            </div>

                            {/* Spouse */}
                            <div className="flex items-center gap-2">
                              <User className="w-3.5 h-3.5 text-[#0b1e3b] shrink-0" />
                              <span className="font-semibold text-slate-800 min-w-[70px]">Spouse</span>
                              <span className="text-slate-400">:</span>
                              <span className="text-slate-900 font-medium">{profile.spouse}</span>
                            </div>

                            {/* Occupation (when given) */}
                            {profile.occupation && (
                              <div className="flex items-start gap-2">
                                <Briefcase className="w-3.5 h-3.5 text-[#0b1e3b] shrink-0 mt-0.5" />
                                <span className="font-semibold text-slate-800 min-w-[70px]">Occupation</span>
                                <span className="text-slate-400">:</span>
                                <span className="text-slate-800 text-[11px] font-medium leading-tight">{profile.occupation}</span>
                              </div>
                            )}

                            {/* Home Club */}
                            <div className="flex items-center gap-2">
                              <Users className="w-3.5 h-3.5 text-[#0b1e3b] shrink-0" />
                              <span className="font-semibold text-slate-800 min-w-[70px]">H. Club</span>
                              <span className="text-slate-400">:</span>
                              <span className="text-slate-900 font-semibold">{profile.homeClub}</span>
                            </div>

                            {/* Address */}
                            <div className="flex items-start gap-2">
                              <MapPin className="w-3.5 h-3.5 text-[#0b1e3b] shrink-0 mt-0.5" />
                              <span className="font-semibold text-slate-800 min-w-[70px]">Address</span>
                              <span className="text-slate-400">:</span>
                              <span className="text-slate-700 leading-snug font-normal">{profile.address}</span>
                            </div>

                            {/* Mobile */}
                            <div className="flex items-center gap-2 pt-0.5">
                              <Phone className="w-3.5 h-3.5 text-[#0b1e3b] shrink-0" />
                              <span className="font-semibold text-slate-800 min-w-[70px]">Mobile No.</span>
                              <span className="text-slate-400">:</span>
                              <div className="flex flex-wrap items-center gap-1 font-medium">
                                {profile.mobile.split(/[,/]/).map((phone, idx, arr) => {
                                  const clean = phone.trim();
                                  return (
                                    <React.Fragment key={clean}>
                                      <a 
                                        href={`tel:${clean}`} 
                                        className="text-[#0b1e3b] hover:text-amber-600 font-semibold hover:underline"
                                      >
                                        {clean}
                                      </a>
                                      {idx < arr.length - 1 && <span>,</span>}
                                    </React.Fragment>
                                  );
                                })}
                              </div>
                            </div>

                            {/* Email */}
                            {profile.email ? (
                              <div className="flex items-center gap-2">
                                <Mail className="w-3.5 h-3.5 text-[#0b1e3b] shrink-0" />
                                <span className="font-semibold text-slate-800 min-w-[70px]">Email</span>
                                <span className="text-slate-400">:</span>
                                <div className="flex items-center gap-1.5 truncate">
                                  <a 
                                    href={`mailto:${profile.email}`} 
                                    className="text-[#0b1e3b] hover:text-amber-600 hover:underline truncate"
                                  >
                                    {profile.email}
                                  </a>
                                </div>
                              </div>
                            ) : null}
                          </div>

                          {/* Quick Actions */}
                          <div className="pt-2 flex items-center gap-2 border-t border-slate-100">
                            <a
                              href={`tel:${profile.mobile.split(/[,/]/)[0].trim()}`}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-100 hover:bg-[#0b1e3b] text-slate-700 hover:text-white text-[11px] font-semibold transition-colors"
                            >
                              <Phone className="w-3 h-3" />
                              <span>Call</span>
                            </a>
                            
                            {profile.email && (
                              <a
                                href={`mailto:${profile.email}`}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-100 hover:bg-[#0b1e3b] text-slate-700 hover:text-white text-[11px] font-semibold transition-colors"
                              >
                                <Mail className="w-3 h-3" />
                                <span>Email</span>
                              </a>
                            )}
                          </div>

                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Directory Footer Banner */}
          <footer className="pt-8 border-t border-slate-200 text-center space-y-2">
            <div className="flex items-center justify-center gap-3">
              <div className="h-[1px] w-16 sm:w-28 bg-amber-400" />
              <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] text-[#0b1e3b] uppercase">
                LIONS INTERNATIONAL &bull; DISTRICT-322C4
              </p>
              <div className="h-[1px] w-16 sm:w-28 bg-amber-400" />
            </div>
            <p className="text-sm sm:text-base font-serif italic text-amber-600 tracking-wider">
              Together We Serve
            </p>
          </footer>

        </div>
      </main>
    </div>
  );
};
