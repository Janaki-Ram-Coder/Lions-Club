import React, { useState } from 'react';
import { 
  Calendar, Clock, MapPin, Search, Newspaper, 
  ArrowRight, X, UserCheck, CheckCircle2, Download, 
  Share2, Tag 
} from 'lucide-react';
import { Breadcrumbs } from '../common/Breadcrumbs';
import { LionsEmblem } from '../common/LionsEmblem';
import { useData } from '../../context/DataContext';
import { NewsArticle, DistrictEvent } from '../../types';

interface NewsAndEventsPageProps {
  onNavigate: (path: string) => void;
}

export const NewsAndEventsPage: React.FC<NewsAndEventsPageProps> = ({ onNavigate }) => {
  const { news, events } = useData();
  const [activeTab, setActiveTab] = useState<'news' | 'events'>('news');
  const [newsSearch, setNewsSearch] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [expandedEvents, setExpandedEvents] = useState<Record<string, boolean>>({});

  const toggleEventExpand = (eventId: string) => {
    setExpandedEvents(prev => ({
      ...prev,
      [eventId]: !prev[eventId]
    }));
  };
  
  // RSVP Modal
  const [rsvpEvent, setRsvpEvent] = useState<DistrictEvent | null>(null);
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpEmail, setRsvpEmail] = useState('');

  const filteredNews = news.filter(item => 
    item.title.toLowerCase().includes(newsSearch.toLowerCase()) ||
    item.summary.toLowerCase().includes(newsSearch.toLowerCase()) ||
    item.category.toLowerCase().includes(newsSearch.toLowerCase())
  );

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRsvpSubmitted(true);
    setTimeout(() => {
      setRsvpSubmitted(false);
      setRsvpEvent(null);
      setRsvpName('');
      setRsvpEmail('');
    }, 3000);
  };

  const handleDownloadCalendar = (event: DistrictEvent) => {
    const icsData = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Lions Clubs District 322C4//EN',
      'BEGIN:VEVENT',
      `SUMMARY:${event.title}`,
      `DESCRIPTION:${event.description}`,
      `LOCATION:${event.venue}`,
      `DTSTART:20260915T090000Z`,
      `DTEND:20260915T170000Z`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${event.slug}-event.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f8fafc]">
      {/* 1. NAVY BANNER */}
      <section className="relative bg-[#0b1e3b] text-white py-14 border-b border-slate-800 overflow-hidden">
        {/* Background Logo Watermark with low opacity centered */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10 select-none overflow-hidden">
          <img
            src="/images/Logo-LCI-Transparant.png"
            alt=""
            aria-hidden="true"
            className="w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 object-contain"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <Breadcrumbs
            items={[
              { label: 'Home', onClick: () => onNavigate('/') },
              { label: 'News & Events', active: true },
            ]}
          />
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold font-serif tracking-tight">
                News, Bulletins & Upcoming Events
              </h1>
              <p className="text-slate-300 text-sm max-w-2xl mt-1">
                Stay informed with official press releases, district newsletters, cabinet meetings, and community service calendars.
              </p>
            </div>
            <div className="hidden md:flex items-center p-3 bg-white/10 rounded-xl border border-white/10 backdrop-blur-xs">
              <LionsEmblem size="lg" showText={true} textColor="light" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. TAB SELECTOR */}
      <section className="bg-white border-b border-slate-200 sticky top-20 z-20 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between py-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('news')}
              className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                activeTab === 'news'
                  ? 'bg-[#0b1e3b] text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              Latest News & Bulletins ({news.length})
            </button>
            <button
              onClick={() => setActiveTab('events')}
              className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                activeTab === 'events'
                  ? 'bg-[#0b1e3b] text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              District Calendar & Events ({events.length})
            </button>
          </div>

          {activeTab === 'news' && (
            <div className="hidden sm:block relative w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search articles..."
                value={newsSearch}
                onChange={(e) => setNewsSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-md text-xs outline-hidden focus:border-[#0b1e3b]"
              />
            </div>
          )}
        </div>
      </section>

      {/* 3. TAB CONTENT */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full flex-1">
        {/* ================= NEWS ARTICLES ================= */}
        {activeTab === 'news' && (
          <div className="space-y-8 animate-in fade-in duration-150">
            {filteredNews.length === 0 ? (
              <div className="p-16 text-center bg-white rounded-2xl border border-slate-200 text-slate-500 text-sm">
                No news articles matching your search query.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredNews.map((article) => (
                  <article
                    key={article.id}
                    className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col group"
                  >
                    <div className="relative h-48 overflow-hidden bg-slate-100">
                      <img
                        src={article.imageUrl || 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80'}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-3 right-3 px-2.5 py-1 bg-[#0b1e3b]/90 text-white text-[11px] font-bold rounded-md uppercase tracking-wider backdrop-blur-xs">
                        {article.category}
                      </div>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4 text-center items-center">
                      <div className="space-y-2 flex flex-col items-center">
                        <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{article.date}</span>
                          <span>•</span>
                          <span>{article.readTime}</span>
                        </div>

                        <h3 className="text-base font-bold text-slate-900 group-hover:text-[#0b1e3b] transition-colors leading-snug text-center">
                          {article.title}
                        </h3>

                        <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed text-center">
                          {article.summary}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between w-full">
                        <span className="text-[11px] text-slate-400">
                          By {article.author}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedArticle(article)}
                          className="text-xs font-bold text-[#0b1e3b] hover:text-[#f59e0b] transition-colors cursor-pointer inline-flex items-center gap-1"
                        >
                          <span>Read Bulletin</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ================= EVENTS CALENDAR ================= */}
        {activeTab === 'events' && (
          <div className="space-y-6 animate-in fade-in duration-150 max-w-4xl mx-auto">
            {events.map((event) => (
              <div
                key={event.id}
                className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs hover:border-slate-300 transition-all flex flex-col sm:flex-row gap-6 items-start justify-between"
              >
                <div className="flex gap-4 items-start flex-1">
                  {/* Date Badge */}
                  <div className="p-3 bg-blue-50 text-[#0b1e3b] rounded-xl text-center shrink-0 min-w-[70px] border border-blue-100">
                    <span className="block text-xs font-bold uppercase text-[#f59e0b]">
                      {event.date.split(' ')[1] || 'SEP'}
                    </span>
                    <span className="block text-2xl font-black text-slate-900 leading-none my-0.5">
                      {event.date.split(' ')[0] || '15'}
                    </span>
                    <span className="block text-[10px] text-slate-400">
                      {event.date.split(' ')[2] || '2026'}
                    </span>
                  </div>

                  {/* Details */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md">
                        {event.category}
                      </span>
                      {event.status === 'upcoming' && (
                        <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                          Upcoming
                        </span>
                      )}
                    </div>

                    <h3 className="text-base font-bold text-slate-900 font-serif">
                      {event.title}
                    </h3>

                    {/* Description with 1-line truncation and See more toggle */}
                    <div className="text-xs text-slate-600 leading-relaxed">
                      {expandedEvents[event.id] ? (
                        <div>
                          <p>{event.description}</p>
                          <button
                            type="button"
                            onClick={() => toggleEventExpand(event.id)}
                            className="text-[#0b1e3b] hover:text-[#f59e0b] font-bold mt-1 inline-flex items-center gap-1 cursor-pointer text-xs"
                          >
                            <span>See less</span>
                          </button>
                        </div>
                      ) : (
                        <div className="flex flex-wrap items-baseline gap-1.5">
                          <span className="line-clamp-1">
                            {event.description}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleEventExpand(event.id)}
                            className="text-[#0b1e3b] hover:text-[#f59e0b] font-bold text-xs shrink-0 cursor-pointer hover:underline"
                          >
                            See more
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-slate-500 pt-1">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        <span>{event.venue}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex sm:flex-col gap-2 w-full sm:w-auto shrink-0 pt-2 sm:pt-0">
                  <button
                    type="button"
                    onClick={() => setRsvpEvent(event)}
                    className="flex-1 sm:flex-initial px-4 py-2 text-xs font-bold text-white bg-[#0b1e3b] hover:bg-[#07152b] rounded-md transition-colors text-center cursor-pointer"
                  >
                    RSVP / Register
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadCalendar(event)}
                    className="px-3 py-2 text-xs font-medium text-slate-600 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-md transition-colors inline-flex items-center justify-center gap-1 cursor-pointer"
                    title="Add to Calendar (.ics)"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Add to Calendar</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* ARTICLE FULL MODAL */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-slate-200 relative">
            <div className="relative h-64 bg-slate-900">
              <img
                src={selectedArticle.imageUrl || 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80'}
                alt={selectedArticle.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 p-2 bg-black/60 hover:bg-black/90 text-white rounded-full transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[11px] font-bold uppercase tracking-wider bg-[#0b1e3b] px-2 py-0.5 rounded-md text-[#fbbf24]">
                  {selectedArticle.category}
                </span>
                <h2 className="text-xl sm:text-2xl font-bold font-serif mt-1 drop-shadow-md">
                  {selectedArticle.title}
                </h2>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-100 pb-3">
                <span>Published on {selectedArticle.date} by {selectedArticle.author}</span>
                <span>{selectedArticle.readTime}</span>
              </div>

              <div className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line space-y-3">
                <p className="font-semibold text-slate-900">
                  {selectedArticle.summary}
                </p>
                <p>
                  {selectedArticle.content || `Lions Clubs International District 322C4 continues to demonstrate the transformative power of volunteerism across communities in Odisha. By aligning district resources, medical grants, and volunteer passion, our clubs touch thousands of lives every month.`}
                </p>
                <p>
                  District Governor and the Cabinet Council extend sincere gratitude to all club presidents, secretaries, and volunteer members for their tireless dedication to our core motto &quot;WE SERVE&quot;.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  className="px-5 py-2 text-xs font-semibold text-white bg-[#0b1e3b] hover:bg-[#07152b] rounded-md"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* EVENT RSVP MODAL */}
      {rsvpEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 relative">
            <button
              type="button"
              onClick={() => setRsvpEvent(null)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-600 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2 mb-4">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#f59e0b]">
                Event Registration
              </span>
              <h3 className="text-lg font-bold text-slate-900 font-serif">
                {rsvpEvent.title}
              </h3>
              <p className="text-xs text-slate-500">
                {rsvpEvent.date} • {rsvpEvent.venue}
              </p>
            </div>

            {rsvpSubmitted ? (
              <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-xl text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <h4 className="text-sm font-bold text-emerald-900">Registration Confirmed!</h4>
                <p className="text-xs text-emerald-700">
                  You have been registered for this event. Details have been sent to your email.
                </p>
              </div>
            ) : (
              <form onSubmit={handleRsvpSubmit} className="space-y-3.5 text-xs">
                <div>
                  <label className="block text-slate-700 font-medium mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={rsvpName}
                    onChange={e => setRsvpName(e.target.value)}
                    placeholder="Lion / Guest Name"
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-hidden focus:border-[#0b1e3b]"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-medium mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={rsvpEmail}
                    onChange={e => setRsvpEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-hidden focus:border-[#0b1e3b]"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setRsvpEvent(null)}
                    className="px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-md"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-bold text-white bg-[#0b1e3b] hover:bg-[#07152b] rounded-md shadow-xs"
                  >
                    Confirm RSVP
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
