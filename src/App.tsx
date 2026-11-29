import React, { useState, useEffect, useRef, useCallback } from 'react';
import { FirebaseProvider } from './context/FirebaseContext';
import { DataProvider, useData } from './context/DataContext';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { HomePage } from './components/home/HomePage';
import { HeritageFoundationPage } from './components/about/HeritageFoundationPage';
import { TraditionsCodePage } from './components/about/TraditionsCodePage';
import { DistrictCabinatePage } from './components/leadership/DistrictCabinatePage';
import { DistrictCabinetMembersPage } from './components/leadership/DistrictCabinetMembersPage';
import { RegionZoneChairpersonsPage } from './components/leadership/RegionZoneChairpersonsPage';
import { GlobalVoicesPage } from './components/leadership/GlobalVoicesPage';
import { GlobalLeaderDetailPage } from './components/leadership/GlobalLeaderDetailPage';
import { PastCouncilLeadersPage } from './components/leadership/PastCouncilLeadersPage';
import { DistrictGovernorDetailPage } from './components/leadership/DistrictGovernorDetailPage';
import { FirstViceDistrictGovernorDetailPage } from './components/leadership/FirstViceDistrictGovernorDetailPage';
import { SecondViceDistrictGovernorDetailPage } from './components/leadership/SecondViceDistrictGovernorDetailPage';
import { ImmediatePastDistrictGovernorDetailPage } from './components/leadership/ImmediatePastDistrictGovernorDetailPage';
import { ClubsPage } from './components/clubs/ClubsPage';
import { ClubFinderPage } from './components/clubs/ClubFinderPage';
import { ClubPortalPage } from './components/clubs/ClubPortalPage';
import { ClubMemberProfile } from './components/clubs/ClubMemberProfile';
import { ActivitiesPage } from './components/events-programs/ActivitiesPage';
import { GlobalFrameworkPage } from './components/events-programs/GlobalFrameworkPage';
import { NewsAndEventsPage } from './components/news/NewsAndEventsPage';
import { JoinUsPage } from './components/join/JoinUsPage';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { Club, Member } from './types';

interface NavigationState {
  __lionsNav: true;
  entryId: string;
  currentPath: string;
  activeClubSlug: string;
  activeClubTab: string;
  activeMemberSlug: string | null;
  activeProjectSlug: string;
  activeLeaderId: string;
  urlPath: string;
}

let navEntryCounter = 0;

function createEntryId(): string {
  navEntryCounter += 1;
  return `nav-${navEntryCounter}-${Date.now()}`;
}

function getBrowserRoutePath(): string {
  if (typeof window === 'undefined') return '/';
  const hash = window.location.hash;
  if (hash && hash.startsWith('#/')) {
    return hash.slice(1) || '/';
  }
  const pathname = window.location.pathname || '/';
  const search = window.location.search || '';
  if (pathname && pathname !== '/' && pathname !== '/index.html') {
    return `${pathname}${search}`;
  }
  return '/';
}

function buildBrowserUrl(urlPath: string): string {
  if (typeof window === 'undefined') return urlPath;
  const basePath = window.location.pathname || '/';
  const baseSearch = window.location.search || '';
  if (!urlPath || urlPath === '/') {
    return `${basePath}${baseSearch}` || '/';
  }
  const normalized = urlPath.startsWith('/') ? urlPath : `/${urlPath}`;
  return `${basePath}${baseSearch}#${normalized}`;
}

