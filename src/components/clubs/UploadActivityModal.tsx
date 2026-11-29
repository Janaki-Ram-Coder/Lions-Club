import React, { useState } from 'react';
import {
  X,
  Upload,
  Trash2,
  Calendar,
  MapPin,
  Users,
  Check,
  AlertCircle,
  Loader2,
  ArrowUp,
  ArrowDown,
  Lock,
  Mail,
  LogIn,
} from 'lucide-react';
import { uploadImageToImgBB } from '../../utils/imgbb';
import { useFirebase } from '../../context/FirebaseContext';
import { useHistoryBackClose } from '../../hooks/useHistoryBackClose';

export interface PhotoEntry {
  url: string;
  heading: string;
  subheading: string;
}

export interface ActivityFormData {
  title: string;
  category: string;
  date: string;
  location: string;
  beneficiariesCount: string;
  summary: string;
  description: string;
  photos: PhotoEntry[];
}

interface UploadActivityModalProps {
  isOpen: boolean;
  onClose: () => void;
  clubName: string;
  clubId: string;
  onAddActivity: (data: ActivityFormData) => Promise<void>;
}

const MAX_ACTIVITY_PHOTOS = 5;

function formatDateReadable(isoOrText: string): string {
  if (!isoOrText) return '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(isoOrText)) {
    const [y, m, d] = isoOrText.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    if (!Number.isNaN(dt.getTime())) {
      return dt.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });
    }
  }
  return isoOrText;
}

