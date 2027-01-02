export type DocumentCategory =
  | 'eoa'
  | 'affiliation'
  | 'disclosure'
  | 'audit'
  | 'policy'
  | 'syllabus'
  | 'brochure'
  | 'calendar'
  | 'committee';

export type DocumentStatus = 'published' | 'pending_upload';

export type NoticeEventType = 'notice' | 'event' | 'circular' | 'achievement';

export type GrievanceCategory =
  | 'Academic'
  | 'Ragging'
  | 'Harassment'
  | 'Fee'
  | 'Infrastructure'
  | 'Other';

export type GrievanceSubmitterType = 'Student' | 'Faculty' | 'Parent' | 'Staff';

export type GrievanceStatus = 'Submitted' | 'Under Review' | 'Resolved';

export type EnquiryStatus = 'New' | 'Contacted' | 'Converted' | 'Closed';

export interface InstitutionSettings {
  name: string;
  shortName: string;
  trustName: string;
  affiliation: string;
  recognition: string;
  aictePermanentId: string;
  aisheCode: string;
  campusName: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  landline: string;
  admissionsPhones: string[];
  emails: string[];
  visitingHours: string;
  website: string;
  mapEmbedUrl: string;
  aicteFeedbackUrl: string;
  antiRaggingHelpline: string;
  antiRaggingPortalUrl: string;
  brochureUrl: string;
  instagramUrl?: string;
  facebookName?: string;
}

export interface HeroSettings {
  badge: string;
  headline: string;
  highlightText: string;
  subheadline: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  heroImageUrl: string;
}

export interface StatItem {
  label: string;
  value: string;
  sublabel: string;
}

export interface FeeRow {
  component: string;
  year1: string;
  year2: string;
  year3: string;
  notes?: string;
}

export interface FeeSettings {
  academicYear: string;
  sanctionedIntake: string;
  rows: FeeRow[];
  refundPolicyTitle: string;
  refundPolicySummary: string;
  refundSlabs: Array<{
    pointOfTime: string;
    refundPercentage: string;
  }>;
  note: string;
}

export interface InfrastructureMetric {
  label: string;
  value: string;
  category: 'academic' | 'computing' | 'library' | 'accessibility' | 'campus';
  detail: string;
}

export interface InfrastructureSettings {
  campusArea: string;
  builtUpArea: string;
  metrics: InfrastructureMetric[];
  barrierFreeNote: string;
}

export interface AdmissionStep {
  stepNumber: number;
  title: string;
  description: string;
}

export interface AdmissionsSettings {
  academicYear: string;
  eligibility: string;
  duration: string;
  mediumOfInstruction: string;
  partILanguages: string[];
  requiredDocuments: string[];
  steps: AdmissionStep[];
  academicCalendarNote: string;
}

export interface DisclosureSection {
  sectionNumber: number;
  title: string;
  summary: string;
  status: 'verified' | 'pending_upload' | 'editable_via_admin';
  details: Array<{
    label: string;
    value: string;
  }>;
  linkHref?: string;
  linkLabel?: string;
}

export interface DisclosureMetaSettings {
  lastUpdated: string;
  aicteApprovalStatus: string;
  eoaYear: string;
  kudAffiliationStatus: string;
  sections: DisclosureSection[];
}

export interface LeadershipMessage {
  id: string;
  name: string;
  role: string;
  organization: string;
  photoUrl?: string;
  quote: string;
  message: string;
}

export interface OrgChartNode {
  title: string;
  holder: string;
  reportsTo?: string;
}

export interface AboutContentSettings {
  overview: string;
  jgiLegacy: string;
  vision: string;
  mission: string[];
  campusProfile: string;
  leadershipMessages: LeadershipMessage[];
  orgChart: OrgChartNode[];
}

export interface ValueEnhancementProgram {
  id: string;
  title: string;
  focusArea: string;
  description: string;
  outcomes: string[];
}

export interface BbaContentSettings {
  programName: string;
  degreeAwarded: string;
  duration: string;
  affiliatingUniversity: string;
  overview: string;
  hodVideoUrl: string;
  objectives: string[];
  outcomes: string[];
  valueEnhancementPrograms: ValueEnhancementProgram[];
  pedagogy: Array<{
    title: string;
    description: string;
  }>;
  assessmentStructure: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  batch: string;
  role: string;
  company: string;
  quote: string;
}

