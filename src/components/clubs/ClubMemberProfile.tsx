import React, { useState } from 'react';
import { 
  Mail, Phone, MapPin, Calendar, Award, User, Download, 
  CheckCircle2, ArrowLeft, HeartHandshake, Image as ImageIcon,
  Sparkles, ExternalLink 
} from 'lucide-react';
import { Breadcrumbs } from '../common/Breadcrumbs';
import { ImageLightboxModal } from '../common/ImageLightboxModal';
import { downloadMemberVCard } from '../common/vCardExport';
import { Member, Club } from '../../types';

interface ClubMemberProfileProps {
  member: Member;
  club: Club;
  onNavigate: (path: string) => void;
  onBackToClub: () => void;
}

export const ClubMemberProfile: React.FC<ClubMemberProfileProps> = ({
  member,
  club,
  onNavigate,
  onBackToClub,
}) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'activities' | 'gallery' | 'awards'>('profile');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [vCardDownloaded, setVCardDownloaded] = useState(false);

  const handleDownload = () => {
    downloadMemberVCard(member, club.name);
    setVCardDownloaded(true);
    setTimeout(() => setVCardDownloaded(false), 3000);
  };

  const handleOpenLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f8fafc]">
      {/* 1. NAVY BANNER (Matching 3.jpeg Layout 1 & 2) */}
      <section className="bg-[#0b1e3b] text-white py-12 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <Breadcrumbs
            items={[
              { label: 'Home', onClick: () => onNavigate('/') },
              { label: 'Clubs', onClick: () => onNavigate('/clubs') },
              { label: club.cityName, onClick: onBackToClub },
              { label: 'Members', onClick: onBackToClub },
              { label: member.name, active: true },
            ]}
          />
          <h1 className="text-3xl sm:text-4xl font-bold font-serif tracking-tight">
            {member.name}
          </h1>
          <p className="text-slate-300 text-sm max-w-2xl">
            {member.designation} — {club.name}
          </p>
        </div>
      </section>

      {/* 2. PROFILE BODY (Matching 3.jpeg) */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        {/* Back Link */}
        <div className="mb-6">
          <button
            type="button"
            onClick={onBackToClub}
            className="text-xs font-semibold text-[#0b1e3b] hover:text-[#f59e0b] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to {club.name} Directory</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Portrait & Quick Actions Card (Matching 3.jpeg) */}
          <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs text-center space-y-5">
            <div className="w-48 h-56 mx-auto rounded-xl overflow-hidden shadow-md border-2 border-slate-100 relative group">
              <img
                src={member.photoUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80'}
                alt={member.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-2 right-2 px-2 py-0.5 bg-[#0b1e3b]/85 text-[#fbbf24] text-[10px] font-bold rounded-full uppercase">
                {member.memberType}
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 font-serif">
                {member.name}
              </h2>
              <p className="text-xs font-bold text-[#f59e0b] uppercase tracking-wider mt-0.5">
                {member.designation}
              </p>
              <p className="text-xs text-slate-400 mt-1">
                {club.name}
              </p>
            </div>

            {/* Quick Contact Icons */}
            {member.publicContactAllowed && (
              <div className="flex items-center justify-center gap-3 pt-2">
                {member.phone && (
                  <a
                    href={`tel:${member.phone}`}
                    className="p-2.5 rounded-full bg-slate-100 hover:bg-[#0b1e3b] hover:text-white text-slate-600 transition-colors"
                    title="Call Member"
                  >
                    <Phone className="w-4 h-4" />
                  </a>
                )}
                {member.email && (
                  <a
                    href={`mailto:${member.email}`}
                    className="p-2.5 rounded-full bg-slate-100 hover:bg-[#0b1e3b] hover:text-white text-slate-600 transition-colors"
                    title="Email Member"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                )}
                {member.address && (
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(member.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-full bg-slate-100 hover:bg-[#0b1e3b] hover:text-white text-slate-600 transition-colors"
                    title="View Address"
                  >
                    <MapPin className="w-4 h-4" />
                  </a>
                )}
              </div>
            )}

            {/* Download vCard CTA Button */}
            <div className="pt-2">
              <button
                type="button"
                onClick={handleDownload}
                className="w-full py-2.5 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#0b1e3b]" />
                <span>Download vCard</span>
              </button>
              {vCardDownloaded && (
                <p className="text-[11px] text-emerald-600 font-medium mt-1.5 flex items-center justify-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> vCard downloaded!
                </p>
              )}
            </div>
          </div>

          {/* Right Column: Tab Navigation & Detailed Information (Matching 3.jpeg) */}
          <div className="lg:col-span-8 space-y-6">
            {/* Horizontal Subtabs */}
            <div className="flex items-center gap-2 border-b border-slate-200 pb-2 text-xs font-semibold overflow-x-auto">
              {[
                { id: 'profile', label: 'Profile' },
                { id: 'activities', label: `Service Activities (${member.serviceActivities?.length || 0})` },
                { id: 'gallery', label: `Gallery (${member.gallery?.length || 0})` },
                { id: 'awards', label: `Awards & Recognition (${member.awards?.length || 0})` },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`px-4 py-2 rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-[#0b1e3b] text-white font-bold'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* TAB 1: PROFILE DETAILS */}
            {activeTab === 'profile' && (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6 animate-in fade-in duration-150">
                <div>
                  <h3 className="text-base font-bold uppercase tracking-wider text-slate-900 mb-4 border-b border-slate-100 pb-2">
                    About Member
                  </h3>

                  {/* 2-Column Details Grid matching 3.jpeg */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-8 text-xs">
                    <div className="flex justify-between sm:justify-start sm:gap-6 border-b sm:border-b-0 border-slate-100 pb-2 sm:pb-0">
                      <span className="text-slate-400 font-medium sm:w-28">Member ID</span>
                      <span className="font-semibold text-slate-800">{member.memberId}</span>
                    </div>

                    {member.dateOfBirth && (
                      <div className="flex justify-between sm:justify-start sm:gap-6 border-b sm:border-b-0 border-slate-100 pb-2 sm:pb-0">
                        <span className="text-slate-400 font-medium sm:w-28">Date of Birth</span>
                        <span className="font-semibold text-slate-800">{member.dateOfBirth}</span>
                      </div>
                    )}

                    <div className="flex justify-between sm:justify-start sm:gap-6 border-b sm:border-b-0 border-slate-100 pb-2 sm:pb-0">
                      <span className="text-slate-400 font-medium sm:w-28">Profession</span>
                      <span className="font-semibold text-slate-800">{member.profession}</span>
                    </div>

                    {member.publicContactAllowed && member.email && (
                      <div className="flex justify-between sm:justify-start sm:gap-6 border-b sm:border-b-0 border-slate-100 pb-2 sm:pb-0">
                        <span className="text-slate-400 font-medium sm:w-28">Email</span>
                        <span className="font-semibold text-slate-800">{member.email}</span>
                      </div>
                    )}

                    {member.publicContactAllowed && member.phone && (
                      <div className="flex justify-between sm:justify-start sm:gap-6 border-b sm:border-b-0 border-slate-100 pb-2 sm:pb-0">
                        <span className="text-slate-400 font-medium sm:w-28">Phone</span>
                        <span className="font-semibold text-slate-800">{member.phone}</span>
                      </div>
                    )}

                    {member.publicContactAllowed && member.address && (
                      <div className="flex justify-between sm:justify-start sm:gap-6 col-span-1 sm:col-span-2 border-b sm:border-b-0 border-slate-100 pb-2 sm:pb-0">
                        <span className="text-slate-400 font-medium sm:w-28 shrink-0">Address</span>
                        <span className="font-semibold text-slate-800">{member.address}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* 3 Metrics Row matching 3.jpeg */}
                <div className="grid grid-cols-3 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100 text-center text-xs">
                  <div>
                    <span className="block text-[11px] text-slate-400 uppercase font-medium">Join Date</span>
                    <span className="font-bold text-slate-900 mt-0.5 block">{member.joinedDate}</span>
                  </div>
                  <div>
                    <span className="block text-[11px] text-slate-400 uppercase font-medium">Member Type</span>
                    <span className="font-bold text-[#f59e0b] mt-0.5 block">{member.memberType}</span>
                  </div>
                  <div>
                    <span className="block text-[11px] text-slate-400 uppercase font-medium">Sponsor</span>
                    <span className="font-bold text-slate-900 mt-0.5 block">{member.sponsor || 'District 322C4'}</span>
                  </div>
                </div>

                {/* About Me Section matching 3.jpeg */}
                <div className="pt-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    About Me
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed bg-blue-50/40 p-4 rounded-xl border border-blue-100/60">
                    &quot;{member.about}&quot;
                  </p>
                </div>
              </div>
            )}

            {/* TAB 2: SERVICE ACTIVITIES */}
            {activeTab === 'activities' && (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4 animate-in fade-in duration-150">
                <h3 className="text-base font-bold text-slate-900 font-serif mb-4">
                  Service Activities & Project Leadership
                </h3>

                {member.serviceActivities && member.serviceActivities.length > 0 ? (
                  <div className="space-y-3">
                    {member.serviceActivities.map((act, i) => (
                      <div
                        key={i}
                        className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-slate-300 transition-all flex items-start gap-4"
                      >
                        <div className="p-2.5 rounded-lg bg-blue-50 text-[#0b1e3b] shrink-0">
                          <HeartHandshake className="w-5 h-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="text-sm font-bold text-slate-900 truncate">
                              {act.title}
                            </h4>
                            {act.role && (
                              <span className="text-[11px] font-semibold text-[#f59e0b] bg-amber-50 px-2 py-0.5 rounded-md shrink-0">
                                {act.role}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-500 mt-1">
                            {act.date} • {act.location}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 italic">No specific service activities logged yet.</p>
                )}
              </div>
            )}

            {/* TAB 3: GALLERY */}
            {activeTab === 'gallery' && (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4 animate-in fade-in duration-150">
                <h3 className="text-base font-bold text-slate-900 font-serif mb-4">
                  Service Photographs
                </h3>

                {member.gallery && member.gallery.filter(img => typeof img === 'string' && img.trim().length > 0).length > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {member.gallery.filter(img => typeof img === 'string' && img.trim().length > 0).map((img, idx) => (
                      <div
                        key={idx}
                        onClick={() => handleOpenLightbox(idx)}
                        className="relative h-36 rounded-xl overflow-hidden border border-slate-200 group cursor-pointer shadow-xs"
                      >
                        <img
                          src={img}
                          alt={`${member.name} service activity ${idx + 1}`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                          <ImageIcon className="w-5 h-5" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 italic">No gallery photos currently attached for this member.</p>
                )}
              </div>
            )}

            {/* TAB 4: AWARDS & RECOGNITION */}
            {activeTab === 'awards' && (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4 animate-in fade-in duration-150">
                <h3 className="text-base font-bold text-slate-900 font-serif mb-4">
                  Honors & Humanitarian Awards
                </h3>

                {member.awards && member.awards.length > 0 ? (
                  <div className="space-y-3">
                    {member.awards.map((award, i) => (
                      <div
                        key={i}
                        className="p-4 rounded-xl border border-slate-200 bg-amber-50/30 flex items-center gap-4"
                      >
                        <div className="w-10 h-10 rounded-full bg-[#f59e0b] text-white flex items-center justify-center shrink-0 shadow-xs">
                          <Award className="w-5 h-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-bold text-slate-900">
                            {award.title}
                          </h4>
                          <p className="text-xs text-slate-500 mt-0.5">
                            Conferred in {award.year} by <strong>{award.awardedBy}</strong>
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 italic">No formal awards recorded.</p>
                )}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Lightbox Modal */}
      <ImageLightboxModal
        images={member.gallery || []}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onPrev={() => setLightboxIndex((prev) => (prev > 0 ? prev - 1 : (member.gallery?.length || 1) - 1))}
        onNext={() => setLightboxIndex((prev) => (prev < (member.gallery?.length || 1) - 1 ? prev + 1 : 0))}
      />
    </div>
  );
};