export const UploadActivityModal: React.FC<UploadActivityModalProps> = ({
  isOpen,
  onClose,
  clubName,
  onAddActivity,
}) => {
  useHistoryBackClose(isOpen, onClose, 'upload-activity-modal');
  const { user, isAdmin, signInWithEmail, signOutUser } = useFirebase();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [dateInput, setDateInput] = useState(new Date().toISOString().split('T')[0]);
  const [location, setLocation] = useState('');
  const [beneficiariesCount, setBeneficiariesCount] = useState('');
  const [summary, setSummary] = useState('');
  const [description, setDescription] = useState('');
  const [photos, setPhotos] = useState<PhotoEntry[]>([]);

  const [uploadingCount, setUploadingCount] = useState(0);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Inline Admin sign-in state when not signed in as admin
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  if (!isOpen) return null;

  const resetForm = () => {
    setTitle('');
    setCategory('');
    setDateInput(new Date().toISOString().split('T')[0]);
    setLocation('');
    setBeneficiariesCount('');
    setSummary('');
    setDescription('');
    setPhotos([]);
    setFeedback(null);
  };

  const handleImgBBFilesUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setFeedback(null);

    const remainingSlots = Math.max(0, MAX_ACTIVITY_PHOTOS - photos.length);
    if (remainingSlots === 0) {
      setFeedback({ type: 'error', text: `Maximum ${MAX_ACTIVITY_PHOTOS} images per activity allowed.` });
      return;
    }

    const filesToUpload = Array.from(files).slice(0, remainingSlots);
    setUploadingCount((c) => c + filesToUpload.length);

    const uploadedEntries: PhotoEntry[] = [];
    const errors: string[] = [];

    for (const file of filesToUpload) {
      try {
        const result = await uploadImageToImgBB(file);
        uploadedEntries.push({
          url: result.displayUrl,
          heading: '',
          subheading: '',
        });
      } catch (err) {
        errors.push(`${file.name}: ${err instanceof Error ? err.message : 'Upload failed'}`);
      } finally {
        setUploadingCount((c) => Math.max(0, c - 1));
      }
    }

    if (uploadedEntries.length > 0) {
      setPhotos((prev) => [...prev, ...uploadedEntries].slice(0, MAX_ACTIVITY_PHOTOS));
      setFeedback({
        type: errors.length > 0 ? 'error' : 'success',
        text:
          errors.length > 0
            ? `Uploaded ${uploadedEntries.length} image(s). Failed: ${errors.join('; ')}`
            : `Uploaded ${uploadedEntries.length} image(s) successfully.`,
      });
    } else if (errors.length > 0) {
      setFeedback({ type: 'error', text: errors.join(' | ') });
    }
  };

  const updatePhotoMeta = (index: number, field: 'heading' | 'subheading', value: string) => {
    setPhotos((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, [field]: value } : item))
    );
  };

  const movePhoto = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= photos.length) return;
    setPhotos((prev) => {
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      return next;
    });
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleInlineAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    if (!loginEmail.trim() || !loginPassword) {
      setFeedback({ type: 'error', text: 'Please enter administrator email and password.' });
      return;
    }
    setAuthBusy(true);
    try {
      await signInWithEmail(loginEmail, loginPassword);
      setLoginPassword('');
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Sign-in failed. Please check credentials.',
      });
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (!title.trim()) {
      setFeedback({ type: 'error', text: 'Activity heading is required.' });
      return;
    }
    if (!category.trim()) {
      setFeedback({ type: 'error', text: 'Service Focus Area is required.' });
      return;
    }
    if (!location.trim()) {
      setFeedback({ type: 'error', text: 'Location / venue is required.' });
      return;
    }
    if (!summary.trim()) {
      setFeedback({ type: 'error', text: 'Short summary / subheading is required.' });
      return;
    }
    if (uploadingCount > 0) {
      setFeedback({ type: 'error', text: 'Please wait for image uploads to finish before saving.' });
      return;
    }
    if (photos.length === 0) {
      setFeedback({ type: 'error', text: 'Please upload at least one image.' });
      return;
    }

    const formattedDate = formatDateReadable(dateInput.trim()) || '2026';

    setSaving(true);
    try {
      await onAddActivity({
        title: title.trim(),
        category: category.trim(),
        date: formattedDate,
        location: location.trim(),
        beneficiariesCount: beneficiariesCount.trim() || 'Community Impact',
        summary: summary.trim(),
        description: description.trim() || summary.trim(),
        photos: photos.map((p) => ({
          url: p.url,
          heading: p.heading.trim(),
          subheading: p.subheading.trim(),
        })),
      });
      resetForm();
      onClose();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to save activity to Firestore.',
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white rounded-2xl border border-slate-200 overflow-hidden my-6 flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#0b1e3b] text-white px-6 py-4 border-b border-amber-400/30 flex items-center justify-between shrink-0">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
              {clubName} • District 322C4
            </p>
            <h2 className="text-lg sm:text-xl font-serif font-bold text-white mt-0.5">
              Upload Club Activity
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        {!isAdmin ? (
          <div className="p-6 sm:p-8 overflow-y-auto space-y-5">
            {user && !isAdmin ? (
              <div className="p-5 rounded-2xl bg-rose-50 border border-rose-200 text-center space-y-3">
                <p className="text-sm font-bold text-rose-800">
                  Signed-in account ({user.email}) is not authorized to upload to Firestore.
                </p>
                <button
                  type="button"
                  onClick={() => void signOutUser()}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#0b1e3b] hover:bg-[#07152b] rounded-xl cursor-pointer"
                >
                  Sign Out &amp; Try Admin Account
                </button>
              </div>
            ) : (
              <form onSubmit={handleInlineAdminLogin} className="max-w-md mx-auto space-y-4 py-2">
                <div className="text-center space-y-1">
                  <h3 className="text-base font-serif font-bold text-[#0b1e3b]">
                    Administrator Sign-In Required
                  </h3>
                  <p className="text-xs text-slate-500">
                    Sign in with the authorized administrator account to publish activities for {clubName} directly to Firestore.
                  </p>
                </div>

                {feedback && (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{feedback.text}</span>
                  </div>
                )}

                <div className="space-y-1.5">
                  <label htmlFor="club-upload-email" className="block text-xs font-semibold text-slate-700">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="club-upload-email"
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="admin@lions322c4.org"
                      className="w-full pl-10 pr-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#0b1e3b]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="club-upload-password" className="block text-xs font-semibold text-slate-700">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="club-upload-password"
                      type="password"
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Enter password"
                      className="w-full pl-10 pr-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#0b1e3b]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={authBusy}
                  className="w-full py-2.5 px-4 bg-[#0b1e3b] hover:bg-[#07152b] text-white text-sm font-semibold rounded-xl inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  {authBusy ? <Loader2 className="w-4 h-4 animate-spin" /> : <LogIn className="w-4 h-4 text-[#fbbf24]" />}
                  <span>{authBusy ? 'Signing In...' : 'Sign In to Upload'}</span>
                </button>
              </form>
            )}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
            {feedback && (
              <div
                className={`p-3.5 rounded-xl border text-xs sm:text-sm flex items-start gap-2.5 ${
                  feedback.type === 'success'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-rose-50 border-rose-200 text-rose-700'
                }`}
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{feedback.text}</span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="md:col-span-2 space-y-1.5">
                <label htmlFor="club-activity-title" className="block text-xs font-semibold text-slate-700">
                  Activity Heading / Title <span className="text-rose-600">*</span>
                </label>
                <input
                  id="club-activity-title"
                  type="text"
                  required
                  maxLength={200}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Free Mega Eye Screening & Cataract Surgery Camp"
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#0b1e3b]"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="club-activity-category" className="block text-xs font-semibold text-slate-700">
                  Service Focus Area <span className="text-rose-600">*</span>
                </label>
                <input
                  id="club-activity-category"
                  type="text"
                  required
                  maxLength={60}
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="e.g. Vision Care, Health Camp, Hunger Relief"
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#0b1e3b]"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="club-activity-date" className="block text-xs font-semibold text-slate-700">
                  Activity Date <span className="text-rose-600">*</span>
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="club-activity-date"
                    type="text"
                    required
                    maxLength={60}
                    value={dateInput}
                    onChange={(e) => setDateInput(e.target.value)}
                    placeholder="YYYY-MM-DD or 14 Nov 2026"
                    className="w-full pl-10 pr-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#0b1e3b]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="club-activity-location" className="block text-xs font-semibold text-slate-700">
                  Location / Venue <span className="text-rose-600">*</span>
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="club-activity-location"
                    type="text"
                    required
                    maxLength={200}
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Rayagada, Odisha"
                    className="w-full pl-10 pr-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#0b1e3b]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="club-activity-beneficiaries" className="block text-xs font-semibold text-slate-700">
                  Beneficiaries Impacted
                </label>
                <div className="relative">
                  <Users className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="club-activity-beneficiaries"
                    type="text"
                    maxLength={80}
                    value={beneficiariesCount}
                    onChange={(e) => setBeneficiariesCount(e.target.value)}
                    placeholder="e.g. 350+ Patients"
                    className="w-full pl-10 pr-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#0b1e3b]"
                  />
                </div>
              </div>

              <div className="md:col-span-2 space-y-1.5">
                <label htmlFor="club-activity-summary" className="block text-xs font-semibold text-slate-700">
                  Card Subheading / Summary <span className="text-rose-600">*</span>
                </label>
                <textarea
                  id="club-activity-summary"
                  rows={2}
                  required
                  maxLength={600}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Concise overview shown on the Activities & Impact card and gallery..."
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#0b1e3b]"
                />
              </div>

              <div className="md:col-span-2 space-y-1.5">
                <label htmlFor="club-activity-description" className="block text-xs font-semibold text-slate-700">
                  Full Activity Details (Optional)
                </label>
                <textarea
                  id="club-activity-description"
                  rows={3}
                  maxLength={4000}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Extended details, participating Lions leaders, medical partners, and impact notes..."
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#0b1e3b]"
                />
              </div>
            </div>

            {/* Photo Upload & Per-Image Headings */}
            <div className="pt-4 border-t border-slate-200 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-[#0b1e3b]">
                    Activity Photos
                  </h3>
                  <p className="text-xs text-slate-500">
                    Upload up to {MAX_ACTIVITY_PHOTOS} images. Photo #1 serves as the cover image.
                  </p>
                </div>
                <span className="text-xs font-mono tabular-nums text-slate-500">
                  {photos.length} / {MAX_ACTIVITY_PHOTOS} photos
                </span>
              </div>

              <label className="flex flex-col items-center justify-center gap-2 p-6 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 hover:bg-slate-100/70 transition-colors cursor-pointer text-center">
                {uploadingCount > 0 ? (
                  <>
                    <Loader2 className="w-6 h-6 text-[#0b1e3b] animate-spin" />
                    <span className="text-xs font-semibold text-[#0b1e3b]">
                      Uploading {uploadingCount} image(s)...
                    </span>
                  </>
                ) : (
                  <>
                    <Upload className="w-6 h-6 text-[#0b1e3b]" />
                    <span className="text-sm font-semibold text-slate-800">
                      Click to select images to upload
                    </span>
                    <span className="text-xs text-slate-500">
                      Supports JPG, PNG, WEBP up to 16MB per image (max {MAX_ACTIVITY_PHOTOS} photos)
                    </span>
                  </>
                )}
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  disabled={uploadingCount > 0 || photos.length >= MAX_ACTIVITY_PHOTOS}
                  onChange={(e) => {
                    void handleImgBBFilesUpload(e.target.files);
                    e.target.value = '';
                  }}
                  className="hidden"
                />
              </label>

              {photos.length > 0 && (
                <div className="space-y-3">
                  {photos.map((photo, index) => (
                    <div
                      key={`${photo.url}-${index}`}
                      className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
                    >
                      <div className="md:col-span-3 space-y-2">
                        <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-slate-200 border border-slate-200">
                          <img
                            src={photo.url}
                            alt={`Activity upload ${index + 1}`}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <span className="block text-[11px] font-semibold text-slate-700">
                          {index === 0 ? 'Cover Photo' : `Photo ${index + 1}`}
                        </span>
                      </div>

                      <div className="md:col-span-8 space-y-2.5">
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                            Photo Heading (Optional — overrides main title in photo viewer)
                          </label>
                          <input
                            type="text"
                            maxLength={200}
                            value={photo.heading}
                            onChange={(e) => updatePhotoMeta(index, 'heading', e.target.value)}
                            placeholder={title || 'e.g. Ophthalmologists screening senior citizens'}
                            className="w-full px-3 py-2 text-xs text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#0b1e3b]"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                            Photo Details / Caption (Optional)
                          </label>
                          <textarea
                            rows={2}
                            maxLength={1000}
                            value={photo.subheading}
                            onChange={(e) => updatePhotoMeta(index, 'subheading', e.target.value)}
                            placeholder={summary || 'Additional context for this photograph...'}
                            className="w-full px-3 py-2 text-xs text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#0b1e3b]"
                          />
                        </div>
                      </div>

                      <div className="md:col-span-1 flex md:flex-col items-center justify-end gap-1.5">
                        <button
                          type="button"
                          disabled={index === 0}
                          onClick={() => movePhoto(index, -1)}
                          title="Move up"
                          className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-slate-900 disabled:opacity-40 cursor-pointer"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={index === photos.length - 1}
                          onClick={() => movePhoto(index, 1)}
                          title="Move down"
                          className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-slate-900 disabled:opacity-40 cursor-pointer"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removePhoto(index)}
                          title="Remove photo"
                          className="p-1.5 rounded-lg border border-rose-200 bg-white text-rose-600 hover:bg-rose-50 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3 shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl cursor-pointer transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving || uploadingCount > 0}
                className="px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#0b1e3b] hover:bg-[#07152b] rounded-xl inline-flex items-center gap-2 cursor-pointer disabled:opacity-60 transition-colors"
              >
                {saving ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Check className="w-4 h-4 text-[#fbbf24]" />
                )}
                <span>{saving ? 'Saving to Firestore...' : 'Publish Activity'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default UploadActivityModal;
