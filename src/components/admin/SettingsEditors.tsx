'use client';

import { useState } from 'react';
import { Plus, Trash2, Upload } from 'lucide-react';
import type {
  AboutContentSettings,
  AdmissionsSettings,
  BbaContentSettings,
  DisclosureMetaSettings,
  FeeSettings,
  HeroSettings,
  InfrastructureMetric,
  InfrastructureSettings,
  InstitutionSettings,
  PlacementsContentSettings,
  StatItem,
  ValueEnhancementProgram,
} from '@/types/database';
import { uploadToStorage } from '@/components/admin/admin-utils';

const INPUT_CLASS =
  'w-full border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-jain-blue focus:outline-none focus:ring-2 focus:ring-jain-blue/20';
const LABEL_CLASS =
  'mb-1 block text-sm font-semibold text-jain-ink';

function linesToArray(text: string): string[] {
  return text
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);
}

function arrayToLines(arr: string[]): string {
  return (arr ?? []).join('\n');
}

export function InstitutionEditor({
  value,
  onChange,
}: {
  value: InstitutionSettings;
  onChange: (next: InstitutionSettings) => void;
}) {
  const set = <K extends keyof InstitutionSettings>(
    key: K,
    val: InstitutionSettings[K],
  ) => onChange({ ...value, [key]: val });

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div>
        <label className={LABEL_CLASS}>Institution Name
          <input className={INPUT_CLASS} value={value.name} onChange={(e) => set('name', e.target.value)} />
        </label>
      </div>
      <div>
        <label className={LABEL_CLASS}>Short Name
          <input className={INPUT_CLASS} value={value.shortName} onChange={(e) => set('shortName', e.target.value)} />
        </label>
      </div>
      <div>
        <label className={LABEL_CLASS}>Trust / Society Name
          <input className={INPUT_CLASS} value={value.trustName} onChange={(e) => set('trustName', e.target.value)} />
        </label>
      </div>
      <div>
        <label className={LABEL_CLASS}>Campus Name
          <input className={INPUT_CLASS} value={value.campusName} onChange={(e) => set('campusName', e.target.value)} />
        </label>
      </div>
      <div>
        <label className={LABEL_CLASS}>University Affiliation
          <input className={INPUT_CLASS} value={value.affiliation} onChange={(e) => set('affiliation', e.target.value)} />
        </label>
      </div>
      <div>
        <label className={LABEL_CLASS}>Recognition
          <input className={INPUT_CLASS} value={value.recognition} onChange={(e) => set('recognition', e.target.value)} />
        </label>
      </div>
      <div>
        <label className={LABEL_CLASS}>AICTE Permanent ID
          <input className={INPUT_CLASS} value={value.aictePermanentId} onChange={(e) => set('aictePermanentId', e.target.value)} />
        </label>
      </div>
      <div>
        <label className={LABEL_CLASS}>AISHE Code
          <input className={INPUT_CLASS} value={value.aisheCode} onChange={(e) => set('aisheCode', e.target.value)} />
        </label>
      </div>
      <div className="md:col-span-2">
        <label className={LABEL_CLASS}>Campus Address
          <textarea rows={2} className={INPUT_CLASS} value={value.address} onChange={(e) => set('address', e.target.value)} />
        </label>
      </div>
      <div>
        <label className={LABEL_CLASS}>City
          <input className={INPUT_CLASS} value={value.city} onChange={(e) => set('city', e.target.value)} />
        </label>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={LABEL_CLASS}>State
            <input className={INPUT_CLASS} value={value.state} onChange={(e) => set('state', e.target.value)} />
          </label>
        </div>
        <div>
          <label className={LABEL_CLASS}>Pincode
            <input className={INPUT_CLASS} value={value.pincode} onChange={(e) => set('pincode', e.target.value)} />
          </label>
        </div>
      </div>
      <div>
        <label className={LABEL_CLASS}>Landline
          <input className={INPUT_CLASS} value={value.landline} onChange={(e) => set('landline', e.target.value)} />
        </label>
      </div>
      <div>
        <label className={LABEL_CLASS}>Visiting Hours
          <input className={INPUT_CLASS} value={value.visitingHours} onChange={(e) => set('visitingHours', e.target.value)} />
        </label>
      </div>
      <div>
        <label className={LABEL_CLASS}>Admissions Phones (one per line)
          <textarea
            rows={3}
            className={INPUT_CLASS}
            value={arrayToLines(value.admissionsPhones)}
            onChange={(e) => set('admissionsPhones', linesToArray(e.target.value))}
          />
        </label>
      </div>
      <div>
        <label className={LABEL_CLASS}>Official Emails (one per line)
          <textarea
            rows={3}
            className={INPUT_CLASS}
            value={arrayToLines(value.emails)}
            onChange={(e) => set('emails', linesToArray(e.target.value))}
          />
        </label>
      </div>
      <div>
        <label className={LABEL_CLASS}>Website URL
          <input className={INPUT_CLASS} value={value.website} onChange={(e) => set('website', e.target.value)} />
        </label>
      </div>
      <div>
        <label className={LABEL_CLASS}>Brochure URL
          <input className={INPUT_CLASS} value={value.brochureUrl} onChange={(e) => set('brochureUrl', e.target.value)} />
        </label>
      </div>
      <div>
        <label className={LABEL_CLASS}>AICTE Feedback Portal URL
          <input className={INPUT_CLASS} value={value.aicteFeedbackUrl} onChange={(e) => set('aicteFeedbackUrl', e.target.value)} />
        </label>
      </div>
      <div>
        <label className={LABEL_CLASS}>Anti-Ragging Helpline
          <input className={INPUT_CLASS} value={value.antiRaggingHelpline} onChange={(e) => set('antiRaggingHelpline', e.target.value)} />
        </label>
      </div>
      <div>
        <label className={LABEL_CLASS}>Anti-Ragging Portal URL
          <input className={INPUT_CLASS} value={value.antiRaggingPortalUrl} onChange={(e) => set('antiRaggingPortalUrl', e.target.value)} />
        </label>
      </div>
      <div>
        <label className={LABEL_CLASS}>Google Maps Embed URL
          <input className={INPUT_CLASS} value={value.mapEmbedUrl} onChange={(e) => set('mapEmbedUrl', e.target.value)} />
        </label>
      </div>
    </div>
  );
}

