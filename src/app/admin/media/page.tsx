'use client';

import { useState } from 'react';
import {
  GalleryManager,
  NoticesManager,
  PlacementsManager,
} from '@/components/admin/MediaManagers';

type MediaTab = 'gallery' | 'notices' | 'placements';

export default function AdminMediaPage() {
  const [tab, setTab] = useState<MediaTab>('gallery');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-jain-navy">Media, events & placements</h1>
      </div>

      {feedback && (
        <div
          role={feedback.type === 'error' ? 'alert' : 'status'}
          className={`border px-4 py-3 text-sm ${
            feedback.type === 'success'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : 'border-red-200 bg-red-50 text-red-800'
          }`}
        >
          {feedback.text}
        </div>
      )}

      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3" role="group" aria-label="Media workspace">
        {(
          [
            { id: 'gallery', label: 'Gallery Albums & Photos' },
            { id: 'notices', label: 'Notices & Events' },
            { id: 'placements', label: 'Recruiters & Placement Stats' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={tab === item.id}
            onClick={() => {
              setTab(item.id);
              setFeedback(null);
            }}
            className={`px-4 py-2 text-xs font-semibold transition ${
              tab === item.id
                ? 'bg-jain-navy text-white'
                : 'bg-white text-slate-700 hover:bg-jain-ice'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="min-w-0 bg-white ">
        {tab === 'gallery' && <GalleryManager onMessage={setFeedback} />}
        {tab === 'notices' && <NoticesManager onMessage={setFeedback} />}
        {tab === 'placements' && <PlacementsManager onMessage={setFeedback} />}
      </div>
    </div>
  );
}