function resolveRoute(
  rawPath: string,
  clubs: Club[],
  fallbackState: {
    activeClubSlug: string;
    activeProjectSlug: string;
    activeLeaderId: string;
  }
): Omit<NavigationState, '__lionsNav' | 'entryId'> {
  const path = (rawPath || '/').trim() || '/';

  // Dedicated Subgroup Pages
  if (
    path === '/heritage-foundation' ||
    path.startsWith('/heritage-foundation') ||
    path === '/about/heritage-foundation'
  ) {
    return {
      currentPath: '/heritage-foundation',
      activeClubSlug: fallbackState.activeClubSlug,
      activeClubTab: 'leadership',
      activeMemberSlug: null,
      activeProjectSlug: fallbackState.activeProjectSlug,
      activeLeaderId: fallbackState.activeLeaderId,
      urlPath: '/heritage-foundation',
    };
  }

  if (
    path === '/traditions-code' ||
    path.startsWith('/traditions-code') ||
    path === '/about/traditions-code'
  ) {
    return {
      currentPath: '/traditions-code',
      activeClubSlug: fallbackState.activeClubSlug,
      activeClubTab: 'leadership',
      activeMemberSlug: null,
      activeProjectSlug: fallbackState.activeProjectSlug,
      activeLeaderId: fallbackState.activeLeaderId,
      urlPath: '/traditions-code',
    };
  }

  // Legacy about routes redirect to the primary Heritage and Foundation page
  if (path === '/about-us' || path === '/about-district' || path === '/about') {
    return {
      currentPath: '/heritage-foundation',
      activeClubSlug: fallbackState.activeClubSlug,
      activeClubTab: 'leadership',
      activeMemberSlug: null,
      activeProjectSlug: fallbackState.activeProjectSlug,
      activeLeaderId: fallbackState.activeLeaderId,
      urlPath: '/heritage-foundation',
    };
  }

  // Parse deep club member profile paths
  if (path.startsWith('/clubs/') && path.includes('/members/')) {
    const cleanPath = path.split('?')[0];
    const parts = cleanPath.split('/');
    const clubSlug = parts[2] || '';
    const memberSlug = parts[4] || '';

    const foundClub = clubs.find(c => c.slug === clubSlug || c.id === clubSlug) || clubs[0];
    if (!foundClub) {
      return {
        currentPath: '/clubs',
        activeClubSlug: fallbackState.activeClubSlug,
        activeClubTab: 'leadership',
        activeMemberSlug: null,
        activeProjectSlug: fallbackState.activeProjectSlug,
        activeLeaderId: fallbackState.activeLeaderId,
        urlPath: '/clubs',
      };
    }

    const foundMember = (foundClub.members || []).find(m => m.slug === memberSlug);
    if (foundMember) {
      return {
        currentPath: '/member-profile',
        activeClubSlug: foundClub.slug,
        activeClubTab: 'members',
        activeMemberSlug: foundMember.slug,
        activeProjectSlug: fallbackState.activeProjectSlug,
        activeLeaderId: fallbackState.activeLeaderId,
        urlPath: `/clubs/${foundClub.slug}/members/${foundMember.slug}`,
      };
    }

    return {
      currentPath: '/club-portal',
      activeClubSlug: foundClub.slug,
      activeClubTab: 'members',
      activeMemberSlug: null,
      activeProjectSlug: fallbackState.activeProjectSlug,
      activeLeaderId: fallbackState.activeLeaderId,
      urlPath: `/clubs/${foundClub.slug}?tab=members`,
    };
  }

  // Parse deep club portal paths
  if (path.startsWith('/clubs/') && path.split('/').length >= 3) {
    const parts = path.split('/');
    const clubSlug = parts[parts.length - 1].split('?')[0];
    const foundClub = clubs.find(c => c.slug === clubSlug || c.id === clubSlug) || clubs[0];

    if (!foundClub) {
      return {
        currentPath: '/clubs',
        activeClubSlug: fallbackState.activeClubSlug,
        activeClubTab: 'leadership',
        activeMemberSlug: null,
        activeProjectSlug: fallbackState.activeProjectSlug,
        activeLeaderId: fallbackState.activeLeaderId,
        urlPath: '/clubs',
      };
    }

    const tabMatch = path.match(/[?&]tab=([^&]+)/);
    let resolvedTab = 'leadership';
    if (tabMatch) {
      const tab = tabMatch[1];
      if (tab === 'members') resolvedTab = 'members';
      else if (tab === 'activities' || tab === 'welfare') resolvedTab = 'activities';
    }

    return {
      currentPath: '/club-portal',
      activeClubSlug: foundClub.slug,
      activeClubTab: resolvedTab,
      activeMemberSlug: null,
      activeProjectSlug: fallbackState.activeProjectSlug,
      activeLeaderId: fallbackState.activeLeaderId,
      urlPath: `/clubs/${foundClub.slug}${resolvedTab !== 'leadership' ? `?tab=${resolvedTab}` : ''}`,
    };
  }

  if (
    path === '/activities' ||
    path === '/events-programs/activities' ||
    path === '/welfare' ||
    path.startsWith('/welfare') ||
    path === '/events-programs' ||
    path === '/gallery'
  ) {
    return {
      currentPath: '/activities',
      activeClubSlug: fallbackState.activeClubSlug,
      activeClubTab: 'leadership',
      activeMemberSlug: null,
      activeProjectSlug: fallbackState.activeProjectSlug,
      activeLeaderId: fallbackState.activeLeaderId,
      urlPath: '/activities',
    };
  }

  if (
    path === '/global-framework' ||
    path === '/events-programs/global-framework'
  ) {
    return {
      currentPath: '/global-framework',
      activeClubSlug: fallbackState.activeClubSlug,
      activeClubTab: 'leadership',
      activeMemberSlug: null,
      activeProjectSlug: fallbackState.activeProjectSlug,
      activeLeaderId: fallbackState.activeLeaderId,
      urlPath: '/global-framework',
    };
  }

  if (
    path === '/district-cabinets' ||
    path === '/district-cabinet' ||
    path === '/district-cabinate' ||
    path === '/district-command/cabinets' ||
    path === '/district-command/cabinet' ||
    path === '/district-command/cabinate' ||
    path === '/district-command' ||
    path === '/leadership' ||
    path.startsWith('/leadership')
  ) {
    return {
      currentPath: '/district-cabinets',
      activeClubSlug: fallbackState.activeClubSlug,
      activeClubTab: 'leadership',
      activeMemberSlug: null,
      activeProjectSlug: fallbackState.activeProjectSlug,
      activeLeaderId: fallbackState.activeLeaderId,
      urlPath: '/district-cabinets',
    };
  }

  if (
    path === '/district-cabinet-members' ||
    path === '/district-cabinate-members' ||
    path === '/district-command/cabinet-members' ||
    path === '/district-command/cabinate-members' ||
    path.startsWith('/district-cabinet-members') ||
    path.startsWith('/district-cabinate-members')
  ) {
    return {
      currentPath: '/district-cabinet-members',
      activeClubSlug: fallbackState.activeClubSlug,
      activeClubTab: 'leadership',
      activeMemberSlug: null,
      activeProjectSlug: fallbackState.activeProjectSlug,
      activeLeaderId: fallbackState.activeLeaderId,
      urlPath: '/district-cabinet-members',
    };
  }

  if (
    path === '/region-zone-chairpersons' ||
    path === '/district-command/region-zone-chairpersons' ||
    path.startsWith('/region-zone-chairpersons')
  ) {
    return {
      currentPath: '/region-zone-chairpersons',
      activeClubSlug: fallbackState.activeClubSlug,
      activeClubTab: 'leadership',
      activeMemberSlug: null,
      activeProjectSlug: fallbackState.activeProjectSlug,
      activeLeaderId: fallbackState.activeLeaderId,
      urlPath: '/region-zone-chairpersons',
    };
  }

  if (path.startsWith('/global-voices/')) {
    let leaderId = path.replace('/global-voices/', '').split('?')[0].trim();
    if (leaderId === 'robert-rettby') leaderId = 'c-robert-rettby';
    if (leaderId === 'suraj-kumar-bagla' || leaderId === 'suraj-bagla') leaderId = 'subhash-babu';
    if (leaderId === 'manoj-shah') leaderId = 'dr-manoj-shah';
    const resolvedLeaderId = leaderId || 'mark-s-lyon';
    const canonicalPath = `/global-voices/${resolvedLeaderId}`;
    return {
      currentPath: canonicalPath,
      activeClubSlug: fallbackState.activeClubSlug,
      activeClubTab: 'leadership',
      activeMemberSlug: null,
      activeProjectSlug: fallbackState.activeProjectSlug,
      activeLeaderId: resolvedLeaderId,
      urlPath: canonicalPath,
    };
  }

  if (path === '/global-voices') {
    return {
      currentPath: '/global-voices',
      activeClubSlug: fallbackState.activeClubSlug,
      activeClubTab: 'leadership',
      activeMemberSlug: null,
      activeProjectSlug: fallbackState.activeProjectSlug,
      activeLeaderId: fallbackState.activeLeaderId,
      urlPath: '/global-voices',
    };
  }

  if (
    path === '/district-governor-message' ||
    path === '/council-and-leaders/district-governor' ||
    path.startsWith('/district-governor-message')
  ) {
    return {
      currentPath: '/district-governor-message',
      activeClubSlug: fallbackState.activeClubSlug,
      activeClubTab: 'leadership',
      activeMemberSlug: null,
      activeProjectSlug: fallbackState.activeProjectSlug,
      activeLeaderId: fallbackState.activeLeaderId,
      urlPath: '/district-governor-message',
    };
  }

  if (
    path === '/fvdg-message' ||
    path === '/first-vice-district-governor-message' ||
    path === '/council-and-leaders/first-vice-district-governor' ||
    path.startsWith('/fvdg-message')
  ) {
    return {
      currentPath: '/fvdg-message',
      activeClubSlug: fallbackState.activeClubSlug,
      activeClubTab: 'leadership',
      activeMemberSlug: null,
      activeProjectSlug: fallbackState.activeProjectSlug,
      activeLeaderId: fallbackState.activeLeaderId,
      urlPath: '/fvdg-message',
    };
  }

  if (
    path === '/svdg-message' ||
    path === '/second-vice-district-governor-message' ||
    path === '/council-and-leaders/second-vice-district-governor' ||
    path.startsWith('/svdg-message')
  ) {
    return {
      currentPath: '/svdg-message',
      activeClubSlug: fallbackState.activeClubSlug,
      activeClubTab: 'leadership',
      activeMemberSlug: null,
      activeProjectSlug: fallbackState.activeProjectSlug,
      activeLeaderId: fallbackState.activeLeaderId,
      urlPath: '/svdg-message',
    };
  }

  if (
    path === '/ipdg-message' ||
    path === '/immediate-past-district-governor-message' ||
    path === '/council-and-leaders/immediate-past-district-governor' ||
    path.startsWith('/ipdg-message')
  ) {
    return {
      currentPath: '/ipdg-message',
      activeClubSlug: fallbackState.activeClubSlug,
      activeClubTab: 'leadership',
      activeMemberSlug: null,
      activeProjectSlug: fallbackState.activeProjectSlug,
      activeLeaderId: fallbackState.activeLeaderId,
      urlPath: '/ipdg-message',
    };
  }

  if (
    path === '/past-council-leaders' ||
    path.startsWith('/past-council-leaders') ||
    path === '/council-and-leaders' ||
    path.startsWith('/council-and-leaders')
  ) {
    return {
      currentPath: '/past-council-leaders',
      activeClubSlug: fallbackState.activeClubSlug,
      activeClubTab: 'leadership',
      activeMemberSlug: null,
      activeProjectSlug: fallbackState.activeProjectSlug,
      activeLeaderId: fallbackState.activeLeaderId,
      urlPath: '/past-council-leaders',
    };
  }

  if (path === '/clubs' || path === '/directory/clubs') {
    return {
      currentPath: '/clubs',
      activeClubSlug: fallbackState.activeClubSlug,
      activeClubTab: 'leadership',
      activeMemberSlug: null,
      activeProjectSlug: fallbackState.activeProjectSlug,
      activeLeaderId: fallbackState.activeLeaderId,
      urlPath: '/clubs',
    };
  }

  if (path === '/join' || path === '/join-us') {
    return {
      currentPath: '/join-us',
      activeClubSlug: fallbackState.activeClubSlug,
      activeClubTab: 'leadership',
      activeMemberSlug: null,
      activeProjectSlug: fallbackState.activeProjectSlug,
      activeLeaderId: fallbackState.activeLeaderId,
      urlPath: '/join-us',
    };
  }

  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return {
    currentPath: normalizedPath,
    activeClubSlug: fallbackState.activeClubSlug,
    activeClubTab: 'leadership',
    activeMemberSlug: null,
    activeProjectSlug: fallbackState.activeProjectSlug,
    activeLeaderId: fallbackState.activeLeaderId,
    urlPath: normalizedPath,
  };
}

