'use client';

import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { SEED_DATA } from '@/data/seed';
import {
  createBrowserSupabaseClient,
  isSupabaseConfigured,
} from '@/lib/supabase/client';
import type { SiteSettingsKey, SiteSettingsMap } from '@/types/database';
import { triggerRevalidate } from '@/components/admin/admin-utils';
import {
  AboutContentEditor,
  AdmissionsEditor,
  BbaContentEditor,
  DisclosureMetaEditor,
  FeesEditor,
  HeroEditor,
  InfrastructureEditor,
  InstitutionEditor,
  PlacementsContentEditor,
  StatsEditor,
} from '@/components/admin/SettingsEditors';

const TABS: Array<{ key: SiteSettingsKey; label: string; revalidatePaths: string[] }> = [
  {
    key: 'institution',
    label: 'Institution',
    revalidatePaths: [
      '/',
      '/about',
      '/bba',
      '/admissions',
      '/faculty',
      '/placements',
      '/campus-life',
      '/mandatory-disclosure',
      '/committees',
      '/grievance',
      '/contact',
    ],
  },
  { key: 'hero', label: 'Home Hero', revalidatePaths: ['/'] },
  { key: 'stats', label: 'Key Stats', revalidatePaths: ['/', '/about'] },
  { key: 'fees', label: 'Fees & Refund', revalidatePaths: ['/admissions', '/mandatory-disclosure'] },
  { key: 'infrastructure', label: 'Infrastructure', revalidatePaths: ['/campus-life', '/mandatory-disclosure'] },
  { key: 'admissions', label: 'Admissions', revalidatePaths: ['/admissions', '/'] },
  { key: 'disclosure_meta', label: 'AICTE Disclosure', revalidatePaths: ['/mandatory-disclosure'] },
  { key: 'about_content', label: 'About Content', revalidatePaths: ['/about', '/'] },
  { key: 'bba_content', label: 'BBA Program', revalidatePaths: ['/bba', '/'] },
  { key: 'placements_content', label: 'Placements', revalidatePaths: ['/placements', '/'] },
];

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettingsMap>(SEED_DATA.siteSettings);
  const [activeTab, setActiveTab] = useState<SiteSettingsKey>('institution');
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    async function loadSettings() {
      setLoading(true);
      setLoadError(false);
      if (!isSupabaseConfigured()) {
        setLoading(false);
        return;
      }

      try {
        const supabase = createBrowserSupabaseClient();
        const { data, error } = await supabase
          .from('site_settings')
          .select('key, value');

        if (error) {
          setLoadError(true);
          setFeedback({
            type: 'error',
            text: `Could not load live settings from Supabase (${error.message}). Showing fallback values. Saving is disabled to prevent overwriting live data.`,
          });
          return;
        }

        if (data) {
          const merged: SiteSettingsMap = { ...SEED_DATA.siteSettings };
          for (const row of data as Array<{ key: SiteSettingsKey; value: unknown }>) {
            if (row.key in merged && row.value !== null && row.value !== undefined) {
              (merged as unknown as Record<string, unknown>)[row.key] = row.value;
            }
          }
          setSettings(merged);
        }
      } catch (err) {
        setLoadError(true);
        setFeedback({
          type: 'error',
          text:
            err instanceof Error
              ? `Could not load live settings (${err.message}). Showing fallback values. Saving is disabled to prevent overwriting live data.`
              : 'Could not load live settings from Supabase. Showing fallback values. Saving is disabled to prevent overwriting live data.',
        });
      } finally {
        setLoading(false);
      }
    }

    void loadSettings();
  }, []);

  async function handleSave() {
    if (loadError) return;
    setSaving(true);
    setFeedback(null);

    if (!isSupabaseConfigured()) {
      setFeedback({ type: 'error', text: 'Supabase is not configured.' });
      setSaving(false);
      return;
    }

    try {
      const supabase = createBrowserSupabaseClient();
      const { error } = await supabase
        .from('site_settings')
        .upsert(
          { key: activeTab, value: settings[activeTab] },
          { onConflict: 'key' },
        );

      if (error) {
        throw new Error(error.message);
      }

      const tabConfig = TABS.find((t) => t.key === activeTab);
      const rev = await triggerRevalidate(tabConfig?.revalidatePaths);
      setFeedback({
        type: 'success',
        text: rev.ok
          ? `Saved "${tabConfig?.label ?? activeTab}" and refreshed live website cache.`
          : `Saved "${tabConfig?.label ?? activeTab}" (cache refresh warning: ${rev.error ?? 'unknown'}).`,
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to save settings.',
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#00559A]">
            Site Configuration & AICTE Metadata
          </p>
          <h1 className="font-serif text-3xl font-bold text-[#001C54]">
            Site & AICTE Settings
          </h1>
        </div>
        <button
          type="button"
          onClick={handleSave}
          disabled={saving || loading || loadError}
          className="inline-flex items-center gap-2 rounded-lg bg-[#001C54] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#094183] disabled:opacity-60"
        >
          <Save className="h-4 w-4" />
          <span>{saving ? 'Saving…' : 'Save & Publish Tab'}</span>
        </button>
      </div>

      {feedback && (
        <div
          role="status"
          className={`rounded-xl border px-4 py-3 text-sm ${
            feedback.type === 'success'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : 'border-red-200 bg-red-50 text-red-800'
          }`}
        >
          {feedback.text}
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3" role="tablist">
        {TABS.map((tab) => {
          const active = tab.key === activeTab;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setActiveTab(tab.key);
                setFeedback(null);
              }}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                active
                  ? 'bg-[#001C54] text-white shadow-xs'
                  : 'bg-white text-slate-700 hover:bg-[#EEF4FB] hover:text-[#001C54]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Editor Surface */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        {loading ? (
          <p className="text-sm text-slate-500">Loading settings…</p>
        ) : (
          <>
            {activeTab === 'institution' && (
              <InstitutionEditor
                value={settings.institution}
                onChange={(institution) => setSettings({ ...settings, institution })}
              />
            )}
            {activeTab === 'hero' && (
              <HeroEditor
                value={settings.hero}
                onChange={(hero) => setSettings({ ...settings, hero })}
              />
            )}
            {activeTab === 'stats' && (
              <StatsEditor
                value={settings.stats}
                onChange={(stats) => setSettings({ ...settings, stats })}
              />
            )}
            {activeTab === 'fees' && (
              <FeesEditor
                value={settings.fees}
                onChange={(fees) => setSettings({ ...settings, fees })}
              />
            )}
            {activeTab === 'infrastructure' && (
              <InfrastructureEditor
                value={settings.infrastructure}
                onChange={(infrastructure) => setSettings({ ...settings, infrastructure })}
              />
            )}
            {activeTab === 'admissions' && (
              <AdmissionsEditor
                value={settings.admissions}
                onChange={(admissions) => setSettings({ ...settings, admissions })}
              />
            )}
            {activeTab === 'disclosure_meta' && (
              <DisclosureMetaEditor
                value={settings.disclosure_meta}
                onChange={(disclosure_meta) => setSettings({ ...settings, disclosure_meta })}
              />
            )}
            {activeTab === 'about_content' && (
              <AboutContentEditor
                value={settings.about_content}
                onChange={(about_content) => setSettings({ ...settings, about_content })}
              />
            )}
            {activeTab === 'bba_content' && (
              <BbaContentEditor
                value={settings.bba_content}
                onChange={(bba_content) => setSettings({ ...settings, bba_content })}
              />
            )}
            {activeTab === 'placements_content' && (
              <PlacementsContentEditor
                value={settings.placements_content}
                onChange={(placements_content) =>
                  setSettings({ ...settings, placements_content })
                }
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}
