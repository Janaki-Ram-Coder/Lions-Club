import React, { useState, useMemo } from 'react';
import {
  Upload,
  Trash2,
  Pencil,
  Check,
  X,
  Image as ImageIcon,
  Calendar,
  MapPin,
  Users,
  Loader2,
  ArrowUp,
  ArrowDown,
  Search,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { ActivityPhotoEntry, WelfareProject } from '../../types';
import { uploadImageToImgBB } from '../../utils/imgbb';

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

export const ActivitiesAdminSection: React.FC = () => {
  const {
    firestoreData,
    addWelfareProject,
    updateWelfareProject,
    deleteWelfareProject,
  } = useData();

  const projects = firestoreData.welfareProjects;

  const [editingProject, setEditingProject] = useState<WelfareProject | null>(null);
  const editingId = editingProject?.id || null;
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [dateInput, setDateInput] = useState(new Date().toISOString().split('T')[0]);
  const [location, setLocation] = useState('');
  const [beneficiariesCount, setBeneficiariesCount] = useState('');
  const [summary, setSummary] = useState('');
  const [description, setDescription] = useState('');
  const [photos, setPhotos] = useState<ActivityPhotoEntry[]>([]);

  const [uploadingCount, setUploadingCount] = useState(0);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [listFilter, setListFilter] = useState<'all' | 'club' | 'governor'>('all');

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const pType = p.organizerType === 'governor' ? 'governor' : 'club';
      if (listFilter !== 'all' && pType !== listFilter) return false;
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        p.title.toLowerCase().includes(q) ||
        p.clubName.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    });
  }, [projects, listFilter, searchQuery]);

  const resetForm = () => {
    setEditingProject(null);
    setTitle('');
    setCategory('');
    setDateInput(new Date().toISOString().split('T')[0]);
    setLocation('');
    setBeneficiariesCount('');
    setSummary('');
    setDescription('');
    setPhotos([]);
  };

  const handleLoadForEdit = (project: WelfareProject) => {
    setEditingProject(project);
    setTitle(project.title);
    setCategory(project.category || '');
    setDateInput(project.date || '');
    setLocation(project.location || '');
    setBeneficiariesCount(project.beneficiariesCount || '');
    setSummary(project.summary || '');
    setDescription(project.description || '');

    if (project.photoItems && project.photoItems.length > 0) {
      setPhotos(project.photoItems.map((item) => ({ ...item })).slice(0, MAX_ACTIVITY_PHOTOS));
    } else if (project.galleryImages && project.galleryImages.length > 0) {
      setPhotos(
        project.galleryImages
          .map((url) => ({ url, heading: '', subheading: '' }))
          .slice(0, MAX_ACTIVITY_PHOTOS)
      );
    } else if (project.imageUrl || project.heroImage) {
      setPhotos([{ url: project.imageUrl || project.heroImage || '', heading: '', subheading: '' }]);
    } else {
      setPhotos([]);
    }
    setFeedback(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

    const uploadedEntries: ActivityPhotoEntry[] = [];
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
        errors.push(
          `${file.name}: ${err instanceof Error ? err.message : 'Upload failed'}`
        );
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
    const targetOrganizerType: 'club' | 'governor' =
      editingProject && editingProject.organizerType !== 'governor' ? 'club' : 'governor';

    const payload: Omit<WelfareProject, 'id'> = {
      slug: title.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      title: title.trim(),
      category: category.trim(),
      organizerType: targetOrganizerType,
      clubId:
        targetOrganizerType === 'governor'
          ? 'district-governor'
          : editingProject?.clubId || 'lc-aska',
      clubName:
        targetOrganizerType === 'governor'
          ? 'District Governor'
          : editingProject?.clubName || 'Lions Club',
      date: formattedDate,
      location: location.trim(),
      beneficiariesCount: beneficiariesCount.trim() || 'Community Impact',
      summary: summary.trim(),
      description: description.trim() || summary.trim(),
      imageUrl: photos[0].url,
      heroImage: photos[0].url,
      galleryImages: photos.map((p) => p.url),
      photoItems: photos.map((p) => ({
        url: p.url,
        heading: p.heading?.trim() || '',
        subheading: p.subheading?.trim() || '',
      })),
      isFeatured: true,
      isPublished: true,
    };

    setSaving(true);
    try {
      if (editingId) {
        await updateWelfareProject(editingId, payload);
        setFeedback({
          type: 'success',
          text: `"${payload.title}" updated in Firestore.`,
        });
      } else {
        await addWelfareProject(payload);
        setFeedback({
          type: 'success',
          text: `"${payload.title}" published to Firestore and live on Activities & Impact.`,
        });
      }
      resetForm();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to save activity to Firestore.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteWelfareProject(id);
      if (editingId === id) resetForm();
      setConfirmDeleteId(null);
      setFeedback({ type: 'success', text: 'Activity deleted from Firestore.' });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to delete activity.',
      });
    }
  };

  return (
    <div className="space-y-8">
      {/* Form Panel */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-slate-50/70">
          <div>
            <h2 className="text-lg font-serif font-bold text-[#0b1e3b]">
              {editingId ? 'Edit Activity & Impact Entry' : 'Create Activities & Impact Entry'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Upload headings, activity details, and photos directly to Firestore.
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

          {/* Organizer Banner (District Governor in Admin Panel; Club when editing a club item) */}
          <div className="px-3.5 py-2.5 text-xs sm:text-sm font-medium text-slate-700 bg-amber-50/70 border border-amber-200 rounded-xl flex items-center justify-between gap-2">
            <span>
              Publishing Under:{' '}
              <strong className="text-[#0b1e3b]">
                {editingProject && editingProject.organizerType !== 'governor'
                  ? editingProject.clubName
                  : 'District Governor • District 322C4'}
              </strong>
            </span>
          </div>

          {/* Primary Heading & Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="md:col-span-2 space-y-1.5">
              <label htmlFor="activity-title" className="block text-xs font-semibold text-slate-700">
                Activity Heading / Title <span className="text-rose-600">*</span>
              </label>
              <input
                id="activity-title"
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
              <label htmlFor="activity-category" className="block text-xs font-semibold text-slate-700">
                Service Focus Area <span className="text-rose-600">*</span>
              </label>
              <input
                id="activity-category"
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
              <label htmlFor="activity-date" className="block text-xs font-semibold text-slate-700">
                Activity Date <span className="text-rose-600">*</span>
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="activity-date"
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
              <label htmlFor="activity-location" className="block text-xs font-semibold text-slate-700">
                Location / Venue <span className="text-rose-600">*</span>
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="activity-location"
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
              <label htmlFor="activity-beneficiaries" className="block text-xs font-semibold text-slate-700">
                Beneficiaries Impacted
              </label>
              <div className="relative">
                <Users className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="activity-beneficiaries"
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
              <label htmlFor="activity-summary" className="block text-xs font-semibold text-slate-700">
                Card Subheading / Summary <span className="text-rose-600">*</span>
              </label>
              <textarea
                id="activity-summary"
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
              <label htmlFor="activity-description" className="block text-xs font-semibold text-slate-700">
                Full Activity Details (Optional)
              </label>
              <textarea
                id="activity-description"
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

            {/* Dropzone / Upload Trigger */}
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

            {/* Uploaded Photos List with Per-Photo Heading & Details */}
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
                      <div className="flex items-center justify-between gap-1 text-[11px] text-slate-500">
                        <span className="font-semibold text-slate-700">
                          {index === 0 ? 'Cover Photo' : `Photo ${index + 1}`}
                        </span>
                      </div>
                    </div>

                    <div className="md:col-span-8 space-y-2.5">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Photo Heading (Optional — overrides main title in photo viewer)
                        </label>
                        <input
                          type="text"
                          maxLength={200}
                          value={photo.heading || ''}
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
                          value={photo.subheading || ''}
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

          {/* Submit */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-end">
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
              <span>
                {saving
                  ? 'Saving to Firestore...'
                  : editingId
                  ? 'Update Activity'
                  : 'Publish Activity'}
              </span>
            </button>
          </div>
        </form>
      </div>

      {/* Existing Firestore Activities List */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-serif font-bold text-[#0b1e3b]">
              Published Activities ({projects.length})
            </h3>
            <p className="text-xs text-slate-500">
              Stored in Firestore and synchronized live with the website and club portals.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 text-xs">
              {(['all', 'club', 'governor'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setListFilter(tab)}
                  className={`px-3 py-1 rounded-md font-medium capitalize transition-colors cursor-pointer ${
                    listFilter === tab
                      ? 'bg-white text-slate-900 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab === 'all' ? 'All' : tab === 'club' ? 'Clubs' : 'Governor'}
                </button>
              ))}
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search activities..."
                className="pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-[#0b1e3b]"
              />
            </div>
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="p-12 text-center">
            <ImageIcon className="w-9 h-9 text-slate-300 mx-auto mb-2.5" />
            <h4 className="text-sm font-bold text-slate-800">No Activities in Firestore</h4>
            <p className="text-xs text-slate-500 mt-1">
              Use the form above to upload images and publish your first activity.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-200">
            {filteredProjects.map((project) => {
              const photoCount = project.galleryImages?.length || (project.imageUrl ? 1 : 0);
              return (
                <div
                  key={project.id}
                  className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
                >
                  <div className="flex items-start gap-4 min-w-0">
                    <div className="w-20 h-14 rounded-lg overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                      {project.imageUrl || project.heroImage ? (
                        <img
                          src={project.imageUrl || project.heroImage}
                          alt={project.title}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-400">
                          <ImageIcon className="w-5 h-5" />
                        </div>
                      )}
                    </div>
                    <div className="min-w-0 space-y-1">
                      <h4 className="text-sm font-bold text-[#0b1e3b] truncate">
                        {project.title}
                      </h4>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                        <span className="font-medium text-slate-700">
                          {project.organizerType === 'governor' ? 'District Governor' : project.clubName}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.date}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.location}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{photoCount} photo(s)</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleLoadForEdit(project)}
                      className="px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    {confirmDeleteId === project.id ? (
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => void handleDelete(project.id)}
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
                        onClick={() => setConfirmDeleteId(project.id)}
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