export function HeroEditor({
  value,
  onChange,
}: {
  value: HeroSettings;
  onChange: (next: HeroSettings) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const set = <K extends keyof HeroSettings>(key: K, val: HeroSettings[K]) =>
    onChange({ ...value, [key]: val });

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const { url } = await uploadToStorage('media', 'hero', file);
      set('heroImageUrl', url);
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="md:col-span-2">
        <label className={LABEL_CLASS}>Hero Badge
          <input className={INPUT_CLASS} value={value.badge} onChange={(e) => set('badge', e.target.value)} />
        </label>
      </div>
      <div>
        <label className={LABEL_CLASS}>Headline
          <input className={INPUT_CLASS} value={value.headline} onChange={(e) => set('headline', e.target.value)} />
        </label>
      </div>
      <div>
        <label className={LABEL_CLASS}>Highlight Text
          <input className={INPUT_CLASS} value={value.highlightText} onChange={(e) => set('highlightText', e.target.value)} />
        </label>
      </div>
      <div className="md:col-span-2">
        <label className={LABEL_CLASS}>Subheadline
          <textarea rows={3} className={INPUT_CLASS} value={value.subheadline} onChange={(e) => set('subheadline', e.target.value)} />
        </label>
      </div>
      <div>
        <label className={LABEL_CLASS}>Primary CTA Label
          <input className={INPUT_CLASS} value={value.primaryCtaLabel} onChange={(e) => set('primaryCtaLabel', e.target.value)} />
        </label>
      </div>
      <div>
        <label className={LABEL_CLASS}>Primary CTA Href
          <input className={INPUT_CLASS} value={value.primaryCtaHref} onChange={(e) => set('primaryCtaHref', e.target.value)} />
        </label>
      </div>
      <div>
        <label className={LABEL_CLASS}>Secondary CTA Label
          <input className={INPUT_CLASS} value={value.secondaryCtaLabel} onChange={(e) => set('secondaryCtaLabel', e.target.value)} />
        </label>
      </div>
      <div>
        <label className={LABEL_CLASS}>Secondary CTA Href
          <input className={INPUT_CLASS} value={value.secondaryCtaHref} onChange={(e) => set('secondaryCtaHref', e.target.value)} />
        </label>
      </div>
      <div className="md:col-span-2">
        <label className={LABEL_CLASS}>Hero Image URL</label>
        <div className="flex flex-wrap gap-2">
          <input
            className={`${INPUT_CLASS} flex-1`}
            value={value.heroImageUrl}
            onChange={(e) => set('heroImageUrl', e.target.value)}
          />
          <label className="inline-flex cursor-pointer items-center gap-1.5 border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-jain-navy hover:bg-slate-50">
            <Upload className="h-3.5 w-3.5" />
            <span>{uploading ? 'Uploading…' : 'Upload Image'}</span>
            <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
          </label>
        </div>
      </div>
    </div>
  );
}

export function StatsEditor({
  value,
  onChange,
}: {
  value: StatItem[];
  onChange: (next: StatItem[]) => void;
}) {
  const update = (idx: number, patch: Partial<StatItem>) => {
    const next = value.map((item, i) => (i === idx ? { ...item, ...patch } : item));
    onChange(next);
  };

  return (
    <div className="space-y-4">
      {value.map((stat, idx) => (
        <div
          key={idx}
          className="grid gap-3 border border-slate-200 bg-slate-50/70 p-4 md:grid-cols-4"
        >
          <div>
            <label className={LABEL_CLASS}>Value
              <input
                className={INPUT_CLASS}
                value={stat.value}
                onChange={(e) => update(idx, { value: e.target.value })}
              />
            </label>
          </div>
          <div>
            <label className={LABEL_CLASS}>Label
              <input
                className={INPUT_CLASS}
                value={stat.label}
                onChange={(e) => update(idx, { label: e.target.value })}
              />
            </label>
          </div>
          <div>
            <label className={LABEL_CLASS}>Sublabel
              <input
                className={INPUT_CLASS}
                value={stat.sublabel}
                onChange={(e) => update(idx, { sublabel: e.target.value })}
              />
            </label>
          </div>
          <div className="flex items-end">
            <button
              type="button"
              onClick={() => onChange(value.filter((_, i) => i !== idx))}
              className="inline-flex items-center gap-1.5 border border-red-200 bg-white px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Remove</span>
            </button>
          </div>
        </div>
      ))}
      <button
        type="button"
        onClick={() =>
          onChange([...value, { value: '', label: '', sublabel: '' }])
        }
        className="inline-flex items-center gap-1.5 border border-jain-blue px-3.5 py-2 text-xs font-semibold text-jain-blue hover:bg-jain-ice"
      >
        <Plus className="h-4 w-4" />
        <span>Add Stat Item</span>
      </button>
    </div>
  );
}