function isNavigationState(state: unknown): state is NavigationState {
  return Boolean(
    state &&
      typeof state === 'object' &&
      (state as Partial<NavigationState>).__lionsNav === true &&
      typeof (state as Partial<NavigationState>).currentPath === 'string'
  );
}

const MainApp: React.FC = () => {
  const { clubs } = useData();
  const clubsRef = useRef(clubs);
  clubsRef.current = clubs;

  // Initial state resolved synchronously from the browser URL / history
  const initialNavRef = useRef<NavigationState | null>(null);
  if (!initialNavRef.current) {
    const existing =
      typeof window !== 'undefined' && isNavigationState(window.history.state)
        ? window.history.state
        : null;

    if (existing) {
      initialNavRef.current = existing;
    } else {
      const resolved = resolveRoute(getBrowserRoutePath(), clubs, {
        activeClubSlug: '',
        activeProjectSlug: 'free-mega-eye-cataract-screening-camp',
        activeLeaderId: 'mark-s-lyon',
      });
      initialNavRef.current = {
        __lionsNav: true,
        entryId: createEntryId(),
        ...resolved,
      };
    }
  }

  // Navigation state
  const [currentPath, setCurrentPath] = useState<string>(initialNavRef.current.currentPath);
  const [activeClubSlug, setActiveClubSlug] = useState<string>(initialNavRef.current.activeClubSlug);
  const [activeClubTab, setActiveClubTab] = useState<string>(initialNavRef.current.activeClubTab);
  const [activeMember, setActiveMember] = useState<Member | null>(() => {
    const init = initialNavRef.current;
    if (!init?.activeMemberSlug) return null;
    const club = clubs.find(c => c.slug === init.activeClubSlug || c.id === init.activeClubSlug);
    return (club?.members || []).find(m => m.slug === init.activeMemberSlug) || null;
  });
  const [activeProjectSlug, setActiveProjectSlug] = useState<string>(initialNavRef.current.activeProjectSlug);
  const [activeLeaderId, setActiveLeaderId] = useState<string>(initialNavRef.current.activeLeaderId);

  // Track active navigation state, scroll positions per history entry, and navigation source
  const navStateRef = useRef<NavigationState>(initialNavRef.current);
  const scrollPositionsRef = useRef<Map<string, number>>(new Map());
  const pendingScrollRestoreRef = useRef<number | null>(null);

  const applyNavigationState = useCallback(
    (nextState: NavigationState, explicitMember?: Member | null) => {
      navStateRef.current = nextState;
      setCurrentPath(nextState.currentPath);
      setActiveClubSlug(nextState.activeClubSlug);
      setActiveClubTab(nextState.activeClubTab);
      setActiveProjectSlug(nextState.activeProjectSlug);
      setActiveLeaderId(nextState.activeLeaderId);

      if (explicitMember !== undefined) {
        setActiveMember(explicitMember);
      } else if (nextState.activeMemberSlug) {
        const club = clubsRef.current.find(
          c => c.slug === nextState.activeClubSlug || c.id === nextState.activeClubSlug
        );
        const found = (club?.members || []).find(m => m.slug === nextState.activeMemberSlug) || null;
        setActiveMember(found);
      } else {
        setActiveMember(null);
      }
    },
    []
  );

  // Commit a forward navigation into browser history so mobile/browser Back steps back one page
  const commitNavigation = useCallback(
    (
      resolved: Omit<NavigationState, '__lionsNav' | 'entryId'>,
      explicitMember?: Member | null
    ) => {
      const prev = navStateRef.current;
      const isSamePage =
        prev.currentPath === resolved.currentPath &&
        prev.urlPath === resolved.urlPath &&
        prev.activeClubSlug === resolved.activeClubSlug &&
        prev.activeClubTab === resolved.activeClubTab &&
        prev.activeMemberSlug === resolved.activeMemberSlug &&
        prev.activeLeaderId === resolved.activeLeaderId;

      if (isSamePage) {
        // Avoid pushing duplicate history entries when clicking the active page
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      // Save scroll offset for the page we are leaving
      scrollPositionsRef.current.set(prev.entryId, window.scrollY);

      const nextState: NavigationState = {
        __lionsNav: true,
        entryId: createEntryId(),
        ...resolved,
      };

      const targetUrl = buildBrowserUrl(nextState.urlPath);
      const hasActiveModalMarker = Boolean(
        window.history.state &&
          typeof window.history.state === 'object' &&
          (window.history.state as { __modalId?: string }).__modalId
      );

      try {
        if (hasActiveModalMarker) {
          // Replace the temporary overlay/menu marker so Back goes straight to the previous page
          window.history.replaceState(nextState, '', targetUrl);
        } else {
          window.history.pushState(nextState, '', targetUrl);
        }
      } catch {
        // Fallback if history API is restricted
      }

      pendingScrollRestoreRef.current = null;
      applyNavigationState(nextState, explicitMember);
    },
    [applyNavigationState]
  );

  // Seed initial history entry & subscribe to browser/mobile Back & Forward (popstate)
  useEffect(() => {
    const prevScrollRestoration =
      'scrollRestoration' in window.history ? window.history.scrollRestoration : undefined;
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    // Ensure the initial history entry carries our NavigationState
    const initialState = navStateRef.current;
    try {
      window.history.replaceState(initialState, '', buildBrowserUrl(initialState.urlPath));
    } catch {
      // Ignore restricted history API environments
    }

    const handlePopState = (event: PopStateEvent) => {
      const prev = navStateRef.current;
      const incomingState = event.state;

      // Save scroll position of the page being left
      scrollPositionsRef.current.set(prev.entryId, window.scrollY);

      if (isNavigationState(incomingState)) {
        // If only a modal/drawer closed on the same page entry, stay put without resetting scroll
        if (incomingState.entryId === prev.entryId && incomingState.urlPath === prev.urlPath) {
          return;
        }

        const savedY = scrollPositionsRef.current.get(incomingState.entryId) ?? 0;
        pendingScrollRestoreRef.current = savedY;
        applyNavigationState(incomingState);
        return;
      }

      // Fallback: parse URL if state was cleared (e.g., manual hash edit)
      const resolved = resolveRoute(getBrowserRoutePath(), clubsRef.current, {
        activeClubSlug: prev.activeClubSlug,
        activeProjectSlug: prev.activeProjectSlug,
        activeLeaderId: prev.activeLeaderId,
      });

      const nextState: NavigationState = {
        __lionsNav: true,
        entryId: createEntryId(),
        ...resolved,
      };
      pendingScrollRestoreRef.current = 0;
      applyNavigationState(nextState);
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      if (prevScrollRestoration && 'scrollRestoration' in window.history) {
        window.history.scrollRestoration = prevScrollRestoration;
      }
    };
  }, [applyNavigationState]);

  // Restore scroll position on Back/Forward or scroll smoothly to top on forward navigation
  useEffect(() => {
    if (pendingScrollRestoreRef.current !== null) {
      const targetY = pendingScrollRestoreRef.current;
      pendingScrollRestoreRef.current = null;
      requestAnimationFrame(() => {
        window.scrollTo({ top: targetY, behavior: 'auto' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentPath, activeClubSlug, activeMember, activeProjectSlug, activeLeaderId]);

  const handleNavigate = useCallback(
    (path: string) => {
      const prev = navStateRef.current;
      const resolved = resolveRoute(path, clubsRef.current, {
        activeClubSlug: prev.activeClubSlug,
        activeProjectSlug: prev.activeProjectSlug,
        activeLeaderId: prev.activeLeaderId,
      });
      commitNavigation(resolved);
    },
    [commitNavigation]
  );

  const handleOpenClub = useCallback(
    (clubSlug: string, _cityId?: string, initialTab: string = 'leadership') => {
      const normalizedTab =
        initialTab === 'members'
          ? 'members'
          : initialTab === 'activities' || initialTab === 'welfare'
            ? 'activities'
            : 'leadership';
      const urlPath = `/clubs/${clubSlug}${normalizedTab !== 'leadership' ? `?tab=${normalizedTab}` : ''}`;
      const prev = navStateRef.current;
      commitNavigation(
        {
          currentPath: '/club-portal',
          activeClubSlug: clubSlug,
          activeClubTab: normalizedTab,
          activeMemberSlug: null,
          activeProjectSlug: prev.activeProjectSlug,
          activeLeaderId: prev.activeLeaderId,
          urlPath,
        },
        null
      );
    },
    [commitNavigation]
  );

  const handleOpenMember = useCallback(
    (member: Member) => {
      const prev = navStateRef.current;
      const clubSlug = prev.activeClubSlug || clubsRef.current[0]?.slug || '';
      commitNavigation(
        {
          currentPath: '/member-profile',
          activeClubSlug: clubSlug,
          activeClubTab: 'members',
          activeMemberSlug: member.slug,
          activeProjectSlug: prev.activeProjectSlug,
          activeLeaderId: prev.activeLeaderId,
          urlPath: `/clubs/${clubSlug}/members/${member.slug}`,
        },
        member
      );
    },
    [commitNavigation]
  );

  const handleOpenProject = useCallback(
    (slug: string) => {
      const prev = navStateRef.current;
      commitNavigation(
        {
          currentPath: '/activities',
          activeClubSlug: prev.activeClubSlug,
          activeClubTab: 'leadership',
          activeMemberSlug: null,
          activeProjectSlug: slug || prev.activeProjectSlug,
          activeLeaderId: prev.activeLeaderId,
          urlPath: '/activities',
        },
        null
      );
    },
    [commitNavigation]
  );

  const handleOpenLeader = useCallback(
    (_leaderId: string) => {
      handleNavigate('/district-cabinets');
    },
    [handleNavigate]
  );

  const currentClub = clubs.find(c => c.slug === activeClubSlug || c.id === activeClubSlug) || clubs[0];

  const isSpecializedLeaderProfile =
    ((currentPath.startsWith('/global-voices/') || currentPath === '/global-voices-leader') &&
    (activeLeaderId === 'dr-manoj-shah' || activeLeaderId === 'a-p-singh' || activeLeaderId === 'tony-benbow' || activeLeaderId === 'c-robert-rettby' || activeLeaderId === 'subhash-babu' || activeLeaderId === 'suraj-kumar-bagla')) ||
    currentPath === '/district-governor-message' ||
    currentPath === '/fvdg-message' ||
    currentPath === '/svdg-message' ||
    currentPath === '/ipdg-message';

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 font-sans antialiased selection:bg-[#f59e0b] selection:text-[#0b1e3b]">
      {/* Global Header (Hidden on specialized profiles that provide their own complete header matching reference designs) */}
      {!isSpecializedLeaderProfile && (
        <Header
          currentPath={currentPath}
          onNavigate={handleNavigate}
        />
      )}

      {/* Main View Router */}
      <div className="flex-1 flex flex-col">
        {currentPath === '/' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenClub={handleOpenClub}
            onOpenProject={handleOpenProject}
            onOpenLeader={handleOpenLeader}
          />
        )}

        {currentPath === '/heritage-foundation' && (
          <HeritageFoundationPage 
            onNavigate={handleNavigate}
          />
        )}

        {currentPath === '/traditions-code' && (
          <TraditionsCodePage 
            onNavigate={handleNavigate}
          />
        )}

        {(currentPath === '/district-cabinets' || 
          currentPath === '/district-cabinate' || 
          currentPath === '/district-cabinet') && (
          <DistrictCabinatePage
            onNavigate={handleNavigate}
          />
        )}

        {(currentPath === '/district-cabinet-members' ||
          currentPath === '/district-cabinate-members') && (
          <DistrictCabinetMembersPage
            onNavigate={handleNavigate}
          />
        )}

        {currentPath === '/region-zone-chairpersons' && (
          <RegionZoneChairpersonsPage
            onNavigate={handleNavigate}
          />
        )}

        {currentPath === '/global-voices' && (
          <GlobalVoicesPage
            onNavigate={handleNavigate}
          />
        )}

        {(currentPath.startsWith('/global-voices/') || currentPath === '/global-voices-leader') && (
          <GlobalLeaderDetailPage
            leaderId={activeLeaderId}
            onNavigate={handleNavigate}
          />
        )}

        {currentPath === '/past-council-leaders' && (
          <PastCouncilLeadersPage
            onNavigate={handleNavigate}
          />
        )}

        {currentPath === '/district-governor-message' && (
          <DistrictGovernorDetailPage
            onNavigate={handleNavigate}
          />
        )}

        {currentPath === '/fvdg-message' && (
          <FirstViceDistrictGovernorDetailPage
            onNavigate={handleNavigate}
          />
        )}

        {currentPath === '/svdg-message' && (
          <SecondViceDistrictGovernorDetailPage
            onNavigate={handleNavigate}
          />
        )}

        {currentPath === '/ipdg-message' && (
          <ImmediatePastDistrictGovernorDetailPage
            onNavigate={handleNavigate}
          />
        )}

        {currentPath === '/clubs' && (
          <ClubsPage
            onNavigate={handleNavigate}
            onSelectClub={handleOpenClub}
          />
        )}

        {currentPath === '/club-finder' && (
          <ClubFinderPage
            onNavigate={handleNavigate}
            onSelectClub={handleOpenClub}
          />
        )}

        {currentPath === '/club-portal' && (
          <ClubPortalPage
            clubSlug={activeClubSlug}
            initialTab={activeClubTab}
            onNavigate={handleNavigate}
            onSelectMember={handleOpenMember}
            onSelectProject={handleOpenProject}
          />
        )}

        {currentPath === '/member-profile' && activeMember && currentClub && (
          <ClubMemberProfile
            member={activeMember}
            club={currentClub}
            onNavigate={handleNavigate}
            onBackToClub={() => {
              handleOpenClub(currentClub.slug, undefined, 'members');
            }}
          />
        )}

        {currentPath === '/activities' && (
          <ActivitiesPage
            onNavigate={handleNavigate}
          />
        )}

        {currentPath === '/global-framework' && (
          <GlobalFrameworkPage
            onNavigate={handleNavigate}
          />
        )}

        {currentPath === '/news-events' && (
          <NewsAndEventsPage onNavigate={handleNavigate} />
        )}

        {currentPath === '/join-us' && (
          <JoinUsPage onNavigate={handleNavigate} />
        )}

        {currentPath === '/admin' && (
          <AdminDashboard onNavigate={handleNavigate} />
        )}
      </div>

      {/* Global Footer (Home Page Only) */}
      {currentPath === '/' && (
        <Footer onNavigate={handleNavigate} />
      )}
    </div>
  );
};

export function App() {
  return (
    <FirebaseProvider>
      <DataProvider>
        <MainApp />
      </DataProvider>
    </FirebaseProvider>
  );
}

export default App;