export interface PlacementsContentSettings {
  cellOverview: string;
  internshipSupport: string;
  connectToCareersHighlight: string;
  testimonials: TestimonialItem[];
}

export interface SiteSettingsMap {
  institution: InstitutionSettings;
  hero: HeroSettings;
  stats: StatItem[];
  fees: FeeSettings;
  infrastructure: InfrastructureSettings;
  admissions: AdmissionsSettings;
  disclosure_meta: DisclosureMetaSettings;
  about_content: AboutContentSettings;
  bba_content: BbaContentSettings;
  placements_content: PlacementsContentSettings;
}

export type SiteSettingsKey = keyof SiteSettingsMap;

export interface FacultyMember {
  id: string;
  name: string;
  designation: string;
  qualification: string;
  specialization: string | null;
  experience_years: number | null;
  corporate_experience_years?: number | null;
  academic_experience_years?: number | null;
  joining_date: string | null;
  aicte_id: string | null;
  email: string | null;
  photo_url: string | null;
  cv_pdf_url: string | null;
  is_hod: boolean;
  sort_order: number;
  is_active: boolean;
}

export interface CommitteeMember {
  id: string;
  committee_id: string;
  name: string;
  role: string;
  designation: string;
  phone: string | null;
  email: string | null;
  sort_order: number;
}

export interface CommitteeRecord {
  id: string;
  slug: string;
  name: string;
  short_name: string | null;
  description: string;
  helpline: string | null;
  ombudsman_info: string | null;
  nodal_officer: string | null;
  nodal_email: string | null;
  nodal_phone: string | null;
  external_url: string | null;
  sort_order: number;
  is_active: boolean;
}

export interface CommitteeWithMembers extends CommitteeRecord {
  members: CommitteeMember[];
  documents: DocumentRecord[];
}

export interface DocumentRecord {
  id: string;
  title: string;
  category: DocumentCategory;
  committee_id: string | null;
  academic_year: string;
  file_url: string | null;
  status: DocumentStatus;
  notes: string | null;
  published_at: string;
  is_active: boolean;
}

export interface BbaSubject {
  code: string;
  name: string;
  category: 'Core' | 'Language' | 'Elective' | 'Skill Enhancement' | 'Specialisation' | 'Compulsory' | 'Project';
  credits?: number;
}

export interface BbaSemester {
  id: string;
  semester_number: number;
  title: string;
  credits: number | null;
  subjects: BbaSubject[];
}

export interface Recruiter {
  id: string;
  name: string;
  sector: string | null;
  logo_url: string | null;
  website_url: string | null;
  sort_order: number;
  is_active: boolean;
}

export interface PlacementStat {
  id: string;
  academic_year: string;
  label: string;
  value: string;
  note: string | null;
  sort_order: number;
  is_active: boolean;
}

export interface GalleryPhoto {
  id: string;
  album_id: string;
  image_url: string;
  caption: string | null;
  sort_order: number;
}

export interface GalleryAlbum {
  id: string;
  slug: string;
  title: string;
  category: string;
  event_date: string | null;
  description: string | null;
  cover_image_url: string;
  sort_order: number;
  is_active: boolean;
}

export interface GalleryAlbumWithPhotos extends GalleryAlbum {
  photos: GalleryPhoto[];
}

export interface NoticeEvent {
  id: string;
  title: string;
  type: NoticeEventType;
  date: string;
  summary: string;
  link_url: string | null;
  is_pinned: boolean;
  is_active: boolean;
}

export interface GrievanceRecord {
  id: string;
  ticket_id: string;
  category: GrievanceCategory;
  submitter_type: GrievanceSubmitterType;
  name: string | null;
  email: string | null;
  phone: string | null;
  roll_no: string | null;
  is_anonymous: boolean;
  subject: string;
  description: string;
  attachment_path: string | null;
  attachment_name: string | null;
  status: GrievanceStatus;
  resolution_note: string | null;
  created_at: string;
  updated_at: string;
}

export interface EnquiryRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string | null;
  qualification: string | null;
  message: string | null;
  status: EnquiryStatus;
  created_at: string;
}

export interface SeedData {
  siteSettings: SiteSettingsMap;
  faculty: FacultyMember[];
  committees: CommitteeWithMembers[];
  documents: DocumentRecord[];
  bbaSemesters: BbaSemester[];
  recruiters: Recruiter[];
  placementStats: PlacementStat[];
  galleryAlbums: GalleryAlbumWithPhotos[];
  noticesEvents: NoticeEvent[];
}
