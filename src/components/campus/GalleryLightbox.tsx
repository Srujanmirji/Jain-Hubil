'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { Calendar, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { GalleryAlbumWithPhotos, GalleryPhoto } from '@/types/database';

export interface GalleryLightboxProps {
  albums: GalleryAlbumWithPhotos[];
}

interface ActiveLightbox {
  albumTitle: string;
  photos: GalleryPhoto[];
  index: number;
}

const PAGE_SIZE = 12;

export function GalleryLightbox({ albums }: GalleryLightboxProps) {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(albums.map((a) => a.category)));
    return ['All', ...unique];
  }, [albums]);

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [lightbox, setLightbox] = useState<ActiveLightbox | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const isOpen = lightbox !== null;

  const filteredAlbums = useMemo(() => {
    if (selectedCategory === 'All') return albums;
    return albums.filter((album) => album.category === selectedCategory);
  }, [albums, selectedCategory]);

  const visibleAlbums = useMemo(
    () => filteredAlbums.slice(0, visibleCount),
    [filteredAlbums, visibleCount],
  );
  const hasMore = visibleAlbums.length < filteredAlbums.length;

  useEffect(() => {
    if (!isOpen) return;

    const dialog = dialogRef.current;
    if (!dialog) return;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Tab') {
        const controls = dialog.querySelectorAll<HTMLButtonElement>('button:not(:disabled)');
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      } else if (event.key === 'Escape') {
        event.preventDefault();
        setLightbox(null);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.photos.length } : null,
        );
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index - 1 + prev.photos.length) % prev.photos.length,
              }
            : null,
        );
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      if (dialog.open && typeof dialog.close === 'function') dialog.close();
      document.body.style.overflow = originalOverflow;
      triggerRef.current?.focus();
    };
  }, [isOpen]);

  const currentPhoto = lightbox ? lightbox.photos[lightbox.index] : null;

  return (
    <div>
      <p className="mb-2 text-sm text-jain-muted sm:hidden">Swipe the categories to see more, or browse all albums.</p>
      <div
        role="group"
        aria-label="Filter campus gallery by category"
        className="gallery-filters flex flex-wrap items-center gap-2"
      >
        {categories.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => {
                setSelectedCategory(category);
                setVisibleCount(PAGE_SIZE);
              }}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer focus-visible:ring-2 focus-visible:ring-jain-cta focus-visible:ring-offset-1 ${
                isActive
                  ? 'bg-jain-navy text-white '
                  : 'border border-jain-blue/20 bg-white text-jain-navy hover:bg-jain-ice'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Compact Editorial Album Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleAlbums.map((album) => {
          const photos =
            album.photos.length > 0
              ? album.photos
              : [
                  {
                    id: `${album.id}-cover`,
                    album_id: album.id,
                    image_url: album.cover_image_url,
                    caption: album.title,
                    sort_order: 1,
                  },
                ];
          const coverPhoto = photos[0];
          const photoAction = photos.length === 1 ? 'View photo' : `View ${photos.length} photos`;

          return (
            <article
              key={album.id}
              id={album.slug}
              className="group flex scroll-mt-24 flex-col overflow-hidden border border-jain-border bg-white"
            >
              <button
                type="button"
                onClick={(event) => {
                  triggerRef.current = event.currentTarget;
                  setLightbox({ albumTitle: album.title, photos, index: 0 });
                }}
                aria-label={`${photoAction}: ${album.title}`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-jain-secondary text-left cursor-pointer focus-visible:ring-2 focus-visible:ring-jain-cta focus-visible:ring-offset-2"
              >
                <Image
                  src={coverPhoto.image_url}
                  alt={coverPhoto.caption || album.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <span aria-hidden="true" className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-jain-navy/90 px-2.5 py-1 text-xs font-bold text-white">
                  <Expand className="h-3.5 w-3.5 text-jain-cta" /> {photoAction}
                </span>
              </button>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-jain-royal">
                    {album.category}
                  </span>
                  {album.event_date && (
                    <p className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-jain-muted">
                      <Calendar className="h-3 w-3 text-jain-royal" aria-hidden="true" />
                      <span>{album.event_date}</span>
                    </p>
                  )}
                </div>

                <h3 className="mt-2 font-sans text-lg font-extrabold leading-snug text-jain-navy">
                  {album.title}
                </h3>
                {album.description && (
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-jain-muted">
                    {album.description}
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Pagination / Load More */}
      {filteredAlbums.length > PAGE_SIZE && (
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-jain-border pt-6 sm:flex-row">
          <p className="text-xs font-semibold text-jain-muted">
            Showing <strong className="text-jain-navy">{visibleAlbums.length}</strong> of{' '}
            <strong className="text-jain-navy">{filteredAlbums.length}</strong> campus albums
          </p>
          <div className="flex items-center gap-3">
            {hasMore ? (
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="jgi-button"
              >
                Load more albums ({Math.min(PAGE_SIZE, filteredAlbums.length - visibleAlbums.length)} more)
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setVisibleCount(PAGE_SIZE)}
                className="inline-flex min-h-11 items-center border border-jain-border bg-white px-4 py-2 text-xs font-bold text-jain-navy transition hover:bg-jain-ice cursor-pointer"
              >
                Show fewer albums
              </button>
            )}
          </div>
        </div>
      )}

      {/* Modal Lightbox */}
      {lightbox && currentPhoto && (
        <dialog
          ref={dialogRef}
          aria-label="Photo lightbox"
          className="gallery-dialog"
          onCancel={(event) => {
            event.preventDefault();
            setLightbox(null);
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightbox(null);
          }}
        >
          <div className="relative flex w-full max-w-4xl flex-col overflow-hidden bg-jain-navy text-white ">
            <div className="flex items-center justify-between gap-4 border-b border-white/15 px-5 py-3.5">
              <div className="min-w-0">
                <p className="truncate font-serif text-base font-bold text-white">
                  {lightbox.albumTitle}
                </p>
                <p className="font-tabular text-xs text-blue-200" role="status">
                  Photo {lightbox.index + 1} of {lightbox.photos.length}{currentPhoto.caption ? `: ${currentPhoto.caption}` : ''}
                </p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close photo lightbox"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-jain-cta cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-jain-navy">
              <Image
                src={currentPhoto.image_url}
                alt={currentPhoto.caption || lightbox.albumTitle}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-contain"
              />

              {lightbox.photos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              index: (prev.index - 1 + prev.photos.length) % prev.photos.length,
                            }
                          : null,
                      )
                    }
                    className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-jain-navy/80 text-white ring-1 ring-white/25 transition hover:bg-jain-navy focus-visible:ring-2 focus-visible:ring-jain-cta cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev ? { ...prev, index: (prev.index + 1) % prev.photos.length } : null,
                      )
                    }
                    className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-jain-navy/80 text-white ring-1 ring-white/25 transition hover:bg-jain-navy focus-visible:ring-2 focus-visible:ring-jain-cta cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {currentPhoto.caption && (
              <div className="border-t border-white/15 bg-jain-navy px-5 py-3 text-xs text-blue-100">
                {currentPhoto.caption}
              </div>
            )}
          </div>
        </dialog>
      )}
    </div>
  );
}