export function FeesEditor({
  value,
  onChange,
}: {
  value: FeeSettings;
  onChange: (next: FeeSettings) => void;
}) {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className={LABEL_CLASS}>Academic Year
            <input
              className={INPUT_CLASS}
              value={value.academicYear}
              onChange={(e) => onChange({ ...value, academicYear: e.target.value })}
            />
          </label>
        </div>
        <div>
          <label className={LABEL_CLASS}>Sanctioned Intake
            <input
              className={INPUT_CLASS}
              value={value.sanctionedIntake}
              onChange={(e) => onChange({ ...value, sanctionedIntake: e.target.value })}
            />
          </label>
        </div>
      </div>

      <div>
        <h3 className="mb-2 text-sm font-bold text-jain-navy">Fee Structure Rows</h3>
        <div className="space-y-3">
          {value.rows.map((row, idx) => (
            <div
              key={idx}
              className="grid gap-2 border border-slate-200 bg-slate-50 p-3 md:grid-cols-5"
            >
              <input
                className={INPUT_CLASS}
                placeholder="Component"
                value={row.component}
                onChange={(e) => {
                  const rows = value.rows.map((r, i) =>
                    i === idx ? { ...r, component: e.target.value } : r,
                  );
                  onChange({ ...value, rows });
                }}
              />
              <input
                className={INPUT_CLASS}
                placeholder="Year 1"
                value={row.year1}
                onChange={(e) => {
                  const rows = value.rows.map((r, i) =>
                    i === idx ? { ...r, year1: e.target.value } : r,
                  );
                  onChange({ ...value, rows });
                }}
              />
              <input
                className={INPUT_CLASS}
                placeholder="Year 2"
                value={row.year2}
                onChange={(e) => {
                  const rows = value.rows.map((r, i) =>
                    i === idx ? { ...r, year2: e.target.value } : r,
                  );
                  onChange({ ...value, rows });
                }}
              />
              <input
                className={INPUT_CLASS}
                placeholder="Year 3"
                value={row.year3}
                onChange={(e) => {
                  const rows = value.rows.map((r, i) =>
                    i === idx ? { ...r, year3: e.target.value } : r,
                  );
                  onChange({ ...value, rows });
                }}
              />
              <div className="flex gap-2">
                <input
                  className={INPUT_CLASS}
                  placeholder="Notes"
                  value={row.notes ?? ''}
                  onChange={(e) => {
                    const rows = value.rows.map((r, i) =>
                      i === idx ? { ...r, notes: e.target.value } : r,
                    );
                    onChange({ ...value, rows });
                  }}
                />
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...value,
                      rows: value.rows.filter((_, i) => i !== idx),
                    })
                  }
                  className="border border-red-200 bg-white px-2.5 text-red-600 hover:bg-red-50"
                  aria-label="Remove fee row"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={() =>
              onChange({
                ...value,
                rows: [
                  ...value.rows,
                  { component: '', year1: '', year2: '', year3: '', notes: '' },
                ],
              })
            }
            className="inline-flex items-center gap-1.5 border border-jain-blue px-3 py-1.5 text-xs font-semibold text-jain-blue hover:bg-jain-ice"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Fee Row</span>
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className={LABEL_CLASS}>Refund Policy Title
            <input
              className={INPUT_CLASS}
              value={value.refundPolicyTitle}
              onChange={(e) => onChange({ ...value, refundPolicyTitle: e.target.value })}
            />
          </label>
        </div>
        <div>
          <label className={LABEL_CLASS}>Note
            <input
              className={INPUT_CLASS}
              value={value.note}
              onChange={(e) => onChange({ ...value, note: e.target.value })}
            />
          </label>
        </div>
        <div className="md:col-span-2">
          <label className={LABEL_CLASS}>Refund Policy Summary
            <textarea
              rows={2}
              className={INPUT_CLASS}
              value={value.refundPolicySummary}
              onChange={(e) => onChange({ ...value, refundPolicySummary: e.target.value })}
            />
          </label>
        </div>
      </div>

      <div>
        <h3 className="mb-2 text-sm font-bold text-jain-navy">AICTE Refund Slabs</h3>
        <div className="space-y-2">
          {value.refundSlabs.map((slab, idx) => (
            <div key={idx} className="grid gap-2 md:grid-cols-3">
              <input
                className={`${INPUT_CLASS} md:col-span-2`}
                placeholder="Point of time of notice"
                value={slab.pointOfTime}
                onChange={(e) => {
                  const refundSlabs = value.refundSlabs.map((s, i) =>
                    i === idx ? { ...s, pointOfTime: e.target.value } : s,
                  );
                  onChange({ ...value, refundSlabs });
                }}
              />
              <div className="flex gap-2">
                <input
                  className={INPUT_CLASS}
                  placeholder="Refund %"
                  value={slab.refundPercentage}
                  onChange={(e) => {
                    const refundSlabs = value.refundSlabs.map((s, i) =>
                      i === idx ? { ...s, refundPercentage: e.target.value } : s,
                    );
                    onChange({ ...value, refundSlabs });
                  }}
                />
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...value,
                      refundSlabs: value.refundSlabs.filter((_, i) => i !== idx),
                    })
                  }
                  className="border border-red-200 bg-white px-2.5 text-red-600 hover:bg-red-50"
                  aria-label="Remove refund slab"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={() =>
              onChange({
                ...value,
                refundSlabs: [
                  ...value.refundSlabs,
                  { pointOfTime: '', refundPercentage: '' },
                ],
              })
            }
            className="inline-flex items-center gap-1.5 border border-jain-blue px-3 py-1.5 text-xs font-semibold text-jain-blue hover:bg-jain-ice"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Refund Slab</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function InfrastructureEditor({
  value,
  onChange,
}: {
  value: InfrastructureSettings;
  onChange: (next: InfrastructureSettings) => void;
}) {
  const categories: InfrastructureMetric['category'][] = [
    'academic',
    'computing',
    'library',
    'accessibility',
    'campus',
  ];

  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className={LABEL_CLASS}>Campus Area
            <input
              className={INPUT_CLASS}
              value={value.campusArea}
              onChange={(e) => onChange({ ...value, campusArea: e.target.value })}
            />
          </label>
        </div>
        <div>
          <label className={LABEL_CLASS}>Built-Up Area
            <input
              className={INPUT_CLASS}
              value={value.builtUpArea}
              onChange={(e) => onChange({ ...value, builtUpArea: e.target.value })}
            />
          </label>
        </div>
        <div className="md:col-span-2">
          <label className={LABEL_CLASS}>Barrier-Free / Accessibility Note
            <textarea
              rows={2}
              className={INPUT_CLASS}
              value={value.barrierFreeNote}
              onChange={(e) => onChange({ ...value, barrierFreeNote: e.target.value })}
            />
          </label>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-bold text-jain-navy">Infrastructure Metrics</h3>
        {value.metrics.map((metric, idx) => (
          <div
            key={idx}
            className="grid gap-2 border border-slate-200 bg-slate-50 p-3 md:grid-cols-4"
          >
            <input
              className={INPUT_CLASS}
              placeholder="Label"
              value={metric.label}
              onChange={(e) => {
                const metrics = value.metrics.map((m, i) =>
                  i === idx ? { ...m, label: e.target.value } : m,
                );
                onChange({ ...value, metrics });
              }}
            />
            <input
              className={INPUT_CLASS}
              placeholder="Value"
              value={metric.value}
              onChange={(e) => {
                const metrics = value.metrics.map((m, i) =>
                  i === idx ? { ...m, value: e.target.value } : m,
                );
                onChange({ ...value, metrics });
              }}
            />
            <select
              className={INPUT_CLASS}
              value={metric.category}
              onChange={(e) => {
                const metrics = value.metrics.map((m, i) =>
                  i === idx
                    ? { ...m, category: e.target.value as InfrastructureMetric['category'] }
                    : m,
                );
                onChange({ ...value, metrics });
              }}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <div className="flex gap-2">
              <input
                className={INPUT_CLASS}
                placeholder="Detail"
                value={metric.detail}
                onChange={(e) => {
                  const metrics = value.metrics.map((m, i) =>
                    i === idx ? { ...m, detail: e.target.value } : m,
                  );
                  onChange({ ...value, metrics });
                }}
              />
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...value,
                    metrics: value.metrics.filter((_, i) => i !== idx),
                  })
                }
                className="border border-red-200 bg-white px-2.5 text-red-600 hover:bg-red-50"
                aria-label="Remove metric"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
        <button
          type="button"
          onClick={() =>
            onChange({
              ...value,
              metrics: [
                ...value.metrics,
                { label: '', value: '', category: 'academic', detail: '' },
              ],
            })
          }
          className="inline-flex items-center gap-1.5 border border-jain-blue px-3 py-1.5 text-xs font-semibold text-jain-blue hover:bg-jain-ice"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add Metric</span>
        </button>
      </div>
    </div>
  );
}

