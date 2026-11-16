import React, { useState, useEffect } from 'react';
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
import { Member } from './types';

const MainApp: React.FC = () => {
  const { clubs } = useData();

  // Navigation state
  const [currentPath, setCurrentPath] = useState<string>('/');

  // Club & Member profile deep-link state
  const [activeClubSlug, setActiveClubSlug] = useState<string>('');
  const [activeClubTab, setActiveClubTab] = useState<string>('overview');
  const [activeMember, setActiveMember] = useState<Member | null>(null);
  const [activeProjectSlug, setActiveProjectSlug] = useState<string>('free-mega-eye-cataract-screening-camp');
  const [activeLeaderId, setActiveLeaderId] = useState<string>('mark-s-lyon');

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPath, activeClubSlug, activeMember, activeProjectSlug, activeLeaderId]);

  const handleNavigate = (path: string) => {
    // Dedicated Subgroup Pages
    if (path === '/heritage-foundation' || path.startsWith('/heritage-foundation') || path === '/about/heritage-foundation') {
      setActiveMember(null);
      setCurrentPath('/heritage-foundation');
      return;
    }

    if (path === '/traditions-code' || path.startsWith('/traditions-code') || path === '/about/traditions-code') {
      setActiveMember(null);
      setCurrentPath('/traditions-code');
      return;
    }

    // Legacy about routes redirect to the primary Heritage and Foundation page
    if (path === '/about-us' || path === '/about-district' || path === '/about') {
      setActiveMember(null);
      setCurrentPath('/heritage-foundation');
      return;
    }

    // Parse deep paths
    if (path.startsWith('/clubs/') && path.includes('/members/')) {
      const parts = path.split('/');
      const clubSlug = parts[2] || '';
      const memberSlug = parts[4] || '';
      
      const foundClub = clubs.find(c => c.slug === clubSlug) || clubs[0];
      if (!foundClub) {
        setCurrentPath('/clubs');
        return;
      }
      const foundMember = (foundClub.members || []).find(m => m.slug === memberSlug);

      setActiveClubSlug(foundClub.slug);
      if (foundMember) {
        setActiveMember(foundMember);
        setCurrentPath('/member-profile');
      } else {
        setCurrentPath('/club-portal');
      }
      return;
    }

    if (path.startsWith('/clubs/') && path.split('/').length >= 3) {
      const parts = path.split('/');
      const clubSlug = parts[parts.length - 1].split('?')[0];
      const foundClub = clubs.find(c => c.slug === clubSlug || c.id === clubSlug) || clubs[0];
      
      if (!foundClub) {
        setCurrentPath('/clubs');
        return;
      }

      // Check for tab query parameter
      const tabMatch = path.match(/[?&]tab=([^&]+)/);
      if (tabMatch) {
        const tab = tabMatch[1];
        if (tab === 'members') setActiveClubTab('members');
        else if (tab === 'activities' || tab === 'welfare') setActiveClubTab('activities');
        else setActiveClubTab('leadership');
      } else {
        setActiveClubTab('leadership');
      }

      setActiveClubSlug(foundClub.slug);
      setActiveMember(null);
      setCurrentPath('/club-portal');
      return;
    }

    if (
      path === '/activities' ||
      path === '/events-programs/activities' ||
      path === '/welfare' ||
      path.startsWith('/welfare') ||
      path === '/events-programs'
    ) {
      setActiveMember(null);
      setCurrentPath('/activities');
      return;
    }

    if (
      path === '/global-framework' ||
      path === '/events-programs/global-framework'
    ) {
      setActiveMember(null);
      setCurrentPath('/global-framework');
      return;
    }

    if (
      path === '/district-cabinets' ||
      path === '/district-cabinet' ||
      path === '/district-cabinate' ||
      path === '/district-command/cabinets' ||
      path === '/district-command/cabinet' ||
      path === '/district-command/cabinate' ||
      path === '/district-command'
    ) {
      setActiveMember(null);
      setCurrentPath('/district-cabinets');
      return;
    }

    if (
      path === '/district-cabinet-members' ||
      path === '/district-cabinate-members' ||
      path === '/district-command/cabinet-members' ||
      path === '/district-command/cabinate-members' ||
      path.startsWith('/district-cabinet-members') ||
      path.startsWith('/district-cabinate-members')
    ) {
      setActiveMember(null);
      setCurrentPath('/district-cabinet-members');
      return;
    }

    if (
      path === '/region-zone-chairpersons' ||
      path === '/district-command/region-zone-chairpersons' ||
      path.startsWith('/region-zone-chairpersons')
    ) {
      setActiveMember(null);
      setCurrentPath('/region-zone-chairpersons');
      return;
    }

    if (path.startsWith('/global-voices/')) {
      let leaderId = path.replace('/global-voices/', '').trim();
      if (leaderId === 'robert-rettby') leaderId = 'c-robert-rettby';
      if (leaderId === 'suraj-kumar-bagla' || leaderId === 'suraj-bagla') leaderId = 'subhash-babu';
      if (leaderId === 'manoj-shah') leaderId = 'dr-manoj-shah';
      setActiveLeaderId(leaderId || 'mark-s-lyon');
      setActiveMember(null);
      setCurrentPath(path);
      return;
    }

    if (path === '/global-voices') {
      setActiveMember(null);
      setCurrentPath('/global-voices');
      return;
    }

    if (
      path === '/district-governor-message' ||
      path === '/council-and-leaders/district-governor' ||
      path.startsWith('/district-governor-message')
    ) {
      setActiveMember(null);
      setCurrentPath('/district-governor-message');
      return;
    }

    if (
      path === '/fvdg-message' ||
      path === '/first-vice-district-governor-message' ||
      path === '/council-and-leaders/first-vice-district-governor' ||
      path.startsWith('/fvdg-message')
    ) {
      setActiveMember(null);
      setCurrentPath('/fvdg-message');
      return;
    }

    if (
      path === '/svdg-message' ||
      path === '/second-vice-district-governor-message' ||
      path === '/council-and-leaders/second-vice-district-governor' ||
      path.startsWith('/svdg-message')
    ) {
      setActiveMember(null);
      setCurrentPath('/svdg-message');
      return;
    }

    if (
      path === '/ipdg-message' ||
      path === '/immediate-past-district-governor-message' ||
      path === '/council-and-leaders/immediate-past-district-governor' ||
      path.startsWith('/ipdg-message')
    ) {
      setActiveMember(null);
      setCurrentPath('/ipdg-message');
      return;
    }

    if (
      path === '/past-council-leaders' || 
      path.startsWith('/past-council-leaders') ||
      path === '/council-and-leaders' ||
      path.startsWith('/council-and-leaders')
    ) {
      setActiveMember(null);
      setCurrentPath('/past-council-leaders');
      return;
    }

    if (path === '/leadership' || path.startsWith('/leadership')) {
      setActiveMember(null);
      setCurrentPath('/district-command');
      return;
    }

    if (path === '/clubs' || path === '/directory/clubs') {
      setActiveMember(null);
      setCurrentPath('/clubs');
      return;
    }

    setActiveMember(null);
    setCurrentPath(path);
  };

  const handleOpenClub = (clubSlug: string, _cityId?: string, initialTab: string = 'leadership') => {
    setActiveClubSlug(clubSlug);
    setActiveClubTab(initialTab);
    setActiveMember(null);
    setCurrentPath('/club-portal');
  };

  const handleOpenMember = (member: Member) => {
    setActiveMember(member);
    setCurrentPath('/member-profile');
  };

  const handleOpenProject = (_slug: string) => {
    setActiveMember(null);
    setCurrentPath('/activities');
  };

  const handleOpenLeader = (_leaderId: string) => {
    setCurrentPath('/district-command');
  };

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
              setActiveClubTab('members');
              setCurrentPath('/club-portal');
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
