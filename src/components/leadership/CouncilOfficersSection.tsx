import React, { useState } from 'react';
import { 
  User, 
  History, 
  Users, 
  FileText, 
  Coins, 
  Shield, 
  MapPin, 
  Phone, 
  Mail, 
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { COUNCIL_OFFICERS, CouncilOfficer } from '../../data/councilOfficersData';
import { CouncilLeaderHeroBanner } from './CouncilLeaderHeroBanner';

interface CouncilOfficersSectionProps {
  showHeaderBanner?: boolean;
}

export const CouncilOfficersSection: React.FC<CouncilOfficersSectionProps> = ({
  showHeaderBanner = true,
}) => {
  const getBadgeIcon = (iconName: CouncilOfficer['iconName']) => {
    switch (iconName) {
      case 'user':
        return <User className="w-4 h-4" />;
      case 'history':
        return <History className="w-4 h-4" />;
      case 'users':
        return <Users className="w-4 h-4" />;
      case 'file-text':
        return <FileText className="w-4 h-4" />;
      case 'coins':
        return <Coins className="w-4 h-4" />;
      case 'shield':
        return <Shield className="w-4 h-4" />;
      default:
        return <User className="w-4 h-4" />;
    }
  };

  return (
    <div id="council-officers-section" className="w-full bg-[#f8fafc] text-slate-900 selection:bg-amber-400 selection:text-[#0b1e3b]">
      {/* 1. TOP HEADER BANNER: EXACT TO REFERENCE IMAGE */}
      {showHeaderBanner && <CouncilLeaderHeroBanner />}

      {/* 2. MAIN SECTION HEADER: DISTRICT 322C4 COUNCIL OFFICERS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-6 sm:pt-12 sm:pb-8 relative">
        
        {/* Subtle Background Watermark on the Right */}
        <div className="absolute right-2 top-8 w-64 h-64 sm:w-80 sm:h-80 opacity-[0.035] pointer-events-none select-none">
          <img
            src="images/Logo-LCI-Transparant.png"
            alt=""
            className="w-full h-full object-contain"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/images/Logo-LCI-Transparant.png';
            }}
          />
        </div>

        {/* Title with decorative lines */}
        <div className="text-center space-y-2 mb-8 sm:mb-12 relative z-10">
          <div className="flex items-center justify-center gap-3">
            <span className="w-12 sm:w-20 h-0.5 bg-slate-300 rounded-full" />
            <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#0b1e3b]">
              DISTRICT 322C4
            </span>
            <span className="w-12 sm:w-20 h-0.5 bg-slate-300 rounded-full" />
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-black text-[#0b1e3b] tracking-tight relative inline-block">
            Council Officers
            <span className="block w-24 h-1 bg-amber-400 mx-auto mt-2 rounded-full" />
          </h2>

          <p className="text-sm sm:text-base text-slate-600 font-medium max-w-xl mx-auto pt-1">
            Our Dedicated Leaders for a Stronger Tomorrow
          </p>
        </div>

        {/* 3. 4-COLUMN GRID OF ALL 7 OFFICERS (MATCHING ATTACHED DESIGN) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 items-stretch relative z-10">
          
          {/* Row 1: First 4 Officers */}
          {COUNCIL_OFFICERS.slice(0, 4).map((officer) => (
            <div key={officer.id} className="w-full flex">
              <OfficerCard officer={officer} getBadgeIcon={getBadgeIcon} />
            </div>
          ))}

          {/* Row 2: Officers 5, 6, and 7 (Lion Dipak Agarwal, Lion Seema Goenka, Lion Pradeep Ku. Agrawal) */}
          {COUNCIL_OFFICERS.slice(4).map((officer) => (
            <div key={officer.id} className="w-full flex">
              <OfficerCard officer={officer} getBadgeIcon={getBadgeIcon} />
            </div>
          ))}

          {/* Row 2, Column 4: "More Service, More Impact" Artistic Calligraphy on Clean Background */}
          <div className="flex items-center justify-center lg:justify-center px-4 py-6 sm:py-8">
            <div className="text-center select-none transform -rotate-1 hover:rotate-0 transition-transform duration-300">
              <span className="font-serif italic text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#081a38] block leading-tight tracking-tight">
                More Service
              </span>
              <div className="relative inline-block mt-0.5 sm:mt-1">
                <span className="font-serif italic text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#081a38] block leading-tight tracking-tight">
                  More Impact
                </span>
                {/* Dynamic golden swoosh accent curve matching the reference graphic */}
                <svg
                  className="w-full h-3.5 sm:h-4 text-amber-500 mt-0.5"
                  viewBox="0 0 220 22"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M 4,14 C 60,22 170,22 216,4"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>

        </div>

        {/* 4. BOTTOM SUBTLE BRANDING DIVIDER (MATCHING IMAGE FOOTER) */}
        <div className="mt-12 sm:mt-16 pt-8 border-t border-slate-200 text-center relative z-10">
          <div className="flex items-center justify-center gap-3 sm:gap-4 text-xs sm:text-sm font-serif font-bold uppercase tracking-widest text-slate-500">
            <span>LIONS INTERNATIONAL</span>
            <span className="text-amber-500 font-black">•</span>
            <span>DISTRICT 322C4</span>
          </div>
        </div>

      </div>

      {/* 5. BOTTOM NAVY WAVE WITH GOLD ACCENT (MATCHING GRAPHIC FOOTER) */}
      <div className="w-full h-7 sm:h-10 bg-[#071936] relative overflow-hidden">
        <svg
          viewBox="0 0 1440 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          <path
            d="M 0,0 C 360,25 1080,25 1440,0 L 1440,40 L 0,40 Z"
            fill="#071936"
          />
          <path
            d="M 0,0 C 360,25 1080,25 1440,0"
            stroke="#f59e0b"
            strokeWidth="3"
            fill="none"
          />
        </svg>
      </div>
    </div>
  );
};