export function AdmissionsEditor({
  value,
  onChange,
}: {
  value: AdmissionsSettings;
  onChange: (next: AdmissionsSettings) => void;
}) {
  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className={LABEL_CLASS}>Academic Year
            <input
              className={INPUT_CLASS}
              value={value.academicYear}
              onChange={(e) => onChange({ ...value, academicYear: e.target.value })}
            />
          </label>
        </div>
        <div>
          <label className={LABEL_CLASS}>Duration
            <input
              className={INPUT_CLASS}
              value={value.duration}
              onChange={(e) => onChange({ ...value, duration: e.target.value })}
            />
          </label>
        </div>
        <div>
          <label className={LABEL_CLASS}>Medium of Instruction
            <input
              className={INPUT_CLASS}
              value={value.mediumOfInstruction}
              onChange={(e) => onChange({ ...value, mediumOfInstruction: e.target.value })}
            />
          </label>
        </div>
        <div>
          <label className={LABEL_CLASS}>Academic Calendar Note
            <input
              className={INPUT_CLASS}
              value={value.academicCalendarNote}
              onChange={(e) => onChange({ ...value, academicCalendarNote: e.target.value })}
            />
          </label>
        </div>
        <div className="md:col-span-2">
          <label className={LABEL_CLASS}>Eligibility Criteria
            <textarea
              rows={2}
              className={INPUT_CLASS}
              value={value.eligibility}
              onChange={(e) => onChange({ ...value, eligibility: e.target.value })}
            />
          </label>
        </div>
        <div>
          <label className={LABEL_CLASS}>Part-I Languages (one per line)
            <textarea
              rows={4}
              className={INPUT_CLASS}
              value={arrayToLines(value.partILanguages)}
              onChange={(e) => onChange({ ...value, partILanguages: linesToArray(e.target.value) })}
            />
          </label>
        </div>
        <div>
          <label className={LABEL_CLASS}>Required Documents (one per line)
            <textarea
              rows={4}
              className={INPUT_CLASS}
              value={arrayToLines(value.requiredDocuments)}
              onChange={(e) =>
                onChange({ ...value, requiredDocuments: linesToArray(e.target.value) })
              }
            />
          </label>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-bold text-jain-navy">Admission Steps</h3>
        {value.steps.map((step, idx) => (
          <div key={idx} className="grid gap-2 border border-slate-200 bg-slate-50 p-3 md:grid-cols-6">
            <input
              type="number"
              className={INPUT_CLASS}
              value={step.stepNumber}
              onChange={(e) => {
                const steps = value.steps.map((s, i) =>
                  i === idx ? { ...s, stepNumber: Number(e.target.value) || idx + 1 } : s,
                );
                onChange({ ...value, steps });
              }}
            />
            <input
              className={`${INPUT_CLASS} md:col-span-2`}
              placeholder="Step Title"
              value={step.title}
              onChange={(e) => {
                const steps = value.steps.map((s, i) =>
                  i === idx ? { ...s, title: e.target.value } : s,
                );
                onChange({ ...value, steps });
              }}
            />
            <div className="flex gap-2 md:col-span-3">
              <input
                className={INPUT_CLASS}
                placeholder="Description"
                value={step.description}
                onChange={(e) => {
                  const steps = value.steps.map((s, i) =>
                    i === idx ? { ...s, description: e.target.value } : s,
                  );
                  onChange({ ...value, steps });
                }}
              />
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...value,
                    steps: value.steps.filter((_, i) => i !== idx),
                  })
                }
                className="border border-red-200 bg-white px-2.5 text-red-600 hover:bg-red-50"
                aria-label="Remove step"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
        <button
          type="button"
          onClick={() =>
            onChange({
              ...value,
              steps: [
                ...value.steps,
                { stepNumber: value.steps.length + 1, title: '', description: '' },
              ],
            })
          }
          className="inline-flex items-center gap-1.5 border border-jain-blue px-3 py-1.5 text-xs font-semibold text-jain-blue hover:bg-jain-ice"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add Admission Step</span>
        </button>
      </div>
    </div>
  );
}

