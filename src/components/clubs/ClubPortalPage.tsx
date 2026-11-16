import React, { useState, useMemo, useEffect } from 'react';
import { 
  Users, Shield, Phone, Mail, MapPin, Calendar, Search, 
  Sparkles, Building2, Award, Copy, Check, CreditCard, User, Images, Upload
} from 'lucide-react';
import { Breadcrumbs } from '../common/Breadcrumbs';
import { LionsEmblem } from '../common/LionsEmblem';
import { useData } from '../../context/DataContext';
import { Member } from '../../types';
import { INITIAL_CLUBS } from '../../data/initialData';
import { ActivityDetailModal, ActivityModalData } from '../common/ActivityDetailModal';
import { UploadActivityModal, ActivityFormData } from './UploadActivityModal';

interface ClubPortalPageProps {
  clubSlug: string;
  initialTab?: string;
  onNavigate: (path: string) => void;
  onSelectMember?: (member: Member) => void;
  onSelectProject?: (projectSlug: string) => void;
}

export const ClubPortalPage: React.FC<ClubPortalPageProps> = ({
  clubSlug,
  initialTab = 'leadership',
  onNavigate,
}) => {
  const { clubs, members, welfareProjects, addWelfareProject } = useData();
  const [selectedActivity, setSelectedActivity] = useState<ActivityModalData | null>(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [uploadSuccessMessage, setUploadSuccessMessage] = useState<string | null>(null);
  const [expandedSummaries, setExpandedSummaries] = useState<Record<string, boolean>>({});

  const toggleSummaryExpand = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedSummaries(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Normalize active tab to one of: 'leadership', 'members', 'activities'
  const normalizedInitialTab = useMemo(() => {
    if (initialTab === 'members') return 'members';
    if (initialTab === 'activities' || initialTab === 'welfare') return 'activities';
    return 'leadership';
  }, [initialTab]);

  const [activeTab, setActiveTab] = useState<'leadership' | 'members' | 'activities'>(normalizedInitialTab);

  // Synchronize activeTab whenever initialTab or clubSlug changes
  useEffect(() => {
    setActiveTab(normalizedInitialTab);
    setMemberSearch('');
  }, [normalizedInitialTab, clubSlug]);

  // Members search state
  const [memberSearch, setMemberSearch] = useState('');

  // Copy feedback state
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const getInitials = (name: string) => {
    const clean = name.replace(/^(Lion|Ln\.|Ln|Dr\.|Er\.|Adv\.|Maj)\s+/gi, '').trim();
    const parts = clean.split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return clean.slice(0, 2).toUpperCase();
  };

  const club = clubs.find(c => c.slug === clubSlug || c.id === clubSlug) || clubs[0];

  const handleAddActivity = async (data: ActivityFormData) => {
    const slug = data.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + Date.now();
    await addWelfareProject({
      slug,
      title: data.title,
      category: data.category,
      organizerType: 'club',
      clubId: club?.id || 'lc-aska',
      clubName: club?.name || 'Lions Club of Aska',
      date: data.date,
      location: data.location,
      beneficiariesCount: data.beneficiariesCount,
      summary: data.summary,
      description: data.description || data.summary,
      heroImage: data.photos[0]?.url,
      imageUrl: data.photos[0]?.url,
      galleryImages: data.photos.map(p => p.url),
      photoItems: data.photos.map(p => ({
        url: p.url,
        heading: p.heading,
        subheading: p.subheading,
      })),
      isFeatured: true,
      isPublished: true,
      highlights: [data.category, data.beneficiariesCount, data.location],
    });
    setUploadSuccessMessage(`Successfully published "${data.title}" to Firestore!`);
    setTimeout(() => setUploadSuccessMessage(null), 5000);
  };

  if (!club) {
    return (
      <div className="flex flex-col min-h-screen bg-[#f8fafc]">
        <div className="bg-[#061e3d] text-white py-12 px-4 text-center border-b-4 border-amber-400">
          <h1 className="text-3xl font-serif font-bold">Club Directory</h1>
          <p className="text-slate-300 mt-2 text-sm">Lions Clubs International • District 322C4</p>
        </div>
        <div className="max-w-xl mx-auto px-4 py-16 text-center">
          <div className="w-16 h-16 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center mx-auto mb-4">
            <Building2 className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 font-serif">Club Details Being Updated</h2>
          <p className="text-slate-500 mt-2 text-sm leading-relaxed">
            The official details and verified member directory for this club are currently being synchronized with district records.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/clubs')}
            className="mt-6 px-6 py-2.5 bg-[#061e3d] hover:bg-[#092c57] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
          >
            ← Back to Clubs Directory
          </button>
        </div>
      </div>
    );
  }

  // Club leaders from official records
  const officers = club.leaders || [];

  // Club members (guaranteed combining canonical records, club object, and global directory)
  const allMembers = useMemo(() => {
    // 1. Check canonical club definition from INITIAL_CLUBS
    const canonicalClub = INITIAL_CLUBS.find(c => c.id === club.id || c.slug === club.slug);
    const canonicalMembers = canonicalClub?.members || [];

    // 2. Club members on the club object
    const clubMembersList = club.members || [];

    // 3. Members from the global context matching this club
    const contextMembers = members.filter(m => m.clubId === club.id || (canonicalClub && m.clubId === canonicalClub.id));

    // Combine them uniquely by id first so members sharing a memberId or lacking one are preserved
    const memberMap = new Map<string, Member>();

    // First context members
    for (const m of contextMembers) {
      const key = m.id || `${m.clubId}-${m.memberId}-${m.slNo || ''}` || m.slug;
      if (key) memberMap.set(key, m);
    }

    // Then club members
    for (const m of clubMembersList) {
      const key = m.id || `${m.clubId}-${m.memberId}-${m.slNo || ''}` || m.slug;
      if (key) memberMap.set(key, m);
    }

    // Finally canonical members from code
    for (const m of canonicalMembers) {
      const key = m.id || `${m.clubId}-${m.memberId}-${m.slNo || ''}` || m.slug;
      if (key) memberMap.set(key, m);
    }

    const list = Array.from(memberMap.values());
    return list.sort((a, b) => (a.slNo || 0) - (b.slNo || 0));
  }, [club, members]);

  // Filtered members by search query
  const filteredMembers = useMemo(() => {
    const q = memberSearch.toLowerCase().trim();
    if (!q) return allMembers;
    return allMembers.filter(m => {
      const nameMatch = m.name.toLowerCase().includes(q);
      const idMatch = (m.memberId || '').toLowerCase().includes(q);
      const phoneMatch = (m.phone || '').toLowerCase().includes(q);
      const slMatch = String(m.slNo || '').includes(q);
      return nameMatch || idMatch || phoneMatch || slMatch;
    });
  }, [allMembers, memberSearch]);

  // Club activities/projects
  const clubActivities = useMemo(() => {
    return welfareProjects.filter(p => p.clubId === club.id || p.clubName === club.name);
  }, [welfareProjects, club]);

  // Nav links tabs (no numbers/counts shown)
  const tabs: { id: 'leadership' | 'members' | 'activities'; label: string }[] = [
    { id: 'leadership', label: 'Leadership' },
    { id: 'members', label: 'Members' },
    { id: 'activities', label: 'Activities' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#f8fafc]">
      {/* 1. HERO BANNER - OFFICIAL LIONS CLUB HEADER */}
      <section className="relative bg-gradient-to-br from-[#03142e] via-[#061e3d] to-[#020d20] text-white py-10 sm:py-14 border-b-4 border-amber-400 overflow-hidden">
        {/* Ambient background glows */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* LCI Emblem Watermark */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-10 pointer-events-none">
          <img
            src="/images/Logo-LCI-Transparant.png"
            alt=""
            aria-hidden="true"
            className="w-64 h-64 sm:w-80 sm:h-80 object-contain"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <Breadcrumbs
            items={[
              { label: 'Home', onClick: () => onNavigate('/') },
              { label: 'Clubs', onClick: () => onNavigate('/clubs') },
              { label: club.cityName || 'Odisha', onClick: () => onNavigate('/clubs') },
              { label: club.name, active: true },
            ]}
          />

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pt-2">
            {/* Left: Club Title & Identifiers */}
            <div className="flex items-start sm:items-center gap-4 sm:gap-5">
              <div className="w-16 h-16 sm:w-20 sm:h-20 p-2 bg-white/10 rounded-2xl border border-white/15 shrink-0 backdrop-blur-xs flex items-center justify-center shadow-lg">
                <LionsEmblem size="lg" />
              </div>
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-widest">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>DISTRICT 322C4 • REGION {club.region || 'III'} • ZONE {club.zone || 'II'}</span>
                </div>
                <h1 className="text-2xl sm:text-4xl font-serif font-black tracking-tight text-white">
                  {club.name}
                </h1>
                <p className="text-slate-300 text-xs sm:text-sm font-medium flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span>Motto: <strong className="text-amber-300 italic">&quot;{club.motto || 'We Serve'}&quot;</strong></span>
                  <span className="text-slate-400">•</span>
                  <span>Inauguration: <strong className="text-white">{club.inaugurationDate || '—'}</strong></span>
                  <span className="text-slate-400">•</span>
                  <span>Chartered: <strong className="text-white">{club.charterDate || '—'}</strong></span>
                </p>
              </div>
            </div>

            {/* Right: Badges */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="px-3.5 py-1.5 bg-white/10 text-xs font-bold rounded-xl border border-white/15 text-blue-100 backdrop-blur-xs">
                Club No.: <strong className="text-white">{club.clubId}</strong>
              </div>
              <div className="px-3.5 py-1.5 bg-amber-400 text-[#03142e] text-xs font-black rounded-xl shadow-xs">
                {club.memberCount || allMembers.length} Members
              </div>
              {club.mjfCount !== undefined && club.pmjfCount !== undefined && (
                <div className="px-3.5 py-1.5 bg-white/10 text-xs font-semibold rounded-xl border border-white/15 text-amber-300 backdrop-blur-xs">
                  {club.mjfCount} MJF • {club.pmjfCount} PMJF
                </div>
              )}
            </div>
          </div>

          {/* Sponsoring Club & Meeting Schedule Sub-strip */}
          <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-300">
            {club.sponsoredBy && (
              <div>
                <span className="text-slate-400 font-medium">Sponsored by: </span>
                <strong className="text-white font-semibold">{club.sponsoredBy}</strong>
              </div>
            )}
            {club.meetingSchedule && (
              <div>
                <span className="text-slate-400 font-medium">Meetings: </span>
                <strong className="text-white font-semibold">{club.meetingSchedule}</strong>
              </div>
            )}
            {club.venue && (
              <div className="flex items-center gap-1.5 text-slate-300">
                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span className="truncate max-w-md">{club.venue}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. NAV LINKS BAR (NO BUTTONS, NO NUMBERS) */}
      <section className="bg-white border-b border-slate-200 sticky top-20 z-30 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-6 sm:gap-10 overflow-x-auto">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-bold text-sm sm:text-base whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'border-[#061e3d] text-[#061e3d]'
                      : 'border-transparent text-slate-500 hover:text-[#061e3d] hover:border-slate-300'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </section>

      {/* 3. TAB PAGES */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1">
        
        {/* ========================================================================= */}
        {/* PAGE 1: LEADERSHIP (STRUCTURED EXACTLY LIKE DISTRICT CABINET PROFILES) */}
        {/* ========================================================================= */}
        {activeTab === 'leadership' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            {/* Page Header - Renamed to "Club Leaderships" */}
            <div className="border-b border-slate-200 pb-5">
              <div className="inline-flex items-center gap-2 text-amber-600 font-bold text-xs uppercase tracking-widest">
                <Shield className="w-4 h-4 text-amber-500" />
                <span>EXECUTIVE COUNCIL • 2026–2027</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#061e3d] mt-1">
                Club Leaderships
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-3xl leading-relaxed">
                Official executive leaders for {club.name} as recorded in the district directory, guiding club administration, humanitarian outreach, and community welfare.
              </p>
            </div>

            {/* Official Officers Grid - District Cabinet Member Profile Structure */}
            {officers.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
                <h3 className="text-base font-bold text-slate-800 font-serif">No Officers Recorded</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Club executive officer records are currently being updated.
                </p>
              </div>
            ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              {officers.map((officer, index) => {
                const isPresident = officer.role.toUpperCase() === 'PRESIDENT';
                const isSecretary = officer.role.toUpperCase() === 'SECRETARY';
                const isTreasurer = officer.role.toUpperCase() === 'TREASURER';

                // Badge color theme matching cabinet cards
                const badgeClass = isPresident
                  ? 'bg-amber-500 text-slate-950 font-black'
                  : isSecretary
                  ? 'bg-blue-900 text-white font-bold'
                  : isTreasurer
                  ? 'bg-emerald-800 text-white font-bold'
                  : 'bg-[#061e3d] text-white font-bold';

                return (
                  <div
                    key={officer.memberId || index}
                    id={`club-leader-${officer.memberId || index}`}
                    className="rounded-2xl bg-white p-5 sm:p-6 border border-slate-200 hover:border-[#061e3d] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                  >
                    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-5">
                      {/* Photo Portrait Frame / Monogram Avatar */}
                      <div className="shrink-0 flex flex-col items-center">
                        <div className="relative w-32 h-40 sm:w-36 sm:h-44 rounded-xl overflow-hidden border-2 border-[#061e3d] shadow-sm bg-slate-100 flex items-center justify-center">
                          {officer.photoUrl ? (
                            <img
                              src={officer.photoUrl}
                              alt={officer.name}
                              className="w-full h-full object-cover object-top"
                              onError={(e) => {
                                e.currentTarget.style.display = 'none';
                                const fallback = e.currentTarget.parentElement?.querySelector('.avatar-fallback');
                                if (fallback) fallback.classList.remove('hidden');
                              }}
                            />
                          ) : null}
                          <div className={`avatar-fallback ${officer.photoUrl ? 'hidden' : ''} w-full h-full flex flex-col items-center justify-center bg-slate-50 p-2 text-center`}>
                            <div className="w-14 h-14 rounded-full bg-[#061e3d] text-amber-400 p-2 flex items-center justify-center shadow-xs mb-2">
                              <LionsEmblem size="sm" />
                            </div>
                            <span className="font-serif font-bold text-sm text-[#061e3d]">
                              {getInitials(officer.name)}
                            </span>
                            <span className="text-[10px] text-slate-500 font-semibold uppercase mt-0.5 tracking-wider">
                              {officer.role}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Details Matrix (matching District Cabinet Member structure) */}
                      <div className="flex-1 w-full space-y-2.5 text-left">
                        <div>
                          <h3 className="text-lg sm:text-xl font-serif font-bold text-[#061e3d] leading-tight">
                            {officer.name}
                          </h3>
                          <div className="mt-1">
                            <span className={`inline-block px-3 py-0.5 rounded-full text-xs sm:text-[13px] ${badgeClass} shadow-2xs`}>
                              {officer.role}
                            </span>
                          </div>
                        </div>

                        <div className="space-y-1.5 text-[12px] sm:text-[13px] text-slate-700 pt-1 border-t border-slate-100">
                          {/* Member ID */}
                          <div className="flex items-center gap-2">
                            <CreditCard className="w-4 h-4 text-[#061e3d] shrink-0" />
                            <span className="font-semibold text-slate-800 min-w-[76px]">Member ID</span>
                            <span className="text-slate-400">:</span>
                            <span className="font-bold text-[#061e3d]">{officer.memberId}</span>
                          </div>

                          {/* D.O.B. & D.O.M. */}
                          <div className="flex items-center gap-2 flex-wrap">
                            <Calendar className="w-4 h-4 text-[#061e3d] shrink-0" />
                            <span className="font-semibold text-slate-800 min-w-[76px]">D.O.B.</span>
                            <span className="text-slate-400">:</span>
                            <span className="text-slate-900 font-medium">{officer.dob || '—'}</span>

                            <div className="flex items-center gap-1.5 ml-1 pl-2 border-l border-slate-200">
                              <span className="font-semibold text-slate-800">D.O.M.</span>
                              <span className="text-slate-400">:</span>
                              <span className="text-slate-900 font-medium">{officer.dom || '—'}</span>
                            </div>
                          </div>

                          {/* Spouse */}
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-[#061e3d] shrink-0" />
                            <span className="font-semibold text-slate-800 min-w-[76px]">Spouse</span>
                            <span className="text-slate-400">:</span>
                            <span className="text-slate-900 font-medium">{officer.spouse || '—'}</span>
                          </div>

                          {/* Home Club */}
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-[#061e3d] shrink-0" />
                            <span className="font-semibold text-slate-800 min-w-[76px]">H. Club</span>
                            <span className="text-slate-400">:</span>
                            <span className="text-slate-900 font-semibold">{club.name}</span>
                          </div>

                          {/* Address */}
                          <div className="flex items-start gap-2">
                            <MapPin className="w-4 h-4 text-[#061e3d] shrink-0 mt-0.5" />
                            <span className="font-semibold text-slate-800 min-w-[76px]">Address</span>
                            <span className="text-slate-400">:</span>
                            <span className="text-slate-700 leading-snug">{officer.address || '—'}</span>
                          </div>

                          {/* Mobile No. */}
                          <div className="flex items-center gap-2 pt-0.5">
                            <Phone className="w-4 h-4 text-[#061e3d] shrink-0" />
                            <span className="font-semibold text-slate-800 min-w-[76px]">Mobile No.</span>
                            <span className="text-slate-400">:</span>
                            <div className="flex flex-wrap items-center gap-1 font-medium">
                              {officer.mobile ? (
                                <a 
                                  href={`tel:${officer.mobile}`} 
                                  className="text-[#061e3d] hover:text-amber-600 font-semibold hover:underline"
                                >
                                  {officer.mobile}
                                </a>
                              ) : (
                                <span className="text-slate-400">—</span>
                              )}
                            </div>
                          </div>

                          {/* Email */}
                          <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4 text-[#061e3d] shrink-0" />
                            <span className="font-semibold text-slate-800 min-w-[76px]">Email</span>
                            <span className="text-slate-400">:</span>
                            {officer.email ? (
                              <a 
                                href={`mailto:${officer.email}`} 
                                className="text-[#061e3d] hover:text-amber-600 hover:underline truncate"
                              >
                                {officer.email}
                              </a>
                            ) : (
                              <span className="text-slate-400">—</span>
                            )}
                          </div>
                        </div>

                        {/* Action Buttons (Call, Email, Copy) */}
                        <div className="pt-2 flex items-center gap-2 border-t border-slate-100 flex-wrap">
                          {officer.mobile && (
                            <a
                              href={`tel:${officer.mobile}`}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 hover:bg-[#061e3d] text-slate-700 hover:text-white text-xs font-semibold transition-colors"
                            >
                              <Phone className="w-3 h-3" />
                              <span>Call</span>
                            </a>
                          )}
                          {officer.email && (
                            <a
                              href={`mailto:${officer.email}`}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 hover:bg-[#061e3d] text-slate-700 hover:text-white text-xs font-semibold transition-colors"
                            >
                              <Mail className="w-3 h-3" />
                              <span>Email</span>
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => handleCopy(`${officer.name} (${officer.role}) - Mobile: ${officer.mobile}, Email: ${officer.email}`, `leader-${index}`)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer ml-auto"
                            title="Copy officer details"
                          >
                            {copiedKey === `leader-${index}` ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-600" />
                                <span className="text-emerald-700">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>Copy Info</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* PAGE 2: MEMBERS (WITHOUT DESIGNATION & JOINED COLUMNS) */}
        {/* ========================================================================= */}
        {activeTab === 'members' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* Header & Search */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
              <div>
                <div className="inline-flex items-center gap-2 text-amber-600 font-bold text-xs uppercase tracking-widest">
                  <Users className="w-4 h-4 text-amber-500" />
                  <span>OFFICIAL MEMBER DIRECTORY</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#061e3d] mt-1">
                  Club Members Directory
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Complete official roster of {allMembers.length} members of {club.name}.
                </p>
              </div>

              {/* Instant Member Search Box */}
              <div className="w-full sm:w-80">
                <div className="flex items-center border border-slate-200 rounded-xl px-3.5 py-2 bg-white focus-within:border-[#061e3d] focus-within:ring-2 focus-within:ring-[#061e3d]/10 transition-all shadow-2xs">
                  <Search className="w-4 h-4 text-slate-400 shrink-0 mr-2.5" />
                  <input
                    type="text"
                    value={memberSearch}
                    onChange={(e) => setMemberSearch(e.target.value)}
                    placeholder="Search by name, ID, or phone..."
                    className="w-full text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-hidden"
                  />
                  {memberSearch && (
                    <button
                      type="button"
                      onClick={() => setMemberSearch('')}
                      className="text-xs text-slate-400 hover:text-slate-700 font-medium px-1.5 cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Showing status counter */}
            <div className="flex items-center justify-between text-xs text-slate-500 px-1">
              <span>
                Showing <strong>{filteredMembers.length}</strong> of <strong>{allMembers.length}</strong> members
              </span>
              {memberSearch && (
                <button
                  type="button"
                  onClick={() => setMemberSearch('')}
                  className="text-[#061e3d] hover:underline font-semibold cursor-pointer"
                >
                  Reset search filter
                </button>
              )}
            </div>

            {/* Clean Roster Table (Only Sl. No., Member Name, Member ID, Mobile / Phone) */}
            {filteredMembers.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
                <Users className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                <h3 className="text-base font-bold text-slate-800 font-serif">No Members Found</h3>
                <p className="text-xs text-slate-500 mt-1">
                  No member matches &quot;{memberSearch}&quot;. Try clearing the search query.
                </p>
                <button
                  type="button"
                  onClick={() => setMemberSearch('')}
                  className="mt-4 px-4 py-2 bg-[#061e3d] text-white rounded-lg text-xs font-semibold hover:bg-[#092c57] cursor-pointer"
                >
                  Show All Members
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-[#061e3d] text-white font-bold uppercase text-[11px] tracking-wider">
                        <th className="py-3.5 px-4 text-center w-20">Sl. No.</th>
                        <th className="py-3.5 px-5">Member Name</th>
                        <th className="py-3.5 px-4 w-44">Member ID</th>
                        <th className="py-3.5 px-5 w-52">Mobile / Phone</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {filteredMembers.map((member, index) => {
                        const isEven = index % 2 === 0;
                        return (
                          <tr
                            key={member.id || member.memberId || index}
                            className={`hover:bg-blue-50/50 transition-colors ${
                              isEven ? 'bg-white' : 'bg-slate-50/50'
                            }`}
                          >
                            {/* Sl. No. */}
                            <td className="py-3.5 px-4 text-center font-bold text-slate-500">
                              {member.slNo || index + 1}
                            </td>

                            {/* Member Name */}
                            <td className="py-3.5 px-5 font-bold text-[#061e3d]">
                              <div className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                                <span>{member.name}</span>
                              </div>
                            </td>

                            {/* Member ID */}
                            <td className="py-3.5 px-4 font-mono font-bold text-slate-700">
                              <span className="bg-slate-100 px-2.5 py-0.5 rounded-md border border-slate-200/80">
                                {member.memberId || '—'}
                              </span>
                            </td>

                            {/* Mobile / Phone */}
                            <td className="py-3.5 px-5">
                              {member.phone ? (
                                <a
                                  href={`tel:${member.phone}`}
                                  className="inline-flex items-center gap-1.5 text-blue-700 hover:text-blue-900 font-semibold hover:underline"
                                >
                                  <Phone className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                                  <span>{member.phone}</span>
                                </a>
                              ) : (
                                <span className="text-slate-400">—</span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Table Footer Summary */}
                <div className="p-4 bg-slate-50 border-t border-slate-200 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
                  <span>
                    Total Registered Members: <strong>{allMembers.length} Lions</strong>
                  </span>
                  <span className="italic text-slate-400">
                    Official Administrative Records • {club.name} (Charter No. {club.clubId})
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* PAGE 3: ACTIVITIES (NO CATEGORY FILTERS, WITH UPLOAD BUTTON) */}
        {/* ========================================================================= */}
        {activeTab === 'activities' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            {/* Header with Upload Activities Button on the right */}
            <div className="border-b border-slate-200 pb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 text-amber-600 font-bold text-xs uppercase tracking-widest">
                  <Award className="w-4 h-4 text-amber-500" />
                  <span>HUMANITARIAN SERVICE IN ACTION</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#061e3d] mt-1">
                  Club Welfare Activities
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
                  Community service projects and welfare initiatives executed by {club.name} addressing vision care, diabetes health clinics, hunger relief, environmental afforestation, and youth education.
                </p>
              </div>

              {/* Upload Activities Button on the right side of the heading */}
              <button
                type="button"
                onClick={() => setIsUploadModalOpen(true)}
                className="self-start sm:self-center shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold text-sm shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
              >
                <Upload className="w-4 h-4 text-slate-950" />
                <span>Upload Activities</span>
              </button>
            </div>

            {/* Upload Success Feedback Banner */}
            {uploadSuccessMessage && (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-sm font-semibold flex items-center gap-2 animate-in fade-in">
                <Check className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>{uploadSuccessMessage}</span>
              </div>
            )}

            {/* Activities Grid */}
            {clubActivities.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
                <h3 className="text-base font-bold text-slate-800 font-serif">No Activities Recorded</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Club service projects are currently being documented.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
                {clubActivities.map((act) => {
                  return (
                    <div
                      key={act.id}
                      onClick={() => setSelectedActivity({
                        id: act.id,
                        title: act.title,
                        summary: act.summary,
                        date: act.date,
                        location: act.location,
                        images:
                          (act as any).images && (act as any).images.length > 0
                            ? (act as any).images
                            : act.galleryImages && act.galleryImages.length > 0
                            ? act.galleryImages
                            : [act.heroImage || act.imageUrl].filter(Boolean) as string[],
                        photoItems: act.photoItems,
                        sourceType: act.organizerType === 'governor' ? 'governor' : 'club',
                        sourceName: act.clubName || club.name,
                        beneficiariesCount: act.beneficiariesCount,
                      })}
                      className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between group cursor-pointer"
                    >
                      {/* Image Banner */}
                      <div className="relative h-44 overflow-hidden bg-slate-100">
                        <img
                          src={act.heroImage || act.imageUrl || act.galleryImages?.[0] || 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80'}
                          alt={act.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />

                        {/* Club Name or District Governor Badge */}
                        <div className="absolute top-3 left-3">
                          {(act as any).organizerType === 'governor' ? (
                            <span className="inline-flex items-center gap-1.5 bg-amber-400 text-slate-950 text-[11px] font-black px-2.5 py-1 rounded-md shadow-sm border border-amber-300">
                              <Award className="w-3 h-3 text-slate-950 shrink-0" />
                              <span>District Governor</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 bg-[#061e3d]/95 backdrop-blur-xs text-white text-[11px] font-bold px-2.5 py-1 rounded-md border border-white/20 shadow-xs">
                              <Shield className="w-3 h-3 text-amber-400 shrink-0" />
                              <span>{act.clubName || club.name}</span>
                            </span>
                          )}
                        </div>

                        {/* View Photos Overlay Indicator */}
                        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-black/60 backdrop-blur-xs text-white text-[11px] font-bold px-2.5 py-1 rounded-md border border-white/20 flex items-center gap-1 shadow-sm">
                          <Images className="w-3 h-3 text-amber-400" />
                          <span>View Photos</span>
                        </div>

                        {/* Beneficiaries Count in bottom right */}
                        {act.beneficiariesCount && (
                          <div className="absolute bottom-3 right-3 bg-amber-400 text-slate-950 text-xs font-black px-2.5 py-1 rounded-lg shadow-sm">
                            {act.beneficiariesCount}
                          </div>
                        )}
                      </div>

                      {/* Content Body */}
                      <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                        <div className="space-y-2">
                          {/* Date and Location */}
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
                            {act.date && (
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                                <span>{act.date}</span>
                              </span>
                            )}
                            {act.date && act.location && <span>•</span>}
                            {act.location && (
                              <span className="flex items-center gap-1 truncate max-w-[200px]">
                                <MapPin className="w-3.5 h-3.5 text-[#061e3d]" />
                                <span className="truncate">{act.location}</span>
                              </span>
                            )}
                          </div>

                          {/* Title */}
                          <h3 className="text-base font-bold text-[#061e3d] group-hover:text-blue-700 transition-colors leading-snug">
                            {act.title}
                          </h3>

                          {/* Summary / Subheading */}
                          <div>
                            <p className={`text-xs text-slate-600 leading-relaxed transition-all ${expandedSummaries[act.id] ? '' : 'line-clamp-3'}`}>
                              {act.summary}
                            </p>
                            {act.summary && (act.summary.length > 70 || act.summary.split(/\s+/).filter(Boolean).length > 12) && (
                              <div className="mt-1.5">
                                <button
                                  type="button"
                                  onClick={(e) => toggleSummaryExpand(act.id, e)}
                                  className="text-[11px] font-bold text-blue-700 hover:text-blue-900 underline decoration-blue-300 underline-offset-2 flex items-center gap-1 cursor-pointer"
                                >
                                  <span>{expandedSummaries[act.id] ? 'See less ↑' : 'See more ↓'}</span>
                                </button>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Bottom Club Tag (without details text link) */}
                        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                          <span className="text-[11px] text-slate-400 font-medium">
                            {club.name}
                          </span>
                          <span className="text-[11px] font-semibold text-slate-500">
                            District 322C4
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

      </main>

      {/* Activity Detail Photo Slider Modal */}
      <ActivityDetailModal
        isOpen={!!selectedActivity}
        onClose={() => setSelectedActivity(null)}
        activity={selectedActivity}
      />

      {/* Upload Activity Form Modal */}
      <UploadActivityModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        clubName={club.name}
        clubId={club.id}
        onAddActivity={handleAddActivity}
      />
    </div>
  );
};

export default ClubPortalPage;
