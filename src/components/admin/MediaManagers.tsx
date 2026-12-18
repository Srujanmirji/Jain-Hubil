'use client';

import { useEffect, useState } from 'react';
import {
  Briefcase,
  Calendar,
  ImagePlus,
  Pin,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  createBrowserSupabaseClient,
  isSupabaseConfigured,
} from '@/lib/supabase/client';
import type {
  GalleryAlbum,
  GalleryPhoto,
  NoticeEvent,
  NoticeEventType,
  PlacementStat,
  Recruiter,
} from '@/types/database';
import {
  slugify,
  triggerRevalidate,
  uploadToStorage,
} from '@/components/admin/admin-utils';

const INPUT_CLASS =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#00559A] focus:outline-none focus:ring-2 focus:ring-[#00559A]/20';
const LABEL_CLASS =
  'mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700';

export function GalleryManager({
  onMessage,
}: {
  onMessage: (msg: { type: 'success' | 'error'; text: string }) => void;
}) {
  const [albums, setAlbums] = useState<GalleryAlbum[]>([]);
  const [selectedAlbumId, setSelectedAlbumId] = useState<string | null>(null);
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Campus Events');
  const [eventDate, setEventDate] = useState('');
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [photoCaption, setPhotoCaption] = useState('');
  const [saving, setSaving] = useState(false);

  async function loadAlbums(selectId?: string) {
    if (!isSupabaseConfigured()) return;
    const supabase = createBrowserSupabaseClient();
    const { data } = await supabase
      .from('gallery_albums')
      .select('*')
      .order('sort_order', { ascending: true });
    const list = (data as GalleryAlbum[]) ?? [];
    setAlbums(list);
    const target = selectId ?? selectedAlbumId ?? list[0]?.id ?? null;
    setSelectedAlbumId(target);
    if (target) await loadPhotos(target);
  }

  async function loadPhotos(albumId: string) {
    if (!isSupabaseConfigured()) return;
    const supabase = createBrowserSupabaseClient();
    const { data } = await supabase
      .from('gallery_photos')
      .select('*')
      .eq('album_id', albumId)
      .order('sort_order', { ascending: true });
    setPhotos((data as GalleryPhoto[]) ?? []);
  }

  useEffect(() => {
    void loadAlbums();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleCreateAlbum(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    try {
      let coverUrl = '/images/facilities/corporate-bba.jpg';
      if (coverFile) {
        const up = await uploadToStorage('media', 'gallery/covers', coverFile);
        coverUrl = up.url;
      }
      const supabase = createBrowserSupabaseClient();
      const { data, error } = await supabase
        .from('gallery_albums')
        .insert({
          title: title.trim(),
          slug: `${slugify(title)}-${Date.now().toString().slice(-4)}`,
          category: category.trim() || 'Campus Events',
          event_date: eventDate.trim() || null,
          cover_image_url: coverUrl,
          sort_order: (albums.length + 1) * 10,
          is_active: true,
        })
        .select('*')
        .single();

      if (error) throw new Error(error.message);
      setTitle('');
      setEventDate('');
      setCoverFile(null);
      await triggerRevalidate(['/campus-life', '/']);
      onMessage({ type: 'success', text: 'Gallery album created.' });
      await loadAlbums((data as GalleryAlbum).id);
    } catch (err) {
      onMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Could not create album.',
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleAddPhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !selectedAlbumId) return;
    try {
      const { url } = await uploadToStorage('media', `gallery/${selectedAlbumId}`, file);
      const supabase = createBrowserSupabaseClient();
      const { error } = await supabase.from('gallery_photos').insert({
        album_id: selectedAlbumId,
        image_url: url,
        caption: photoCaption.trim() || null,
        sort_order: (photos.length + 1) * 10,
      });
      if (error) throw new Error(error.message);
      setPhotoCaption('');
      await triggerRevalidate(['/campus-life', '/']);
      await loadPhotos(selectedAlbumId);
      onMessage({ type: 'success', text: 'Photo uploaded to album.' });
    } catch (err) {
      onMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Photo upload failed.',
      });
    }
  }

  async function handleDeleteAlbum(id: string) {
    if (!window.confirm('Delete this album and all its photos?')) return;
    const supabase = createBrowserSupabaseClient();
    const { error } = await supabase.from('gallery_albums').delete().eq('id', id);
    if (error) {
      onMessage({ type: 'error', text: error.message });
      return;
    }
    await triggerRevalidate(['/campus-life', '/']);
    await loadAlbums();
  }

  async function handleDeletePhoto(id: string) {
    if (!selectedAlbumId) return;
    const supabase = createBrowserSupabaseClient();
    const { error } = await supabase.from('gallery_photos').delete().eq('id', id);
    if (error) {
      onMessage({ type: 'error', text: error.message });
      return;
    }
    await triggerRevalidate(['/campus-life', '/']);
    await loadPhotos(selectedAlbumId);
  }

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleCreateAlbum}
        className="grid gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 md:grid-cols-5"
      >
        <div className="md:col-span-2">
          <label className={LABEL_CLASS}>New Album Title *</label>
          <input
            required
            className={INPUT_CLASS}
            placeholder="e.g., BBA Orientation 2025"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div>
          <label className={LABEL_CLASS}>Category</label>
          <input
            className={INPUT_CLASS}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
        </div>
        <div>
          <label className={LABEL_CLASS}>Cover Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setCoverFile(e.target.files?.[0] ?? null)}
            className="block w-full text-xs text-slate-600"
          />
        </div>
        <div className="flex items-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#001C54] px-3 py-2 text-xs font-semibold text-white hover:bg-[#094183] disabled:opacity-60"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{saving ? 'Creating…' : 'Create Album'}</span>
          </button>
        </div>
      </form>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-2 lg:col-span-4">
          {albums.map((album) => (
            <div
              key={album.id}
              className={`flex items-center justify-between rounded-xl border p-3 transition ${
                album.id === selectedAlbumId
                  ? 'border-[#001C54] bg-[#EEF4FB]'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  setSelectedAlbumId(album.id);
                  void loadPhotos(album.id);
                }}
                className="flex-1 text-left"
              >
                <p className="text-sm font-bold text-[#001C54]">{album.title}</p>
                <p className="text-xs text-slate-500">{album.category}</p>
              </button>
              <button
                type="button"
                onClick={() => void handleDeleteAlbum(album.id)}
                className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                aria-label={`Delete ${album.title}`}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="space-y-4 lg:col-span-8">
          {selectedAlbumId ? (
            <>
              <div className="flex flex-wrap items-end gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex-1">
                  <label className={LABEL_CLASS}>Photo Caption (optional)</label>
                  <input
                    className={INPUT_CLASS}
                    placeholder="Caption for uploaded photo"
                    value={photoCaption}
                    onChange={(e) => setPhotoCaption(e.target.value)}
                  />
                </div>
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#00559A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#094183]">
                  <ImagePlus className="h-4 w-4" />
                  <span>Upload Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleAddPhoto}
                  />
                </label>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                {photos.map((photo) => (
                  <div
                    key={photo.id}
                    className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photo.image_url}
                      alt={photo.caption || 'Campus photo'}
                      className="h-36 w-full object-cover"
                    />
                    <div className="flex items-center justify-between gap-2 p-2.5">
                      <p className="truncate text-xs text-slate-600">
                        {photo.caption || 'No caption'}
                      </p>
                      <button
                        type="button"
                        onClick={() => void handleDeletePhoto(photo.id)}
                        className="text-red-600 hover:text-red-700"
                        aria-label="Delete photo"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p className="text-sm text-slate-500">
              Create or select an album to upload photos.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export function NoticesManager({
  onMessage,
}: {
  onMessage: (msg: { type: 'success' | 'error'; text: string }) => void;
}) {
  const [items, setItems] = useState<NoticeEvent[]>([]);
  const [title, setTitle] = useState('');
  const [type, setType] = useState<NoticeEventType>('notice');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [summary, setSummary] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [isPinned, setIsPinned] = useState(false);

  async function loadNotices() {
    if (!isSupabaseConfigured()) return;
    const supabase = createBrowserSupabaseClient();
    const { data } = await supabase
      .from('notices_events')
      .select('*')
      .order('date', { ascending: false });
    setItems((data as NoticeEvent[]) ?? []);
  }

  useEffect(() => {
    void loadNotices();
  }, []);

  async function handleAdd(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) return;
    const supabase = createBrowserSupabaseClient();
    const { error } = await supabase.from('notices_events').insert({
      title: title.trim(),
      type,
      date: date.trim(),
      summary: summary.trim(),
      link_url: linkUrl.trim() || null,
      is_pinned: isPinned,
      is_active: true,
    });
    if (error) {
      onMessage({ type: 'error', text: error.message });
      return;
    }
    setTitle('');
    setSummary('');
    setLinkUrl('');
    setIsPinned(false);
    await triggerRevalidate(['/', '/campus-life', '/admissions']);
    onMessage({ type: 'success', text: 'Notice/Event published.' });
    await loadNotices();
  }

  async function handleDelete(id: string) {
    const supabase = createBrowserSupabaseClient();
    const { error } = await supabase.from('notices_events').delete().eq('id', id);
    if (error) {
      onMessage({ type: 'error', text: error.message });
      return;
    }
    await triggerRevalidate(['/', '/campus-life', '/admissions']);
    await loadNotices();
  }

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleAdd}
        className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4"
      >
        <div className="grid gap-3 md:grid-cols-4">
          <div className="md:col-span-2">
            <label className={LABEL_CLASS}>Title *</label>
            <input
              required
              className={INPUT_CLASS}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., BBA 2025-26 Admissions Open"
            />
          </div>
          <div>
            <label className={LABEL_CLASS}>Type</label>
            <select
              className={INPUT_CLASS}
              value={type}
              onChange={(e) => setType(e.target.value as NoticeEventType)}
            >
              <option value="notice">Notice</option>
              <option value="event">Event</option>
              <option value="circular">Circular</option>
              <option value="achievement">Achievement</option>
            </select>
          </div>
          <div>
            <label className={LABEL_CLASS}>Date</label>
            <input
              type="date"
              className={INPUT_CLASS}
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          <div className="md:col-span-2">
            <label className={LABEL_CLASS}>Summary *</label>
            <input
              required
              className={INPUT_CLASS}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Short announcement text"
            />
          </div>
          <div>
            <label className={LABEL_CLASS}>Optional Link URL</label>
            <input
              className={INPUT_CLASS}
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
              placeholder="/admissions or https://…"
            />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700">
            <input
              type="checkbox"
              checked={isPinned}
              onChange={(e) => setIsPinned(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300"
            />
            <span>Pin to top of Notices</span>
          </label>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#001C54] px-4 py-2 text-xs font-semibold text-white hover:bg-[#094183]"
          >
            <Calendar className="h-3.5 w-3.5" />
            <span>Publish Notice / Event</span>
          </button>
        </div>
      </form>

      <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-start justify-between gap-3 px-4 py-3 text-sm"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-[#EEF4FB] px-2 py-0.5 text-[10px] font-bold uppercase text-[#00559A]">
                  {item.type}
                </span>
                {item.is_pinned && (
                  <span className="inline-flex items-center gap-1 rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-900">
                    <Pin className="h-2.5 w-2.5" />
                    Pinned
                  </span>
                )}
                <span className="text-xs text-slate-500">{item.date}</span>
              </div>
              <p className="mt-1 font-semibold text-[#001C54]">{item.title}</p>
              <p className="text-xs text-slate-600">{item.summary}</p>
            </div>
            <button
              type="button"
              onClick={() => void handleDelete(item.id)}
              className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
              aria-label={`Delete ${item.title}`}
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PlacementsManager({
  onMessage,
}: {
  onMessage: (msg: { type: 'success' | 'error'; text: string }) => void;
}) {
  const [recruiters, setRecruiters] = useState<Recruiter[]>([]);
  const [stats, setStats] = useState<PlacementStat[]>([]);

  const [recName, setRecName] = useState('');
  const [recSector, setRecSector] = useState('');
  const [recLogoFile, setRecLogoFile] = useState<File | null>(null);

  const [statYear, setStatYear] = useState('2024-25');
  const [statLabel, setStatLabel] = useState('');
  const [statValue, setStatValue] = useState('');
  const [statNote, setStatNote] = useState('');

  async function loadAll() {
    if (!isSupabaseConfigured()) return;
    const supabase = createBrowserSupabaseClient();
    const [recRes, statRes] = await Promise.all([
      supabase.from('recruiters').select('*').order('sort_order', { ascending: true }),
      supabase
        .from('placement_stats')
        .select('*')
        .order('sort_order', { ascending: true }),
    ]);
    setRecruiters((recRes.data as Recruiter[]) ?? []);
    setStats((statRes.data as PlacementStat[]) ?? []);
  }

  useEffect(() => {
    void loadAll();
  }, []);

  async function handleAddRecruiter(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!recName.trim()) return;
    try {
      let logoUrl: string | null = null;
      if (recLogoFile) {
        const up = await uploadToStorage('media', 'recruiters', recLogoFile);
        logoUrl = up.url;
      }
      const supabase = createBrowserSupabaseClient();
      const { error } = await supabase.from('recruiters').insert({
        name: recName.trim(),
        sector: recSector.trim() || null,
        logo_url: logoUrl,
        sort_order: (recruiters.length + 1) * 10,
        is_active: true,
      });
      if (error) throw new Error(error.message);
      setRecName('');
      setRecSector('');
      setRecLogoFile(null);
      await triggerRevalidate(['/placements', '/']);
      onMessage({ type: 'success', text: 'Recruiter added.' });
      await loadAll();
    } catch (err) {
      onMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to add recruiter.',
      });
    }
  }

  async function handleDeleteRecruiter(id: string) {
    const supabase = createBrowserSupabaseClient();
    const { error } = await supabase.from('recruiters').delete().eq('id', id);
    if (error) {
      onMessage({ type: 'error', text: error.message });
      return;
    }
    await triggerRevalidate(['/placements', '/']);
    await loadAll();
  }

  async function handleAddStat(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!statLabel.trim() || !statValue.trim()) return;
    const supabase = createBrowserSupabaseClient();
    const { error } = await supabase.from('placement_stats').insert({
      academic_year: statYear.trim() || '2024-25',
      label: statLabel.trim(),
      value: statValue.trim(),
      note: statNote.trim() || null,
      sort_order: (stats.length + 1) * 10,
      is_active: true,
    });
    if (error) {
      onMessage({ type: 'error', text: error.message });
      return;
    }
    setStatLabel('');
    setStatValue('');
    setStatNote('');
    await triggerRevalidate(['/placements', '/']);
    onMessage({ type: 'success', text: 'Placement stat added.' });
    await loadAll();
  }

  async function handleDeleteStat(id: string) {
    const supabase = createBrowserSupabaseClient();
    const { error } = await supabase.from('placement_stats').delete().eq('id', id);
    if (error) {
      onMessage({ type: 'error', text: error.message });
      return;
    }
    await triggerRevalidate(['/placements', '/']);
    await loadAll();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Recruiters */}
      <div className="space-y-4">
        <h2 className="flex items-center gap-2 font-serif text-lg font-bold text-[#001C54]">
          <Briefcase className="h-5 w-5 text-[#00559A]" />
          <span>Recruiters ({recruiters.length})</span>
        </h2>

        <form
          onSubmit={handleAddRecruiter}
          className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4"
        >
          <div className="grid gap-2 sm:grid-cols-2">
            <input
              required
              className={INPUT_CLASS}
              placeholder="Company Name *"
              value={recName}
              onChange={(e) => setRecName(e.target.value)}
            />
            <input
              className={INPUT_CLASS}
              placeholder="Sector (e.g., IT / BFSI)"
              value={recSector}
              onChange={(e) => setRecSector(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#00559A]">
              <Upload className="h-3.5 w-3.5" />
              <span>{recLogoFile ? recLogoFile.name : 'Optional Logo Image'}</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => setRecLogoFile(e.target.files?.[0] ?? null)}
              />
            </label>
            <button
              type="submit"
              className="rounded-lg bg-[#001C54] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#094183]"
            >
              Add Recruiter
            </button>
          </div>
        </form>

        <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
          {recruiters.map((r) => (
            <div key={r.id} className="flex items-center justify-between px-3.5 py-2.5 text-sm">
              <div>
                <p className="font-semibold text-[#001C54]">{r.name}</p>
                <p className="text-xs text-slate-500">{r.sector || 'Corporate Partner'}</p>
              </div>
              <button
                type="button"
                onClick={() => void handleDeleteRecruiter(r.id)}
                className="rounded p-1 text-red-600 hover:bg-red-50"
                aria-label={`Delete ${r.name}`}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Placement Stats */}
      <div className="space-y-4">
        <h2 className="font-serif text-lg font-bold text-[#001C54]">
          Placement Highlights ({stats.length})
        </h2>

        <form
          onSubmit={handleAddStat}
          className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4"
        >
          <div className="grid gap-2 sm:grid-cols-3">
            <input
              className={INPUT_CLASS}
              placeholder="Year (2024-25)"
              value={statYear}
              onChange={(e) => setStatYear(e.target.value)}
            />
            <input
              required
              className={INPUT_CLASS}
              placeholder="Label *"
              value={statLabel}
              onChange={(e) => setStatLabel(e.target.value)}
            />
            <input
              required
              className={INPUT_CLASS}
              placeholder="Value *"
              value={statValue}
              onChange={(e) => setStatValue(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <input
              className={INPUT_CLASS}
              placeholder="Optional note"
              value={statNote}
              onChange={(e) => setStatNote(e.target.value)}
            />
            <button
              type="submit"
              className="shrink-0 rounded-lg bg-[#001C54] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#094183]"
            >
              Add Stat
            </button>
          </div>
        </form>

        <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
          {stats.map((s) => (
            <div key={s.id} className="flex items-center justify-between px-3.5 py-2.5 text-sm">
              <div>
                <p className="font-semibold text-[#001C54]">
                  {s.value} — {s.label}
                </p>
                <p className="text-xs text-slate-500">
                  AY {s.academic_year}
                  {s.note ? ` · ${s.note}` : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={() => void handleDeleteStat(s.id)}
                className="rounded p-1 text-red-600 hover:bg-red-50"
                aria-label={`Delete ${s.label}`}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