export function DisclosureMetaEditor({
  value,
  onChange,
}: {
  value: DisclosureMetaSettings;
  onChange: (next: DisclosureMetaSettings) => void;
}) {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className={LABEL_CLASS}>Last Updated Label
            <input
              className={INPUT_CLASS}
              value={value.lastUpdated}
              onChange={(e) => onChange({ ...value, lastUpdated: e.target.value })}
            />
          </label>
        </div>
        <div>
          <label className={LABEL_CLASS}>EoA Academic Year
            <input
              className={INPUT_CLASS}
              value={value.eoaYear}
              onChange={(e) => onChange({ ...value, eoaYear: e.target.value })}
            />
          </label>
        </div>
        <div>
          <label className={LABEL_CLASS}>AICTE Approval Status
            <input
              className={INPUT_CLASS}
              value={value.aicteApprovalStatus}
              onChange={(e) => onChange({ ...value, aicteApprovalStatus: e.target.value })}
            />
          </label>
        </div>
        <div>
          <label className={LABEL_CLASS}>KUD Affiliation Status
            <input
              className={INPUT_CLASS}
              value={value.kudAffiliationStatus}
              onChange={(e) => onChange({ ...value, kudAffiliationStatus: e.target.value })}
            />
          </label>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-bold text-jain-navy">
          AICTE APH 18-Point Disclosure Sections ({value.sections.length})
        </h3>
        <p className="text-sm text-slate-600">
          The public page shows 18.1 to 18.5 only. 18.1 to 18.4 come from the 2026-27 AICTE approval letter and are
          fixed in the website code; 18.5 comes from Committees. Edits here are saved but not shown.
        </p>
        {value.sections.map((section, idx) => (
          <details
            key={section.sectionNumber}
            className="border border-slate-200 bg-slate-50/70 p-4"
          >
            <summary className="cursor-pointer font-semibold text-jain-navy">
              Section {section.sectionNumber}: {section.title}{' '}
              <span className="ml-2 rounded-full bg-white px-2 py-0.5 text-xs font-medium text-slate-600">
                {section.status}
              </span>
            </summary>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <div>
                <label className={LABEL_CLASS}>Section Title
                  <input
                    className={INPUT_CLASS}
                    value={section.title}
                    onChange={(e) => {
                      const sections = value.sections.map((s, i) =>
                        i === idx ? { ...s, title: e.target.value } : s,
                      );
                      onChange({ ...value, sections });
                    }}
                  />
                </label>
              </div>
              <div>
                <label className={LABEL_CLASS}>Compliance Status
                  <select
                    className={INPUT_CLASS}
                    value={section.status}
                    onChange={(e) => {
                      const sections = value.sections.map((s, i) =>
                        i === idx
                          ? {
                              ...s,
                              status: e.target.value as
                                | 'verified'
                                | 'pending_upload'
                                | 'editable_via_admin',
                            }
                          : s,
                      );
                      onChange({ ...value, sections });
                    }}
                  >
                    <option value="verified">verified</option>
                    <option value="editable_via_admin">editable_via_admin</option>
                    <option value="pending_upload">pending_upload</option>
                  </select>
                </label>
              </div>
              <div className="md:col-span-2">
                <label className={LABEL_CLASS}>Summary
                  <textarea
                    rows={2}
                    className={INPUT_CLASS}
                    value={section.summary}
                    onChange={(e) => {
                      const sections = value.sections.map((s, i) =>
                        i === idx ? { ...s, summary: e.target.value } : s,
                      );
                      onChange({ ...value, sections });
                    }}
                  />
                </label>
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className={LABEL_CLASS}>Detail Rows</label>
                {section.details.map((d, dIdx) => (
                  <div key={dIdx} className="grid gap-2 md:grid-cols-2">
                    <input
                      className={INPUT_CLASS}
                      placeholder="Field Label"
                      value={d.label}
                      onChange={(e) => {
                        const sections = value.sections.map((s, i) => {
                          if (i !== idx) return s;
                          const details = s.details.map((item, j) =>
                            j === dIdx ? { ...item, label: e.target.value } : item,
                          );
                          return { ...s, details };
                        });
                        onChange({ ...value, sections });
                      }}
                    />
                    <input
                      className={INPUT_CLASS}
                      placeholder="Field Value"
                      value={d.value}
                      onChange={(e) => {
                        const sections = value.sections.map((s, i) => {
                          if (i !== idx) return s;
                          const details = s.details.map((item, j) =>
                            j === dIdx ? { ...item, value: e.target.value } : item,
                          );
                          return { ...s, details };
                        });
                        onChange({ ...value, sections });
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}

export function AboutContentEditor({
  value,
  onChange,
}: {
  value: AboutContentSettings;
  onChange: (next: AboutContentSettings) => void;
}) {
  return (
    <div className="space-y-5">
      <div>
        <label className={LABEL_CLASS}>Campus Overview
          <textarea
            rows={3}
            className={INPUT_CLASS}
            value={value.overview}
            onChange={(e) => onChange({ ...value, overview: e.target.value })}
          />
        </label>
      </div>
      <div>
        <label className={LABEL_CLASS}>JGI Legacy
          <textarea
            rows={3}
            className={INPUT_CLASS}
            value={value.jgiLegacy}
            onChange={(e) => onChange({ ...value, jgiLegacy: e.target.value })}
          />
        </label>
      </div>
      <div>
        <label className={LABEL_CLASS}>Vision
          <textarea
            rows={2}
            className={INPUT_CLASS}
            value={value.vision}
            onChange={(e) => onChange({ ...value, vision: e.target.value })}
          />
        </label>
      </div>
      <div>
        <label className={LABEL_CLASS}>Mission Points (one per line)
          <textarea
            rows={4}
            className={INPUT_CLASS}
            value={arrayToLines(value.mission)}
            onChange={(e) => onChange({ ...value, mission: linesToArray(e.target.value) })}
          />
        </label>
      </div>
      <div>
        <label className={LABEL_CLASS}>Campus Profile
          <textarea
            rows={3}
            className={INPUT_CLASS}
            value={value.campusProfile}
            onChange={(e) => onChange({ ...value, campusProfile: e.target.value })}
          />
        </label>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-bold text-jain-navy">Leadership Messages</h3>
        {value.leadershipMessages.map((msg, idx) => (
          <div key={msg.id || idx} className="space-y-2 border border-slate-200 bg-slate-50 p-4">
            <div className="grid gap-3 md:grid-cols-3">
              <input
                className={INPUT_CLASS}
                placeholder="Name"
                value={msg.name}
                onChange={(e) => {
                  const leadershipMessages = value.leadershipMessages.map((m, i) =>
                    i === idx ? { ...m, name: e.target.value } : m,
                  );
                  onChange({ ...value, leadershipMessages });
                }}
              />
              <input
                className={INPUT_CLASS}
                placeholder="Role"
                value={msg.role}
                onChange={(e) => {
                  const leadershipMessages = value.leadershipMessages.map((m, i) =>
                    i === idx ? { ...m, role: e.target.value } : m,
                  );
                  onChange({ ...value, leadershipMessages });
                }}
              />
              <input
                className={INPUT_CLASS}
                placeholder="Organization"
                value={msg.organization}
                onChange={(e) => {
                  const leadershipMessages = value.leadershipMessages.map((m, i) =>
                    i === idx ? { ...m, organization: e.target.value } : m,
                  );
                  onChange({ ...value, leadershipMessages });
                }}
              />
            </div>
            <input
              className={INPUT_CLASS}
              placeholder="Quote"
              value={msg.quote}
              onChange={(e) => {
                const leadershipMessages = value.leadershipMessages.map((m, i) =>
                  i === idx ? { ...m, quote: e.target.value } : m,
                );
                onChange({ ...value, leadershipMessages });
              }}
            />
            <textarea
              rows={3}
              className={INPUT_CLASS}
              placeholder="Full message"
              value={msg.message}
              onChange={(e) => {
                const leadershipMessages = value.leadershipMessages.map((m, i) =>
                  i === idx ? { ...m, message: e.target.value } : m,
                );
                onChange({ ...value, leadershipMessages });
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function ValueEnhancementEditor({
  programmes,
  onChange,
}: {
  programmes: ValueEnhancementProgram[];
  onChange: (programmes: ValueEnhancementProgram[]) => void;
}) {
  function update(index: number, patch: Partial<ValueEnhancementProgram>) {
    onChange(programmes.map((programme, i) => i === index ? { ...programme, ...patch } : programme));
  }

  function move(index: number, direction: number) {
    const next = [...programmes];
    const [programme] = next.splice(index, 1);
    next.splice(index + direction, 0, programme);
    onChange(next);
  }

  return (
    <fieldset className="space-y-4 border-t border-jain-border pt-5">
      <legend className="font-semibold text-jain-navy">Value Enhancement Programmes</legend>
      <p className="text-sm text-jain-muted">The order here is the order students see on the homepage and BBA page.</p>
      {programmes.map((programme, index) => (
        <div className="space-y-3 border border-jain-border p-4" key={programme.id}>
          <label className={LABEL_CLASS}>Programme {index + 1} name
            <input className={INPUT_CLASS} value={programme.title} onChange={(event) => update(index, { title: event.target.value })} required />
          </label>
          <label className={LABEL_CLASS}>Focus area (optional)
            <input className={INPUT_CLASS} value={programme.focusArea} onChange={(event) => update(index, { focusArea: event.target.value })} />
          </label>
          <label className={LABEL_CLASS}>Description (optional)
            <textarea className={INPUT_CLASS} rows={2} value={programme.description} onChange={(event) => update(index, { description: event.target.value })} />
          </label>
          <label className={LABEL_CLASS}>Learning outcomes (one per line)
            <textarea className={INPUT_CLASS} rows={2} value={arrayToLines(programme.outcomes)} onChange={(event) => update(index, { outcomes: event.target.value.split('\n') })} />
          </label>
          <div className="flex flex-wrap gap-2">
            <button className="jgi-admin-secondary" type="button" disabled={index === 0} aria-label={`Move programme ${index + 1} up`} onClick={() => move(index, -1)}>Move up</button>
            <button className="jgi-admin-secondary" type="button" disabled={index === programmes.length - 1} aria-label={`Move programme ${index + 1} down`} onClick={() => move(index, 1)}>Move down</button>
            <button className="jgi-admin-secondary" type="button" aria-label={`Remove programme ${index + 1}`} onClick={() => onChange(programmes.filter((entry) => entry.id !== programme.id))}>Remove</button>
          </div>
        </div>
      ))}
      <button className="jgi-admin-secondary" type="button" onClick={() => onChange([
        ...programmes,
        { id: crypto.randomUUID(), title: '', focusArea: '', description: '', outcomes: [] },
      ])}>Add programme</button>
      <div className="border border-jain-border bg-jain-bone p-4">
        <h3 className="font-semibold text-jain-navy">Public preview</h3>
        {programmes.length > 0 ? (
          <ol className="ml-5 list-decimal">
            {programmes.map(({ id, title, focusArea, description, outcomes }) => (
              <li key={id} className="mt-2">
                <strong>{title.trim() || 'Untitled programme'}</strong>
                {focusArea.trim() && <p className="text-sm text-jain-muted">{focusArea}</p>}
                {description.trim() && <p className="text-sm">{description}</p>}
                {outcomes.some((outcome) => outcome.trim()) && (
                  <ul className="ml-5 list-disc text-sm">
                    {outcomes.filter((outcome) => outcome.trim()).map((outcome, index) => <li key={index}>{outcome}</li>)}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        ) : <p>No programmes in this draft.</p>}
      </div>
    </fieldset>
  );
}

export function BbaContentEditor({
  value,
  onChange,
}: {
  value: BbaContentSettings;
  onChange: (next: BbaContentSettings) => void;
}) {
  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className={LABEL_CLASS}>Program Name
            <input
              className={INPUT_CLASS}
              value={value.programName}
              onChange={(e) => onChange({ ...value, programName: e.target.value })}
            />
          </label>
        </div>
        <div>
          <label className={LABEL_CLASS}>Degree Awarded
            <input
              className={INPUT_CLASS}
              value={value.degreeAwarded}
              onChange={(e) => onChange({ ...value, degreeAwarded: e.target.value })}
            />
          </label>
        </div>
        <div>
          <label className={LABEL_CLASS}>Duration
            <input
              className={INPUT_CLASS}
              value={value.duration}
              onChange={(e) => onChange({ ...value, duration: e.target.value })}
            />
          </label>
        </div>
        <div>
          <label className={LABEL_CLASS}>Affiliating University
            <input
              className={INPUT_CLASS}
              value={value.affiliatingUniversity}
              onChange={(e) => onChange({ ...value, affiliatingUniversity: e.target.value })}
            />
          </label>
        </div>
        <div className="md:col-span-2">
          <label className={LABEL_CLASS}>HOD Welcome Video URL
            <input
              className={INPUT_CLASS}
              value={value.hodVideoUrl}
              onChange={(e) => onChange({ ...value, hodVideoUrl: e.target.value })}
            />
          </label>
        </div>
      </div>

      <div>
        <label className={LABEL_CLASS}>Program Overview
          <textarea
            rows={3}
            className={INPUT_CLASS}
            value={value.overview}
            onChange={(e) => onChange({ ...value, overview: e.target.value })}
          />
        </label>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className={LABEL_CLASS}>Program Objectives (one per line)
            <textarea
              rows={5}
              className={INPUT_CLASS}
              value={arrayToLines(value.objectives)}
              onChange={(e) => onChange({ ...value, objectives: linesToArray(e.target.value) })}
            />
          </label>
        </div>
        <div>
          <label className={LABEL_CLASS}>Program Outcomes (one per line)
            <textarea
              rows={5}
              className={INPUT_CLASS}
              value={arrayToLines(value.outcomes)}
              onChange={(e) => onChange({ ...value, outcomes: linesToArray(e.target.value) })}
            />
          </label>
        </div>
      </div>

      <ValueEnhancementEditor
        programmes={value.valueEnhancementPrograms ?? []}
        onChange={(valueEnhancementPrograms) => onChange({ ...value, valueEnhancementPrograms })}
      />

      <div>
        <label className={LABEL_CLASS}>Assessment Structure
          <textarea
            rows={2}
            className={INPUT_CLASS}
            value={value.assessmentStructure}
            onChange={(e) => onChange({ ...value, assessmentStructure: e.target.value })}
          />
        </label>
      </div>
    </div>
  );
}

export function PlacementsContentEditor({
  value,
  onChange,
}: {
  value: PlacementsContentSettings;
  onChange: (next: PlacementsContentSettings) => void;
}) {
  return (
    <div className="space-y-5">
      <div>
        <label className={LABEL_CLASS}>Placement Cell Overview
          <textarea
            rows={3}
            className={INPUT_CLASS}
            value={value.cellOverview}
            onChange={(e) => onChange({ ...value, cellOverview: e.target.value })}
          />
        </label>
      </div>
      <div>
        <label className={LABEL_CLASS}>Internship Support
          <textarea
            rows={3}
            className={INPUT_CLASS}
            value={value.internshipSupport}
            onChange={(e) => onChange({ ...value, internshipSupport: e.target.value })}
          />
        </label>
      </div>
      <div>
        <label className={LABEL_CLASS}>Connect-to-Careers Highlight
          <textarea
            rows={2}
            className={INPUT_CLASS}
            value={value.connectToCareersHighlight}
            onChange={(e) =>
              onChange({ ...value, connectToCareersHighlight: e.target.value })
            }
          />
        </label>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-bold text-jain-navy">Student & Alumni Testimonials</h3>
        {value.testimonials.map((t, idx) => (
          <div
            key={t.id || idx}
            className="space-y-2 border border-slate-200 bg-slate-50 p-4"
          >
            <div className="grid gap-2 md:grid-cols-4">
              <input
                className={INPUT_CLASS}
                placeholder="Student Name"
                value={t.name}
                onChange={(e) => {
                  const testimonials = value.testimonials.map((item, i) =>
                    i === idx ? { ...item, name: e.target.value } : item,
                  );
                  onChange({ ...value, testimonials });
                }}
              />
              <input
                className={INPUT_CLASS}
                placeholder="Batch"
                value={t.batch}
                onChange={(e) => {
                  const testimonials = value.testimonials.map((item, i) =>
                    i === idx ? { ...item, batch: e.target.value } : item,
                  );
                  onChange({ ...value, testimonials });
                }}
              />
              <input
                className={INPUT_CLASS}
                placeholder="Role"
                value={t.role}
                onChange={(e) => {
                  const testimonials = value.testimonials.map((item, i) =>
                    i === idx ? { ...item, role: e.target.value } : item,
                  );
                  onChange({ ...value, testimonials });
                }}
              />
              <div className="flex gap-2">
                <input
                  className={INPUT_CLASS}
                  placeholder="Company"
                  value={t.company}
                  onChange={(e) => {
                    const testimonials = value.testimonials.map((item, i) =>
                      i === idx ? { ...item, company: e.target.value } : item,
                    );
                    onChange({ ...value, testimonials });
                  }}
                />
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...value,
                      testimonials: value.testimonials.filter((_, i) => i !== idx),
                    })
                  }
                  className="border border-red-200 bg-white px-2.5 text-red-600 hover:bg-red-50"
                  aria-label="Remove testimonial"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
            <textarea
              rows={2}
              className={INPUT_CLASS}
              placeholder="Quote"
              value={t.quote}
              onChange={(e) => {
                const testimonials = value.testimonials.map((item, i) =>
                  i === idx ? { ...item, quote: e.target.value } : item,
                );
                onChange({ ...value, testimonials });
              }}
            />
          </div>
        ))}
        <button
          type="button"
          onClick={() =>
            onChange({
              ...value,
              testimonials: [
                ...value.testimonials,
                {
                  id: `t-${Date.now()}`,
                  name: '',
                  batch: '',
                  role: '',
                  company: '',
                  quote: '',
                },
              ],
            })
          }
          className="inline-flex items-center gap-1.5 border border-jain-blue px-3 py-1.5 text-xs font-semibold text-jain-blue hover:bg-jain-ice"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add Testimonial</span>
        </button>
      </div>
    </div>
  );
}
