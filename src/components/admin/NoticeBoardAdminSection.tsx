import React, { useState, useMemo } from 'react';
import {
  Megaphone,
  Trash2,
  Pencil,
  Check,
  X,
  Search,
  Loader2,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { DistrictNotice, NoticeTagTone } from '../../types';

const NOTICE_TAGS = [
  'Announcement',
  'Cabinet Meeting',
  'Eye Care Mission',
  'Health Camp',
  'Club Awards',
  'Disaster Relief',
  'Urgent',
];

const TONE_OPTIONS: { value: NoticeTagTone; label: string; swatchClass: string }[] = [
  { value: 'amber', label: 'Gold / Amber', swatchClass: 'bg-amber-400' },
  { value: 'blue', label: 'Royal Blue', swatchClass: 'bg-blue-400' },
  { value: 'emerald', label: 'Emerald', swatchClass: 'bg-emerald-400' },
  { value: 'rose', label: 'Urgent Rose', swatchClass: 'bg-rose-400' },
  { value: 'purple', label: 'Purple', swatchClass: 'bg-purple-400' },
  { value: 'slate', label: 'Neutral Slate', swatchClass: 'bg-slate-400' },
];

function formatEventDateTimeDisplay(val: string): string {
  const trimmed = val.trim();
  if (!trimmed) return '';
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(trimmed);
  if (!match) return trimmed;
  const [, y, m, d, hh, mm] = match;
  const dt = new Date(Number(y), Number(m) - 1, Number(d), Number(hh), Number(mm));
  if (Number.isNaN(dt.getTime())) return trimmed;
  const datePart = dt.toLocaleDateString('en-GB', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  const timePart = dt.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
  return `${datePart} · ${timePart}`;
}

function toDateTimeLocalValue(displayOrIso: string): string {
  const trimmed = displayOrIso.trim();
  if (!trimmed) return '';
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(trimmed)) {
    return trimmed.slice(0, 16);
  }
  const normalized = trimmed.replace(' · ', ' ').replace(' • ', ' ');
  const parsed = new Date(normalized);
  if (Number.isNaN(parsed.getTime())) return '';
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${parsed.getFullYear()}-${pad(parsed.getMonth() + 1)}-${pad(parsed.getDate())}T${pad(parsed.getHours())}:${pad(parsed.getMinutes())}`;
}

export const NoticeBoardAdminSection: React.FC = () => {
  const { firestoreData, addNotice, updateNotice, deleteNotice } = useData();
  const notices = firestoreData.notices;

  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [tag, setTag] = useState('Announcement');
  const [tagTone, setTagTone] = useState<NoticeTagTone>('amber');
  const [date, setDate] = useState(() =>
    new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    })
  );
  const [eventDate, setEventDate] = useState('');
  const [location, setLocation] = useState('');
  const [content, setContent] = useState('');
  const [message, setMessage] = useState('');
  const [importantNote, setImportantNote] = useState('');
  const [issuedBy, setIssuedBy] = useState('Lion Er. Aswini Kumar Dash');

  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredNotices = useMemo(() => {
    if (!searchQuery.trim()) return notices;
    const q = searchQuery.toLowerCase();
    return notices.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.tag.toLowerCase().includes(q) ||
        n.content.toLowerCase().includes(q)
    );
  }, [notices, searchQuery]);

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setTag('Announcement');
    setTagTone('amber');
    setDate(
      new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: '2-digit',
        year: 'numeric',
      })
    );
    setEventDate('');
    setLocation('');
    setContent('');
    setMessage('');
    setImportantNote('');
    setIssuedBy('Lion Er. Aswini Kumar Dash');
  };

  const handleLoadForEdit = (notice: DistrictNotice) => {
    setEditingId(notice.id);
    setTitle(notice.title);
    setTag(notice.tag || 'Announcement');
    setTagTone(notice.tagTone || 'amber');
    setDate(notice.date || '');
    setEventDate(toDateTimeLocalValue(notice.eventDate || ''));
    setLocation(notice.location || '');
    setContent(notice.content || '');
    setMessage(notice.message || '');
    setImportantNote(notice.importantNote || '');
    setIssuedBy(notice.issuedBy || 'Lion Er. Aswini Kumar Dash');
    setFeedback(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (!title.trim()) {
      setFeedback({ type: 'error', text: 'Notice heading is required.' });
      return;
    }
    if (!content.trim()) {
      setFeedback({ type: 'error', text: 'Short notice bar summary is required.' });
      return;
    }
    if (!message.trim()) {
      setFeedback({ type: 'error', text: 'Full notice message is required.' });
      return;
    }

    const payload: Omit<DistrictNotice, 'id'> = {
      title: title.trim(),
      tag: tag.trim() || 'Announcement',
      tagTone,
      date:
        date.trim() ||
        new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: '2-digit',
          year: 'numeric',
        }),
      eventDate: formatEventDateTimeDisplay(eventDate),
      location: location.trim(),
      content: content.trim(),
      message: message.trim(),
      importantNote: importantNote.trim(),
      attachmentUrl: '',
      issuedBy: issuedBy.trim() || 'Lion Er. Aswini Kumar Dash',
      isPinned: false,
      isPublished: true,
    };

    setSaving(true);
    try {
      if (editingId) {
        await updateNotice(editingId, payload);
        setFeedback({
          type: 'success',
          text: `Notice "${payload.title}" updated in Firestore.`,
        });
      } else {
        await addNotice(payload);
        setFeedback({
          type: 'success',
          text: `Notice "${payload.title}" published to Firestore and live on the Notice Board.`,
        });
      }
      resetForm();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to save notice to Firestore.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteNotice(id);
      if (editingId === id) resetForm();
      setConfirmDeleteId(null);
      setFeedback({ type: 'success', text: 'Notice deleted from Firestore.' });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to delete notice.',
      });
    }
  };

  return (
    <div className="space-y-8">
      {/* Notice Creation Form */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-slate-50/70">
          <div>
            <h2 className="text-lg font-serif font-bold text-[#0b1e3b]">
              {editingId ? 'Edit Official Notice' : 'Create Notice Board Announcement'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Published notices appear immediately in the scrolling Notice Board bar and full Notice Board reader.
            </p>
          </div>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Cancel Editing</span>
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {feedback && (
            <div
              className={`p-3.5 rounded-xl border text-xs sm:text-sm flex items-start gap-2.5 ${
                feedback.type === 'success'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-rose-50 border-rose-200 text-rose-700'
              }`}
            >
              {feedback.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
              )}
              <span>{feedback.text}</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="md:col-span-2 space-y-1.5">
              <label htmlFor="notice-title" className="block text-xs font-semibold text-slate-700">
                Notice Headline / Title <span className="text-rose-600">*</span>
              </label>
              <input
                id="notice-title"
                type="text"
                required
                maxLength={200}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. 3rd District Cabinet Meeting & Service Conclave"
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#0b1e3b]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="notice-tag" className="block text-xs font-semibold text-slate-700">
                Category / Tag <span className="text-rose-600">*</span>
              </label>
              <input
                id="notice-tag"
                type="text"
                required
                list="notice-tag-presets"
                maxLength={60}
                value={tag}
                onChange={(e) => setTag(e.target.value)}
                placeholder="e.g. Cabinet Meeting"
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#0b1e3b]"
              />
              <datalist id="notice-tag-presets">
                {NOTICE_TAGS.map((t) => (
                  <option key={t} value={t} />
                ))}
              </datalist>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                Tag Color Accent
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {TONE_OPTIONS.map((tone) => (
                  <button
                    key={tone.value}
                    type="button"
                    onClick={() => setTagTone(tone.value)}
                    title={tone.label}
                    className={`py-2 px-2 rounded-xl border text-[11px] font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                      tagTone === tone.value
                        ? 'border-[#0b1e3b] bg-slate-100 text-[#0b1e3b] font-semibold'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <span className={`w-2.5 h-2.5 rounded-full ${tone.swatchClass}`} />
                    <span className="capitalize">{tone.value}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="notice-date" className="block text-xs font-semibold text-slate-700">
                Notice Issue Date <span className="text-rose-600">*</span>
              </label>
              <input
                id="notice-date"
                type="text"
                required
                maxLength={60}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder="e.g. Nov 14, 2026"
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#0b1e3b]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="notice-issued-by" className="block text-xs font-semibold text-slate-700">
                Issued By
              </label>
              <input
                id="notice-issued-by"
                type="text"
                maxLength={150}
                value={issuedBy}
                onChange={(e) => setIssuedBy(e.target.value)}
                placeholder="Lion Er. Aswini Kumar Dash"
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#0b1e3b]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="notice-event-date" className="block text-xs font-semibold text-slate-700">
                Event Date / Deadline (Optional)
              </label>
              <input
                id="notice-event-date"
                type="datetime-local"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#0b1e3b]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="notice-location" className="block text-xs font-semibold text-slate-700">
                Location / Venue (Optional)
              </label>
              <input
                id="notice-location"
                type="text"
                maxLength={200}
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Lions Auditorium, Bhubaneswar"
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#0b1e3b]"
              />
            </div>

            <div className="md:col-span-2 space-y-1.5">
              <label htmlFor="notice-content" className="block text-xs font-semibold text-slate-700">
                Marquee Summary Line <span className="text-rose-600">*</span>
              </label>
              <input
                id="notice-content"
                type="text"
                required
                maxLength={400}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="One-sentence summary shown in the scrolling top notice bar..."
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#0b1e3b]"
              />
            </div>

            <div className="md:col-span-2 space-y-1.5">
              <label htmlFor="notice-message" className="block text-xs font-semibold text-slate-700">
                Full Official Notice Details <span className="text-rose-600">*</span>
              </label>
              <textarea
                id="notice-message"
                rows={5}
                required
                maxLength={5000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write the complete official notice message (separate paragraphs with blank lines)..."
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#0b1e3b]"
              />
            </div>

            <div className="md:col-span-2 space-y-1.5">
              <label htmlFor="notice-important-note" className="block text-xs font-semibold text-slate-700">
                Important Note Highlight (Optional)
              </label>
              <input
                id="notice-important-note"
                type="text"
                maxLength={500}
                value={importantNote}
                onChange={(e) => setImportantNote(e.target.value)}
                placeholder="e.g. Please confirm club attendance before 10th December 2026."
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#0b1e3b]"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={resetForm}
              className="px-4 py-2.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl cursor-pointer transition-colors"
            >
              Reset
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#0b1e3b] hover:bg-[#07152b] rounded-xl inline-flex items-center gap-2 cursor-pointer disabled:opacity-60 transition-colors"
            >
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Check className="w-4 h-4 text-[#fbbf24]" />
              )}
              <span>
                {saving
                  ? 'Saving to Firestore...'
                  : editingId
                  ? 'Update Notice'
                  : 'Publish Notice'}
              </span>
            </button>
          </div>
        </form>
      </div>

      {/* Existing Firestore Notices List */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-serif font-bold text-[#0b1e3b]">
              Notice Board Registry ({notices.length})
            </h3>
            <p className="text-xs text-slate-500">
              {notices.length === 0
                ? 'Publish your first official notice above to display announcements on the live Notice Board.'
                : 'Live Firestore notices currently powering the District Notice Board.'}
            </p>
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search notices..."
              className="pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-[#0b1e3b]"
            />
          </div>
        </div>

        {filteredNotices.length === 0 ? (
          <div className="p-12 text-center">
            <Megaphone className="w-9 h-9 text-slate-300 mx-auto mb-2.5" />
            <h4 className="text-sm font-bold text-slate-800">No Custom Notices in Firestore Yet</h4>
            <p className="text-xs text-slate-500 mt-1">
              Publish your first official notice using the form above to replace the default marquee entries.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-200">
            {filteredNotices.map((notice) => {
              return (
                <div
                  key={notice.id}
                  className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
                >
                  <div className="min-w-0 space-y-1">
                    <h4 className="text-sm font-bold text-[#0b1e3b] truncate">
                      {notice.title}
                    </h4>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                      <span className="font-medium text-slate-700">{notice.tag}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{notice.date}</span>
                      {notice.location && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{notice.location}</span>
                        </>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 line-clamp-1">{notice.content}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleLoadForEdit(notice)}
                      className="px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    {confirmDeleteId === notice.id ? (
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => void handleDelete(notice.id)}
                          className="px-2.5 py-1.5 text-xs font-semibold text-white bg-rose-600 hover:bg-rose-700 rounded-lg cursor-pointer"
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2 py-1.5 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(notice.id)}
                        className="px-2.5 py-1.5 text-xs font-medium text-rose-600 bg-white border border-rose-200 rounded-lg hover:bg-rose-50 inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
