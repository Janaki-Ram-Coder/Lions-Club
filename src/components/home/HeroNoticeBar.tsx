import React, { useState, useMemo } from 'react';
import { Megaphone } from 'lucide-react';
import { NoticeBoardModal, toNoticeDetail, NoticeDetail } from '../common/NoticeBoardModal';
import { useData } from '../../context/DataContext';

interface HeroNoticeBarProps {
  onNavigate?: (path: string) => void;
}

export const HeroNoticeBar: React.FC<HeroNoticeBarProps> = () => {
  const { notices, firestoreLoading } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedNoticeId, setSelectedNoticeId] = useState<string | null>(null);

  const activeNotices = useMemo<NoticeDetail[]>(() => {
    return notices.map(toNoticeDetail);
  }, [notices]);

  const marqueeClass =
    activeNotices.length <= 2
      ? 'animate-notice-marquee-fast'
      : activeNotices.length <= 4
      ? 'animate-notice-marquee'
      : 'animate-notice-marquee-slow';

  const handleNoticeClick = (noticeId: string) => {
    setSelectedNoticeId(noticeId);
    setIsModalOpen(true);
  };

  const handleOpenNoticeBoard = () => {
    setSelectedNoticeId(activeNotices[0]?.id || null);
    setIsModalOpen(true);
  };

  const renderNoticeList = () => (
    <div className="flex items-center gap-10 whitespace-nowrap py-2 px-4">
      {activeNotices.map((notice) => {
        const IconComponent = notice.icon;
        return (
          <div
            key={notice.id}
            onClick={() => handleNoticeClick(notice.id)}
            title="Click to read full official notice"
            className="inline-flex items-center gap-2.5 text-xs sm:text-sm text-slate-200 hover:text-white transition-colors cursor-pointer group select-none"
          >
            {/* Tag Badge */}
            <span className={`px-2 py-0.5 rounded text-[10px] sm:text-xs font-black uppercase tracking-wider border ${notice.tagColor}`}>
              {notice.tag}
            </span>

            {/* Icon */}
            <IconComponent className="w-3.5 h-3.5 text-amber-400 shrink-0 group-hover:scale-110 transition-transform" />

            {/* Notice Title */}
            <strong className="font-bold text-amber-300 group-hover:text-amber-200 transition-colors">
              {notice.title}:
            </strong>

            {/* Content Summary */}
            <span className="text-slate-300 group-hover:text-white transition-colors">
              {notice.content}
            </span>

            {/* Separator icon between items */}
            <span className="text-amber-500/60 ml-6 select-none font-black text-sm">
              ★
            </span>
          </div>
        );
      })}
    </div>
  );

  return (
    <>
      <div className="relative z-20 w-full bg-[#030e1f]/95 backdrop-blur-md border-b border-amber-500/25 text-white overflow-hidden shadow-sm">
        <div className="flex items-stretch w-full">
          {/* Left Notice Header Badge - Clicking opens the full notice board popup */}
          <button
            type="button"
            onClick={handleOpenNoticeBoard}
            title="Click to open official District 322C4 Notice Board"
            className="relative z-30 flex items-center gap-2 px-3 sm:px-4 py-2 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-slate-950 font-black text-[11px] sm:text-xs uppercase tracking-wider shrink-0 shadow-md cursor-pointer hover:brightness-110 active:scale-98 transition-all"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-slate-950 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-slate-950" />
            </span>
            <Megaphone className="w-3.5 h-3.5 text-slate-950 shrink-0" />
            <span className="hidden xs:inline sm:inline">Notice Board</span>
            <span className="xs:hidden sm:hidden">Notice</span>
          </button>

          {/* Marquee Container with smooth infinite loop & pause on hover */}
          <div className="relative flex-1 overflow-hidden flex items-center min-w-0 bg-[#041126]/80 group/track">
            {/* Subtle gradient fades on left and right */}
            <div className="absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-[#041126] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-[#041126] to-transparent z-10 pointer-events-none" />

            {activeNotices.length > 0 ? (
              <div className={`${marqueeClass} flex items-center cursor-pointer group-hover/track:[animation-play-state:paused]`}>
                {renderNoticeList()}
                {renderNoticeList()}
              </div>
            ) : (
              <div
                onClick={handleOpenNoticeBoard}
                className="px-6 py-2 text-xs sm:text-sm text-slate-300 cursor-pointer hover:text-white transition-colors truncate"
              >
                {firestoreLoading
                  ? 'Loading latest district notices from Firestore...'
                  : 'No official notices published yet. Check back soon for District 322C4 updates.'}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modern, Professional District Notice Board Popup */}
      <NoticeBoardModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialNoticeId={selectedNoticeId}
      />
    </>
  );
};

export default HeroNoticeBar;
