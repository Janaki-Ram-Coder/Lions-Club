import React, { useState, useEffect, useMemo } from 'react';
import { 
  X, Megaphone, Calendar, Clock, MapPin, 
  ChevronLeft, ChevronRight, CheckCircle2, ShieldCheck
} from 'lucide-react';
import { LionsEmblem } from './LionsEmblem';
import { useData } from '../../context/DataContext';
import { DistrictNotice, NoticeTagTone } from '../../types';
import { useHistoryBackClose } from '../../hooks/useHistoryBackClose';

export interface NoticeDetail {
  id: string;
  tag: string;
  tagColor: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  content: string;
  date: string;
  eventDate?: string;
  location?: string;
  message: string;
  importantNote?: string;
  attachmentUrl?: string;
  issuedBy?: string;
}

export function getNoticeTagColor(tone: NoticeTagTone | string | undefined): string {
  switch (tone) {
    case 'blue':
      return 'bg-blue-400 text-slate-950 border-blue-500/40';
    case 'emerald':
      return 'bg-emerald-400 text-slate-950 border-emerald-500/40';
    case 'rose':
      return 'bg-rose-400 text-slate-950 border-rose-500/40';
    case 'purple':
      return 'bg-purple-400 text-slate-950 border-purple-500/40';
    case 'slate':
      return 'bg-slate-200 text-slate-900 border-slate-300';
    case 'amber':
    default:
      return 'bg-amber-400 text-slate-950 border-amber-500/40';
  }
}

export function toNoticeDetail(notice: DistrictNotice): NoticeDetail {
  return {
    id: notice.id,
    tag: notice.tag || 'Announcement',
    tagColor: getNoticeTagColor(notice.tagTone),
    icon: Calendar,
    title: notice.title,
    content: notice.content,
    date: notice.date,
    eventDate: notice.eventDate,
    location: notice.location,
    message: notice.message,
    importantNote: notice.importantNote,
    attachmentUrl: notice.attachmentUrl,
    issuedBy: notice.issuedBy,
  };
}

interface NoticeBoardModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialNoticeId?: string | null;
}

