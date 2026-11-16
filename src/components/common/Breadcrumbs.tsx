import React from 'react';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
  active?: boolean;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
  lightVariant?: boolean; // For display on navy banners
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ 
  items, 
  className = '',
  lightVariant = true 
}) => {
  return (
    <nav className={`flex items-center flex-wrap text-xs sm:text-sm font-medium ${className}`} aria-label="Breadcrumb">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        
        return (
          <React.Fragment key={index}>
            {index > 0 && (
              <ChevronRight className={`w-3.5 h-3.5 mx-1.5 shrink-0 ${lightVariant ? 'text-blue-200/60' : 'text-slate-400'}`} />
            )}
            {item.onClick && !isLast ? (
              <button
                type="button"
                onClick={item.onClick}
                className={`transition-colors cursor-pointer hover:underline ${
                  lightVariant 
                    ? 'text-blue-100 hover:text-white' 
                    : 'text-slate-600 hover:text-[#0b1e3b]'
                }`}
              >
                {item.label}
              </button>
            ) : (
              <span 
                className={`truncate max-w-[200px] sm:max-w-none ${
                  isLast
                    ? lightVariant 
                      ? 'text-white font-semibold' 
                      : 'text-[#0b1e3b] font-semibold'
                    : lightVariant 
                      ? 'text-blue-100/90' 
                      : 'text-slate-600'
                }`}
              >
                {item.label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
