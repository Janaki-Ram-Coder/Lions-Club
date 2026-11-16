import React from 'react';
import { 
  ArrowLeft, 
  Home, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  Heart, 
  ShieldCheck, 
  Award, 
  Sparkles, 
  Building2,
  Users,
  IdCard
} from 'lucide-react';
import { ALL_REGIONS_DIRECTORY_DATA, RegionDirectorySectionData } from '../../data/regionZoneData';

interface RegionZoneChairpersonsPageProps {
  onNavigate: (path: string) => void;
}

export const RegionZoneChairpersonsPage: React.FC<RegionZoneChairpersonsPageProps> = ({ onNavigate }) => {
  const getInitials = (name: string) => {
    return name
      .replace(/^Lion\s+/i, '')
      .replace(/^Ln\.?\s+/i, '')
      .replace(/^Dr\.?\s+/i, '')
      .replace(/^Ku\.?\s+/i, '')
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map(part => part[0])
      .join('');
  };

  return (
    <div id="region-zone-chairpersons-page" className="min-h-screen bg-[#f8fafc] flex flex-col selection:bg-amber-400 selection:text-[#0b1e3b]">
      {/* Top Header Navigation Bar & Breadcrumbs */}
      <div className="bg-white border-b border-slate-200 sticky top-20 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <button
            id="back-to-home-btn"
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#0b1e3b] hover:bg-[#07152b] text-white text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-xs active:scale-95"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Main Page</span>
          </button>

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
            <span className="text-slate-500">District Cabinet</span>
            <span className="text-slate-300">/</span>
            <span className="text-[#0b1e3b] font-semibold">Region and Zone Chairpersons</span>
          </nav>
        </div>
      </div>

      {/* Hero Header Section */}
      <header className="bg-gradient-to-b from-[#06152b] via-[#0b1e3b] to-[#071936] text-white py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-800 relative overflow-hidden">
        {/* Subtle patterned gold grid watermark */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fbbf24_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
        
        {/* Watermark emblem */}
        <div className="absolute right-6 top-1/2 -translate-y-1/2 w-72 h-72 sm:w-96 sm:h-96 opacity-5 pointer-events-none select-none">
          <img
            src="/images/Logo-LCI-Transparant.png"
            alt=""
            className="w-full h-full object-contain"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        </div>

        <div className="max-w-5xl mx-auto relative z-10 text-center">
          {/* Official District Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/30 text-xs sm:text-sm font-bold uppercase tracking-widest mb-4 shadow-xs">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>LIONS INTERNATIONAL • DISTRICT 322C4</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif font-black text-white tracking-tight">
            District Cabinet 2026-27
          </h1>

          <div className="flex items-center justify-center gap-3 my-4">
            <span className="h-0.5 w-12 sm:w-24 bg-amber-400/60 rounded-full" />
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-amber-300 font-sans tracking-wide uppercase">
              Region & Zone Chairpersons
            </h2>
            <span className="h-0.5 w-12 sm:w-24 bg-amber-400/60 rounded-full" />
          </div>

          <p className="mt-3 text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed font-normal">
            Official Roll of Regional Administration and Zonal Leadership for Region 1 through Region 7, coordinating club development and humanitarian service programs across District 322C4.
          </p>

          {/* Quick Region Anchor Navigation */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {ALL_REGIONS_DIRECTORY_DATA.map((region) => (
              <a
                key={region.regionCode}
                href={`#${region.regionCode.toLowerCase()}`}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-amber-400 hover:text-[#0b1e3b] text-white border border-white/15 text-xs sm:text-sm font-bold transition-all shadow-xs cursor-pointer"
              >
                {region.regionLabel}
              </a>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content Area - Beautifully spaced & structured */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-18 space-y-20">
        {ALL_REGIONS_DIRECTORY_DATA.map((regionData: RegionDirectorySectionData, index: number) => {
          const { regionChairperson, zoneChairpersons, regionCode, regionLabel } = regionData;
          const rcInitials = getInitials(regionChairperson.name);

          return (
            <div
              key={regionCode}
              id={regionCode.toLowerCase()}
              className="space-y-12 scroll-mt-36"
            >
              {/* Region Number Heading Separator */}
              <div className="flex items-center gap-4">
                <span className="w-8 sm:w-16 h-0.5 bg-amber-400/70 rounded-full" />
                <div className="inline-flex items-center gap-2 text-sm sm:text-base font-black uppercase tracking-widest text-[#0b1e3b] bg-amber-100/70 px-5 py-2 rounded-full border border-amber-300 shadow-2xs">
                  <Award className="w-4 h-4 text-amber-700" />
                  <span>{regionLabel} Leadership Directory</span>
                </div>
                <div className="flex-1 h-px bg-slate-200" />
              </div>

              {/* ========================================================================= */}
              {/* SECTION: REGION CHAIR PERSON */}
              {/* ========================================================================= */}
              <section id={`rc-section-${regionCode.toLowerCase()}`} aria-labelledby={`rc-heading-${regionCode.toLowerCase()}`}>
                {/* Section Framing Header */}
                <div className="relative mb-6">
                  <div className="bg-gradient-to-r from-[#0b1e3b] via-[#16335e] to-[#0b1e3b] text-white rounded-2xl p-5 sm:p-6 shadow-md border border-amber-400/30 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-12 rounded-xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-300 shrink-0">
                        <Award className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-amber-300 uppercase tracking-widest">
                          District Cabinet Leadership
                        </div>
                        <h3 id={`rc-heading-${regionCode.toLowerCase()}`} className="text-lg sm:text-2xl font-serif font-black tracking-wide text-white">
                          {regionChairperson.bannerTitle}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {regionChairperson.isMjf && (
                        <span className="px-3 py-1 rounded-md bg-amber-500/20 text-amber-300 border border-amber-400/50 text-xs font-black uppercase tracking-wider">
                          MJF Fellow
                        </span>
                      )}
                      <span className="px-4 py-1.5 rounded-full bg-amber-400 text-[#0b1e3b] text-xs sm:text-sm font-black uppercase tracking-wider shadow-sm">
                        {regionCode}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Region Chairperson Large Primary Profile Card */}
                <div className="bg-white rounded-3xl border border-slate-200 shadow-md overflow-hidden hover:shadow-xl transition-all duration-300">
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    
                    {/* Left Column: Enlarged Portrait & Identity Box */}
                    <div className="lg:col-span-4 bg-gradient-to-b from-slate-50 via-slate-100/60 to-slate-50 p-8 sm:p-10 flex flex-col items-center text-center justify-center border-b lg:border-b-0 lg:border-r border-slate-200 relative">
                      <div className="relative mb-6">
                        {/* Enlarged Avatar Box */}
                        <div className="w-44 h-44 sm:w-52 sm:h-52 md:w-56 md:h-56 rounded-3xl bg-gradient-to-tr from-[#0b1e3b] via-[#153460] to-[#214a87] border-4 border-amber-400 shadow-xl flex flex-col items-center justify-center text-white relative overflow-hidden group">
                          <span className="font-serif font-black text-5xl sm:text-6xl text-amber-300 tracking-wider">
                            {rcInitials || regionCode}
                          </span>
                          <span className="text-xs uppercase font-bold tracking-widest text-slate-200 mt-2 px-3 py-0.5 rounded-full bg-white/10 border border-white/20">
                            {regionCode}
                          </span>
                          <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>

                        {/* Corner Ribbon Badge */}
                        <div className="absolute -bottom-3 right-1/2 translate-x-1/2 bg-[#0b1e3b] text-amber-300 px-4 py-1 rounded-full text-xs font-bold border-2 border-amber-400 shadow-md whitespace-nowrap">
                          Region Chair Person
                        </div>
                      </div>

                      <h4 className="text-2xl sm:text-3xl font-serif font-black text-[#0b1e3b] mt-3">
                        {regionChairperson.name}
                      </h4>

                      <div className="mt-2 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-amber-50 border border-amber-200/80 text-amber-900 text-xs sm:text-sm font-bold">
                        <Building2 className="w-4 h-4 text-amber-700 shrink-0" />
                        <span>Home Club: {regionChairperson.personalInfo.homeClub}</span>
                      </div>

                      <div className="mt-5 pt-5 border-t border-slate-200 w-full flex items-center justify-center gap-2 text-sm text-slate-600 font-medium">
                        <IdCard className="w-4 h-4 text-[#0b1e3b]" />
                        <span>Member ID: <strong className="text-slate-900 font-bold">{regionChairperson.personalInfo.memberId}</strong></span>
                      </div>
                    </div>

                    {/* Right Column: Structured Information Grid with Improved Scale */}
                    <div className="lg:col-span-8 p-8 sm:p-10 flex flex-col justify-between">
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-5 pb-2.5 border-b border-slate-100 flex items-center justify-between">
                          <span>Officer Official Credentials & Contact Roster</span>
                          <span className="text-amber-800 bg-amber-100/70 border border-amber-300/50 px-2.5 py-0.5 rounded text-xs font-bold">
                            District Cabinet 2026-27
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 text-sm">
                          {/* Member ID */}
                          <div className="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-2xs">
                            <div className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">
                              <IdCard className="w-4 h-4 text-amber-600" />
                              <span>Member ID</span>
                            </div>
                            <div className="font-extrabold text-slate-900 text-lg sm:text-xl">
                              {regionChairperson.personalInfo.memberId}
                            </div>
                          </div>

                          {/* Home Club */}
                          <div className="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-2xs">
                            <div className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">
                              <Building2 className="w-4 h-4 text-blue-600" />
                              <span>Home Club</span>
                            </div>
                            <div className="font-extrabold text-slate-900 text-lg sm:text-xl truncate">
                              {regionChairperson.personalInfo.homeClub}
                            </div>
                          </div>

                          {/* D.O.B. & D.O.M. */}
                          <div className="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-2xs">
                            <div className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">
                              <Calendar className="w-4 h-4 text-emerald-600" />
                              <span>Important Dates</span>
                            </div>
                            <div className="font-bold text-slate-900 space-y-0.5 text-sm sm:text-base">
                              <div>D.O.B. : <span className="font-extrabold text-[#0b1e3b]">{regionChairperson.personalInfo.dob}</span></div>
                              <div>D.O.M. : <span className="font-extrabold text-[#0b1e3b]">{regionChairperson.personalInfo.dom}</span></div>
                            </div>
                          </div>

                          {/* Spouse */}
                          <div className="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-2xs">
                            <div className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">
                              <Heart className="w-4 h-4 text-rose-500" />
                              <span>Spouse</span>
                            </div>
                            <div className="font-extrabold text-slate-900 text-lg sm:text-xl">
                              {regionChairperson.personalInfo.spouse || '—'}
                            </div>
                          </div>

                          {/* Residential Address */}
                          <div className="sm:col-span-2 bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-2xs">
                            <div className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase tracking-wider mb-1.5">
                              <MapPin className="w-4 h-4 text-red-500" />
                              <span>Residential / Correspondence Address</span>
                            </div>
                            <div className="font-semibold text-slate-800 text-sm sm:text-base leading-relaxed">
                              {regionChairperson.personalInfo.address || '—'}
                            </div>
                          </div>

                          {/* Mobile Number */}
                          <div className="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-2xs">
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">
                                <Phone className="w-4 h-4 text-emerald-600" />
                                <span>Mobile No.</span>
                              </div>
                              <a
                                href={`tel:${regionChairperson.personalInfo.mobile.replace(/\s+/g, '')}`}
                                className="font-extrabold text-[#0b1e3b] hover:text-amber-600 transition-colors text-base sm:text-lg block truncate"
                              >
                                {regionChairperson.personalInfo.mobile.startsWith('+') ? '' : '+91 '}
                                {regionChairperson.personalInfo.mobile}
                              </a>
                            </div>
                          </div>

                          {/* Email */}
                          <div className="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-2xs">
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">
                                <Mail className="w-4 h-4 text-indigo-600" />
                                <span>Email Address</span>
                              </div>
                              <a
                                href={`mailto:${regionChairperson.personalInfo.email}`}
                                className="font-extrabold text-[#0b1e3b] hover:text-amber-600 transition-colors text-sm sm:text-base block truncate"
                                title={regionChairperson.personalInfo.email}
                              >
                                {regionChairperson.personalInfo.email}
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Direct Action Bar */}
                      <div className="mt-8 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-end gap-3">
                        <a
                          href={`tel:${regionChairperson.personalInfo.mobile.replace(/\s+/g, '')}`}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0b1e3b] hover:bg-[#07152b] text-white text-sm font-bold transition-all shadow-sm active:scale-95 cursor-pointer"
                        >
                          <Phone className="w-4 h-4" />
                          <span>Call Officer</span>
                        </a>
                        <a
                          href={`mailto:${regionChairperson.personalInfo.email}`}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-bold transition-all shadow-sm active:scale-95 cursor-pointer"
                        >
                          <Mail className="w-4 h-4" />
                          <span>Send Email</span>
                        </a>
                      </div>
                    </div>

                  </div>
                </div>
              </section>

              {/* ========================================================================= */}
              {/* SECTION: ZONE CHAIRPERSON SECTION */}
              {/* ========================================================================= */}
              <section id={`zc-section-${regionCode.toLowerCase()}`} aria-labelledby={`zc-heading-${regionCode.toLowerCase()}`} className="pt-6">
                
                {/* Distinct Section Banner Matching Directory Heading */}
                <div className="text-center mb-10 relative">
                  <div className="flex items-center justify-center gap-4 mb-3">
                    <span className="w-16 sm:w-32 h-0.5 bg-gradient-to-r from-transparent to-amber-500" />
                    <div className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-2xl bg-gradient-to-r from-[#0b1e3b] via-[#142e54] to-[#0b1e3b] text-white border-2 border-amber-400/50 shadow-lg">
                      <ShieldCheck className="w-6 h-6 text-amber-300" />
                      <h3 id={`zc-heading-${regionCode.toLowerCase()}`} className="text-xl sm:text-2xl md:text-3xl font-serif font-black tracking-widest uppercase text-amber-300">
                        ZONE CHAIRPERSON
                      </h3>
                    </div>
                    <span className="w-16 sm:w-32 h-0.5 bg-gradient-to-l from-transparent to-amber-500" />
                  </div>
                  <p className="text-sm sm:text-base text-slate-500 font-medium max-w-xl mx-auto">
                    Zonal leadership administering club activities and humanitarian initiatives under {regionCode}
                  </p>
                </div>

                {/* 2-Column Responsive Grid of Zone Chairpersons */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-stretch">
                  {zoneChairpersons.map((zoneOfficer) => {
                    const zcInitials = getInitials(zoneOfficer.name);

                    return (
                      <div
                        key={zoneOfficer.id}
                        id={`officer-card-${zoneOfficer.id}`}
                        className="bg-white rounded-3xl border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group"
                      >
                        {/* Card Header Ribbon */}
                        <div className="bg-gradient-to-r from-[#0b1e3b] to-[#122b4d] text-white px-6 py-4.5 border-b border-amber-400/30 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <span className="px-3 py-1 rounded-lg bg-amber-400 text-[#0b1e3b] font-black text-xs sm:text-sm uppercase tracking-wider shadow-xs">
                              {zoneOfficer.zoneCode}
                            </span>
                            <span className="font-serif font-bold text-base sm:text-lg text-white tracking-wide truncate">
                              {zoneOfficer.designation}
                            </span>
                          </div>

                          {zoneOfficer.isMjf && (
                            <span className="px-2.5 py-1 rounded-md bg-amber-500/20 text-amber-300 border border-amber-400/50 text-xs font-black uppercase tracking-wider">
                              MJF Fellow
                            </span>
                          )}
                        </div>

                        {/* Top Profile Summary with Enlarged Portrait */}
                        <div className="p-6 sm:p-7 pb-4 flex items-start gap-5">
                          {/* Portrait Avatar Enlarged */}
                          <div className="relative shrink-0">
                            <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-2xl bg-gradient-to-tr from-[#0b1e3b] via-[#142f56] to-[#1e3f74] border-3 border-amber-400 shadow-md flex flex-col items-center justify-center text-white">
                              <span className="font-serif font-black text-2xl sm:text-3xl md:text-4xl text-amber-300">
                                {zcInitials || zoneOfficer.zoneCode}
                              </span>
                              <span className="text-[10px] sm:text-xs uppercase font-bold text-slate-300 mt-1 px-2 py-0.5 rounded bg-white/10">
                                {zoneOfficer.zoneCode}
                              </span>
                            </div>
                            <div className="absolute -bottom-2 -right-1 bg-amber-400 text-[#0b1e3b] p-1.5 rounded-lg shadow-sm border border-amber-300">
                              <ShieldCheck className="w-4 h-4" />
                            </div>
                          </div>

                          {/* Name & Home Club */}
                          <div className="flex-1 min-w-0 pt-1">
                            <div className="text-xs font-bold text-amber-600 uppercase tracking-wider">
                              District Cabinet 2026-27
                            </div>
                            <h4 className="text-lg sm:text-xl md:text-2xl font-serif font-bold text-[#0b1e3b] leading-tight group-hover:text-amber-700 transition-colors mt-0.5">
                              {zoneOfficer.name}
                            </h4>
                            <div className="flex items-center gap-1.5 mt-2 text-xs sm:text-sm text-slate-700 font-medium">
                              <Building2 className="w-4 h-4 text-blue-600 shrink-0" />
                              <span className="truncate">H. Club: <strong>{zoneOfficer.personalInfo.homeClub}</strong></span>
                            </div>
                            <div className="flex items-center gap-1.5 mt-1 text-xs sm:text-sm text-slate-500 font-medium">
                              <IdCard className="w-4 h-4 text-slate-400 shrink-0" />
                              <span>Member ID: <strong className="text-slate-800">{zoneOfficer.personalInfo.memberId}</strong></span>
                            </div>
                          </div>
                        </div>

                        {/* Body Information Roster with Larger Typography */}
                        <div className="px-6 sm:px-7 py-3 space-y-3.5 text-xs sm:text-sm text-slate-600 border-t border-slate-100 flex-1">
                          {/* D.O.B. & D.O.M. & Spouse */}
                          <div className="grid grid-cols-2 gap-3 pt-1">
                            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 shadow-2xs">
                              <div className="text-[11px] uppercase font-bold text-slate-400 flex items-center gap-1.5 mb-1">
                                <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                                <span>D.O.B. / D.O.M.</span>
                              </div>
                              <div className="text-slate-900 font-bold text-xs sm:text-sm">
                                {zoneOfficer.personalInfo.dob} | {zoneOfficer.personalInfo.dom}
                              </div>
                            </div>

                            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 shadow-2xs">
                              <div className="text-[11px] uppercase font-bold text-slate-400 flex items-center gap-1.5 mb-1">
                                <Heart className="w-3.5 h-3.5 text-rose-500" />
                                <span>Spouse</span>
                              </div>
                              <div className="text-slate-900 font-bold text-xs sm:text-sm truncate">
                                {zoneOfficer.personalInfo.spouse || '—'}
                              </div>
                            </div>
                          </div>

                          {/* Address */}
                          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 shadow-2xs flex items-start gap-2.5">
                            <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                            <div className="text-slate-700 leading-relaxed text-xs sm:text-sm">
                              <span className="font-bold text-slate-400 block text-[11px] uppercase tracking-wider mb-0.5">
                                Residential / Correspondence Address
                              </span>
                              {zoneOfficer.personalInfo.address || '—'}
                            </div>
                          </div>

                          {/* Contact details */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 shadow-2xs">
                              <div className="min-w-0">
                                <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider block">Mobile</span>
                                <a
                                  href={`tel:${zoneOfficer.personalInfo.mobile.replace(/\s+/g, '')}`}
                                  className="font-bold text-[#0b1e3b] hover:text-amber-600 transition-colors text-xs sm:text-sm truncate block mt-0.5"
                                >
                                  {zoneOfficer.personalInfo.mobile.startsWith('+') ? '' : '+91 '}
                                  {zoneOfficer.personalInfo.mobile}
                                </a>
                              </div>
                            </div>

                            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 shadow-2xs">
                              <div className="min-w-0">
                                <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider block">Email</span>
                                <a
                                  href={`mailto:${zoneOfficer.personalInfo.email}`}
                                  className="font-bold text-[#0b1e3b] hover:text-amber-600 transition-colors text-xs sm:text-sm truncate block mt-0.5"
                                  title={zoneOfficer.personalInfo.email}
                                >
                                  {zoneOfficer.personalInfo.email}
                                </a>
                              </div>
                            </div>
                          </div>

                          {/* Clubs Assigned Box with Pill Badges */}
                          <div className="pt-2">
                            <div className="flex items-center justify-between mb-2.5">
                              <span className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                                <Users className="w-4 h-4 text-amber-600" />
                                <span>Clubs under {zoneOfficer.zoneCode}</span>
                              </span>
                              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                                {zoneOfficer.clubs.length} Clubs
                              </span>
                            </div>

                            <div className="flex flex-wrap gap-2">
                              {zoneOfficer.clubs.map((club, idx) => (
                                <div
                                  key={idx}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 shadow-2xs text-xs sm:text-sm font-bold text-[#0b1e3b] hover:border-amber-400 hover:bg-amber-50/50 transition-colors"
                                >
                                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                                  <span>{club}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Card Action Footer */}
                        <div className="p-4 sm:px-7 bg-slate-50/90 border-t border-slate-100 flex items-center justify-end gap-3 mt-auto">
                          <a
                            href={`tel:${zoneOfficer.personalInfo.mobile.replace(/\s+/g, '')}`}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0b1e3b] hover:bg-[#07152b] text-white text-xs sm:text-sm font-bold transition-colors shadow-2xs active:scale-95"
                          >
                            <Phone className="w-3.5 h-3.5" />
                            <span>Call</span>
                          </a>
                          <a
                            href={`mailto:${zoneOfficer.personalInfo.email}`}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs sm:text-sm font-bold transition-colors shadow-2xs active:scale-95"
                          >
                            <Mail className="w-3.5 h-3.5" />
                            <span>Email</span>
                          </a>
                        </div>

                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Decorative Divider between regions (except after last region) */}
              {index < ALL_REGIONS_DIRECTORY_DATA.length - 1 && (
                <div className="pt-10 flex items-center justify-center">
                  <div className="w-full max-w-2xl flex items-center gap-4">
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent" />
                    <div className="w-2 h-2 rounded-full bg-amber-400" />
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent" />
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {/* Subtle Footer Motto */}
        <div className="pt-12 border-t border-slate-200 text-center space-y-2">
          <p className="text-sm sm:text-base text-slate-500 font-serif italic">
            "We Serve • More Service, More Impact"
          </p>
        </div>

      </main>
    </div>
  );
};