export const NoticeBoardModal: React.FC<NoticeBoardModalProps> = ({
  isOpen,
  onClose,
  initialNoticeId,
}) => {
  useHistoryBackClose(isOpen, onClose, 'notice-board-modal');
  const { notices } = useData();

  const resolvedNotices = useMemo<NoticeDetail[]>(() => {
    return notices.map(toNoticeDetail);
  }, [notices]);

  const [selectedId, setSelectedId] = useState<string>(
    initialNoticeId || resolvedNotices[0]?.id || ''
  );
  const [searchQuery, setSearchQuery] = useState('');

  // Update selected notice when initialNoticeId changes or modal opens
  useEffect(() => {
    if (initialNoticeId && resolvedNotices.some((n) => n.id === initialNoticeId)) {
      setSelectedId(initialNoticeId);
    } else if (!resolvedNotices.some((n) => n.id === selectedId)) {
      setSelectedId(resolvedNotices[0]?.id || '');
    }
  }, [initialNoticeId, isOpen, resolvedNotices, selectedId]);

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Simple filter by search
  const filteredNotices = resolvedNotices.filter((n) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      n.title.toLowerCase().includes(q) ||
      n.content.toLowerCase().includes(q) ||
      n.tag.toLowerCase().includes(q)
    );
  });

  const activeNotice =
    resolvedNotices.find((n) => n.id === selectedId) ||
    filteredNotices[0] ||
    resolvedNotices[0];

  const currentIndex = activeNotice
    ? resolvedNotices.findIndex((n) => n.id === activeNotice.id)
    : -1;
  const prevNotice = currentIndex > 0 ? resolvedNotices[currentIndex - 1] : null;
  const nextNotice =
    currentIndex >= 0 && currentIndex < resolvedNotices.length - 1
      ? resolvedNotices[currentIndex + 1]
      : null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-6 bg-slate-950/75 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-5xl max-h-[90vh] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Simple & Professional Header */}
        <div className="bg-[#0b1e3b] text-white px-5 sm:px-6 py-4 flex items-center justify-between border-b border-amber-500/40 shrink-0">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/10 p-1 flex items-center justify-center shrink-0 border border-amber-400/40 shadow-xs">
              <LionsEmblem className="w-full h-full object-contain" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-amber-400 text-slate-950">
                  <Megaphone className="w-3 h-3" />
                  Official Notice Board
                </span>
                <span className="hidden sm:inline-block text-xs text-amber-200 font-medium">
                  • Year 2026–2027
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-bold text-white tracking-tight mt-0.5">
                District Governor's Announcements
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
            aria-label="Close Notice Board"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content: Simple Two-Column Layout */}
        <div className="flex-1 flex flex-col md:flex-row min-h-0 overflow-hidden bg-slate-50">
          
          {/* Left Side: Notices List */}
          <div className="w-full md:w-80 lg:w-88 md:border-r border-slate-200 bg-white flex flex-col shrink-0">
            {/* Search Input */}
            <div className="p-3 border-b border-slate-100 bg-slate-50/70">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search notices..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-3 pr-8 py-2 text-xs sm:text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 placeholder:text-slate-400"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* List of Notices */}
            <div className="flex-1 overflow-y-auto divide-y divide-slate-100 p-2 sm:p-2.5 space-y-1 max-h-48 md:max-h-none">
              {filteredNotices.length === 0 ? (
                <div className="py-8 text-center text-slate-400 text-xs sm:text-sm">
                  No notices found.
                </div>
              ) : (
                filteredNotices.map((notice) => {
                  const isSelected = activeNotice ? notice.id === activeNotice.id : false;
                  return (
                    <button
                      key={notice.id}
                      type="button"
                      onClick={() => setSelectedId(notice.id)}
                      className={`w-full text-left p-3 rounded-xl transition-all cursor-pointer flex flex-col gap-1 border ${
                        isSelected
                          ? 'bg-amber-50/80 border-amber-300 ring-1 ring-amber-400/40 shadow-xs'
                          : 'bg-white hover:bg-slate-50 border-transparent hover:border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${notice.tagColor}`}>
                          {notice.tag}
                        </span>
                        <span className="text-[10px] font-medium text-slate-400">
                          {notice.date}
                        </span>
                      </div>

                      <h4 className={`text-xs sm:text-sm font-bold line-clamp-2 leading-snug mt-0.5 ${isSelected ? 'text-[#0b1e3b]' : 'text-slate-800'}`}>
                        {notice.title}
                      </h4>

                      <p className="text-[11px] text-slate-500 line-clamp-2 leading-normal">
                        {notice.content}
                      </p>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Side: Notice Reader (Clean, Simple, Easy to Read) */}
          <div className="flex-1 flex flex-col min-h-0 bg-white overflow-y-auto">
            {activeNotice ? (
              <div className="p-5 sm:p-7 lg:p-8 space-y-5">
                
                {/* Publisher Banner: Uploaded by District Governor */}
                <div className="flex items-center justify-between flex-wrap gap-3 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden border-2 border-amber-400 bg-slate-900 shrink-0 shadow-xs">
                      <img
                        src="/images/leaders/aswini-kumar-dash.jpg"
                        alt="District Governor Lion Aswini Kumar Dash"
                        className="w-full h-full object-cover object-top"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm font-bold text-slate-900">
                          {activeNotice.issuedBy || 'Lion Er. Aswini Kumar Dash'}
                        </span>
                        <span title="Verified District Governor">
                          <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
                        </span>
                      </div>
                      <p className="text-xs text-amber-700 font-semibold">
                        District Governor • District 322C4
                      </p>
                      <p className="text-[11px] text-slate-400">
                        Uploaded on {activeNotice.date}
                      </p>
                    </div>
                  </div>

                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${activeNotice.tagColor}`}>
                    {activeNotice.tag}
                  </span>
                </div>

                {/* Notice Title */}
                <h1 className="text-xl sm:text-2xl font-bold font-serif text-[#0b1e3b] leading-tight">
                  {activeNotice.title}
                </h1>

                {/* Event Details Card (if eventDate or location exists) */}
                {(activeNotice.eventDate || activeNotice.location) && (
                  <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 space-y-2 text-xs sm:text-sm">
                    {activeNotice.eventDate && (
                      <div className="flex items-center gap-2 text-slate-700">
                        <Clock className="w-4 h-4 text-amber-600 shrink-0" />
                        <div>
                          <strong className="text-slate-900 font-semibold mr-1.5">Date &amp; Time:</strong>
                          <span>{activeNotice.eventDate}</span>
                        </div>
                      </div>
                    )}

                    {activeNotice.location && (
                      <div className="flex items-center gap-2 text-slate-700">
                        <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
                        <div>
                          <strong className="text-slate-900 font-semibold mr-1.5">Location:</strong>
                          <span>{activeNotice.location}</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Optional Circular / Image Attachment */}
                {activeNotice.attachmentUrl && (
                  <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                    <img
                      src={activeNotice.attachmentUrl}
                      alt={activeNotice.title}
                      className="w-full max-h-96 object-contain bg-slate-100"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}

                {/* Message from the District Governor */}
                <div className="space-y-3 pt-1 text-slate-700 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                  {activeNotice.message.split('\n\n').map((paragraph, index) => (
                    <p key={index} className="leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Simple Important Note Callout */}
                {activeNotice.importantNote && (
                  <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 text-xs sm:text-sm text-slate-800 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-amber-950 font-bold block mb-0.5">Important Note:</strong>
                      <span>{activeNotice.importantNote}</span>
                    </div>
                  </div>
                )}

                {/* Governor's Signature Sign-off */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <div>
                    <p className="font-semibold text-slate-800">Yours in Lionism &amp; Service,</p>
                    <p className="text-amber-700 font-bold text-sm mt-0.5">
                      {activeNotice.issuedBy || 'Lion Er. Aswini Kumar Dash'}
                    </p>
                    <p className="text-[11px] text-slate-500">District Governor (2026–2027) • "Join Hands, Serve Hearts"</p>
                  </div>
                </div>

              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-10 text-center text-slate-500 space-y-2">
                <Megaphone className="w-8 h-8 text-slate-300" />
                <p className="text-sm font-semibold text-slate-700">No Official Notices Published Yet</p>
                <p className="text-xs text-slate-500 max-w-sm">
                  District notices published in the Admin Panel will appear here immediately.
                </p>
              </div>
            )}

            {/* Bottom Footer: Clean Navigation */}
            <div className="mt-auto p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={!prevNotice}
                  onClick={() => prevNotice && setSelectedId(prevNotice.id)}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                    prevNotice
                      ? 'bg-white hover:bg-slate-100 text-slate-700 border-slate-300 cursor-pointer shadow-xs'
                      : 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed opacity-50'
                  }`}
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Previous</span>
                </button>

                <button
                  type="button"
                  disabled={!nextNotice}
                  onClick={() => nextNotice && setSelectedId(nextNotice.id)}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                    nextNotice
                      ? 'bg-white hover:bg-slate-100 text-slate-700 border-slate-300 cursor-pointer shadow-xs'
                      : 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed opacity-50'
                  }`}
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 rounded-lg text-xs font-bold text-white bg-[#0b1e3b] hover:bg-[#07152b] shadow-xs transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default NoticeBoardModal;
