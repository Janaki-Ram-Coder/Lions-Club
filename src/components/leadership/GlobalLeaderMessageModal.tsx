import React, { useEffect } from 'react';
import { X, MapPin, Quote, CheckCircle2, Award, Globe, Heart, Shield, Star, Users, Handshake } from 'lucide-react';
import { GlobalLeader } from '../../data/globalLeadersData';

interface GlobalLeaderMessageModalProps {
  leader: GlobalLeader | null;
  onClose: () => void;
}

export const GlobalLeaderMessageModal: React.FC<GlobalLeaderMessageModalProps> = ({ leader, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (leader) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [leader, onClose]);

  if (!leader) return null;

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'globe':
        return <Globe className="w-4 h-4 text-blue-600" />;
      case 'handshake':
        return <Handshake className="w-4 h-4 text-blue-600" />;
      case 'users':
        return <Users className="w-4 h-4 text-blue-600" />;
      case 'shield':
        return <Shield className="w-4 h-4 text-blue-600" />;
      case 'star':
        return <Star className="w-4 h-4 text-amber-500" />;
      case 'heart':
        return <Heart className="w-4 h-4 text-rose-500" />;
      default:
        return <Globe className="w-4 h-4 text-blue-600" />;
    }
  };

  return (
    <div
      id="leader-message-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="leader-message-modal-container"
        className="relative w-full max-w-3xl max-h-[92vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-slate-200 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="relative bg-[#061733] text-white p-5 sm:p-6 md:p-7 pr-14 flex-shrink-0 border-b border-slate-800 overflow-hidden">
          <div className="absolute -right-8 -top-8 w-40 h-40 opacity-10 pointer-events-none">
            <img
              src="images/Logo-LCI-Transparant.png"
              alt="Lions Emblem"
              className="w-full h-full object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/images/Logo-LCI-Transparant.png';
              }}
            />
          </div>

          {/* Close Button */}
          <button
            id="close-leader-modal-btn"
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="absolute top-4 right-4 sm:top-5 sm:right-5 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs font-bold uppercase tracking-wider mb-2.5">
            <span>{leader.roleBadge}</span>
          </div>

          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold font-serif text-white tracking-tight">
            {leader.name}
          </h2>

          <div className="flex items-center gap-1.5 text-slate-300 text-xs sm:text-sm mt-1">
            <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0" />
            <span>{leader.location}</span>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6 text-slate-700">
          {/* Quote Spotlight Card */}
          <div className="bg-sky-50/70 border border-sky-100/90 rounded-2xl p-4 sm:p-5 flex gap-3 sm:gap-4 items-start">
            <Quote className="w-8 h-8 text-amber-500 fill-amber-500/20 flex-shrink-0 mt-1" />
            <div>
              <p className="text-base sm:text-lg font-serif italic text-[#0b1e3b] leading-relaxed">
                “{leader.quote}”
              </p>
              <div className="mt-2 text-xs font-semibold text-slate-500">
                — {leader.quoteAuthor}, <span className="text-slate-700">{leader.quoteRole}</span>
              </div>
            </div>
          </div>

          {/* Theme Title if available */}
          {leader.themeTitle && (
            <div className="flex items-center gap-2 py-1 px-3.5 rounded-lg bg-amber-50 border border-amber-200/70 text-[#0b1e3b]">
              <Award className="w-4 h-4 text-amber-600 flex-shrink-0" />
              <span className="text-xs sm:text-sm font-bold uppercase tracking-wide">
                Guiding Theme: <span className="text-amber-800">{leader.themeTitle}</span>
              </span>
            </div>
          )}

          {/* Full Presidential / Leadership Message */}
          {leader.fullMessage && (
            <div className="space-y-4">
              <h3 className="text-base sm:text-lg font-bold text-[#0b1e3b] border-b border-slate-200 pb-2">
                Official Leadership Address
              </h3>
              <p className="font-semibold text-slate-900 text-sm sm:text-base">
                {leader.fullMessage.greeting}
              </p>

              {leader.fullMessage.paragraphs.map((p, idx) => (
                <p key={idx} className="text-sm sm:text-base leading-relaxed text-slate-700">
                  {p}
                </p>
              ))}

              {/* Key Priorities */}
              {leader.fullMessage.keyPriorities && leader.fullMessage.keyPriorities.length > 0 && (
                <div className="pt-3">
                  <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-900 mb-3">
                    Key Focus Areas & Humanitarian Priorities:
                  </h4>
                  <ul className="space-y-2">
                    {leader.fullMessage.keyPriorities.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Closing */}
              <div className="pt-4 border-t border-slate-200 text-xs sm:text-sm text-slate-600 whitespace-pre-line font-serif italic">
                {leader.fullMessage.closing}
              </div>
            </div>
          )}

          {/* Core Feature Tags */}
          <div className="pt-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Leadership Initiatives:
            </h4>
            <div className="flex flex-wrap gap-2">
              {leader.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-medium border border-slate-200"
                >
                  {renderIcon(feat.icon)}
                  <span>{feat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 border-t border-slate-200 p-4 sm:p-5 flex items-center justify-between gap-3 flex-shrink-0">
          <span className="text-xs text-slate-500 hidden sm:inline">
            Lions Clubs International • District 322C4 Global Voices
          </span>
          <button
            id="modal-close-action-btn"
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto ml-auto px-5 py-2 rounded-full bg-[#0b1e3b] hover:bg-[#07152b] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer shadow-xs active:scale-95"
          >
            Close Message
          </button>
        </div>
      </div>
    </div>
  );
};
