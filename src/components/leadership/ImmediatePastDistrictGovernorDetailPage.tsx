import React, { useState } from 'react';
import { ArrowLeft, MapPin, Award, BookOpen, GraduationCap, Heart, Calendar, Users, TreePine, Stethoscope } from 'lucide-react';
import { IMMEDIATE_PAST_DISTRICT_GOVERNOR_2025_26 } from '../../data/ipdgData';

interface ImmediatePastDistrictGovernorDetailPageProps {
  onNavigate: (path: string) => void;
}

export const ImmediatePastDistrictGovernorDetailPage: React.FC<ImmediatePastDistrictGovernorDetailPageProps> = ({ onNavigate }) => {
  const ipdg = IMMEDIATE_PAST_DISTRICT_GOVERNOR_2025_26;
  const [showOriginalPhoto, setShowOriginalPhoto] = useState(false);

  return (
    <div id="ipdg-detail-page" className="min-h-screen bg-[#fcfcfd] flex flex-col selection:bg-amber-400 selection:text-[#0b1e3b]">
      {/* Top Header Navigation Bar */}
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
            onClick={() => onNavigate('/past-council-leaders')}
            role="button"
            tabIndex={0}
            aria-label="Return to Council and Leaders page"
          >
            <span className="font-serif italic font-extrabold text-amber-300 text-2xl sm:text-3xl md:text-4xl select-none drop-shadow-sm tracking-wide">
              We Serve
            </span>
          </div>
        </div>
      </header>

      {/* Executive Profile Hero Section with Subtle Lion Watermark */}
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
          {/* Top-Left Back to Council & Leaders Button */}
          <div className="mb-6 flex justify-start">
            <button
              type="button"
              id="back-to-council-top-btn"
              onClick={() => onNavigate('/past-council-leaders')}
              className="inline-flex items-center justify-center gap-2.5 bg-[#061834] hover:bg-[#0b244d] text-white border-2 border-amber-400 rounded-full px-6 py-2.5 text-xs sm:text-sm font-bold shadow-md transition-all cursor-pointer group active:scale-95"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-amber-300" />
              <span>Back to Council &amp; Leaders</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column: Role Pill, Name, District, and Gold Logo Divider */}
            <div className="lg:col-span-8 space-y-2 sm:space-y-3">
              {/* Gold bar + Role */}
              <div className="flex items-center gap-3">
                <span className="w-12 sm:w-16 h-1 bg-amber-500 rounded-full inline-block flex-shrink-0" />
                <span className="text-xs sm:text-sm md:text-base font-bold uppercase tracking-wider text-[#0b2553]">
                  {ipdg.roleBadge}
                </span>
              </div>

              {/* Name */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-black uppercase text-[#0b2553] tracking-wide leading-none pt-1">
                {ipdg.name}
              </h1>

              {/* Partner Name & Role */}
              <p className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-amber-600">
                &amp; {ipdg.partnerName}{' '}
                <span className="text-sm sm:text-base font-sans font-medium text-slate-600">
                  ({ipdg.partnerRole})
                </span>
              </p>

              {/* Club and District Location */}
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-600 font-medium pt-1">
                <MapPin className="w-4 h-4 text-blue-600 flex-shrink-0" />
                <span>
                  {ipdg.club} &bull; {ipdg.district}, {ipdg.location}
                </span>
              </div>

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

              {/* Slogan Pill */}
              <div className="pt-2 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 font-serif font-bold text-sm tracking-wide shadow-xs">
                  <Heart className="w-4 h-4 text-rose-600" />
                  <span>Slogan 2025-26: &ldquo;{ipdg.theme}&rdquo;</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-800 border border-blue-200 text-xs font-semibold">
                  <GraduationCap className="w-3.5 h-3.5 text-blue-600" />
                  <span>Ph.D. Molecular Biology (Cholera)</span>
                </span>
              </div>
            </div>

            {/* Right Column: Framed Portrait of Leader Couple */}
            <div className="lg:col-span-4 flex flex-col items-center lg:items-end relative">
              {/* Diagonal gold corner accent band */}
              <div className="absolute -bottom-2 -right-2 sm:-bottom-3 sm:-right-3 w-40 h-24 bg-amber-400 transform rotate-12 rounded-lg opacity-90 hidden sm:block pointer-events-none" />

              <div className="relative z-10 w-60 sm:w-64 md:w-72 aspect-[4/4.8] rounded-2xl overflow-hidden border-2 border-slate-700/80 shadow-2xl bg-slate-900 group">
                <img
                  src={showOriginalPhoto ? ipdg.coupleImage : ipdg.image}
                  alt={`${ipdg.name} & ${ipdg.partnerName}`}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-102"
                  loading="eager"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'images/Logo-LCI-Transparant.png';
                    target.className = 'w-full h-full object-contain p-8 bg-slate-50 opacity-80';
                  }}
                />
              </div>

              {/* View Toggle Button */}
              <button
                type="button"
                onClick={() => setShowOriginalPhoto(!showOriginalPhoto)}
                className="mt-2 text-[11px] font-semibold text-slate-500 hover:text-amber-600 underline cursor-pointer"
              >
                {showOriginalPhoto ? 'Show Executive Portrait' : 'View Couple Photo Close-Up'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Message Container with Golden Border */}
      <main className="flex-1 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="rounded-3xl border-2 border-amber-300 bg-white shadow-xs p-6 sm:p-10 md:p-12 relative">
            {/* Message Header with Pencil Icon & Gold Line */}
            <div className="pb-3">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="text-xl sm:text-2xl text-amber-500" aria-hidden="true">✏️</span>
                  <h2 className="text-lg sm:text-xl font-black uppercase tracking-widest text-[#0b2553]">
                    PROFILE &amp; OFFICIAL MESSAGE
                  </h2>
                </div>
                <div className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
                  {ipdg.directoryPage}
                </div>
              </div>
              {/* Full Width Gold Divider Line */}
              <div className="w-full h-0.5 bg-amber-300 mt-2.5 mb-6 sm:mb-8" />
            </div>

            {/* Verbatim Paragraphs from Pages 110 & 111 */}
            <div className="space-y-4 sm:space-y-5 text-slate-800 text-sm sm:text-base leading-relaxed text-justify sm:text-left">
              {ipdg.fullBioParagraphs.map((para, idx) => (
                <p key={idx} className="first:font-medium first:text-slate-900">
                  {para}
                </p>
              ))}
            </div>

            {/* Slogan Banner Box */}
            <div className="mt-8 p-6 rounded-2xl bg-[#f0f6ff] border border-blue-200">
              <div className="text-amber-500 text-3xl font-serif font-black leading-none mb-2">
                &ldquo;
              </div>
              <blockquote className="text-lg sm:text-xl font-serif italic text-[#0b1e3b] font-bold">
                &ldquo;EMBRACE THE SERVICE&rdquo;
              </blockquote>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 font-medium">
                — Official Slogan for Lionistic Year 2025-26, District 322C4
              </p>
            </div>
          </div>

          {/* Social Impact & Visionary Achievements */}
          <div className="rounded-3xl border border-slate-200 bg-white shadow-xs p-6 sm:p-10">
            <div className="flex items-center gap-3 mb-6">
              <Award className="w-6 h-6 text-amber-500" />
              <h3 className="text-xl font-bold font-serif text-[#0b1e3b]">
                Key Humanitarian &amp; Environmental Impact
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {ipdg.socialInitiatives.map((init, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl border border-slate-200 bg-slate-50/60 hover:bg-white hover:border-amber-300 hover:shadow-xs transition-all flex flex-col justify-between"
                >
                  <div>
                    <h4 className="font-bold text-base text-[#0b1e3b] mb-2 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-amber-500 inline-block" />
                      {init.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {init.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Key Leadership Highlights & Milestones Timeline */}
          <div className="rounded-3xl border border-slate-200 bg-white shadow-xs p-6 sm:p-10">
            <div className="flex items-center gap-3 mb-6">
              <Calendar className="w-6 h-6 text-blue-600" />
              <h3 className="text-xl font-bold font-serif text-[#0b1e3b]">
                Distinguished Leadership Milestones
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {ipdg.milestones.map((milestone, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-amber-300 hover:shadow-xs transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="inline-block px-2.5 py-0.5 rounded-full bg-[#0b2553] text-amber-300 text-xs font-bold tracking-wide mb-2">
                      {milestone.year}
                    </div>
                    <h4 className="font-bold text-sm text-[#0b1e3b]">
                      {milestone.role}
                    </h4>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Professional Credentials & Community Support Card */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Biomedical Science & Veterinary Diagnostics */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 text-blue-700 font-bold mb-3 text-sm uppercase tracking-wider">
                  <Stethoscope className="w-5 h-5" />
                  <span>Biomedical &amp; Veterinary Science</span>
                </div>
                <h4 className="text-lg font-serif font-bold text-[#0b1e3b]">
                  33+ Years ICMR Scientific Career &amp; Discoveries
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  Ph.D. in Molecular Biological study on Cholera in Odisha. Over 33 years in Regional Medical Research Center (ICMR) Bhubaneswar; published 60+ scientific articles in peer-reviewed journals. Contributed to WHO Field Epidemiology programs in Bangkok (2009) and discovered a novel molecular diagnostic tool presented at the 99th Indian Science Congress. Currently Associate Professor of Microbiology at IVSAH (SOA University).
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500">
                <BookOpen className="w-4 h-4 text-amber-500" />
                <span>Life Member National Vector-Borne Diseases &bull; OLFT &bull; Bharatiya Yoga Sansthan</span>
              </div>
            </div>

            {/* Environmental Stewardship & Family */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 text-emerald-700 font-bold mb-3 text-sm uppercase tracking-wider">
                  <TreePine className="w-5 h-5" />
                  <span>Environmental Stewardship &amp; Family</span>
                </div>
                <h4 className="text-lg font-serif font-bold text-[#0b1e3b]">
                  30-Acre Jungle Afforestation &amp; Lions Heritage
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  Converted 30 acres of barren land into a flourishing green jungle with 3,000+ plantations around MCA Patrapada. Married to <strong>Lion Sarojini Sahoo</strong>, high school teacher and active member of Lions Club Bhubaneswar City. Proud parents of daughter <strong>Adyasha</strong>, pursuing her PhD in Neurobiology at the renowned Max Planck University in Munich, Germany.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500">
                <Users className="w-4 h-4 text-amber-500" />
                <span>Born May 18, 1961 &bull; Healthy Animal → Healthy Food → Healthy Globe</span>
              </div>
            </div>
          </div>

          {/* Bottom Back Button */}
          <div className="pt-6 flex justify-center">
            <button
              type="button"
              id="back-to-council-bottom-btn"
              onClick={() => onNavigate('/past-council-leaders')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0b2553] hover:bg-[#071836] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all cursor-pointer active:scale-95"
            >
              <ArrowLeft className="w-4 h-4 text-amber-400" />
              <span>Back to Council and Leaders Page</span>
            </button>
          </div>
        </div>
      </main>

      {/* Bottom District Directory Banner */}
      <footer className="relative bg-[#051833] text-white overflow-hidden border-t-2 border-amber-400 py-4 sm:py-5 mt-auto">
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
              DISTRICT DIRECTORY &bull; 2026-27
            </span>
            <span className="w-10 sm:w-20 md:w-28 h-0.5 bg-amber-400/80" />
          </div>

          {/* Right Page Number */}
          <div className="text-right">
            <span className="font-serif font-black text-sm sm:text-base md:text-lg text-white">
              110 - 111
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};