// Extracted Sub-Component for individual Council Officer Card
interface OfficerCardProps {
  officer: CouncilOfficer;
  getBadgeIcon: (iconName: CouncilOfficer['iconName']) => React.ReactNode;
}

const OfficerCard: React.FC<OfficerCardProps> = ({ officer, getBadgeIcon }) => {
  const [imgSrc, setImgSrc] = useState<string>(officer.image || officer.fallbackImage);
  const [fallbackAttempt, setFallbackAttempt] = useState(0);
  const [imgError, setImgError] = useState(false);

  const handleImageError = () => {
    if (fallbackAttempt === 0 && officer.fallbackImage && imgSrc !== officer.fallbackImage) {
      setFallbackAttempt(1);
      setImgSrc(officer.fallbackImage);
    } else if (fallbackAttempt <= 1 && imgSrc.startsWith('/')) {
      setFallbackAttempt(2);
      setImgSrc(imgSrc.slice(1));
    } else {
      setImgError(true);
    }
  };

  return (
    <div 
      id={`officer-${officer.id}`}
      className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs hover:shadow-md transition-all duration-200 p-4 sm:p-4.5 flex flex-col justify-between h-full w-full group"
    >
      <div>
        {/* Top Header Pill Badge */}
        <div className="mb-3.5">
          <div className={`inline-flex items-center gap-1.5 ${officer.badgeBg} ${officer.badgeText} px-3 py-1.5 rounded-xl text-[10.5px] sm:text-[11px] font-bold tracking-wider uppercase shadow-2xs w-full justify-start`}>
            {getBadgeIcon(officer.iconName)}
            <span className="truncate">{officer.role}</span>
          </div>
        </div>

        {/* Officer Photo & Details Row */}
        <div className="flex items-start gap-3 sm:gap-3.5">
          {/* Portrait Photo */}
          <div className="w-20 h-28 sm:w-22 sm:h-30 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shadow-xs flex-shrink-0 relative">
            {!imgError ? (
              <img
                src={imgSrc}
                alt={officer.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
                onError={handleImageError}
              />
            ) : (
              /* Dignified Initial Avatar Fallback */
              <div className="w-full h-full bg-gradient-to-b from-[#0b1e3b] to-[#06152b] text-white flex flex-col items-center justify-center p-2 text-center">
                <span className="font-serif font-black text-lg sm:text-xl text-amber-400">
                  {officer.name.split(' ').slice(1, 3).map((w) => w[0]).join('')}
                </span>
                <span className="text-[9px] uppercase tracking-wider text-slate-300 mt-1 font-semibold">
                  {officer.state}
                </span>
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex-1 min-w-0 space-y-2">
            {/* Officer Name */}
            <h4 className="font-serif font-bold text-sm sm:text-base text-[#0b1e3b] leading-tight">
              {officer.name}
            </h4>

            {/* Address */}
            <div className="flex items-start gap-1 text-[11px] text-slate-600">
              <MapPin className="w-3.5 h-3.5 text-amber-600 flex-shrink-0 mt-0.5" />
              <p className="leading-tight">
                {officer.address}
              </p>
            </div>

            {/* Phone Numbers */}
            <div className="flex items-start gap-1 text-[11px] text-slate-700">
              <Phone className="w-3.5 h-3.5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div className="flex flex-wrap gap-x-1 gap-y-0.5">
                {officer.phones.map((phone, idx) => (
                  <span key={phone} className="inline-flex items-center">
                    <a
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="text-slate-700 hover:text-amber-600 font-medium hover:underline transition-colors"
                      title={`Call ${officer.name}`}
                    >
                      {phone}
                    </a>
                    {idx < officer.phones.length - 1 && <span className="text-slate-400 ml-1">,</span>}
                  </span>
                ))}
              </div>
            </div>

            {/* Email Address */}
            <div className="flex items-start gap-1 text-[11px] text-slate-700">
              <Mail className="w-3.5 h-3.5 text-amber-600 flex-shrink-0 mt-0.5" />
              {officer.email ? (
                <a
                  href={`mailto:${officer.email}`}
                  className="text-slate-700 hover:text-amber-600 font-medium hover:underline truncate block max-w-[130px] sm:max-w-[150px] transition-colors"
                  title={`Email ${officer.name}`}
                >
                  {officer.email}
                </a>
              ) : (
                <span className="text-slate-400 font-medium">—</span>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
