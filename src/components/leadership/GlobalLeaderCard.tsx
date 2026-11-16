import React from 'react';
import { ArrowRight, MapPin, Globe, Handshake, Users, Shield, Star, Heart } from 'lucide-react';
import { GlobalLeader } from '../../data/globalLeadersData';

interface GlobalLeaderCardProps {
  leader: GlobalLeader;
  onSelect: (leader: GlobalLeader) => void;
}

export const GlobalLeaderCard: React.FC<GlobalLeaderCardProps> = ({ leader, onSelect }) => {
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'globe':
        return <Globe className="w-4 h-4 text-blue-600 flex-shrink-0" />;
      case 'handshake':
        return <Handshake className="w-4 h-4 text-blue-600 flex-shrink-0" />;
      case 'users':
        return <Users className="w-4 h-4 text-blue-600 flex-shrink-0" />;
      case 'shield':
        return <Shield className="w-4 h-4 text-blue-600 flex-shrink-0" />;
      case 'star':
        return <Star className="w-4 h-4 text-amber-500 flex-shrink-0" />;
      case 'heart':
        return <Heart className="w-4 h-4 text-rose-500 flex-shrink-0" />;
      default:
        return <Globe className="w-4 h-4 text-blue-600 flex-shrink-0" />;
    }
  };

  return (
    <article
      id={`leader-card-${leader.id}`}
      className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 shadow-xs hover:shadow-md transition-shadow duration-300 overflow-hidden"
    >
      <div className="p-5 sm:p-6 lg:p-8 flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">
        {/* Prominent Executive Portrait */}
        <div className="w-full sm:w-64 md:w-72 lg:w-72 xl:w-80 flex-shrink-0 self-center sm:self-start">
          <div className="relative aspect-[3/3.8] rounded-2xl overflow-hidden bg-gradient-to-b from-slate-100 via-slate-50 to-slate-200/70 border border-slate-200/90 shadow-sm ring-1 ring-slate-100 group">
            <img
              src={leader.image}
              alt={leader.name}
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
            <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/15 to-transparent pointer-events-none" />
          </div>
        </div>

        {/* Center Details Column */}
        <div className="flex-1 flex flex-col justify-between min-w-0 space-y-4 w-full self-stretch">
          <div>
            {/* Term & Role Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-300/80 text-[11px] sm:text-xs font-bold tracking-wide uppercase mb-2.5">
              <span>{leader.roleBadge}</span>
            </div>

            {/* Leader Name */}
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#0b1e3b] tracking-tight">
              {leader.name}
            </h2>

            {/* Location */}
            <div className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-600 font-medium mt-1">
              <MapPin className="w-4 h-4 text-blue-600 flex-shrink-0" />
              <span>{leader.location}</span>
            </div>

            {/* Bios */}
            <div className="mt-3.5 space-y-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <p>{leader.bioP1}</p>
              {leader.bioP2 && <p>{leader.bioP2}</p>}
            </div>
          </div>

          {/* Action Button */}
          <div className="pt-3">
            <button
              id={`read-message-${leader.id}-btn`}
              type="button"
              onClick={() => onSelect(leader)}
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
              “
            </div>
            <blockquote className="text-sm sm:text-base font-serif italic text-[#0b1e3b] font-medium leading-relaxed">
              “{leader.quote}”
            </blockquote>
            <div className="mt-3 text-xs text-slate-600">
              <div className="font-bold text-[#0b1e3b]">{leader.quoteAuthor}</div>
              <div className="text-slate-500 text-[11px] mt-0.5">{leader.quoteRole}</div>
            </div>
          </div>

          {/* Feature Badges at Bottom */}
          <div className="mt-5 pt-4 border-t border-blue-200/60 space-y-2.5">
            {leader.features.map((feat, idx) => (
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
  );
};

