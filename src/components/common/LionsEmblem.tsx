import React from 'react';

interface LionsEmblemProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  className?: string;
  showText?: boolean;
  textColor?: 'dark' | 'light';
  alt?: string;
}

export const LionsEmblem: React.FC<LionsEmblemProps> = ({ 
  size = 'md', 
  className = '',
  showText = false,
  textColor = 'dark',
  alt = 'Lions Clubs International District 322C4 Logo'
}) => {
  const sizeMap = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-11 h-11',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24',
    '2xl': 'w-32 h-32',
  };

  // Primary source is /images/Logo-LCI-Transparant.png
  const logoSrc = '/images/Logo-LCI-Transparant.png';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <img
        src={logoSrc}
        alt={alt}
        className={`object-contain shrink-0 transition-transform ${sizeMap[size] || 'w-10 h-10'}`}
        referrerPolicy="no-referrer"
        onError={(e) => {
          // Fallback path in case root relative resolution is required
          const target = e.currentTarget;
          if (target.getAttribute('src') !== '/images/Logo-LCI-Transparant.png') {
            target.src = '/images/Logo-LCI-Transparant.png';
          }
        }}
      />
      
      {showText && (
        <div className="flex flex-col text-left justify-center">
          <span className={`font-bold tracking-tight text-sm sm:text-base uppercase leading-tight font-serif ${
            textColor === 'light' ? 'text-white' : 'text-[#0a192f]'
          }`}>
            Lions Clubs
          </span>
          <span className={`text-[11px] sm:text-xs font-semibold tracking-wider ${
            textColor === 'light' ? 'text-[#fbbf24]' : 'text-[#b45309]'
          }`}>
            District 322C4
          </span>
        </div>
      )}
    </div>
  );
};
