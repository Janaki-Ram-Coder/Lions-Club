import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Menu, X, ShieldAlert, ChevronDown, ChevronRight } from 'lucide-react';
import { LionsEmblem } from './LionsEmblem';
import { useHistoryBackClose } from '../../hooks/useHistoryBackClose';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPath,
  onNavigate,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAboutDropdownOpen, setIsAboutDropdownOpen] = useState(false);
  const [isMobileAboutExpanded, setIsMobileAboutExpanded] = useState(false);
  const [isLeadershipDropdownOpen, setIsLeadershipDropdownOpen] = useState(false);
  const [isMobileLeadershipExpanded, setIsMobileLeadershipExpanded] = useState(false);
  const [isEventsDropdownOpen, setIsEventsDropdownOpen] = useState(false);
  const [isMobileEventsExpanded, setIsMobileEventsExpanded] = useState(false);
  const [isDistrictCommandHovered, setIsDistrictCommandHovered] = useState(false);
  const [isMobileDistrictCommandExpanded, setIsMobileDistrictCommandExpanded] = useState(false);
  const aboutDropdownRef = useRef<HTMLDivElement>(null);
  const leadershipDropdownRef = useRef<HTMLDivElement>(null);
  const eventsDropdownRef = useRef<HTMLDivElement>(null);
  const districtCommandTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  useHistoryBackClose(isMobileMenuOpen, closeMobileMenu, 'header-mobile-menu');

  // Ensure open menus/dropdowns close smoothly on browser Back/Forward route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsAboutDropdownOpen(false);
    setIsLeadershipDropdownOpen(false);
    setIsEventsDropdownOpen(false);
    setIsDistrictCommandHovered(false);
  }, [currentPath]);

  const handleDistrictCommandEnter = () => {
    if (districtCommandTimeoutRef.current) {
      clearTimeout(districtCommandTimeoutRef.current);
      districtCommandTimeoutRef.current = null;
    }
    setIsDistrictCommandHovered(true);
  };

  const handleDistrictCommandLeave = () => {
    if (districtCommandTimeoutRef.current) {
      clearTimeout(districtCommandTimeoutRef.current);
    }
    districtCommandTimeoutRef.current = setTimeout(() => {
      setIsDistrictCommandHovered(false);
    }, 300);
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        aboutDropdownRef.current &&
        !aboutDropdownRef.current.contains(event.target as Node) &&
        leadershipDropdownRef.current &&
        !leadershipDropdownRef.current.contains(event.target as Node) &&
        eventsDropdownRef.current &&
        !eventsDropdownRef.current.contains(event.target as Node)
      ) {
        if (districtCommandTimeoutRef.current) {
          clearTimeout(districtCommandTimeoutRef.current);
          districtCommandTimeoutRef.current = null;
        }
        setIsAboutDropdownOpen(false);
        setIsLeadershipDropdownOpen(false);
        setIsEventsDropdownOpen(false);
        setIsDistrictCommandHovered(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      if (districtCommandTimeoutRef.current) {
        clearTimeout(districtCommandTimeoutRef.current);
      }
    };
  }, []);

  const aboutSubgroups = [
    {
      label: 'Heritage and Foundation',
      path: '/heritage-foundation',
    },
    {
      label: 'Tradition and Code',
      path: '/traditions-code',
    },
  ];

  const districtCommandSublinks = [
    {
      label: 'District Cabinets',
      path: '/district-cabinets',
    },
    {
      label: 'District Cabinet Members',
      path: '/district-cabinet-members',
    },
    {
      label: 'Region and Zone Chairpersons',
      path: '/region-zone-chairpersons',
    },
  ];

  const eventsProgramsSublinks = [
    {
      label: 'Activities',
      path: '/activities',
    },
    {
      label: 'Global Framework',
      path: '/global-framework',
    },
  ];

  const handleNavClick = (path: string) => {
    if (districtCommandTimeoutRef.current) {
      clearTimeout(districtCommandTimeoutRef.current);
      districtCommandTimeoutRef.current = null;
    }
    onNavigate(path);
    setIsMobileMenuOpen(false);
    setIsAboutDropdownOpen(false);
    setIsLeadershipDropdownOpen(false);
    setIsEventsDropdownOpen(false);
    setIsDistrictCommandHovered(false);
  };

  const isAboutActive = 
    currentPath === '/heritage-foundation' ||
    currentPath === '/traditions-code';

  const isEventsProgramsActive =
    currentPath === '/activities' ||
    currentPath.startsWith('/activities') ||
    currentPath === '/global-framework' ||
    currentPath.startsWith('/global-framework');

  const isDistrictCommandActive =
    currentPath === '/district-cabinate' ||
    currentPath === '/district-cabinet' ||
    currentPath === '/district-cabinets' ||
    currentPath === '/district-cabinet-members' ||
    currentPath === '/region-zone-chairpersons';

  const isLeadershipActive =
    isDistrictCommandActive ||
    currentPath === '/district-command' ||
    currentPath.startsWith('/district-command') ||
    currentPath === '/global-voices' ||
    currentPath.startsWith('/global-voices') ||
    currentPath === '/past-council-leaders' ||
    currentPath.startsWith('/past-council-leaders') ||
    currentPath === '/district-governor-message' ||
    currentPath === '/fvdg-message' ||
    currentPath === '/svdg-message' ||
    currentPath === '/ipdg-message' ||
    currentPath === '/leadership';

  const isActive = (path: string) => {
    if (path === '/' && currentPath === '/') return true;
    if (path !== '/' && currentPath.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo & Title */}
          <button
            type="button"
            onClick={() => handleNavClick('/')}
            className="flex items-center gap-3 cursor-pointer text-left focus:outline-hidden"
          >
            <LionsEmblem size="md" showText={true} />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {/* Home */}
            <button
              onClick={() => handleNavClick('/')}
              className={`px-3 py-2 text-sm font-medium transition-all relative cursor-pointer ${
                currentPath === '/'
                  ? 'text-[#0b1e3b] font-semibold'
                  : 'text-slate-600 hover:text-[#0b1e3b]'
              }`}
            >
              Home
              {currentPath === '/' && (
                <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#f59e0b] rounded-full" />
              )}
            </button>

            {/* About Us with Clean Dropdown */}
            <div 
              ref={aboutDropdownRef}
              className="relative"
              onMouseEnter={() => setIsAboutDropdownOpen(true)}
              onMouseLeave={() => setIsAboutDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setIsAboutDropdownOpen(!isAboutDropdownOpen)}
                className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition-all relative cursor-pointer ${
                  isAboutActive
                    ? 'text-[#0b1e3b] font-semibold'
                    : 'text-slate-600 hover:text-[#0b1e3b]'
                }`}
              >
                <span>About Us</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isAboutDropdownOpen ? 'rotate-180 text-[#f59e0b]' : 'text-slate-400'}`} />
                {isAboutActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#f59e0b] rounded-full" />
                )}
              </button>

              {/* Clean & Professional Subgroup Dropdown Menu */}
              {isAboutDropdownOpen && (
                <div className="absolute top-full left-0 w-60 pt-2 z-50 animate-in fade-in-50 slide-in-from-top-1 duration-150">
                  <div className="bg-white rounded-xl shadow-lg border border-slate-200 py-2 px-1.5 space-y-0.5">
                    {aboutSubgroups.map((sub) => {
                      const isCurrent = currentPath === sub.path;
                      return (
                        <button
                          key={sub.path}
                          type="button"
                          onClick={() => handleNavClick(sub.path)}
                          className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm transition-colors cursor-pointer block ${
                            isCurrent
                              ? 'bg-amber-50 text-[#0b1e3b] font-semibold'
                              : 'text-slate-700 hover:bg-slate-100 hover:text-[#0b1e3b] font-medium'
                          }`}
                        >
                          {sub.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Leadership with Clean Dropdown */}
            <div 
              ref={leadershipDropdownRef}
              className="relative"
              onMouseEnter={() => setIsLeadershipDropdownOpen(true)}
              onMouseLeave={() => {
                setIsLeadershipDropdownOpen(false);
                setIsDistrictCommandHovered(false);
              }}
            >
              <button
                type="button"
                onClick={() => setIsLeadershipDropdownOpen(!isLeadershipDropdownOpen)}
                className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition-all relative cursor-pointer ${
                  isLeadershipActive
                    ? 'text-[#0b1e3b] font-semibold'
                    : 'text-slate-600 hover:text-[#0b1e3b]'
                }`}
              >
                <span>Leadership</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isLeadershipDropdownOpen ? 'rotate-180 text-[#f59e0b]' : 'text-slate-400'}`} />
                {isLeadershipActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#f59e0b] rounded-full" />
                )}
              </button>

              {/* Leadership Subgroup Dropdown Menu with Hover Flyout for District Command */}
              {isLeadershipDropdownOpen && (
                <div className="absolute top-full left-0 w-64 pt-2 z-50 animate-in fade-in-50 slide-in-from-top-1 duration-150">
                  <div className="bg-white rounded-xl shadow-lg border border-slate-200 py-1.5 px-1.5 space-y-0.5 relative">
                    
                    {/* District Command item with Flyout Sub-menu on Hover */}
                    <div 
                      className="relative"
                      onMouseEnter={handleDistrictCommandEnter}
                      onMouseLeave={handleDistrictCommandLeave}
                    >
                      <button
                        type="button"
                        onClick={() => setIsDistrictCommandHovered(prev => !prev)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm transition-colors cursor-pointer flex items-center justify-between ${
                          isDistrictCommandActive || isDistrictCommandHovered
                            ? 'bg-amber-50 text-[#0b1e3b] font-semibold'
                            : 'text-slate-700 hover:bg-slate-100 hover:text-[#0b1e3b] font-medium'
                        }`}
                      >
                        <span>District Command</span>
                        <ChevronRight className={`w-4 h-4 transition-transform duration-150 ${isDistrictCommandHovered ? 'translate-x-0.5 text-[#f59e0b]' : 'text-slate-400'}`} />
                      </button>

                      {/* District Command Flyout Submenu appearing on hover */}
                      {isDistrictCommandHovered && (
                        <div 
                          className="absolute top-0 left-full pl-1.5 w-64 z-50 animate-in fade-in-50 slide-in-from-left-1 duration-150 before:absolute before:-left-3 before:top-0 before:bottom-0 before:w-5 before:content-['']"
                          onMouseEnter={handleDistrictCommandEnter}
                          onMouseLeave={handleDistrictCommandLeave}
                        >
                          <div className="bg-white rounded-xl shadow-xl border border-slate-200 py-1.5 px-1.5 space-y-0.5">
                            <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 mb-1 flex items-center justify-between">
                              <span>District Command</span>
                            </div>
                            {districtCommandSublinks.map((sub) => {
                              const isCurrent = currentPath === sub.path;
                              return (
                                <button
                                  key={sub.path}
                                  type="button"
                                  onMouseDown={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    handleNavClick(sub.path);
                                  }}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    handleNavClick(sub.path);
                                  }}
                                  className={`w-full text-left px-3.5 py-2 rounded-lg text-sm transition-colors cursor-pointer block ${
                                    isCurrent
                                      ? 'bg-amber-50 text-[#0b1e3b] font-semibold'
                                      : 'text-slate-700 hover:bg-slate-100 hover:text-[#0b1e3b] font-medium'
                                  }`}
                                >
                                  {sub.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Global Voices */}
                    <button
                      type="button"
                      onClick={() => handleNavClick('/global-voices')}
                      className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm transition-colors cursor-pointer block ${
                        currentPath === '/global-voices' || currentPath.startsWith('/global-voices')
                          ? 'bg-amber-50 text-[#0b1e3b] font-semibold'
                          : 'text-slate-700 hover:bg-slate-100 hover:text-[#0b1e3b] font-medium'
                      }`}
                    >
                      Global Voices
                    </button>

                    {/* Council and Leaders */}
                    <button
                      type="button"
                      onClick={() => handleNavClick('/past-council-leaders')}
                      className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm transition-colors cursor-pointer block ${
                        currentPath === '/past-council-leaders' || currentPath.startsWith('/past-council-leaders')
                          ? 'bg-amber-50 text-[#0b1e3b] font-semibold'
                          : 'text-slate-700 hover:bg-slate-100 hover:text-[#0b1e3b] font-medium'
                      }`}
                    >
                      Council and Leaders
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Clubs Link (Direct link without any sublinks) */}
            <button
              id="nav-clubs-btn"
              type="button"
              onClick={() => handleNavClick('/clubs')}
              className={`px-3 py-2 text-sm font-medium transition-all relative cursor-pointer ${
                isActive('/clubs')
                  ? 'text-[#0b1e3b] font-semibold'
                  : 'text-slate-600 hover:text-[#0b1e3b]'
              }`}
            >
              <span>Clubs</span>
              {isActive('/clubs') && (
                <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#f59e0b] rounded-full" />
              )}
            </button>

            {/* Events & Programs Head Link with Dropdown (Head link without own page, contains sublinks) */}
            <div 
              ref={eventsDropdownRef}
              className="relative"
              onMouseEnter={() => setIsEventsDropdownOpen(true)}
              onMouseLeave={() => setIsEventsDropdownOpen(false)}
            >
              <button
                id="nav-events-programs-btn"
                type="button"
                onClick={() => setIsEventsDropdownOpen(!isEventsDropdownOpen)}
                className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition-all relative cursor-pointer ${
                  isEventsProgramsActive
                    ? 'text-[#0b1e3b] font-semibold'
                    : 'text-slate-600 hover:text-[#0b1e3b]'
                }`}
              >
                <span>Events & Programs</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isEventsDropdownOpen ? 'rotate-180 text-[#f59e0b]' : 'text-slate-400'}`} />
                {isEventsProgramsActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#f59e0b] rounded-full" />
                )}
              </button>

              {/* Clean Sublinks Dropdown Menu */}
              {isEventsDropdownOpen && (
                <div className="absolute top-full left-0 w-52 pt-2 z-50 animate-in fade-in-50 slide-in-from-top-1 duration-150">
                  <div className="bg-white rounded-xl shadow-lg border border-slate-200 py-2 px-1.5 space-y-0.5">
                    {eventsProgramsSublinks.map((sub) => {
                      const isCurrent = currentPath === sub.path;
                      return (
                        <button
                          key={sub.path}
                          type="button"
                          onClick={() => handleNavClick(sub.path)}
                          className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm transition-colors cursor-pointer block ${
                            isCurrent
                              ? 'bg-amber-50 text-[#0b1e3b] font-semibold'
                              : 'text-slate-700 hover:bg-slate-100 hover:text-[#0b1e3b] font-medium'
                          }`}
                        >
                          {sub.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

          </nav>

          {/* Right Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Admin Switcher */}
            <button
              type="button"
              onClick={() => handleNavClick('/admin')}
              className={`p-2 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer ${
                currentPath === '/admin'
                  ? 'bg-[#0b1e3b] text-[#f59e0b]'
                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'
              }`}
              title="District Content Management"
            >
              <ShieldAlert className="w-4 h-4" />
              <span className="hidden xl:inline">Admin</span>
            </button>

            {/* Join Us CTA */}
            <button
              type="button"
              onClick={() => handleNavClick('/join-us')}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0b1e3b] hover:bg-[#07152b] rounded-md transition-all shadow-xs hover:shadow-md cursor-pointer border border-[#0b1e3b]"
            >
              Join Us
            </button>
          </div>

          {/* Mobile Actions & Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-[#0b1e3b] hover:bg-slate-100 rounded-md"
              aria-label="Open menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-1 shadow-xl animate-in slide-in-from-top-2 duration-150">
          {/* Home */}
          <button
            onClick={() => handleNavClick('/')}
            className={`w-full text-left px-3 py-2.5 rounded-md text-base font-medium flex items-center justify-between ${
              currentPath === '/'
                ? 'bg-blue-50 text-[#0b1e3b] font-semibold border-l-4 border-[#f59e0b]'
                : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            <span>Home</span>
          </button>

          {/* About Us with Expandable Subgroups */}
          <div>
            <button
              type="button"
              onClick={() => setIsMobileAboutExpanded(!isMobileAboutExpanded)}
              className={`w-full text-left px-3 py-2.5 rounded-md text-base font-medium flex items-center justify-between cursor-pointer ${
                isAboutActive
                  ? 'bg-blue-50 text-[#0b1e3b] font-semibold'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span>About Us</span>
              <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${isMobileAboutExpanded ? 'rotate-180' : ''}`} />
            </button>
            
            {/* Two Subgroups displayed in clean professional style without icons */}
            {isMobileAboutExpanded && (
              <div className="pl-4 pr-2 py-1 space-y-1 bg-slate-50 rounded-lg mt-1">
                {aboutSubgroups.map((sub) => {
                  const isCurrent = currentPath === sub.path;
                  return (
                    <button
                      key={sub.path}
                      type="button"
                      onClick={() => handleNavClick(sub.path)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-md text-sm transition-colors cursor-pointer block ${
                        isCurrent
                          ? 'bg-white text-[#0b1e3b] font-semibold shadow-xs'
                          : 'text-slate-700 hover:text-[#0b1e3b] hover:bg-white font-medium'
                      }`}
                    >
                      {sub.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Leadership with Expandable Subgroups */}
          <div>
            <button
              type="button"
              onClick={() => setIsMobileLeadershipExpanded(!isMobileLeadershipExpanded)}
              className={`w-full text-left px-3 py-2.5 rounded-md text-base font-medium flex items-center justify-between cursor-pointer ${
                isLeadershipActive
                  ? 'bg-blue-50 text-[#0b1e3b] font-semibold'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span>Leadership</span>
              <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${isMobileLeadershipExpanded ? 'rotate-180' : ''}`} />
            </button>
            
            {/* Leadership with Subgroups displayed in clean professional style */}
            {isMobileLeadershipExpanded && (
              <div className="pl-3 pr-2 py-1.5 space-y-1 bg-slate-50 rounded-lg mt-1">
                {/* District Command with expandable sub-links */}
                <div>
                  <button
                    type="button"
                    onClick={() => setIsMobileDistrictCommandExpanded(!isMobileDistrictCommandExpanded)}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium flex items-center justify-between cursor-pointer ${
                      isDistrictCommandActive
                        ? 'bg-white text-[#0b1e3b] font-semibold shadow-xs'
                        : 'text-slate-700 hover:text-[#0b1e3b] hover:bg-white'
                    }`}
                  >
                    <span>District Command</span>
                    <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${isMobileDistrictCommandExpanded ? 'rotate-180' : ''}`} />
                  </button>

                  {isMobileDistrictCommandExpanded && (
                    <div className="pl-3 py-1 space-y-1 mt-1 border-l-2 border-amber-400 ml-2">
                      {districtCommandSublinks.map((sub) => {
                        const isCurrent = currentPath === sub.path;
                        return (
                          <button
                            key={sub.path}
                            type="button"
                            onClick={() => handleNavClick(sub.path)}
                            className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors cursor-pointer block ${
                              isCurrent
                                ? 'bg-white text-[#0b1e3b] font-semibold shadow-xs'
                                : 'text-slate-600 hover:text-[#0b1e3b] hover:bg-white font-medium'
                            }`}
                          >
                            {sub.label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="border-t border-slate-200 my-1" />

                <button
                  type="button"
                  onClick={() => handleNavClick('/global-voices')}
                  className={`w-full text-left px-3.5 py-2.5 rounded-md text-sm transition-colors cursor-pointer block ${
                    currentPath === '/global-voices' || currentPath.startsWith('/global-voices')
                      ? 'bg-white text-[#0b1e3b] font-semibold shadow-xs'
                      : 'text-slate-700 hover:text-[#0b1e3b] hover:bg-white font-medium'
                  }`}
                >
                  Global Voices
                </button>

                <button
                  type="button"
                  onClick={() => handleNavClick('/past-council-leaders')}
                  className={`w-full text-left px-3.5 py-2.5 rounded-md text-sm transition-colors cursor-pointer block ${
                    currentPath === '/past-council-leaders'
                      ? 'bg-white text-[#0b1e3b] font-semibold shadow-xs'
                      : 'text-slate-700 hover:text-[#0b1e3b] hover:bg-white font-medium'
                  }`}
                >
                  Council and Leaders
                </button>
              </div>
            )}
          </div>

          {/* Clubs Link in mobile menu (Direct link without any sublinks) */}
          <button
            id="mobile-nav-clubs-btn"
            type="button"
            onClick={() => handleNavClick('/clubs')}
            className={`w-full text-left px-3 py-2.5 rounded-md text-base font-medium flex items-center justify-between cursor-pointer ${
              isActive('/clubs')
                ? 'bg-blue-50 text-[#0b1e3b] font-semibold border-l-4 border-[#f59e0b]'
                : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            <span>Clubs</span>
          </button>

          {/* Events & Programs Expandable Head Link in mobile menu */}
          <div>
            <button
              id="mobile-events-programs-btn"
              type="button"
              onClick={() => setIsMobileEventsExpanded(!isMobileEventsExpanded)}
              className={`w-full text-left px-3 py-2.5 rounded-md text-base font-medium flex items-center justify-between cursor-pointer ${
                isEventsProgramsActive
                  ? 'bg-blue-50 text-[#0b1e3b] font-semibold'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span>Events & Programs</span>
              <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${isMobileEventsExpanded ? 'rotate-180' : ''}`} />
            </button>
            
            {isMobileEventsExpanded && (
              <div className="pl-4 pr-2 py-1 space-y-1 bg-slate-50 rounded-lg mt-1">
                {eventsProgramsSublinks.map((sub) => {
                  const isCurrent = currentPath === sub.path;
                  return (
                    <button
                      key={sub.path}
                      type="button"
                      onClick={() => handleNavClick(sub.path)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-md text-sm transition-colors cursor-pointer block ${
                        isCurrent
                          ? 'bg-white text-[#0b1e3b] font-semibold shadow-xs'
                          : 'text-slate-700 hover:text-[#0b1e3b] hover:bg-white font-medium'
                      }`}
                    >
                      {sub.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={() => handleNavClick('/join-us')}
              className="w-full py-3 text-center text-sm font-semibold text-white bg-[#0b1e3b] rounded-md shadow-xs"
            >
              Join Us
            </button>
            <button
              onClick={() => handleNavClick('/admin')}
              className="w-full py-2.5 text-center text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-md"
            >
              Admin Dashboard
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
