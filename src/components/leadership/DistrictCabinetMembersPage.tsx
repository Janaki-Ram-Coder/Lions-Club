import React, { useState, useMemo } from 'react';
import { 
  ArrowLeft, 
  Home, 
  Search, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  Users, 
  CreditCard, 
  User, 
  ShieldCheck, 
  Filter, 
  Download, 
  X, 
  Heart,
  ExternalLink
} from 'lucide-react';
import { 
  DISTRICT_CABINET_MEMBERS_DATA, 
  CabinetMemberProfile 
} from '../../data/districtCabinetMembersData';

interface DistrictCabinetMembersPageProps {
  onNavigate: (path: string) => void;
}

export const DistrictCabinetMembersPage: React.FC<DistrictCabinetMembersPageProps> = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedClub, setSelectedClub] = useState<string>('all');
  const [activeModalMember, setActiveModalMember] = useState<CabinetMemberProfile | null>(null);

  // Generate and download standard vCard file
  const downloadVCard = (member: CabinetMemberProfile) => {
    const cleanName = member.name.replace(/^(Lion|Ln\.|Ln|Dr\.|Er\.|Adv\.|Air\s+Cmde\.|Prof\.)\s+/gi, '').trim();
    const vcard = `BEGIN:VCARD
VERSION:3.0
FN:${member.name}
N:${cleanName};;;;
TITLE:${member.designation}
ORG:Lions International District 322C4;${member.homeClub}
TEL;TYPE=CELL:${member.mobile}
EMAIL;TYPE=INTERNET:${member.email}
ADR;TYPE=WORK:;;${member.address};;;;
NOTE:Member ID: ${member.memberId} | Spouse: ${member.spouse}
END:VCARD`;

    const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${cleanName.replace(/\s+/g, '_')}_Lions322C4.vcf`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Extract all distinct clubs for filtering
  const distinctClubs = useMemo(() => {
    const clubs = new Set<string>();
    DISTRICT_CABINET_MEMBERS_DATA.forEach(m => {
      if (m.homeClub && m.homeClub.trim()) {
        clubs.add(m.homeClub.trim());
      }
    });
    return Array.from(clubs).sort();
  }, []);

  // Filtered members based on search, category, and club
  const filteredMembers = useMemo(() => {
    return DISTRICT_CABINET_MEMBERS_DATA.filter(member => {
      // Category filter
      if (selectedCategory !== 'all' && member.category !== selectedCategory) {
        return false;
      }

      // Club filter
      if (selectedClub !== 'all' && member.homeClub.trim() !== selectedClub) {
        return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        return (
          member.name.toLowerCase().includes(q) ||
          member.designation.toLowerCase().includes(q) ||
          member.homeClub.toLowerCase().includes(q) ||
          member.memberId.toLowerCase().includes(q) ||
          member.spouse.toLowerCase().includes(q) ||
          member.address.toLowerCase().includes(q) ||
          member.mobile.toLowerCase().includes(q) ||
          member.email.toLowerCase().includes(q)
        );
      }

      return true;
    });
  }, [searchQuery, selectedCategory, selectedClub]);

  // Visual Theme mapping based on directory banner colors
  const getThemeStyles = (theme: CabinetMemberProfile['badgeColorTheme']) => {
    switch (theme) {
      case 'green':
        return {
          cardBorder: 'border-emerald-200 hover:border-emerald-400',
          badgeBg: 'bg-emerald-800 text-white',
          avatarBorder: 'border-emerald-700',
          avatarBg: 'bg-emerald-50 text-emerald-900',
          accent: 'text-emerald-700',
        };
      case 'purple':
        return {
          cardBorder: 'border-purple-200 hover:border-purple-400',
          badgeBg: 'bg-purple-900 text-white',
          avatarBorder: 'border-purple-700',
          avatarBg: 'bg-purple-50 text-purple-900',
          accent: 'text-purple-700',
        };
      case 'pink':
        return {
          cardBorder: 'border-rose-200 hover:border-rose-400',
          badgeBg: 'bg-rose-800 text-white',
          avatarBorder: 'border-rose-600',
          avatarBg: 'bg-rose-50 text-rose-900',
          accent: 'text-rose-700',
        };
      case 'peach':
        return {
          cardBorder: 'border-amber-200 hover:border-amber-400',
          badgeBg: 'bg-amber-800 text-white',
          avatarBorder: 'border-amber-700',
          avatarBg: 'bg-amber-50 text-amber-900',
          accent: 'text-amber-700',
        };
      case 'blue':
      default:
        return {
          cardBorder: 'border-blue-200 hover:border-blue-400',
          badgeBg: 'bg-[#003366] text-white',
          avatarBorder: 'border-[#003366]',
          avatarBg: 'bg-blue-50 text-[#003366]',
          accent: 'text-[#003366]',
        };
    }
  };

  // Helper to extract clean initials for avatar
  const getInitials = (name: string) => {
    const clean = name.replace(/^(Lion|Ln\.|Ln|Dr\.|Er\.|Adv\.|Air\s+Cmde\.|Prof\.)\s+/gi, '').trim();
    const parts = clean.split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return clean.slice(0, 2).toUpperCase();
  };

  const categories = [
    { id: 'all', label: 'All Members', count: DISTRICT_CABINET_MEMBERS_DATA.length },
    { id: 'gat', label: 'Global Action Team (GAT)', count: DISTRICT_CABINET_MEMBERS_DATA.filter(m => m.category === 'gat').length },
    { id: 'health', label: 'Health & Wellness', count: DISTRICT_CABINET_MEMBERS_DATA.filter(m => m.category === 'health').length },
    { id: 'environment', label: 'Environment & Sanitation', count: DISTRICT_CABINET_MEMBERS_DATA.filter(m => m.category === 'environment').length },
    { id: 'youth', label: 'Youth, Peace & Education', count: DISTRICT_CABINET_MEMBERS_DATA.filter(m => m.category === 'youth').length },
    { id: 'women', label: 'Women Empowerment', count: DISTRICT_CABINET_MEMBERS_DATA.filter(m => m.category === 'women').length },
    { id: 'admin', label: 'Administration & Projects', count: DISTRICT_CABINET_MEMBERS_DATA.filter(m => m.category === 'admin').length },
  ];

  return (
    <div id="district-cabinet-members-page" className="min-h-screen bg-slate-50 flex flex-col selection:bg-amber-400 selection:text-[#0b1e3b]">
      
      {/* Top Header Breadcrumb Bar */}
      <div className="bg-white border-b border-slate-200 sticky top-20 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              id="back-to-cabinets-btn"
              type="button"
              onClick={() => onNavigate('/district-cabinets')}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#0b1e3b] hover:bg-[#07152b] text-white text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-xs active:scale-95"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to District Cabinets</span>
            </button>

            <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-2 text-xs sm:text-sm text-slate-500 font-medium">
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="hover:text-[#0b1e3b] transition-colors flex items-center gap-1 cursor-pointer"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Home</span>
              </button>
              <span>/</span>
              <span className="text-slate-400">District Command</span>
              <span>/</span>
              <span className="text-[#0b1e3b] font-semibold">District Cabinet Members</span>
            </nav>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-600 font-medium">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Cabinet Directory 2026-27</span>
            </span>
          </div>
        </div>
      </div>

      {/* Official Lions Header Banner */}
      <div className="bg-white border-b border-slate-200 py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-slate-100 pb-6">
            
            {/* Left/Center Text */}
            <div className="text-center md:text-left space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-black tracking-widest text-[#0b1e3b] uppercase">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                <span>Lions International • District 322C4</span>
              </div>
              
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-black text-[#0b1e3b] tracking-tight">
                DISTRICT CABINET MEMBERS 2026-27
              </h1>
              
              <p className="text-xs sm:text-sm text-slate-600 font-medium tracking-wide">
                TEAM LEADERS & COORDINATORS • SERVICE WITH DEDICATION & EXCELLENCE
              </p>
            </div>

            {/* Official Logo on Right */}
            <div className="shrink-0 flex items-center justify-center bg-slate-50 p-2 sm:p-3 rounded-2xl border border-slate-200/80 shadow-xs">
              <img 
                src="/images/joinlogo.png" 
                alt="Lions District 322C4 Emblem" 
                className="h-16 sm:h-20 w-auto object-contain"
                onError={(e) => {
                  e.currentTarget.src = '/images/emblem.png';
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter Section */}
      <section className="bg-slate-50 py-6 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          
          {/* Search & Club Select Bar */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            {/* Search Input */}
            <div className="md:col-span-8 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="search-cabinet-members-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by leader name, designation, member ID, club, city, or phone..."
                className="w-full pl-10 pr-10 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-[#003366] focus:border-transparent shadow-2xs"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Home Club Dropdown */}
            <div className="md:col-span-4 relative">
              <Users className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                id="filter-club-select"
                value={selectedClub}
                onChange={(e) => setSelectedClub(e.target.value)}
                className="w-full pl-10 pr-8 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-800 font-medium focus:outline-hidden focus:ring-2 focus:ring-[#003366] focus:border-transparent shadow-2xs cursor-pointer appearance-none"
              >
                <option value="all">All Home Clubs ({distinctClubs.length})</option>
                {distinctClubs.map((club) => (
                  <option key={club} value={club}>
                    Club: {club}
                  </option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-xs">
                ▼
              </div>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#003366] text-white shadow-xs'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                <span>{cat.label}</span>
                <span className={`ml-1.5 px-1.5 py-0.2 rounded-full text-[10px] ${
                  selectedCategory === cat.id ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                }`}>
                  {cat.count}
                </span>
              </button>
            ))}
          </div>

          {/* Active Filter Indicators & Reset */}
          {(searchQuery || selectedCategory !== 'all' || selectedClub !== 'all') && (
            <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
              <span>
                Found <strong className="text-slate-900">{filteredMembers.length}</strong> matching cabinet {filteredMembers.length === 1 ? 'member' : 'members'}
              </span>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  setSelectedClub('all');
                }}
                className="text-[#003366] hover:underline font-semibold cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Profiles Directory Section */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {filteredMembers.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-md mx-auto my-8">
            <Filter className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-800">No Cabinet Members Found</h3>
            <p className="text-xs text-slate-500 mt-1">
              Try adjusting your search keywords, category filter, or home club selection.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setSelectedClub('all');
              }}
              className="mt-4 px-4 py-2 bg-[#003366] text-white rounded-lg text-xs font-semibold hover:bg-[#002244] transition-colors cursor-pointer"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {filteredMembers.map((member) => {
              const theme = getThemeStyles(member.badgeColorTheme);

              return (
                <div
                  key={member.id}
                  id={`cabinet-member-card-${member.id}`}
                  className={`rounded-2xl bg-white p-4 sm:p-5 transition-all duration-300 hover:shadow-md border ${theme.cardBorder} flex flex-col justify-between`}
                >
                  <div>
                    {/* Top Portion: Photo/Initials and Member Header */}
                    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
                      
                      {/* Portrait / Avatar Frame */}
                      <div className="shrink-0 flex flex-col items-center">
                        <div className={`relative w-24 h-32 sm:w-28 sm:h-36 rounded-xl overflow-hidden border-2 ${theme.avatarBorder} shadow-2xs ${theme.avatarBg} flex items-center justify-center`}>
                          {member.photoUrl ? (
                            <img 
                              src={member.photoUrl} 
                              alt={member.name}
                              className="w-full h-full object-cover object-top"
                              onError={(e) => {
                                e.currentTarget.style.display = 'none';
                                const fallback = e.currentTarget.parentElement?.querySelector('.avatar-text');
                                if (fallback) fallback.classList.remove('hidden');
                              }}
                            />
                          ) : null}
                          <div className={`avatar-text ${member.photoUrl ? 'hidden' : 'flex'} flex-col items-center justify-center text-center p-2`}>
                            <span className="text-2xl font-serif font-black tracking-wider">
                              {getInitials(member.name)}
                            </span>
                            <span className="text-[9px] font-bold mt-1 uppercase tracking-wider opacity-80">
                              Lions 322C4
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Profile Information Block */}
                      <div className="flex-1 w-full space-y-2 text-left">
                        <div>
                          <h3 className="text-base sm:text-lg font-serif font-bold text-[#0b1e3b] leading-tight">
                            {member.name}
                          </h3>
                          
                          {/* Official Designation Pill */}
                          <div className="mt-1">
                            <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${theme.badgeBg}`}>
                              {member.designation}
                            </span>
                          </div>
                        </div>

                        {/* Profile Key Metadata Table */}
                        <div className="space-y-1 text-xs text-slate-700 pt-2 border-t border-slate-100">
                          
                          {/* Member ID */}
                          <div className="flex items-center gap-2">
                            <CreditCard className="w-3.5 h-3.5 text-[#003366] shrink-0" />
                            <span className="font-semibold text-slate-800 min-w-[72px]">Member ID</span>
                            <span className="text-slate-400">:</span>
                            <span className="font-bold text-[#003366]">{member.memberId}</span>
                          </div>

                          {/* DOB & DOM (Anniversary) */}
                          <div className="flex items-center gap-2 flex-wrap">
                            <Calendar className="w-3.5 h-3.5 text-[#003366] shrink-0" />
                            <span className="font-semibold text-slate-800 min-w-[72px]">D.O.B.</span>
                            <span className="text-slate-400">:</span>
                            <span className="text-slate-900 font-medium">{member.dob || '—'}</span>

                            {member.dom && member.dom !== '-' && (
                              <div className="flex items-center gap-1.5 ml-1 pl-2 border-l border-slate-200">
                                <span className="font-semibold text-slate-800">D.O.M.</span>
                                <span className="text-slate-400">:</span>
                                <span className="text-slate-900 font-medium">{member.dom}</span>
                              </div>
                            )}
                          </div>

                          {/* Spouse */}
                          {member.spouse && member.spouse !== '-' && (
                            <div className="flex items-center gap-2">
                              <Heart className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                              <span className="font-semibold text-slate-800 min-w-[72px]">Spouse</span>
                              <span className="text-slate-400">:</span>
                              <span className="text-slate-900 font-medium">{member.spouse}</span>
                            </div>
                          )}

                          {/* Home Club */}
                          <div className="flex items-center gap-2">
                            <Users className="w-3.5 h-3.5 text-[#003366] shrink-0" />
                            <span className="font-semibold text-slate-800 min-w-[72px]">H. Club</span>
                            <span className="text-slate-400">:</span>
                            <span className="text-slate-900 font-semibold">{member.homeClub}</span>
                          </div>

                          {/* Address */}
                          {member.address && (
                            <div className="flex items-start gap-2">
                              <MapPin className="w-3.5 h-3.5 text-[#003366] shrink-0 mt-0.5" />
                              <span className="font-semibold text-slate-800 min-w-[72px]">Address</span>
                              <span className="text-slate-400">:</span>
                              <span className="text-slate-700 leading-snug font-normal line-clamp-2">{member.address}</span>
                            </div>
                          )}

                          {/* Mobile No. */}
                          <div className="flex items-center gap-2 pt-0.5">
                            <Phone className="w-3.5 h-3.5 text-[#003366] shrink-0" />
                            <span className="font-semibold text-slate-800 min-w-[72px]">Mobile No.</span>
                            <span className="text-slate-400">:</span>
                            <a 
                              href={`tel:${member.mobile.replace(/\s+/g, '')}`}
                              className="font-bold text-[#003366] hover:underline"
                            >
                              {member.mobile}
                            </a>
                          </div>

                          {/* Email */}
                          {member.email && (
                            <div className="flex items-center gap-2">
                              <Mail className="w-3.5 h-3.5 text-[#003366] shrink-0" />
                              <span className="font-semibold text-slate-800 min-w-[72px]">Email</span>
                              <span className="text-slate-400">:</span>
                              <a 
                                href={`mailto:${member.email}`}
                                className="text-blue-700 hover:underline truncate max-w-[200px]"
                              >
                                {member.email}
                              </a>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Action Footer */}
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      {/* Direct Call */}
                      <a
                        href={`tel:${member.mobile.replace(/\s+/g, '')}`}
                        title="Call Leader"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50 text-emerald-800 hover:bg-emerald-100 text-xs font-semibold transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Call</span>
                      </a>

                      {/* Direct Email */}
                      {member.email ? (
                        <a
                          href={`mailto:${member.email}`}
                          title="Send Email"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-50 text-blue-800 hover:bg-blue-100 text-xs font-semibold transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Email</span>
                        </a>
                      ) : null}

                      {/* Download vCard Contact */}
                      <button
                        type="button"
                        onClick={() => downloadVCard(member)}
                        title="Save Contact to Phone"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">vCard</span>
                      </button>
                    </div>

                    {/* View Details Button */}
                    <button
                      type="button"
                      onClick={() => setActiveModalMember(member)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#003366] hover:bg-[#002244] text-white text-xs font-semibold transition-colors cursor-pointer shadow-2xs"
                    >
                      <span>View Profile</span>
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Member Details Modal */}
      {activeModalMember && (
        <div 
          id="cabinet-member-detail-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs"
          onClick={() => setActiveModalMember(null)}
        >
          <div 
            className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 relative animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setActiveModalMember(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex items-start gap-4 pb-5 border-b border-slate-100">
              <div className="w-16 h-20 rounded-xl bg-blue-50 border-2 border-[#003366] flex flex-col items-center justify-center text-[#003366] shrink-0">
                <span className="text-xl font-serif font-black">
                  {getInitials(activeModalMember.name)}
                </span>
                <span className="text-[8px] font-bold uppercase tracking-widest mt-0.5">
                  District 322C4
                </span>
              </div>

              <div className="flex-1 pr-6">
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#003366] text-white mb-1.5">
                  {activeModalMember.designation}
                </span>
                <h2 className="text-lg font-serif font-bold text-[#0b1e3b]">
                  {activeModalMember.name}
                </h2>
                <p className="text-xs text-slate-500 font-medium">
                  Home Club: <strong className="text-slate-700">{activeModalMember.homeClub}</strong>
                </p>
              </div>
            </div>

            {/* Modal Body Details */}
            <div className="py-4 space-y-2.5 text-xs text-slate-700">
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-[#003366]" />
                  <span className="font-semibold text-slate-600">Member ID:</span>
                  <span className="font-bold text-[#003366] text-sm">{activeModalMember.memberId}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="p-2.5 rounded-lg bg-slate-50">
                  <div className="flex items-center gap-1.5 text-slate-500 mb-0.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Date of Birth</span>
                  </div>
                  <div className="font-semibold text-slate-900">{activeModalMember.dob || '—'}</div>
                </div>

                <div className="p-2.5 rounded-lg bg-slate-50">
                  <div className="flex items-center gap-1.5 text-slate-500 mb-0.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Marriage Anniversary</span>
                  </div>
                  <div className="font-semibold text-slate-900">{activeModalMember.dom || '—'}</div>
                </div>
              </div>

              {activeModalMember.spouse && activeModalMember.spouse !== '-' && (
                <div className="p-2.5 rounded-lg bg-slate-50 flex items-center gap-2">
                  <Heart className="w-4 h-4 text-rose-500 shrink-0" />
                  <span className="font-semibold text-slate-600">Spouse:</span>
                  <span className="font-medium text-slate-900">{activeModalMember.spouse}</span>
                </div>
              )}

              {activeModalMember.address && (
                <div className="p-2.5 rounded-lg bg-slate-50 flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#003366] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-slate-600 block">Address:</span>
                    <span className="text-slate-800">{activeModalMember.address}</span>
                  </div>
                </div>
              )}

              {/* Contact Information */}
              <div className="p-2.5 rounded-lg bg-slate-50 space-y-2">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-emerald-600" />
                  <span className="font-semibold text-slate-600">Mobile:</span>
                  <a href={`tel:${activeModalMember.mobile.replace(/\s+/g, '')}`} className="font-bold text-[#003366] hover:underline">
                    {activeModalMember.mobile}
                  </a>
                </div>

                {activeModalMember.email && (
                  <div className="flex items-center gap-2 pt-1 border-t border-slate-200/60">
                    <Mail className="w-4 h-4 text-blue-600" />
                    <span className="font-semibold text-slate-600">Email:</span>
                    <a href={`mailto:${activeModalMember.email}`} className="text-blue-700 hover:underline truncate max-w-[200px]">
                      {activeModalMember.email}
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => downloadVCard(activeModalMember)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Save to Contacts (vCard)</span>
              </button>

              <div className="flex items-center gap-2">
                <a
                  href={`tel:${activeModalMember.mobile.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call</span>
                </a>

                {activeModalMember.email && (
                  <a
                    href={`mailto:${activeModalMember.email}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#003366] hover:bg-[#002244] text-white text-xs font-semibold transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Email</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DistrictCabinetMembersPage;
