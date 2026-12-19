'use client';

import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { CURRENT_VALUE_ENHANCEMENT_PROGRAMMES, updateLegacyProgrammes, validateProgrammes } from '@/data/value-enhancement';
import { annexureTopics } from '@/data/annexure-18';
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


const EMPTY_SETTINGS: SiteSettingsMap = {
  institution: {
    name: '', shortName: '', trustName: '', affiliation: '', recognition: '', aictePermanentId: '', aisheCode: '',
    campusName: '', address: '', city: '', state: '', pincode: '', landline: '', admissionsPhones: [], emails: [],
    visitingHours: '', website: '', mapEmbedUrl: '', aicteFeedbackUrl: '', antiRaggingHelpline: '',
    antiRaggingPortalUrl: '', brochureUrl: '',
  },
  hero: { badge: '', headline: '', highlightText: '', subheadline: '', primaryCtaLabel: '', primaryCtaHref: '',
    secondaryCtaLabel: '', secondaryCtaHref: '', heroImageUrl: '' },
  stats: [],
  fees: { academicYear: '', sanctionedIntake: '', rows: [], refundPolicyTitle: '', refundPolicySummary: '', refundSlabs: [], note: '' },
  infrastructure: { campusArea: '', builtUpArea: '', metrics: [], barrierFreeNote: '' },
  admissions: { academicYear: '', eligibility: '', duration: '', mediumOfInstruction: '', partILanguages: [],
    requiredDocuments: [], steps: [], academicCalendarNote: '' },
  disclosure_meta: { lastUpdated: '', aicteApprovalStatus: '', eoaYear: '', kudAffiliationStatus: '',
    sections: annexureTopics.map((title, index) => ({ sectionNumber: index + 1, title, summary: '', details: [], status: 'pending_upload' })) },
  about_content: { overview: '', jgiLegacy: '', vision: '', mission: [], campusProfile: '', leadershipMessages: [], orgChart: [] },
  bba_content: { programName: '', degreeAwarded: '', duration: '', affiliatingUniversity: '', overview: '', hodVideoUrl: '',
    objectives: [], outcomes: [], valueEnhancementPrograms: CURRENT_VALUE_ENHANCEMENT_PROGRAMMES, pedagogy: [], assessmentStructure: '' },
  placements_content: { cellOverview: '', internshipSupport: '', connectToCareersHighlight: '', testimonials: [] },
};

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Partial<SiteSettingsMap>>({});
  const [publishedSettings, setPublishedSettings] = useState<Partial<SiteSettingsMap>>({});
  const [pendingRefresh, setPendingRefresh] = useState<Partial<Record<SiteSettingsKey, boolean>>>({});
  const [refreshing, setRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState<SiteSettingsKey>('institution');
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error' | 'warning'; text: string } | null>(null);

  const [loadVersion, retryLoad] = useState(0);
  const tab = TABS.find((item) => item.key === activeTab);
  const dirtyTabs = TABS.filter(({ key }) =>
    JSON.stringify(settings[key]) !== JSON.stringify(publishedSettings[key]),
  );
  const dirty = dirtyTabs.some(({ key }) => key === activeTab);
  const hasDrafts = dirtyTabs.length > 0;

  useEffect(() => {
    if (!hasDrafts) return;
    function guard(event: BeforeUnloadEvent) {
      event.preventDefault();
      event.returnValue = '';
    }
    window.addEventListener('beforeunload', guard);
    return () => window.removeEventListener('beforeunload', guard);
  }, [hasDrafts]);
  useEffect(() => {
    let active = true;
    async function loadSettings() {
      setLoading(true);
      setLoadError(false);
      setFeedback(null);
      try {
        if (!isSupabaseConfigured()) throw new Error('The settings store is unavailable.');
        const { data, error } = await createBrowserSupabaseClient().from('site_settings').select('key, value');
        if (error) throw error;
        if (!active) return;
        const rows: Record<string, unknown> = {};
        for (const row of data ?? []) {
          if (TABS.some((item) => item.key === row.key) && row.value != null) rows[row.key] = row.value;
        }
        const loaded = rows as Partial<SiteSettingsMap>;
        setPublishedSettings(loaded);
        setSettings(loaded.bba_content ? {
          ...loaded,
          bba_content: {
            ...loaded.bba_content,
            valueEnhancementPrograms: updateLegacyProgrammes(loaded.bba_content.valueEnhancementPrograms),
          },
        } : loaded);
      } catch {
        if (!active) return;
        setLoadError(true);
        setFeedback({ type: 'error', text: 'Could not load published settings. Try again.' });
      } finally {
        if (active) setLoading(false);
      }
    }
    void loadSettings();
    return () => { active = false; };
  }, [loadVersion]);

  async function refreshPublishedSection() {
    setRefreshing(true);
    const result = await triggerRevalidate(tab?.revalidatePaths);
    setPendingRefresh((current) => ({ ...current, [activeTab]: !result.ok }));
    setFeedback(result.ok ? {
      type: 'success', text: `${tab?.label} is published and the public pages have been refreshed.`,
    } : {
      type: 'warning', text: 'Changes were saved. Public pages are awaiting a refresh.',
    });
    setRefreshing(false);
  }

  async function handleSave() {
    if (loadError || !dirty || settings[activeTab] == null) return;
    const draft = settings[activeTab];
    let value = draft;
    if (activeTab === 'bba_content' && settings.bba_content) {
      const programmes = settings.bba_content.valueEnhancementPrograms ?? [];
      const error = validateProgrammes(programmes);
      if (error) {
        setFeedback({ type: 'error', text: error });
        return;
      }
      value = {
        ...settings.bba_content,
        valueEnhancementPrograms: programmes.map((programme) => ({
          ...programme,
          title: programme.title.trim(),
          focusArea: programme.focusArea.trim(),
          description: programme.description.trim(),
          outcomes: programme.outcomes.map((outcome) => outcome.trim()).filter(Boolean),
        })),
      };
    }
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
          { key: activeTab, value },
          { onConflict: 'key' },
        );

      if (error) {
        throw new Error(error.message);
      }

      setPublishedSettings((current) => ({ ...current, [activeTab]: value }));
      setSettings((current) => current[activeTab] === draft ? { ...current, [activeTab]: value } : current);
      await refreshPublishedSection();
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
          <h1 className="font-serif text-3xl font-bold text-jain-navy">Site & AICTE settings</h1>
        </div>
        <button
          type="button"
          onClick={handleSave}
          disabled={saving || refreshing || loading || loadError || !dirty || settings[activeTab] == null}
          className="inline-flex items-center gap-2 bg-jain-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-jain-royal disabled:opacity-60"
        >
          <Save className="h-4 w-4" />
          <span>{saving ? 'Saving…' : 'Publish changes'}</span>
        </button>
      </div>

      {feedback && (
        <div
          role={feedback.type === 'error' ? 'alert' : 'status'}
          className={`border px-4 py-3 text-sm ${
            feedback.type === 'success'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : feedback.type === 'warning' ? 'border-amber-300 bg-amber-50 text-amber-900'
              : 'border-red-200 bg-red-50 text-red-800'
          }`}
        >
          {feedback.text}
        </div>
      )}

      <div className="jgi-settings-workspace">
        <div className="jgi-settings-index" role="group" aria-label="Settings sections">
          {TABS.map((item) => (
            <button key={item.key} type="button" disabled={saving || refreshing} aria-pressed={item.key === activeTab}
              onClick={() => { setActiveTab(item.key); setFeedback(null); }}>{item.label}{dirtyTabs.some(({ key }) => key === item.key) && ' (draft)'}</button>
          ))}
        </div>
        <section className="jgi-settings-editor" aria-label={tab?.label}>
          <h2>{tab?.label}</h2>
          {!loading && !loadError && settings[activeTab] != null && (
            <p className="mb-3 text-sm text-jain-muted" role="status">
              {dirty ? 'Unpublished changes' : pendingRefresh[activeTab] ? 'Saved, awaiting website refresh' : 'Published'}
            </p>
          )}
          {pendingRefresh[activeTab] && (
            <button type="button" className="jgi-admin-secondary mb-3" disabled={refreshing || saving} onClick={() => void refreshPublishedSection()}>
              {refreshing ? 'Refreshing…' : 'Retry website refresh'}
            </button>
          )}
          {loading ? <p role="status">Loading settings…</p> : loadError ? (
            <button type="button" className="jgi-admin-secondary" onClick={() => retryLoad((v) => v + 1)}>Retry load</button>
          ) : settings[activeTab] == null ? (
            <div className="jgi-admin-empty">
              <p>No settings have been saved in this section.</p>
              <button type="button" className="jgi-admin-secondary"
                onClick={() => setSettings({ ...settings, [activeTab]: EMPTY_SETTINGS[activeTab] })}>Start an empty draft</button>
            </div>
          ) : (
          <>
            {activeTab === 'institution' && settings.institution && (
              <InstitutionEditor
                value={settings.institution}
                onChange={(institution) => setSettings({ ...settings, institution })}
              />
            )}
            {activeTab === 'hero' && settings.hero && (
              <HeroEditor
                value={settings.hero}
                onChange={(hero) => setSettings({ ...settings, hero })}
              />
            )}
            {activeTab === 'stats' && settings.stats && (
              <StatsEditor
                value={settings.stats}
                onChange={(stats) => setSettings({ ...settings, stats })}
              />
            )}
            {activeTab === 'fees' && settings.fees && (
              <FeesEditor
                value={settings.fees}
                onChange={(fees) => setSettings({ ...settings, fees })}
              />
            )}
            {activeTab === 'infrastructure' && settings.infrastructure && (
              <InfrastructureEditor
                value={settings.infrastructure}
                onChange={(infrastructure) => setSettings({ ...settings, infrastructure })}
              />
            )}
            {activeTab === 'admissions' && settings.admissions && (
              <AdmissionsEditor
                value={settings.admissions}
                onChange={(admissions) => setSettings({ ...settings, admissions })}
              />
            )}
            {activeTab === 'disclosure_meta' && settings.disclosure_meta && (
              <DisclosureMetaEditor
                value={settings.disclosure_meta}
                onChange={(disclosure_meta) => setSettings({ ...settings, disclosure_meta })}
              />
            )}
            {activeTab === 'about_content' && settings.about_content && (
              <AboutContentEditor
                value={settings.about_content}
                onChange={(about_content) => setSettings({ ...settings, about_content })}
              />
            )}
            {activeTab === 'bba_content' && settings.bba_content && (
              <BbaContentEditor
                value={settings.bba_content}
                onChange={(bba_content) => setSettings({ ...settings, bba_content })}
              />
            )}
            {activeTab === 'placements_content' && settings.placements_content && (
              <PlacementsContentEditor
                value={settings.placements_content}
                onChange={(placements_content) =>
                  setSettings({ ...settings, placements_content })
                }
              />
            )}
          </>
        )}
        </section>
      </div>
    </div>
  );
}
