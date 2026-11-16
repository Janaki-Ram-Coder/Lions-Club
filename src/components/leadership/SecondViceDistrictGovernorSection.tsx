import React from 'react';
import { ArrowRight, MapPin, Globe, Shield, Heart, Users, GraduationCap } from 'lucide-react';
import { SECOND_VICE_DISTRICT_GOVERNOR_2025_26 } from '../../data/svdgData';

interface SecondViceDistrictGovernorSectionProps {
  onNavigate: (path: string) => void;
}

export const SecondViceDistrictGovernorSection: React.FC<SecondViceDistrictGovernorSectionProps> = ({ onNavigate }) => {
  const svdg = SECOND_VICE_DISTRICT_GOVERNOR_2025_26;

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'graduation':
        return <GraduationCap className="w-4 h-4 text-blue-600 flex-shrink-0" />;
      case 'shield':
        return <Shield className="w-4 h-4 text-blue-600 flex-shrink-0" />;
      case 'users':
        return <Users className="w-4 h-4 text-blue-600 flex-shrink-0" />;
      case 'globe':
        return <Globe className="w-4 h-4 text-blue-600 flex-shrink-0" />;
      case 'heart':
      default:
        return <Heart className="w-4 h-4 text-rose-500 flex-shrink-0" />;
    }
  };

  return (
    <section
      id="second-vice-district-governor-section"
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 sm:py-3"
      aria-label="Second Vice District Governor 2025-26 Profile & Message"
    >
      {/* Section Header */}
      <div className="mb-3 sm:mb-4 text-center sm:text-left">
        <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
          <span className="w-8 h-1 bg-amber-400 rounded-full inline-block" />
          <span className="text-amber-600 font-bold uppercase tracking-wider text-xs sm:text-sm">
            DISTRICT 322C4 LEADERSHIP • 2025-26
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-serif text-[#0b1e3b] tracking-tight">
          Second Vice District Governor <span className="text-amber-500">Profile &amp; Message</span>
        </h2>
        <p className="mt-2 text-slate-600 text-xs sm:text-sm md:text-base max-w-3xl leading-relaxed">
          Administrative excellence, academic integrity, and dedicated humanitarian empowerment under the guiding conviction: &ldquo;Every child deserves the opportunity to learn, grow and dream&rdquo;.
        </p>
      </div>

      {/* Leadership Profile Card */}
      <article
        id={`svdg-card-${svdg.id}`}
        className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 shadow-xs hover:shadow-md transition-shadow duration-300 overflow-hidden"
      >
        <div className="p-5 sm:p-6 lg:p-8 flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">
          {/* Prominent Executive Portrait */}
          <div className="w-full sm:w-64 md:w-72 lg:w-72 xl:w-80 flex-shrink-0 self-center sm:self-start">
            <div className="relative aspect-[3/3.8] rounded-2xl overflow-hidden bg-gradient-to-b from-slate-100 via-slate-50 to-slate-200/70 border border-slate-200/90 shadow-sm ring-1 ring-slate-100 group">
              <img
                src={svdg.image}
                alt={`${svdg.name} and ${svdg.partnerName}`}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-102"
                loading="lazy"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  if (!target.src.includes('Logo-LCI-Transparant')) {
                    target.src = 'images/Logo-LCI-Transparant.png';
                    target.className = 'w-full h-full object-contain p-8 bg-slate-50 opacity-80';
                  }
                }}
              />
              {/* Subtle bottom soft vignette */}
              <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/25 via-black/10 to-transparent pointer-events-none" />

              {/* Tag at bottom of photo */}
              <div className="absolute bottom-2.5 inset-x-2.5 px-2 py-1 rounded-lg bg-[#061834]/85 backdrop-blur-xs text-center border border-amber-400/40">
                <span className="text-[10px] sm:text-[11px] font-bold text-amber-300 tracking-wide">
                  District Directory 2026-27 • Official Profile
                </span>
              </div>
            </div>
          </div>

          {/* Center Details Column */}
          <div className="flex-1 flex flex-col justify-between min-w-0 space-y-4 w-full self-stretch">
            <div>
              {/* Term & Role Badge */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-300/80 text-[11px] sm:text-xs font-bold tracking-wide uppercase mb-2.5">
                <span>{svdg.roleBadge}</span>
              </div>

              {/* Leader Name */}
              <h3 className="text-2xl sm:text-3xl font-bold font-serif text-[#0b1e3b] tracking-tight">
                {svdg.name}
              </h3>

              {/* Partner Name & Role */}
              <div className="text-sm sm:text-base font-serif font-semibold text-amber-700 mt-0.5">
                &amp; {svdg.partnerName}{' '}
                <span className="text-xs font-sans text-slate-500 font-normal">
                  ({svdg.partnerRole})
                </span>
              </div>

              {/* Location / Club */}
              <div className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-600 font-medium mt-2">
                <MapPin className="w-4 h-4 text-blue-600 flex-shrink-0" />
                <span>
                  {svdg.club} &bull; {svdg.district}, {svdg.location}
                </span>
              </div>

              {/* Bios */}
              <div className="mt-3.5 space-y-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                <p>{svdg.bioP1}</p>
                <p>{svdg.bioP2}</p>
              </div>
            </div>

            {/* Action Button */}
            <div className="pt-3">
              <button
                id={`read-message-${svdg.id}-btn`}
                type="button"
                onClick={() => onNavigate('/svdg-message')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-400 hover:bg-amber-500 text-[#071a38] text-xs sm:text-sm font-bold tracking-wide transition-all shadow-xs hover:shadow-md cursor-pointer active:scale-95 group"
              >
                <span>Read Full Message</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Right Quote Column */}
          <div className="w-full lg:w-72 xl:w-80 flex-shrink-0 bg-[#f0f6ff]/80 border border-blue-100 rounded-2xl p-5 lg:p-6 flex flex-col justify-between self-stretch">
            {/* Quotation Header & Text */}
            <div>
              <div className="text-amber-500 text-3xl sm:text-4xl font-serif font-black leading-none select-none mb-1">
                &ldquo;
              </div>
              <blockquote className="text-sm sm:text-base font-serif italic text-[#0b1e3b] font-medium leading-relaxed">
                &ldquo;{svdg.quote}&rdquo;
              </blockquote>
              <div className="mt-3 text-xs text-slate-600">
                <div className="font-bold text-[#0b1e3b]">{svdg.quoteAuthor}</div>
                <div className="text-slate-500 text-[11px] mt-0.5">{svdg.quoteRole}</div>
              </div>
            </div>

            {/* Feature Badges at Bottom */}
            <div className="mt-5 pt-4 border-t border-blue-200/60 space-y-2.5">
              {svdg.features.map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                  <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    {renderIcon(feat.icon)}
                  </div>
                  <span>{feat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </article>
    </section>
  );
};
