import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  DEFAULT_FAQS,
  DEFAULT_FOUNDER_MEDIA,
  DEFAULT_POLICIES,
  DEFAULT_RESOURCES,
  DEFAULT_SITE_SETTINGS,
  FOUNDATIONAL_COURSES,
  ONBOARDING_CHECKLIST_ITEMS,
} from '../data/curriculum';
import { EMPTY_PHONE_BOUNDARIES } from '../data/knowledgePack';
import {
  OperationType,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
} from '../lib/firebase';
import { isSafeDisplayUrl } from '../lib/imageAutoscale';
import {
  AuditLogRecord,
  CourseItem,
  FaqItem,
  KnowledgeEntry,
  LearnerProfile,
  MediaAssetItem,
  MwfSessionState,
  NewsBulletin,
  OnboardingInquiryRecord,
  OnboardingProfile,
  PageId,
  PolicyItem,
  PortalTabId,
  ProgrammeSnapshotRecord,
  ResourceItem,
  RssSourceInfo,
  SanitizedRssItem,
  SiteSettings,
  StudyDayKey,
  SupportMessage,
  SupportThread,
  TerminalNoteItem,
  ThemeMode,
} from '../types/programme';
import { where } from 'firebase/firestore';

export interface AdminUserRecord {
  uid: string;
  email: string;
  role: 'admin';
  addedAt: string;
  addedBy: string;
}

export interface PhoneBoundariesData {
  canDo: { title: string; detail: string }[];
  cannotDo: { title: string; detail: string }[];
}

interface StudyContextValue {
  // Navigation
  page: PageId;
  selectedCourseCode: string | null;
  portalTab: PortalTabId;
  setPortalTab: (tab: PortalTabId) => void;
  navigate: (
    nextPage: PageId,
    courseCode?: string | null,
    nextPortalTab?: PortalTabId
  ) => void;

  // Theme, Lite Mode & Termux Matrix
  theme: ThemeMode;
  toggleTheme: () => void;
  setThemeMode: (next: ThemeMode) => void;
  cycleTheme: () => void;
  liteMode: boolean;
  toggleLiteMode: () => void;
  matrixPaused: boolean;
  toggleMatrixPaused: () => void;

  // Auth, Learner Approval & Admin status
  authReady: boolean;
  user: User | null;
  resolvedUserEmail: string;
  isAdmin: boolean;
  learnerProfile: LearnerProfile | null;
  loadingLearnerProfile: boolean;
  isApprovedLearner: boolean;
  authError: string;
  signInWithGoogle: () => Promise<void>;
  switchGoogleAccount: () => Promise<void>;
  signOutUser: () => Promise<void>;
  submitLearnerConsent: (input: {
    handle: string;
    device: string;
    startingCourse: string;
    studyGoal: string;
  }) => Promise<void>;

  // Programme data
  siteSettings: SiteSettings;
  cloudSyncedSettings: boolean;
  loadingContent: boolean;
  courses: CourseItem[];
  resources: ResourceItem[];
  faqs: FaqItem[];
  policies: PolicyItem[];
  knowledgeEntries: KnowledgeEntry[];
  newsBulletins: NewsBulletin[];
  phoneBoundaries: PhoneBoundariesData;
  loadingStudentLibrary: boolean;
  studentLibraryError: string;
  rssPreviewItems: SanitizedRssItem[];
  rssPreviewStatus: 'loading' | 'ready' | 'fallback';
  rssFeedItems: SanitizedRssItem[];
  rssSources: RssSourceInfo[];
  rssFeedStatus: 'idle' | 'loading' | 'live' | 'fallback' | 'locked';
  rssFeedNote: string;
  refreshRssPreview: () => Promise<void>;
  refreshProtectedRssFeed: (source?: string, topic?: string) => Promise<void>;
  mediaAssets: MediaAssetItem[];
  founderGallery: MediaAssetItem[];
  activeBackgroundUrl: string;
  syncError: string;
  refreshPublicData: () => Promise<void>;

  // Support Team Inbox & System Notifications (Student Portal & Admin Support Desk)
  supportThread: SupportThread | null;
  supportMessages: SupportMessage[];
  sendLearnerSupportMessage: (body: string) => Promise<void>;
  markLearnerSupportRead: () => Promise<void>;

  // Student progress (local + cross-device cloud sync when signed in)
  completedMilestones: Record<string, boolean>;
  completedModules: Record<string, boolean>;
  activeCourseCode: string;
  activeModuleIndex: number;
  lastPortalTab: PortalTabId;
  lastActiveDevice: string;
  toggleMilestone: (courseCode: string, milestoneId: string) => void;
  toggleCourseModule: (courseCode: string, moduleIndex: number) => void;
  setActiveStudyPointer: (
    courseCode: string,
    moduleIndex: number,
    nextPortalTab?: PortalTabId
  ) => void;
  getCourseProgress: (courseCode: string) => { completed: number; total: number };
  totalMilestonesProgress: { completed: number; total: number; percent: number };
  mwfSessions: Record<StudyDayKey, MwfSessionState>;
  updateMwfSession: (day: StudyDayKey, patch: Partial<MwfSessionState>) => void;
  onboardingChecklist: Record<string, boolean>;
  toggleOnboardingCheck: (id: string) => void;
  allChecklistConfirmed: boolean;
  onboardingProfile: OnboardingProfile | null;
  saveOnboardingProfile: (
    profile: Omit<OnboardingProfile, 'submittedAt'>,
    alsoSubmitToCoordinators?: boolean,
    honeypotValue?: string
  ) => Promise<void>;
  resetOnboardingProfile: () => void;
  resetAllStudyProgress: () => void;
  exportStudyLog: () => void;

  // Interactive Terminal history & notes (cloud-saved ONLY when user && isApprovedLearner)
  terminalHistory: string[];
  terminalNotes: TerminalNoteItem[];
  recordTerminalCommand: (cmd: string) => void;
  addTerminalNote: (text: string) => void;
  deleteTerminalNote: (id: string) => void;
  clearTerminalHistory: () => void;

  // Admin CRUD operations (all synced live to Firestore + audited)
  saveSiteSettings: (
    patch: Partial<Omit<SiteSettings, 'updatedAt' | 'updatedBy'>>
  ) => Promise<void>;
  upsertCourse: (course: CourseItem) => Promise<void>;
  batchUpsertCourses: (items: Partial<CourseItem>[]) => Promise<number>;
  deleteCourse: (courseCode: string) => Promise<void>;
  upsertResource: (resource: ResourceItem) => Promise<void>;
  deleteResource: (resourceId: string) => Promise<void>;
  upsertFaq: (faq: FaqItem) => Promise<void>;
  deleteFaq: (faqId: string) => Promise<void>;
  upsertPolicy: (policy: PolicyItem) => Promise<void>;
  deletePolicy: (policyId: string) => Promise<void>;
  upsertKnowledgeEntry: (entry: KnowledgeEntry) => Promise<void>;
  deleteKnowledgeEntry: (entryId: string) => Promise<void>;
  upsertNewsBulletin: (bulletin: NewsBulletin) => Promise<void>;
  deleteNewsBulletin: (bulletinId: string) => Promise<void>;
  createMediaAsset: (
    asset: Omit<MediaAssetItem, 'id' | 'createdAt' | 'createdBy'> & { id?: string }
  ) => Promise<MediaAssetItem>;
  updateMediaAsset: (
    assetId: string,
    patch: Partial<Pick<MediaAssetItem, 'label' | 'caption' | 'order'>>
  ) => Promise<void>;
  deleteMediaAsset: (assetId: string) => Promise<void>;
  syncAllDefaultsToCloud: () => Promise<void>;
  exportProgrammeBackupJson: () => void;
  restoreProgrammeBackupJson: (jsonText: string) => Promise<{
    restoredCounts: {
      courses: number;
      resources: number;
      faqs: number;
      policies: number;
      knowledgeEntries: number;
      newsBulletins: number;
    };
  }>;

  // Admin-only learners, support desk, snapshots, inquiries, co-admin management & audit log
  allLearnerProfiles: LearnerProfile[];
  adminUpdateLearnerApproval: (
    uid: string,
    patch: {
      approved: boolean;
      paymentConfirmed: boolean;
      approvedCourses: string[];
      supportStatusNote: string;
    }
  ) => Promise<void>;
  adminUpdateLearnerProfile: (
    uid: string,
    patch: {
      handle: string;
      device: string;
      startingCourse: string;
      studyGoal: string;
      approved?: boolean;
      paymentConfirmed?: boolean;
      approvedCourses?: string[];
      supportStatusNote?: string;
    }
  ) => Promise<void>;
  allSupportThreads: SupportThread[];
  adminSendSupportReply: (
    learnerUid: string,
    body: string,
    category?: 'message' | 'system_update' | 'notification'
  ) => Promise<void>;
  snapshots: ProgrammeSnapshotRecord[];
  saveProgrammeSnapshot: (label: string) => Promise<void>;
  rollbackProgrammeSnapshot: (snapshotId: string) => Promise<void>;
  deleteProgrammeSnapshot: (snapshotId: string) => Promise<void>;
  inquiries: OnboardingInquiryRecord[];
  updateInquiryStatus: (
    inquiryId: string,
    status: OnboardingInquiryRecord['status']
  ) => Promise<void>;
  deleteInquiry: (inquiryId: string) => Promise<void>;
  adminUsers: AdminUserRecord[];
  addAdminUser: (uid: string, email: string) => Promise<void>;
  removeAdminUser: (uid: string) => Promise<void>;
  auditLogs: AuditLogRecord[];
}

export const AUTHORIZED_ADMIN_EMAILS = [
  'theodouglasjr@gmail.com',
  'jadaistudios.offcll@gmail.com',
] as const;

export function getUserResolvedEmail(user: User | null | undefined): string {
  if (!user) return '';
  const candidate =
    user.email ||
    user.providerData?.find((p) => Boolean(p?.email))?.email ||
    '';
  return candidate.trim().toLowerCase();
}

export function isVerifiedGoogleSession(user: User | null | undefined): boolean {
  if (!user) return false;
  if (user.emailVerified) return true;
  return Boolean(
    user.providerData?.some(
      (p) => p?.providerId === 'google.com' && Boolean(p?.email)
    )
  );
}

export function isAuthorizedAdminEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  return (AUTHORIZED_ADMIN_EMAILS as readonly string[]).includes(
    email.trim().toLowerCase()
  );
}

const STORAGE_KEY_STATE = 'dias_foundation_study_v2';
const LEGACY_STORAGE_KEY_STATE = 'ethq_foundation_study_v2';
const STORAGE_KEY_THEME = 'dias_theme';
const STORAGE_KEY_LITE_MODE = 'dias_lite_mode_v2';
const STORAGE_KEY_MATRIX_PAUSED = 'dias_matrix_paused';
const STORAGE_KEY_INQUIRY_COOLDOWN = 'dias_inquiry_last_ms';
const STORAGE_KEY_PUBLIC_CACHE = 'dias_public_content_cache_v6';
const PUBLIC_CACHE_TTL_MS = 60_000;

function sanitizeLegacySiteSettings(raw: Partial<SiteSettings>): Partial<SiteSettings> {
  const next: Partial<SiteSettings> = { ...raw };
  if (
    typeof next.cohortBanner === 'string' &&
    (/CS101 completed/i.test(next.cohortBanner) ||
      /current group/i.test(next.cohortBanner) ||
      /current cohort/i.test(next.cohortBanner) ||
      /no live classes scheduled/i.test(next.cohortBanner) ||
      /Admin/i.test(next.cohortBanner))
  ) {
    next.cohortBanner = DEFAULT_SITE_SETTINGS.cohortBanner;
  }
  if (
    typeof next.weeklyAnnouncement === 'string' &&
    (/LAB05 bundle correction/i.test(next.weeklyAnnouncement) ||
      /Active Focus: CS102/i.test(next.weeklyAnnouncement))
  ) {
    next.weeklyAnnouncement = DEFAULT_SITE_SETTINGS.weeklyAnnouncement;
  }
  if (
    typeof next.discordCountNote === 'string' &&
    /Admin\s+confirmation/i.test(next.discordCountNote)
  ) {
    next.discordCountNote = DEFAULT_SITE_SETTINGS.discordCountNote;
  }
  if (
    typeof next.relationshipStatement === 'string' &&
    (/operated by Jadai Studios/i.test(next.relationshipStatement) ||
      /ETHQ\s+and\s+DIAS\s+remain\s+separate/i.test(next.relationshipStatement))
  ) {
    next.relationshipStatement = DEFAULT_SITE_SETTINGS.relationshipStatement;
  }
  if (
    typeof next.founderName === 'string' &&
    (/ETHQ/i.test(next.founderName) ||
      /Jadai\s*Studios/i.test(next.founderName) ||
      /DIAS Foundation Leadership & Founder/i.test(next.founderName))
  ) {
    next.founderName = DEFAULT_SITE_SETTINGS.founderName;
  }
  if (
    typeof next.founderBio === 'string' &&
    (/ETHQ/i.test(next.founderBio) ||
      /Jadai\s*Studios/i.test(next.founderBio) ||
      /Editable placeholder/i.test(next.founderBio) ||
      /Admin Studio/i.test(next.founderBio))
  ) {
    next.founderBio = DEFAULT_SITE_SETTINGS.founderBio;
  }
  return next;
}

const DEFAULT_MWF_SESSIONS: Record<StudyDayKey, MwfSessionState> = {
  monday: { completed: false, focusCourse: 'CS101', notes: '' },
  wednesday: { completed: false, focusCourse: 'CS101', notes: '' },
  friday: { completed: false, focusCourse: 'CS101', notes: '' },
};

function detectClientDeviceLabel(): string {
  if (typeof navigator === 'undefined') return 'Web Browser';
  const ua = navigator.userAgent || '';
  if (/Android/i.test(ua)) return 'Android Mobile';
  if (/iPhone|iPad|iPod/i.test(ua)) return 'iOS Mobile';
  return 'Desktop / Laptop';
}

interface PersistedStudyState {
  completedMilestones: Record<string, boolean>;
  completedModules: Record<string, boolean>;
  mwfSessions: Record<StudyDayKey, MwfSessionState>;
  activeCourseCode: string;
  activeModuleIndex: number;
  lastPortalTab: PortalTabId;
  lastActiveDevice: string;
  onboardingChecklist: Record<string, boolean>;
  onboardingProfile: OnboardingProfile | null;
  terminalHistory: string[];
  terminalNotes: TerminalNoteItem[];
}

const DEFAULT_PERSISTED_STATE: PersistedStudyState = {
  completedMilestones: {},
  completedModules: {},
  mwfSessions: DEFAULT_MWF_SESSIONS,
  activeCourseCode: 'CS101',
  activeModuleIndex: 0,
  lastPortalTab: 'overview',
  lastActiveDevice: 'Web Browser',
  onboardingChecklist: {},
  onboardingProfile: null,
  terminalHistory: ['help', 'ls', 'whoami'],
  terminalNotes: [],
};

function sanitizeDocId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '-').replace(/-+/g, '-');
  return cleaned.slice(0, 120) || `item-${Date.now()}`;
}

function parseHashRoute(): {
  page: PageId;
  courseCode: string | null;
  portalTab: PortalTabId;
} {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return { page: 'home', courseCode: null, portalTab: 'overview' };
  const parts = raw.split('/').filter(Boolean);
  const head = (parts[0] || '').toLowerCase();
  if (head === 'about') return { page: 'about', courseCode: null, portalTab: 'overview' };
  if (head === 'foundation' || head === 'courses') {
    const code = parts[1] ? decodeURIComponent(parts[1]).toUpperCase() : null;
    return { page: 'foundation', courseCode: code, portalTab: 'overview' };
  }
  if (head === 'experience' || head === 'resources') {
    return { page: 'experience', courseCode: null, portalTab: 'overview' };
  }
  if (head === 'discover') {
    return { page: 'discover', courseCode: null, portalTab: 'overview' };
  }
  if (head === 'promotion' || head === 'marketing' || head === 'partners') {
    return { page: 'promotion', courseCode: null, portalTab: 'overview' };
  }
  if (head === 'enquiries' || head === 'community') {
    return { page: 'enquiries', courseCode: null, portalTab: 'overview' };
  }
  if (head === 'portal') {
    const sub = (parts[1] || 'overview').toLowerCase();
    const validTabs: PortalTabId[] = ['overview', 'knowledge', 'phone', 'rss', 'support'];
    return {
      page: 'portal',
      courseCode: null,
      portalTab: validTabs.includes(sub as PortalTabId)
        ? (sub as PortalTabId)
        : 'overview',
    };
  }
  // Legacy restricted URLs route strictly to the Student Portal gate
  if (head === 'knowledge') {
    return { page: 'portal', courseCode: null, portalTab: 'knowledge' };
  }
  if (head === 'phone') {
    return { page: 'portal', courseCode: null, portalTab: 'phone' };
  }
  if (head === 'policies') {
    return { page: 'policies', courseCode: null, portalTab: 'overview' };
  }
  if (head === 'admin') {
    return { page: 'admin', courseCode: null, portalTab: 'overview' };
  }
  return { page: 'home', courseCode: null, portalTab: 'overview' };
}

function buildHash(
  page: PageId,
  courseCode?: string | null,
  portalTab?: PortalTabId
): string {
  if (page === 'home') return '#/';
  if (page === 'foundation' && courseCode) {
    return `#/foundation/${encodeURIComponent(courseCode)}`;
  }
  if (page === 'portal' && portalTab && portalTab !== 'overview') {
    return `#/portal/${encodeURIComponent(portalTab)}`;
  }
  return `#/${page}`;
}

function cleanLegacyText(value: string | undefined, replacement: string): string {
  if (!value) return replacement;
  if (
    /LAB05|Completed by current group|Completed by current cohort|Current study focus|Current Cohort|awaiting file supply|Editable placeholder|Admin Tracker/i.test(
      value
    )
  ) {
    return replacement;
  }
  return value;
}

function normalizeCourseDoc(id: string, raw: Partial<CourseItem>): CourseItem {
  const fallback = FOUNDATIONAL_COURSES.find((c) => c.code === (raw.code || id));
  const rawNotice = raw.specialNotice || fallback?.specialNotice;
  const specialNotice =
    rawNotice && /LAB05|correction/i.test(rawNotice) ? undefined : rawNotice;
  const rawAssets = Array.isArray(raw.packageAssets)
    ? raw.packageAssets
    : fallback?.packageAssets ?? [];
  const packageAssets = rawAssets.map((asset) => ({
    ...asset,
    filenameSlot: cleanLegacyText(asset.filenameSlot, 'Provided in Student Portal'),
    formatNote: cleanLegacyText(asset.formatNote, 'Available to approved students'),
  }));
  const fallbackLabel = fallback?.cohortStatusLabel || 'Foundation Stage';
  return {
    code: (raw.code || id).slice(0, 24),
    order: Number(raw.order ?? fallback?.order ?? 1),
    title: raw.title || fallback?.title || id,
    cohortStatus: raw.cohortStatus || fallback?.cohortStatus || 'upcoming',
    cohortStatusLabel: cleanLegacyText(raw.cohortStatusLabel, fallbackLabel) || fallbackLabel,
    packageStatus: specialNotice
      ? 'correction_pending_integration'
      : 'hosting_granted_file_list_pending',
    packageStatusNote: cleanLegacyText(
      raw.packageStatusNote,
      fallback?.packageStatusNote || 'Student Portal & ETHQ Discord'
    ),
    summary: raw.summary || fallback?.summary || '',
    systemsFocus: raw.systemsFocus || fallback?.systemsFocus || '',
    objectives: Array.isArray(raw.objectives)
      ? raw.objectives
      : fallback?.objectives ?? [],
    modules: Array.isArray(raw.modules) ? raw.modules : fallback?.modules ?? [],
    exercises: Array.isArray(raw.exercises) ? raw.exercises : fallback?.exercises ?? [],
    assessments: Array.isArray(raw.assessments)
      ? raw.assessments
      : fallback?.assessments ?? [],
    tools: Array.isArray(raw.tools) ? raw.tools : fallback?.tools ?? [],
    version: raw.version || fallback?.version || 'v1.0',
    completionInfo: cleanLegacyText(
      raw.completionInfo,
      fallback?.completionInfo ||
        'Tracked via personal Student Portal milestones and guided exercises.'
    ),
    safePracticeScope: raw.safePracticeScope || fallback?.safePracticeScope || '',
    discordRoutingNote: raw.discordRoutingNote || fallback?.discordRoutingNote || '',
    packageAssets,
    milestones: Array.isArray(raw.milestones)
      ? raw.milestones
      : fallback?.milestones ?? [],
    specialNotice: specialNotice || undefined,
    publishState: raw.publishState === 'draft' ? 'draft' : 'published',
    updatedAt: raw.updatedAt || '',
  };
}

function normalizeResourceDoc(id: string, raw: Partial<ResourceItem>): ResourceItem {
  return {
    id,
    code: raw.code || id,
    title: raw.title || 'Untitled Resource',
    category: raw.category || 'guides',
    categoryLabel: raw.categoryLabel || 'Study Guide',
    week: raw.week || 'Week 1',
    resourceType: raw.resourceType || raw.categoryLabel || 'Study Guide',
    source: raw.source || 'DIAS Study Pack',
    version: raw.version || 'v1.0',
    publishedDate: cleanLegacyText(raw.publishedDate, 'Foundation Sequence'),
    accessLevel: raw.accessLevel || 'Public',
    verifiedStatus: cleanLegacyText(raw.verifiedStatus, 'Verified resource'),
    pendingNotice: cleanLegacyText(raw.pendingNotice, ''),
    downloadUrl: raw.downloadUrl || '',
    isReady: Boolean(raw.isReady),
    order: Number(raw.order ?? 1),
    publishState: raw.publishState === 'draft' ? 'draft' : 'published',
    updatedAt: raw.updatedAt || '',
  };
}

function serializeCourseForFirestore(course: CourseItem) {
  return {
    code: course.code.slice(0, 24),
    order: Number(course.order) || 1,
    title: course.title.slice(0, 160),
    cohortStatus: course.cohortStatus,
    cohortStatusLabel: course.cohortStatusLabel.slice(0, 80),
    packageStatusNote: course.packageStatusNote.slice(0, 200),
    summary: course.summary.slice(0, 800),
    systemsFocus: course.systemsFocus.slice(0, 800),
    safePracticeScope: course.safePracticeScope.slice(0, 600),
    discordRoutingNote: course.discordRoutingNote.slice(0, 600),
    specialNotice: (course.specialNotice ?? '').slice(0, 800),
    objectives: course.objectives.slice(0, 12).map((s) => s.slice(0, 220)),
    modules: (course.modules ?? []).slice(0, 16).map((s) => s.slice(0, 220)),
    exercises: (course.exercises ?? []).slice(0, 12).map((s) => s.slice(0, 220)),
    assessments: (course.assessments ?? []).slice(0, 12).map((s) => s.slice(0, 220)),
    tools: (course.tools ?? []).slice(0, 12).map((s) => s.slice(0, 120)),
    version: (course.version || 'v1.0').slice(0, 40),
    completionInfo: (course.completionInfo || '').slice(0, 240),
    packageAssets: course.packageAssets.slice(0, 10).map((slot) => ({
      id: slot.id,
      label: slot.label,
      filenameSlot: slot.filenameSlot,
      formatNote: slot.formatNote,
      status: slot.status,
      downloadUrl: slot.downloadUrl ?? '',
    })),
    milestones: course.milestones.slice(0, 12).map((m) => ({
      id: m.id,
      label: m.label,
    })),
    publishState: course.publishState === 'draft' ? 'draft' : 'published',
    updatedAt: new Date().toISOString(),
  };
}

function serializeResourceForFirestore(resource: ResourceItem) {
  return {
    code: resource.code.slice(0, 32),
    title: resource.title.slice(0, 160),
    category: resource.category,
    categoryLabel: resource.categoryLabel.slice(0, 60),
    week: (resource.week || 'Week 1').slice(0, 40),
    resourceType: (resource.resourceType || resource.categoryLabel || 'Guide').slice(0, 60),
    source: (resource.source || 'DIAS Study Pack').slice(0, 120),
    version: (resource.version || 'v1.0').slice(0, 40),
    publishedDate: (resource.publishedDate || 'Independent Sequence').slice(0, 40),
    accessLevel: resource.accessLevel || 'Public',
    verifiedStatus: resource.verifiedStatus.slice(0, 240),
    pendingNotice: resource.pendingNotice.slice(0, 400),
    downloadUrl: (resource.downloadUrl ?? '').slice(0, 500),
    isReady: Boolean(resource.isReady),
    order: Number(resource.order) || 1,
    publishState: resource.publishState === 'draft' ? 'draft' : 'published',
    updatedAt: new Date().toISOString(),
  };
}

function serializeFaqForFirestore(faq: FaqItem) {
  return {
    question: faq.question.slice(0, 240),
    answer: faq.answer.slice(0, 2000),
    category: faq.category.slice(0, 60),
    order: Number(faq.order) || 1,
    updatedAt: new Date().toISOString(),
  };
}

function serializePolicyForFirestore(policy: PolicyItem) {
  return {
    title: policy.title.slice(0, 160),
    summary: policy.summary.slice(0, 400),
    body: policy.body.slice(0, 4000),
    lastReviewed: policy.lastReviewed.slice(0, 64),
    order: Number(policy.order) || 1,
    updatedAt: new Date().toISOString(),
  };
}

function normalizeKnowledgeDoc(
  id: string,
  raw: Partial<KnowledgeEntry>
): KnowledgeEntry {
  const validKinds = ['glossary', 'command', 'tool', 'cheatsheet', 'minilab', 'phone'];
  const kind = validKinds.includes(String(raw.kind))
    ? (raw.kind as KnowledgeEntry['kind'])
    : 'glossary';
  return {
    id,
    kind,
    category: (raw.category || 'Networking').slice(0, 80),
    title: (raw.title || 'Untitled Entry').slice(0, 180),
    summary: (raw.summary || '').slice(0, 1200),
    practicalDetail: (raw.practicalDetail || '').slice(0, 3500),
    commandSyntax: (raw.commandSyntax || '').slice(0, 400),
    argumentsNote: (raw.argumentsNote || '').slice(0, 1200),
    exampleOutput: (raw.exampleOutput || '').slice(0, 1600),
    osSupport: (raw.osSupport || '').slice(0, 240),
    safetyNote: (raw.safetyNote || '').slice(0, 1000),
    officialUrl: (raw.officialUrl || '').slice(0, 400),
    relatedTerms: (raw.relatedTerms || '').slice(0, 300),
    linkedCourses: Array.isArray(raw.linkedCourses)
      ? raw.linkedCourses
          .filter((c): c is string => typeof c === 'string')
          .slice(0, 6)
      : [],
    order: Number(raw.order ?? 1),
    publishState: raw.publishState === 'draft' ? 'draft' : 'published',
    updatedAt: (raw.updatedAt || '').slice(0, 64),
  };
}

function serializeKnowledgeForFirestore(entry: KnowledgeEntry) {
  return {
    kind: entry.kind,
    category: (entry.category || 'Networking').slice(0, 80),
    title: (entry.title || 'Untitled Entry').slice(0, 180),
    summary: (entry.summary || '').slice(0, 1200),
    practicalDetail: (entry.practicalDetail || '').slice(0, 3500),
    commandSyntax: (entry.commandSyntax || '').slice(0, 400),
    argumentsNote: (entry.argumentsNote || '').slice(0, 1200),
    exampleOutput: (entry.exampleOutput || '').slice(0, 1600),
    osSupport: (entry.osSupport || '').slice(0, 240),
    safetyNote: (entry.safetyNote || '').slice(0, 1000),
    officialUrl: (entry.officialUrl || '').slice(0, 400),
    relatedTerms: (entry.relatedTerms || '').slice(0, 300),
    linkedCourses: Array.isArray(entry.linkedCourses)
      ? entry.linkedCourses.map((c) => String(c).slice(0, 24)).slice(0, 6)
      : [],
    order: Number(entry.order) || 1,
    publishState: entry.publishState === 'draft' ? 'draft' : 'published',
    updatedAt: new Date().toISOString(),
  };
}

function normalizeNewsBulletinDoc(
  id: string,
  raw: Partial<NewsBulletin>
): NewsBulletin {
  return {
    id,
    title: (raw.title || 'DIAS Briefing').slice(0, 200),
    category: (raw.category || 'Security Briefing').slice(0, 60),
    summary: (raw.summary || '').slice(0, 1000),
    sourceLabel: (raw.sourceLabel || 'DIAS Foundation').slice(0, 120),
    sourceUrl: (raw.sourceUrl || '').slice(0, 400),
    publishedDate: (raw.publishedDate || 'Active Sequence').slice(0, 64),
    linkedCourse: (raw.linkedCourse || 'CS101').slice(0, 32),
    pinned: Boolean(raw.pinned),
    order: Number(raw.order ?? 1),
    publishState: raw.publishState === 'draft' ? 'draft' : 'published',
    updatedAt: (raw.updatedAt || '').slice(0, 64),
  };
}

function serializeNewsBulletinForFirestore(bulletin: NewsBulletin) {
  return {
    title: (bulletin.title || 'DIAS Briefing').slice(0, 200),
    category: (bulletin.category || 'Security Briefing').slice(0, 60),
    summary: (bulletin.summary || '').slice(0, 1000),
    sourceLabel: (bulletin.sourceLabel || 'DIAS Foundation').slice(0, 120),
    sourceUrl: (bulletin.sourceUrl || '').slice(0, 400),
    publishedDate: (bulletin.publishedDate || 'Active Sequence').slice(0, 64),
    linkedCourse: (bulletin.linkedCourse || 'CS101').slice(0, 32),
    pinned: Boolean(bulletin.pinned),
    order: Number(bulletin.order) || 1,
    publishState: bulletin.publishState === 'draft' ? 'draft' : 'published',
    updatedAt: new Date().toISOString(),
  };
}

function serializeSiteSettingsForFirestore(
  settings: SiteSettings,
  updatedBy: string
) {
  return {
    cohortBanner: settings.cohortBanner.slice(0, 400),
    weeklyAnnouncement: settings.weeklyAnnouncement.slice(0, 400),
    lab05Integrated: Boolean(settings.lab05Integrated),
    relationshipStatement: settings.relationshipStatement.slice(0, 600),
    enrolmentFormUrl: settings.enrolmentFormUrl.slice(0, 500),
    discordInviteUrl: settings.discordInviteUrl.slice(0, 500),
    discordInvitePendingVerify: Boolean(settings.discordInvitePendingVerify),
    discordServerId: settings.discordServerId.slice(0, 64),
    discordMemberCount: Math.max(0, Number(settings.discordMemberCount) || 0),
    discordCountNote: settings.discordCountNote.slice(0, 200),
    discordDescription: settings.discordDescription.slice(0, 600),
    whatsappInviteUrl: settings.whatsappInviteUrl.slice(0, 500),
    whatsappTypeLabel: (settings.whatsappTypeLabel || 'WhatsApp updates group').slice(0, 60),
    whatsappEscalationNumber: (
      settings.whatsappEscalationNumber ||
      DEFAULT_SITE_SETTINGS.whatsappEscalationNumber ||
      '2348127636057'
    ).slice(0, 32),
    internationalFoundingNote: (
      settings.internationalFoundingNote ??
      DEFAULT_SITE_SETTINGS.internationalFoundingNote ??
      ''
    ).slice(0, 600),
    internationalSponsorNote: (
      settings.internationalSponsorNote ??
      DEFAULT_SITE_SETTINGS.internationalSponsorNote ??
      ''
    ).slice(0, 600),
    internationalPartners: (
      settings.internationalPartners ??
      DEFAULT_SITE_SETTINGS.internationalPartners ??
      []
    )
      .slice(0, 8)
      .map((p) => ({
        id: String(p.id || 'partner').slice(0, 64),
        name: String(p.name || 'International Partner').slice(0, 120),
        category: p.category || 'Founding Body',
        region: String(p.region || 'Global').slice(0, 80),
        summary: String(p.summary || '').slice(0, 320),
        websiteUrl: String(p.websiteUrl || '').slice(0, 300),
      })),
    tuitionTiers: (
      settings.tuitionTiers ??
      DEFAULT_SITE_SETTINGS.tuitionTiers ??
      []
    )
      .slice(0, 8)
      .map((tier, idx) => ({
        id: String(tier.id || `tier-${idx + 1}`).slice(0, 64),
        title: String(tier.title || 'Foundation Tier').slice(0, 120),
        badge: String(tier.badge || 'Standard').slice(0, 60),
        priceUsd: String(tier.priceUsd || '$0').slice(0, 40),
        priceLocal: String(tier.priceLocal || '').slice(0, 60),
        cadence: String(tier.cadence || '').slice(0, 120),
        summary: String(tier.summary || '').slice(0, 320),
        features: Array.isArray(tier.features)
          ? tier.features.slice(0, 6).map((f) => String(f).slice(0, 160))
          : [],
        ctaLabel: String(tier.ctaLabel || 'Request Access').slice(0, 80),
        actionType: tier.actionType || 'portal',
      })),
    pricingNote: (
      settings.pricingNote ??
      DEFAULT_SITE_SETTINGS.pricingNote ??
      ''
    ).slice(0, 400),
    backgroundMode: settings.backgroundMode,
    backgroundUrl: settings.backgroundUrl.slice(0, 500),
    backgroundMediaId: settings.backgroundMediaId.slice(0, 128),
    backgroundOverlayOpacity: Number(settings.backgroundOverlayOpacity),
    founderName: settings.founderName.slice(0, 120),
    founderTitle: settings.founderTitle.slice(0, 160),
    founderBio: settings.founderBio.slice(0, 2000),
    founderGalleryMode: settings.founderGalleryMode,
    updatedAt: new Date().toISOString(),
    updatedBy: updatedBy.slice(0, 128),
  };
}

function readInitialTheme(): ThemeMode {
  try {
    const saved =
      localStorage.getItem(STORAGE_KEY_THEME) ||
      localStorage.getItem('dias_theme');
    if (saved === 'dark') return 'dark';
    if (saved === 'vignette') return 'vignette';
    return 'light';
  } catch {
    return 'light';
  }
}

function readInitialLiteMode(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY_LITE_MODE) === '1';
  } catch {
    return false;
  }
}

function readInitialMatrixPaused(): boolean {
  return false;
}

function readInitialStudyState(): PersistedStudyState {
  try {
    const raw =
      localStorage.getItem(STORAGE_KEY_STATE) ||
      localStorage.getItem(LEGACY_STORAGE_KEY_STATE) ||
      localStorage.getItem('dias_foundation_study_v1');
    if (!raw) return DEFAULT_PERSISTED_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedStudyState>;
    const validTabs: PortalTabId[] = ['overview', 'knowledge', 'phone', 'rss', 'support'];
    return {
      completedMilestones: parsed.completedMilestones ?? {},
      completedModules: parsed.completedModules ?? {},
      mwfSessions: {
        monday: {
          ...DEFAULT_MWF_SESSIONS.monday,
          ...(parsed.mwfSessions?.monday ?? {}),
        },
        wednesday: {
          ...DEFAULT_MWF_SESSIONS.wednesday,
          ...(parsed.mwfSessions?.wednesday ?? {}),
        },
        friday: {
          ...DEFAULT_MWF_SESSIONS.friday,
          ...(parsed.mwfSessions?.friday ?? {}),
        },
      },
      activeCourseCode: parsed.activeCourseCode || 'CS101',
      activeModuleIndex:
        typeof parsed.activeModuleIndex === 'number' && parsed.activeModuleIndex >= 0
          ? parsed.activeModuleIndex
          : 0,
      lastPortalTab:
        parsed.lastPortalTab && validTabs.includes(parsed.lastPortalTab)
          ? parsed.lastPortalTab
          : 'overview',
      lastActiveDevice: parsed.lastActiveDevice || detectClientDeviceLabel(),
      onboardingChecklist: parsed.onboardingChecklist ?? {},
      onboardingProfile: parsed.onboardingProfile ?? null,
      terminalHistory: Array.isArray(parsed.terminalHistory)
        ? parsed.terminalHistory.slice(-40)
        : DEFAULT_PERSISTED_STATE.terminalHistory,
      terminalNotes: Array.isArray(parsed.terminalNotes)
        ? parsed.terminalNotes.slice(-30)
        : [],
    };
  } catch {
    return DEFAULT_PERSISTED_STATE;
  }
}

interface CachedPublicSnapshot {
  cachedAt: number;
  siteSettings?: Partial<SiteSettings>;
  courses?: CourseItem[];
  resources?: ResourceItem[];
  faqs?: FaqItem[];
  policies?: PolicyItem[];
  knowledgeEntries?: KnowledgeEntry[];
  newsBulletins?: NewsBulletin[];
  mediaAssets?: MediaAssetItem[];
}

function readPublicCache(): CachedPublicSnapshot | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_PUBLIC_CACHE);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedPublicSnapshot;
    if (!parsed || typeof parsed.cachedAt !== 'number') return null;
    if (Date.now() - parsed.cachedAt > PUBLIC_CACHE_TTL_MS) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writePublicCache(data: Omit<CachedPublicSnapshot, 'cachedAt'>) {
  try {
    const payload: CachedPublicSnapshot = {
      cachedAt: Date.now(),
      ...data,
    };
    localStorage.setItem(STORAGE_KEY_PUBLIC_CACHE, JSON.stringify(payload));
  } catch {
    // Ignore quota failures
  }
}

const StudyContext = createContext<StudyContextValue | null>(null);

export function StudyProvider({ children }: { children: React.ReactNode }) {
  const initialRoute = parseHashRoute();
  const [page, setPage] = useState<PageId>(initialRoute.page);
  const [selectedCourseCode, setSelectedCourseCode] = useState<string | null>(
    initialRoute.courseCode
  );
  const [portalTab, setPortalTab] = useState<PortalTabId>(initialRoute.portalTab);
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme);
  const [liteMode, setLiteMode] = useState<boolean>(readInitialLiteMode);
  const [matrixPaused, setMatrixPaused] = useState<boolean>(readInitialMatrixPaused);
  const [state, setState] = useState<PersistedStudyState>(readInitialStudyState);

  // Firebase Auth & Learner Profile state
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [learnerProfile, setLearnerProfile] = useState<LearnerProfile | null>(null);
  const [loadingLearnerProfile, setLoadingLearnerProfile] = useState(false);
  const [authError, setAuthError] = useState('');

  // Programme collections
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(
    DEFAULT_SITE_SETTINGS
  );
  const [cloudSyncedSettings, setCloudSyncedSettings] = useState(false);
  const [loadingContent, setLoadingContent] = useState(true);
  const [cloudCourses, setCloudCourses] = useState<CourseItem[] | null>(null);
  const [cloudResources, setCloudResources] = useState<ResourceItem[] | null>(null);
  const [cloudFaqs, setCloudFaqs] = useState<FaqItem[] | null>(null);
  const [cloudPolicies, setCloudPolicies] = useState<PolicyItem[] | null>(null);

  // Student-only gated data (loaded ONLY after Admin or Approved+Paid learner check)
  const [serverKnowledge, setServerKnowledge] = useState<KnowledgeEntry[]>([]);
  const [cloudKnowledge, setCloudKnowledge] = useState<KnowledgeEntry[] | null>(null);
  const [serverBulletins, setServerBulletins] = useState<NewsBulletin[]>([]);
  const [cloudNewsBulletins, setCloudNewsBulletins] = useState<
    NewsBulletin[] | null
  >(null);
  const [phoneBoundaries, setPhoneBoundaries] = useState<PhoneBoundariesData>(
    EMPTY_PHONE_BOUNDARIES
  );
  const [loadingStudentLibrary, setLoadingStudentLibrary] = useState(false);
  const [studentLibraryError, setStudentLibraryError] = useState('');

  // Curated RSS Proxy feeds
  const [rssPreviewItems, setRssPreviewItems] = useState<SanitizedRssItem[]>([]);
  const [rssPreviewStatus, setRssPreviewStatus] = useState<
    'loading' | 'ready' | 'fallback'
  >('loading');
  const [rssFeedItems, setRssFeedItems] = useState<SanitizedRssItem[]>([]);
  const [rssSources, setRssSources] = useState<RssSourceInfo[]>([]);
  const [rssFeedStatus, setRssFeedStatus] = useState<
    'idle' | 'loading' | 'live' | 'fallback' | 'locked'
  >('idle');
  const [rssFeedNote, setRssFeedNote] = useState('');

  // Support Team Inbox
  const [supportThread, setSupportThread] = useState<SupportThread | null>(null);
  const [supportMessages, setSupportMessages] = useState<SupportMessage[]>([]);

  const [mediaAssets, setMediaAssets] = useState<MediaAssetItem[]>([]);
  const [allLearnerProfiles, setAllLearnerProfiles] = useState<LearnerProfile[]>([]);
  const [allSupportThreads, setAllSupportThreads] = useState<SupportThread[]>([]);
  const [snapshots, setSnapshots] = useState<ProgrammeSnapshotRecord[]>([]);
  const [inquiries, setInquiries] = useState<OnboardingInquiryRecord[]>([]);
  const [adminUsers, setAdminUsers] = useState<AdminUserRecord[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogRecord[]>([]);
  const [syncError, setSyncError] = useState('');

  const mwfDebounceRef = useRef<number | null>(null);
  const autoRegisteredUidsRef = useRef<Set<string>>(new Set());

  const resolvedUserEmail = useMemo(() => getUserResolvedEmail(user), [user]);

  const isApprovedLearner = useMemo(
    () =>
      isAdmin ||
      Boolean(
        user &&
          isVerifiedGoogleSession(user) &&
          learnerProfile?.approved &&
          learnerProfile?.paymentConfirmed
      ),
    [isAdmin, user, learnerProfile]
  );

  // Hash navigation sync
  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashRoute();
      setPage(next.page);
      setSelectedCourseCode(next.courseCode);
      setPortalTab(next.portalTab);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback(
    (
      nextPage: PageId,
      courseCode: string | null = null,
      nextPortalTab: PortalTabId = 'overview'
    ) => {
      const nextHash = buildHash(nextPage, courseCode, nextPortalTab);
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      }
      setPage(nextPage);
      setSelectedCourseCode(courseCode);
      if (nextPage === 'portal') {
        setPortalTab(nextPortalTab);
      }
      window.scrollTo({ top: 0, behavior: liteMode ? 'auto' : 'smooth' });
    },
    [liteMode]
  );

  // Theme & Lite Mode DOM sync
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('theme-vignette');
    } else if (theme === 'vignette') {
      root.classList.add('dark');
      root.classList.add('theme-vignette');
    } else {
      root.classList.remove('dark');
      root.classList.remove('theme-vignette');
    }
    try {
      localStorage.setItem(STORAGE_KEY_THEME, theme);
    } catch {
      // Ignore storage failures
    }
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    if (liteMode) {
      root.classList.add('lite-mode');
    } else {
      root.classList.remove('lite-mode');
    }
    try {
      localStorage.setItem(STORAGE_KEY_LITE_MODE, liteMode ? '1' : '0');
    } catch {
      // Ignore storage failures
    }
  }, [liteMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_MATRIX_PAUSED, matrixPaused ? '1' : '0');
    } catch {
      // Ignore storage failures
    }
  }, [matrixPaused]);

  // Persist local study state
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_STATE, JSON.stringify(state));
    } catch {
      // Ignore storage failures
    }
  }, [state]);

  // Firebase Auth listener — enforces verified primary admin emails + admins/{uid} allowlist
  useEffect(() => {
    let activeAuthEpoch = 0;
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      activeAuthEpoch += 1;
      const myEpoch = activeAuthEpoch;
      setUser(nextUser);
      setAuthError('');
      const verified = isVerifiedGoogleSession(nextUser);
      const email = getUserResolvedEmail(nextUser);
      if (!nextUser || !verified) {
        setIsAdmin(false);
        setLearnerProfile(null);
        setSupportThread(null);
        setSupportMessages([]);
        setServerKnowledge([]);
        setCloudKnowledge(null);
        setPhoneBoundaries(EMPTY_PHONE_BOUNDARIES);
        setRssFeedItems([]);
        setRssFeedStatus('locked');
        setAuthReady(true);
        return;
      }

      if (isAuthorizedAdminEmail(email)) {
        setIsAdmin(true);
        setAuthReady(true);
        return;
      }

      setIsAdmin(false);
      setAuthReady(true);

      // Check Firestore admins/{uid} for assigned co-administrators
      void getDoc(doc(db, 'admins', nextUser.uid))
        .then((snap) => {
          if (myEpoch === activeAuthEpoch && snap.exists()) {
            setIsAdmin(true);
          }
        })
        .catch(() => {
          // Non-admin user; silently remain learner
        });
    });
    return () => {
      activeAuthEpoch += 1;
      unsub();
    };
  }, []);

  // Listen to signed-in learner profile and private Support Team thread
  useEffect(() => {
    if (!user || !isVerifiedGoogleSession(user)) return;
    const email = getUserResolvedEmail(user);
    setLoadingLearnerProfile(true);
    const unsubProfile = onSnapshot(
      doc(db, 'learner_profiles', user.uid),
      (snap) => {
        if (!snap.exists()) {
          setLearnerProfile(null);
          const adminUser = isAuthorizedAdminEmail(email) || isAdmin;
          if (!adminUser && !autoRegisteredUidsRef.current.has(user.uid)) {
            autoRegisteredUidsRef.current.add(user.uid);
            const now = new Date().toISOString();
            const rawHandle = (
              user.displayName ||
              email.split('@')[0] ||
              'DIAS Learner'
            ).trim();
            const safeHandle = (
              rawHandle.length >= 2 ? rawHandle : 'DIAS Learner'
            ).slice(0, 80);
            const initialProfile: LearnerProfile = {
              uid: user.uid,
              email: email.slice(0, 160),
              displayName: (user.displayName || safeHandle).slice(0, 120),
              handle: safeHandle,
              device: 'Android Phone (Termux)',
              startingCourse: 'CS101–CS106 Foundation',
              studyGoal: '',
              consentAccepted: false,
              consentVersion: 'v1.0',
              consentSubmittedAt: '',
              approved: false,
              paymentConfirmed: false,
              approvedCourses: [],
              supportStatusNote:
                'Registration submitted. Portal unlocks once readiness consent is confirmed, payment is verified, and review is completed.',
              createdAt: now,
              updatedAt: now,
            };
            void (async () => {
              try {
                await setDoc(doc(db, 'learner_profiles', user.uid), initialProfile);
                const msgId = sanitizeDocId(`sys-init-${Date.now()}`);
                await setDoc(doc(db, 'support_threads', user.uid), {
                  uid: user.uid,
                  learnerEmail: initialProfile.email,
                  learnerHandle: initialProfile.handle,
                  lastMessagePreview:
                    'Google registration submitted. Confirm readiness consent & contact Jadai Studios for payment verification.',
                  lastSenderRole: 'support_team',
                  unreadBySupport: false,
                  unreadByLearner: true,
                  updatedAt: now,
                });
                await setDoc(
                  doc(db, 'support_threads', user.uid, 'messages', msgId),
                  {
                    senderUid: 'system',
                    senderRole: 'support_team',
                    senderLabel: 'DIAS Support Team',
                    category: 'system_update',
                    body: 'System Update: Your Student Portal registration has been submitted and saved to your Google account. Confirm your Readiness & Authorised Practice consent below, then contact Jadai Studios (jadaistudios.offcll@gmail.com / WhatsApp 08127636057) for course availability & payment confirmation. You may safely close this page and check back here anytime.',
                    createdAt: now,
                  }
                );
              } catch (initErr) {
                console.error('Initial learner registration error:', initErr);
              }
            })();
          }
        } else {
          setLearnerProfile(snap.data() as LearnerProfile);
        }
        setLoadingLearnerProfile(false);
      },
      (err) => {
        console.error('Learner profile listener error:', err);
        setLoadingLearnerProfile(false);
      }
    );

    const unsubThread = onSnapshot(
      doc(db, 'support_threads', user.uid),
      (snap) => {
        if (!snap.exists()) {
          setSupportThread(null);
        } else {
          setSupportThread(snap.data() as SupportThread);
        }
      },
      (err) => console.error('Support thread error:', err)
    );

    const unsubMessages = onSnapshot(
      query(
        collection(db, 'support_threads', user.uid, 'messages'),
        orderBy('createdAt', 'asc'),
        limit(120)
      ),
      (snap) => {
        setSupportMessages(
          snap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<SupportMessage, 'id'>),
          }))
        );
      },
      (err) => console.error('Support messages error:', err)
    );

    return () => {
      unsubProfile();
      unsubThread();
      unsubMessages();
    };
  }, [user]);

  // Public content fetcher (NEVER loads restricted knowledge_entries or Student resources unauthenticated)
  const refreshPublicData = useCallback(async (bypassCache = false) => {
    if (!bypassCache && !isApprovedLearner) {
      const cached = readPublicCache();
      if (cached) {
        if (cached.siteSettings) {
          setSiteSettings({ ...DEFAULT_SITE_SETTINGS, ...cached.siteSettings });
          setCloudSyncedSettings(true);
        }
        if (cached.courses?.length) setCloudCourses(cached.courses);
        if (cached.resources?.length) setCloudResources(cached.resources);
        if (cached.faqs?.length) setCloudFaqs(cached.faqs);
        if (cached.policies?.length) setCloudPolicies(cached.policies);
        if (cached.newsBulletins?.length) {
          setCloudNewsBulletins(cached.newsBulletins);
        }
        if (cached.mediaAssets) setMediaAssets(cached.mediaAssets);
        setLoadingContent(false);
        return;
      }
    }

    setLoadingContent(true);
    setSyncError('');
    try {
      const resourcesQuery = isAdmin
        ? query(collection(db, 'resources'), orderBy('order', 'asc'), limit(60))
        : isApprovedLearner
        ? query(
            collection(db, 'resources'),
            where('accessLevel', 'in', ['Public', 'Student']),
            orderBy('order', 'asc'),
            limit(60)
          )
        : query(
            collection(db, 'resources'),
            where('accessLevel', '==', 'Public'),
            orderBy('order', 'asc'),
            limit(60)
          );

      const [
        settingsSnap,
        coursesSnap,
        resourcesSnap,
        faqsSnap,
        policiesSnap,
        newsSnap,
        mediaSnap,
      ] = await Promise.all([
        getDoc(doc(db, 'site_settings', 'global')),
        getDocs(query(collection(db, 'courses'), orderBy('order', 'asc'), limit(30))),
        getDocs(resourcesQuery),
        getDocs(query(collection(db, 'faqs'), orderBy('order', 'asc'), limit(50))),
        getDocs(query(collection(db, 'policies'), orderBy('order', 'asc'), limit(30))),
        getDocs(
          query(collection(db, 'news_bulletins'), orderBy('order', 'asc'), limit(40))
        ),
        getDocs(query(collection(db, 'media_assets'), orderBy('order', 'asc'), limit(50))),
      ]);

      let nextSettings: Partial<SiteSettings> | undefined;
      if (settingsSnap.exists()) {
        nextSettings = sanitizeLegacySiteSettings(
          settingsSnap.data() as Partial<SiteSettings>
        );
        setSiteSettings({ ...DEFAULT_SITE_SETTINGS, ...nextSettings });
        setCloudSyncedSettings(true);
      } else {
        setSiteSettings(DEFAULT_SITE_SETTINGS);
        setCloudSyncedSettings(false);
      }

      const nextCourses = !coursesSnap.empty
        ? coursesSnap.docs.map((d) =>
            normalizeCourseDoc(d.id, d.data() as Partial<CourseItem>)
          )
        : undefined;
      setCloudCourses(nextCourses ?? null);

      const nextResources = !resourcesSnap.empty
        ? resourcesSnap.docs.map((d) =>
            normalizeResourceDoc(d.id, d.data() as Partial<ResourceItem>)
          )
        : undefined;
      setCloudResources(nextResources ?? null);

      const nextFaqs = !faqsSnap.empty
        ? faqsSnap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<FaqItem, 'id'>),
          }))
        : undefined;
      setCloudFaqs(nextFaqs ?? null);

      const nextPolicies = !policiesSnap.empty
        ? policiesSnap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<PolicyItem, 'id'>),
          }))
        : undefined;
      setCloudPolicies(nextPolicies ?? null);

      const nextNews = !newsSnap.empty
        ? newsSnap.docs.map((d) =>
            normalizeNewsBulletinDoc(d.id, d.data() as Partial<NewsBulletin>)
          )
        : undefined;
      setCloudNewsBulletins(nextNews ?? null);

      const nextMedia = mediaSnap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<MediaAssetItem, 'id'>),
      }));
      setMediaAssets(nextMedia);

      if (!isApprovedLearner) {
        writePublicCache({
          siteSettings: nextSettings,
          courses: nextCourses,
          resources: nextResources,
          faqs: nextFaqs,
          policies: nextPolicies,
          newsBulletins: nextNews,
          mediaAssets: nextMedia,
        });
      }
    } catch (err) {
      setSyncError('Cloud sync paused or offline — displaying verified baseline content.');
      console.error('Public content fetch error:', err);
    } finally {
      setLoadingContent(false);
    }
  }, [isAdmin, isApprovedLearner]);

  useEffect(() => {
    void refreshPublicData(false);
  }, [refreshPublicData]);

  // Public curated RSS preview (strictly max 3 headlines via Express proxy)
  const refreshRssPreview = useCallback(async () => {
    setRssPreviewStatus('loading');
    try {
      const resp = await fetch('/api/rss-preview', {
        headers: { Accept: 'application/json' },
      });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = (await resp.json()) as {
        items?: SanitizedRssItem[];
        fromFallback?: boolean;
      };
      setRssPreviewItems(Array.isArray(data.items) ? data.items.slice(0, 3) : []);
      setRssPreviewStatus(data.fromFallback ? 'fallback' : 'ready');
    } catch {
      setRssPreviewStatus('fallback');
    }
  }, []);

  useEffect(() => {
    void refreshRssPreview();
  }, [refreshRssPreview]);

  // Authenticated full Student Knowledge Library & RSS Feed (ONLY for Admin or Approved+Paid Learners)
  const fetchProtectedStudentLibrary = useCallback(async () => {
    if (!user || !isVerifiedGoogleSession(user) || !isApprovedLearner) {
      setServerKnowledge([]);
      setCloudKnowledge(null);
      setPhoneBoundaries(EMPTY_PHONE_BOUNDARIES);
      return;
    }

    setLoadingStudentLibrary(true);
    setStudentLibraryError('');
    try {
      const token = await user.getIdToken();
      const [apiResp, cloudSnap] = await Promise.all([
        fetch('/api/student-library', {
          headers: { Authorization: `Bearer ${token}` },
        }),
        getDocs(
          query(collection(db, 'knowledge_entries'), orderBy('order', 'asc'), limit(120))
        ).catch(() => null),
      ]);

      if (apiResp.ok) {
        const data = (await apiResp.json()) as {
          knowledgeEntries?: KnowledgeEntry[];
          newsBulletins?: NewsBulletin[];
          phoneBoundaries?: PhoneBoundariesData;
        };
        if (Array.isArray(data.knowledgeEntries)) {
          setServerKnowledge(data.knowledgeEntries);
        }
        if (Array.isArray(data.newsBulletins)) {
          setServerBulletins(data.newsBulletins);
        }
        if (data.phoneBoundaries) {
          setPhoneBoundaries(data.phoneBoundaries);
        }
      } else {
        setStudentLibraryError('Student library remains locked until approval verification completes.');
      }

      if (cloudSnap && !cloudSnap.empty) {
        setCloudKnowledge(
          cloudSnap.docs.map((d) =>
            normalizeKnowledgeDoc(d.id, d.data() as Partial<KnowledgeEntry>)
          )
        );
      }
    } catch {
      setStudentLibraryError('Unable to reach the Student Library endpoint.');
    } finally {
      setLoadingStudentLibrary(false);
    }
  }, [user, isApprovedLearner]);

  const refreshProtectedRssFeed = useCallback(
    async (source = 'all', topic = 'ALL') => {
      if (!user || !isVerifiedGoogleSession(user) || !isApprovedLearner) {
        setRssFeedStatus('locked');
        setRssFeedItems([]);
        setRssFeedNote('Full security RSS reader unlocks once your enrolment & payment are confirmed.');
        return;
      }

      setRssFeedStatus('loading');
      try {
        const token = await user.getIdToken();
        const url = `/api/rss-feed?source=${encodeURIComponent(
          source
        )}&topic=${encodeURIComponent(topic)}`;
        const resp = await fetch(url, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!resp.ok) {
          throw new Error(`HTTP ${resp.status}`);
        }
        const data = (await resp.json()) as {
          items?: SanitizedRssItem[];
          sources?: RssSourceInfo[];
          fromFallback?: boolean;
          fetchedAt?: string;
        };
        setRssFeedItems(Array.isArray(data.items) ? data.items : []);
        setRssSources(Array.isArray(data.sources) ? data.sources : []);
        setRssFeedStatus(data.fromFallback ? 'fallback' : 'live');
        setRssFeedNote(
          data.fromFallback
            ? 'Showing curated reference advisories (live feeds temporarily offline).'
            : `Live allowlisted feeds synced ${
                data.fetchedAt ? new Date(data.fetchedAt).toLocaleTimeString() : ''
              }.`
        );
      } catch {
        setRssFeedStatus('fallback');
        setRssFeedNote('Unable to refresh live RSS feeds right now.');
      }
    },
    [user, isApprovedLearner]
  );

  useEffect(() => {
    if (isApprovedLearner && user) {
      void fetchProtectedStudentLibrary();
      void refreshProtectedRssFeed('all', 'ALL');
    }
  }, [isApprovedLearner, user, fetchProtectedStudentLibrary, refreshProtectedRssFeed]);

  // Live onSnapshot listeners activated strictly inside Admin Studio / verified Admin sessions
  useEffect(() => {
    if (!isAdmin) return;

    const unsubSettings = onSnapshot(
      doc(db, 'site_settings', 'global'),
      (snap) => {
        if (snap.exists()) {
          setSiteSettings({
            ...DEFAULT_SITE_SETTINGS,
            ...sanitizeLegacySiteSettings(snap.data() as Partial<SiteSettings>),
          });
          setCloudSyncedSettings(true);
        }
      },
      (err) => console.error('Live settings listener error:', err)
    );

    const unsubCourses = onSnapshot(
      query(collection(db, 'courses'), orderBy('order', 'asc'), limit(30)),
      (snap) => {
        if (snap.empty) {
          setCloudCourses(null);
          return;
        }
        setCloudCourses(
          snap.docs.map((d) =>
            normalizeCourseDoc(d.id, d.data() as Partial<CourseItem>)
          )
        );
      },
      (err) => console.error('Live courses error:', err)
    );

    const unsubResources = onSnapshot(
      query(collection(db, 'resources'), orderBy('order', 'asc'), limit(60)),
      (snap) => {
        if (snap.empty) {
          setCloudResources(null);
          return;
        }
        setCloudResources(
          snap.docs.map((d) =>
            normalizeResourceDoc(d.id, d.data() as Partial<ResourceItem>)
          )
        );
      },
      (err) => console.error('Live resources error:', err)
    );

    const unsubFaqs = onSnapshot(
      query(collection(db, 'faqs'), orderBy('order', 'asc'), limit(50)),
      (snap) => {
        if (snap.empty) {
          setCloudFaqs(null);
          return;
        }
        setCloudFaqs(
          snap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<FaqItem, 'id'>),
          }))
        );
      },
      (err) => console.error('Live FAQs error:', err)
    );

    const unsubPolicies = onSnapshot(
      query(collection(db, 'policies'), orderBy('order', 'asc'), limit(30)),
      (snap) => {
        if (snap.empty) {
          setCloudPolicies(null);
          return;
        }
        setCloudPolicies(
          snap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<PolicyItem, 'id'>),
          }))
        );
      },
      (err) => console.error('Live policies error:', err)
    );

    const unsubKnowledge = onSnapshot(
      query(collection(db, 'knowledge_entries'), orderBy('order', 'asc'), limit(120)),
      (snap) => {
        if (snap.empty) {
          setCloudKnowledge(null);
          return;
        }
        setCloudKnowledge(
          snap.docs.map((d) =>
            normalizeKnowledgeDoc(d.id, d.data() as Partial<KnowledgeEntry>)
          )
        );
      },
      (err) => console.error('Live knowledge entries error:', err)
    );

    const unsubNews = onSnapshot(
      query(collection(db, 'news_bulletins'), orderBy('order', 'asc'), limit(40)),
      (snap) => {
        if (snap.empty) {
          setCloudNewsBulletins(null);
          return;
        }
        setCloudNewsBulletins(
          snap.docs.map((d) =>
            normalizeNewsBulletinDoc(d.id, d.data() as Partial<NewsBulletin>)
          )
        );
      },
      (err) => console.error('Live news bulletins error:', err)
    );

    const unsubMedia = onSnapshot(
      query(collection(db, 'media_assets'), orderBy('order', 'asc'), limit(50)),
      (snap) => {
        setMediaAssets(
          snap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<MediaAssetItem, 'id'>),
          }))
        );
      },
      (err) => console.error('Live media error:', err)
    );

    return () => {
      unsubSettings();
      unsubCourses();
      unsubResources();
      unsubFaqs();
      unsubPolicies();
      unsubKnowledge();
      unsubNews();
      unsubMedia();
    };
  }, [isAdmin]);

  // Multi-device cloud progress sync (reads cloud milestones, modules, MWF schedule, and auto-continue pointer)
  useEffect(() => {
    if (!user || !isVerifiedGoogleSession(user)) return;
    const progressRef = doc(db, 'student_progress', user.uid);
    const validTabs: PortalTabId[] = ['overview', 'knowledge', 'phone', 'rss', 'support'];
    const unsub = onSnapshot(
      progressRef,
      (snap) => {
        if (!snap.exists()) return;
        const data = snap.data() as {
          completedMilestones?: Record<string, boolean>;
          completedModules?: Record<string, boolean>;
          mwfSessions?: Record<StudyDayKey, MwfSessionState>;
          activeCourseCode?: string;
          activeModuleIndex?: number;
          lastPortalTab?: PortalTabId;
          lastActiveDevice?: string;
          terminalHistory?: string[];
          terminalNotes?: TerminalNoteItem[];
        };
        setState((prev) => ({
          ...prev,
          completedMilestones: {
            ...(data.completedMilestones ?? prev.completedMilestones),
          },
          completedModules: {
            ...(data.completedModules ?? prev.completedModules),
          },
          mwfSessions: data.mwfSessions
            ? {
                monday: {
                  ...DEFAULT_MWF_SESSIONS.monday,
                  ...(data.mwfSessions.monday ?? {}),
                },
                wednesday: {
                  ...DEFAULT_MWF_SESSIONS.wednesday,
                  ...(data.mwfSessions.wednesday ?? {}),
                },
                friday: {
                  ...DEFAULT_MWF_SESSIONS.friday,
                  ...(data.mwfSessions.friday ?? {}),
                },
              }
            : prev.mwfSessions,
          activeCourseCode: data.activeCourseCode || prev.activeCourseCode || 'CS101',
          activeModuleIndex:
            typeof data.activeModuleIndex === 'number'
              ? data.activeModuleIndex
              : prev.activeModuleIndex,
          lastPortalTab:
            data.lastPortalTab && validTabs.includes(data.lastPortalTab)
              ? data.lastPortalTab
              : prev.lastPortalTab,
          lastActiveDevice: data.lastActiveDevice || prev.lastActiveDevice,
          terminalHistory: Array.isArray(data.terminalHistory)
            ? data.terminalHistory.slice(-40)
            : prev.terminalHistory,
          terminalNotes: Array.isArray(data.terminalNotes)
            ? data.terminalNotes.slice(-30)
            : prev.terminalNotes,
        }));
      },
      (err) => console.error('Student progress sync error:', err)
    );
    return () => unsub();
  }, [user]);

  // Admin-only listeners (learners, support threads, snapshots, inquiries, admin allowlist, audit_logs)
  useEffect(() => {
    if (!isAdmin) {
      setAllLearnerProfiles([]);
      setAllSupportThreads([]);
      setSnapshots([]);
      setInquiries([]);
      setAdminUsers([]);
      setAuditLogs([]);
      return;
    }

    const unsubLearners = onSnapshot(
      query(collection(db, 'learner_profiles'), orderBy('updatedAt', 'desc'), limit(100)),
      (snap) => {
        setAllLearnerProfiles(snap.docs.map((d) => d.data() as LearnerProfile));
      },
      (err) => console.error('Admin learners sync error:', err)
    );

    const unsubSupportThreads = onSnapshot(
      query(collection(db, 'support_threads'), orderBy('updatedAt', 'desc'), limit(100)),
      (snap) => {
        setAllSupportThreads(snap.docs.map((d) => d.data() as SupportThread));
      },
      (err) => console.error('Admin support threads sync error:', err)
    );

    const unsubSnapshots = onSnapshot(
      query(collection(db, 'programme_snapshots'), orderBy('createdAt', 'desc'), limit(20)),
      (snap) => {
        setSnapshots(
          snap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<ProgrammeSnapshotRecord, 'id'>),
          }))
        );
      },
      (err) => console.error('Admin snapshots sync error:', err)
    );

    const unsubInquiries = onSnapshot(
      query(
        collection(db, 'onboarding_inquiries'),
        orderBy('submittedAt', 'desc'),
        limit(50)
      ),
      (snap) => {
        setInquiries(
          snap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<OnboardingInquiryRecord, 'id'>),
          }))
        );
      },
      (err) => console.error('Admin inquiries sync error:', err)
    );

    const unsubAdmins = onSnapshot(
      query(collection(db, 'admins'), limit(30)),
      (snap) => {
        setAdminUsers(
          snap.docs.map((d) => ({
            uid: d.id,
            ...(d.data() as Omit<AdminUserRecord, 'uid'>),
          }))
        );
      },
      (err) => console.error('Admin allowlist sync error:', err)
    );

    const unsubAudit = onSnapshot(
      query(collection(db, 'audit_logs'), orderBy('createdAt', 'desc'), limit(40)),
      (snap) => {
        setAuditLogs(
          snap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<AuditLogRecord, 'id'>),
          }))
        );
      },
      (err) => console.error('Audit log sync error:', err)
    );

    return () => {
      unsubLearners();
      unsubSupportThreads();
      unsubSnapshots();
      unsubInquiries();
      unsubAdmins();
      unsubAudit();
    };
  }, [isAdmin]);

  const courses = useMemo(() => {
    const base = cloudCourses ?? FOUNDATIONAL_COURSES;
    return isAdmin ? base : base.filter((c) => c.publishState !== 'draft');
  }, [cloudCourses, isAdmin]);

  const resources = useMemo(() => {
    const base = cloudResources ?? DEFAULT_RESOURCES;
    return base.filter((r) => {
      if (!isAdmin && r.publishState === 'draft') return false;
      if (isAdmin) return true;
      if (r.accessLevel === 'Public') return true;
      if (r.accessLevel === 'Student') return isApprovedLearner;
      return false;
    });
  }, [cloudResources, isAdmin, isApprovedLearner]);

  const faqs = useMemo(() => cloudFaqs ?? DEFAULT_FAQS, [cloudFaqs]);
  const policies = useMemo(
    () => cloudPolicies ?? DEFAULT_POLICIES,
    [cloudPolicies]
  );

  const knowledgeEntries = useMemo(() => {
    if (!isApprovedLearner && !isAdmin) return [];
    const base = cloudKnowledge && cloudKnowledge.length > 0 ? cloudKnowledge : serverKnowledge;
    return isAdmin ? base : base.filter((k) => k.publishState !== 'draft');
  }, [cloudKnowledge, serverKnowledge, isApprovedLearner, isAdmin]);

  const newsBulletins = useMemo(() => {
    const base =
      cloudNewsBulletins && cloudNewsBulletins.length > 0
        ? cloudNewsBulletins
        : serverBulletins;
    return isAdmin ? base : base.filter((n) => n.publishState !== 'draft');
  }, [cloudNewsBulletins, serverBulletins, isAdmin]);

  const founderGallery = useMemo(() => {
    const cloudFounderPhotos = mediaAssets.filter(
      (m) =>
        m.kind === 'founder' &&
        !/media-founder-1796813965464-vxk9|1000359860|unsplash|pexels|picsum|pixabay|shutterstock|istock|freepik|canva/i.test(
          `${m.id} ${m.label} ${m.dataOrUrl}`
        )
    );
    const seenUrls = new Set(cloudFounderPhotos.map((m) => m.dataOrUrl));
    const seededExhibits = DEFAULT_FOUNDER_MEDIA.filter(
      (item) => !seenUrls.has(item.dataOrUrl)
    );
    return [...seededExhibits, ...cloudFounderPhotos].sort(
      (a, b) => Number(a.order || 1) - Number(b.order || 1)
    );
  }, [mediaAssets]);

  const activeBackgroundUrl = useMemo(() => {
    if (liteMode) return '';
    if (siteSettings.backgroundMode === 'media') {
      const matched = mediaAssets.find(
        (m) => m.id === siteSettings.backgroundMediaId
      );
      if (matched && isSafeDisplayUrl(matched.dataOrUrl)) {
        return matched.dataOrUrl;
      }
      return '';
    }
    if (
      (siteSettings.backgroundMode === 'url' ||
        siteSettings.backgroundMode === 'preset') &&
      siteSettings.backgroundUrl &&
      isSafeDisplayUrl(siteSettings.backgroundUrl)
    ) {
      return siteSettings.backgroundUrl;
    }
    return '';
  }, [siteSettings, mediaAssets, liteMode]);

  const setThemeMode = (next: ThemeMode) => {
    setTheme(next);
  };

  const cycleTheme = () => {
    setTheme((prev) =>
      prev === 'light' ? 'dark' : prev === 'dark' ? 'vignette' : 'light'
    );
  };

  const toggleTheme = () => {
    cycleTheme();
  };

  const toggleLiteMode = () => {
    setLiteMode((prev) => !prev);
  };

  const toggleMatrixPaused = () => {
    setMatrixPaused((prev) => !prev);
  };

  const recordAuditLog = useCallback(
    async (action: string, target: string, summary: string) => {
      if (!user || !isAdmin) return;
      const id = sanitizeDocId(
        `audit-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
      );
      try {
        await setDoc(doc(db, 'audit_logs', id), {
          action: action.slice(0, 80),
          target: target.slice(0, 160),
          summary: summary.slice(0, 400),
          actorUid: user.uid,
          actorEmail: (user.email || user.uid).slice(0, 160),
          createdAt: new Date().toISOString(),
        });
      } catch (err) {
        console.warn('Audit log write failed:', err);
      }
    },
    [user, isAdmin]
  );

  const persistCloudStudentProgress = useCallback(
    async (next: {
      completedMilestones: Record<string, boolean>;
      completedModules: Record<string, boolean>;
      mwfSessions: Record<StudyDayKey, MwfSessionState>;
      activeCourseCode: string;
      activeModuleIndex: number;
      lastPortalTab: PortalTabId;
      lastActiveDevice?: string;
      terminalHistory?: string[];
      terminalNotes?: TerminalNoteItem[];
    }) => {
      if (!user || !isVerifiedGoogleSession(user)) return;
      const path = `student_progress/${user.uid}`;
      const payload: Record<string, unknown> = {
        ownerUid: user.uid,
        completedMilestones: next.completedMilestones,
        completedModules: next.completedModules,
        mwfSessions: next.mwfSessions,
        activeCourseCode: (next.activeCourseCode || 'CS101').slice(0, 24),
        activeModuleIndex: Math.max(0, Number(next.activeModuleIndex) || 0),
        lastPortalTab: next.lastPortalTab || 'overview',
        lastActiveDevice: (next.lastActiveDevice || detectClientDeviceLabel()).slice(0, 80),
        updatedAt: new Date().toISOString(),
      };
      if (isApprovedLearner && Array.isArray(next.terminalHistory)) {
        payload.terminalHistory = next.terminalHistory
          .slice(-40)
          .map((item) => String(item).slice(0, 240));
      }
      if (isApprovedLearner && Array.isArray(next.terminalNotes)) {
        payload.terminalNotes = next.terminalNotes.slice(-30).map((note) => ({
          id: String(note.id || '').slice(0, 64),
          text: String(note.text || '').slice(0, 400),
          createdAt: String(note.createdAt || new Date().toISOString()).slice(0, 64),
        }));
      }
      try {
        await setDoc(doc(db, 'student_progress', user.uid), payload, {
          merge: true,
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, path);
      }
    },
    [user, isApprovedLearner]
  );

  const recordTerminalCommand = useCallback(
    (cmd: string) => {
      const clean = cmd.trim().slice(0, 240);
      if (!clean) return;
      setState((prev) => {
        const nextHistory =
          prev.terminalHistory[prev.terminalHistory.length - 1] === clean
            ? prev.terminalHistory
            : [...prev.terminalHistory.slice(-39), clean];
        if (user && isVerifiedGoogleSession(user) && isApprovedLearner) {
          void persistCloudStudentProgress({
            completedMilestones: prev.completedMilestones,
            completedModules: prev.completedModules,
            mwfSessions: prev.mwfSessions,
            activeCourseCode: prev.activeCourseCode,
            activeModuleIndex: prev.activeModuleIndex,
            lastPortalTab: prev.lastPortalTab,
            lastActiveDevice: prev.lastActiveDevice,
            terminalHistory: nextHistory,
            terminalNotes: prev.terminalNotes,
          });
        }
        return {
          ...prev,
          terminalHistory: nextHistory,
        };
      });
    },
    [user, isApprovedLearner, persistCloudStudentProgress]
  );

  const addTerminalNote = useCallback(
    (text: string) => {
      const clean = text.trim().slice(0, 400);
      if (!clean) return;
      const newNote: TerminalNoteItem = {
        id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        text: clean,
        createdAt: new Date().toISOString(),
      };
      setState((prev) => {
        const nextNotes = [...prev.terminalNotes.slice(-29), newNote];
        if (user && isVerifiedGoogleSession(user) && isApprovedLearner) {
          void persistCloudStudentProgress({
            completedMilestones: prev.completedMilestones,
            completedModules: prev.completedModules,
            mwfSessions: prev.mwfSessions,
            activeCourseCode: prev.activeCourseCode,
            activeModuleIndex: prev.activeModuleIndex,
            lastPortalTab: prev.lastPortalTab,
            lastActiveDevice: prev.lastActiveDevice,
            terminalHistory: prev.terminalHistory,
            terminalNotes: nextNotes,
          });
        }
        return {
          ...prev,
          terminalNotes: nextNotes,
        };
      });
    },
    [user, isApprovedLearner, persistCloudStudentProgress]
  );

  const deleteTerminalNote = useCallback(
    (id: string) => {
      setState((prev) => {
        const nextNotes = prev.terminalNotes.filter((n) => n.id !== id);
        if (user && isVerifiedGoogleSession(user) && isApprovedLearner) {
          void persistCloudStudentProgress({
            completedMilestones: prev.completedMilestones,
            completedModules: prev.completedModules,
            mwfSessions: prev.mwfSessions,
            activeCourseCode: prev.activeCourseCode,
            activeModuleIndex: prev.activeModuleIndex,
            lastPortalTab: prev.lastPortalTab,
            lastActiveDevice: prev.lastActiveDevice,
            terminalHistory: prev.terminalHistory,
            terminalNotes: nextNotes,
          });
        }
        return {
          ...prev,
          terminalNotes: nextNotes,
        };
      });
    },
    [user, isApprovedLearner, persistCloudStudentProgress]
  );

  const clearTerminalHistory = useCallback(() => {
    setState((prev) => {
      const nextHistory: string[] = [];
      if (user && isVerifiedGoogleSession(user) && isApprovedLearner) {
        void persistCloudStudentProgress({
          completedMilestones: prev.completedMilestones,
          completedModules: prev.completedModules,
          mwfSessions: prev.mwfSessions,
          activeCourseCode: prev.activeCourseCode,
          activeModuleIndex: prev.activeModuleIndex,
          lastPortalTab: prev.lastPortalTab,
          lastActiveDevice: prev.lastActiveDevice,
          terminalHistory: nextHistory,
          terminalNotes: prev.terminalNotes,
        });
      }
      return {
        ...prev,
        terminalHistory: nextHistory,
      };
    });
  }, [user, isApprovedLearner, persistCloudStudentProgress]);

  const updatePortalTab = useCallback(
    (nextTab: PortalTabId) => {
      setPortalTab(nextTab);
      setState((prev) => {
        const device = detectClientDeviceLabel();
        if (user && isVerifiedGoogleSession(user)) {
          void persistCloudStudentProgress({
            completedMilestones: prev.completedMilestones,
            completedModules: prev.completedModules,
            mwfSessions: prev.mwfSessions,
            activeCourseCode: prev.activeCourseCode,
            activeModuleIndex: prev.activeModuleIndex,
            lastPortalTab: nextTab,
            lastActiveDevice: device,
          });
        }
        return {
          ...prev,
          lastPortalTab: nextTab,
          lastActiveDevice: device,
        };
      });
    },
    [user, persistCloudStudentProgress]
  );

  const toggleMilestone = (courseCode: string, milestoneId: string) => {
    const key = `${courseCode}:${milestoneId}`;
    const device = detectClientDeviceLabel();
    setState((prev) => {
      const nextCompleted = {
        ...prev.completedMilestones,
        [key]: !prev.completedMilestones[key],
      };
      void persistCloudStudentProgress({
        completedMilestones: nextCompleted,
        completedModules: prev.completedModules,
        mwfSessions: prev.mwfSessions,
        activeCourseCode: courseCode,
        activeModuleIndex: prev.activeModuleIndex,
        lastPortalTab: prev.lastPortalTab,
        lastActiveDevice: device,
      });
      return {
        ...prev,
        completedMilestones: nextCompleted,
        activeCourseCode: courseCode,
        lastActiveDevice: device,
      };
    });
  };

  const toggleCourseModule = (courseCode: string, moduleIndex: number) => {
    const key = `${courseCode}:mod-${moduleIndex}`;
    const device = detectClientDeviceLabel();
    setState((prev) => {
      const nextModules = {
        ...prev.completedModules,
        [key]: !prev.completedModules[key],
      };
      void persistCloudStudentProgress({
        completedMilestones: prev.completedMilestones,
        completedModules: nextModules,
        mwfSessions: prev.mwfSessions,
        activeCourseCode: courseCode,
        activeModuleIndex: moduleIndex,
        lastPortalTab: prev.lastPortalTab,
        lastActiveDevice: device,
      });
      return {
        ...prev,
        completedModules: nextModules,
        activeCourseCode: courseCode,
        activeModuleIndex: moduleIndex,
        lastActiveDevice: device,
      };
    });
  };

  const setActiveStudyPointer = (
    courseCode: string,
    moduleIndex: number,
    nextPortalTab?: PortalTabId
  ) => {
    const device = detectClientDeviceLabel();
    setState((prev) => {
      const tabToSave = nextPortalTab ?? prev.lastPortalTab;
      void persistCloudStudentProgress({
        completedMilestones: prev.completedMilestones,
        completedModules: prev.completedModules,
        mwfSessions: prev.mwfSessions,
        activeCourseCode: courseCode,
        activeModuleIndex: moduleIndex,
        lastPortalTab: tabToSave,
        lastActiveDevice: device,
      });
      return {
        ...prev,
        activeCourseCode: courseCode,
        activeModuleIndex: moduleIndex,
        lastPortalTab: tabToSave,
        lastActiveDevice: device,
      };
    });
  };

  const getCourseProgress = useCallback(
    (courseCode: string) => {
      const course = courses.find((c) => c.code === courseCode);
      if (!course) return { completed: 0, total: 0 };
      const totalMilestones = course.milestones.length;
      const totalModules = (course.modules ?? []).length;
      const completedMilestonesCount = course.milestones.filter((m) =>
        Boolean(state.completedMilestones[`${courseCode}:${m.id}`])
      ).length;
      const completedModulesCount = (course.modules ?? []).filter((_, idx) =>
        Boolean(state.completedModules[`${courseCode}:mod-${idx}`])
      ).length;
      return {
        completed: completedMilestonesCount + completedModulesCount,
        total: totalMilestones + totalModules,
      };
    },
    [courses, state.completedMilestones, state.completedModules]
  );

  const totalMilestonesProgress = useMemo(() => {
    let completed = 0;
    let total = 0;
    for (const course of courses) {
      total += course.milestones.length + (course.modules ?? []).length;
      for (const m of course.milestones) {
        if (state.completedMilestones[`${course.code}:${m.id}`]) {
          completed += 1;
        }
      }
      (course.modules ?? []).forEach((_, idx) => {
        if (state.completedModules[`${course.code}:mod-${idx}`]) {
          completed += 1;
        }
      });
    }
    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
    return { completed, total, percent };
  }, [courses, state.completedMilestones, state.completedModules]);

  const updateMwfSession = (
    day: StudyDayKey,
    patch: Partial<MwfSessionState>
  ) => {
    const device = detectClientDeviceLabel();
    setState((prev) => {
      const nextSessions = {
        ...prev.mwfSessions,
        [day]: {
          ...prev.mwfSessions[day],
          ...patch,
        },
      };

      if (mwfDebounceRef.current) {
        window.clearTimeout(mwfDebounceRef.current);
      }
      mwfDebounceRef.current = window.setTimeout(() => {
        void persistCloudStudentProgress({
          completedMilestones: prev.completedMilestones,
          completedModules: prev.completedModules,
          mwfSessions: nextSessions,
          activeCourseCode: prev.activeCourseCode,
          activeModuleIndex: prev.activeModuleIndex,
          lastPortalTab: prev.lastPortalTab,
          lastActiveDevice: device,
        });
      }, 650);

      return {
        ...prev,
        mwfSessions: nextSessions,
        lastActiveDevice: device,
      };
    });
  };

  const toggleOnboardingCheck = (id: string) => {
    setState((prev) => ({
      ...prev,
      onboardingChecklist: {
        ...prev.onboardingChecklist,
        [id]: !prev.onboardingChecklist[id],
      },
    }));
  };

  const allChecklistConfirmed = useMemo(
    () =>
      ONBOARDING_CHECKLIST_ITEMS.every((item) =>
        Boolean(state.onboardingChecklist[item.id])
      ),
    [state.onboardingChecklist]
  );

  const saveOnboardingProfile = async (
    profile: Omit<OnboardingProfile, 'submittedAt'>,
    alsoSubmitToCoordinators = false,
    honeypotValue = ''
  ) => {
    if (honeypotValue.trim().length > 0) {
      throw new Error('Submission rejected by automated anti-spam check.');
    }

    const submittedAt = new Date().toISOString();
    setState((prev) => ({
      ...prev,
      onboardingProfile: {
        ...profile,
        submittedAt,
      },
    }));

    if (alsoSubmitToCoordinators) {
      try {
        const lastMs = Number(localStorage.getItem(STORAGE_KEY_INQUIRY_COOLDOWN) || '0');
        if (lastMs > 0 && Date.now() - lastMs < 60_000) {
          throw new Error(
            'Please wait 60 seconds before sending another coordinator inquiry.'
          );
        }
      } catch (cooldownErr) {
        if (cooldownErr instanceof Error && cooldownErr.message.includes('wait 60')) {
          throw cooldownErr;
        }
      }

      const id = sanitizeDocId(
        `inq-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
      );
      const path = `onboarding_inquiries/${id}`;
      try {
        await setDoc(doc(db, 'onboarding_inquiries', id), {
          handle: profile.handle.slice(0, 80),
          device: profile.device.slice(0, 60),
          startingCourse: profile.startingCourse.slice(0, 60),
          studyGoal: profile.studyGoal.slice(0, 300),
          status: 'pending_review',
          submittedAt,
        });
        try {
          localStorage.setItem(STORAGE_KEY_INQUIRY_COOLDOWN, String(Date.now()));
        } catch {
          // Ignore storage failures
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, path);
      }
    }
  };

  const resetOnboardingProfile = () => {
    setState((prev) => ({
      ...prev,
      onboardingProfile: null,
    }));
  };

  const resetAllStudyProgress = () => {
    const device = detectClientDeviceLabel();
    setState((prev) => {
      void persistCloudStudentProgress({
        completedMilestones: {},
        completedModules: {},
        mwfSessions: DEFAULT_MWF_SESSIONS,
        activeCourseCode: 'CS101',
        activeModuleIndex: 0,
        lastPortalTab: 'overview',
        lastActiveDevice: device,
      });
      return {
        ...prev,
        completedMilestones: {},
        completedModules: {},
        mwfSessions: DEFAULT_MWF_SESSIONS,
        activeCourseCode: 'CS101',
        activeModuleIndex: 0,
        lastPortalTab: 'overview',
        lastActiveDevice: device,
      };
    });
  };

  const exportStudyLog = () => {
    const lines: string[] = [
      '# DIAS Foundation (Douglas Institute of Advanced Studies) — Independent Study Log',
      `Exported: ${new Date().toLocaleDateString()}`,
      '',
      '## Weekly MWF Rhythm',
      `- Monday (${state.mwfSessions.monday.focusCourse}): ${
        state.mwfSessions.monday.completed ? 'Completed' : 'Pending'
      }${state.mwfSessions.monday.notes ? ` — ${state.mwfSessions.monday.notes}` : ''}`,
      `- Wednesday (${state.mwfSessions.wednesday.focusCourse}): ${
        state.mwfSessions.wednesday.completed ? 'Completed' : 'Pending'
      }${
        state.mwfSessions.wednesday.notes ? ` — ${state.mwfSessions.wednesday.notes}` : ''
      }`,
      `- Friday (${state.mwfSessions.friday.focusCourse}): ${
        state.mwfSessions.friday.completed ? 'Completed' : 'Pending'
      }${state.mwfSessions.friday.notes ? ` — ${state.mwfSessions.friday.notes}` : ''}`,
      '',
      '## Foundational Course Checklists (CS101–CS106)',
    ];

    for (const course of courses) {
      lines.push(`\n### ${course.code} — ${course.title}`);
      for (const m of course.milestones) {
        const done = Boolean(state.completedMilestones[`${course.code}:${m.id}`]);
        lines.push(`- [${done ? 'x' : ' '}] ${m.label}`);
      }
    }

    const blob = new Blob([lines.join('\n')], {
      type: 'text/markdown;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'dias-foundation-study-log.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Auth Actions
  const signInWithGoogle = async () => {
    setAuthError('');
    try {
      googleProvider.setCustomParameters({ prompt: 'select_account' });
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Google sign-in failed or was closed.';
      setAuthError(msg);
      throw err;
    }
  };

  const switchGoogleAccount = async () => {
    setAuthError('');
    try {
      googleProvider.setCustomParameters({ prompt: 'select_account' });
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Google account switcher was closed or failed.';
      setAuthError(msg);
      throw err;
    }
  };

  const signOutUser = async () => {
    await signOut(auth);
  };

  const invalidatePublicCache = () => {
    try {
      localStorage.removeItem(STORAGE_KEY_PUBLIC_CACHE);
    } catch {
      // Ignore
    }
  };

  const ensureCloudCoursesSeeded = async (excludeCode?: string) => {
    if (cloudCourses !== null) return;
    await Promise.all(
      FOUNDATIONAL_COURSES.filter((c) => c.code !== excludeCode).map((c) =>
        setDoc(doc(db, 'courses', sanitizeDocId(c.code)), serializeCourseForFirestore(c))
      )
    );
  };

  const ensureCloudResourcesSeeded = async (excludeId?: string) => {
    if (cloudResources !== null) return;
    await Promise.all(
      DEFAULT_RESOURCES.filter((r) => r.id !== excludeId).map((r) =>
        setDoc(doc(db, 'resources', sanitizeDocId(r.id)), serializeResourceForFirestore(r))
      )
    );
  };

  const ensureCloudFaqsSeeded = async (excludeId?: string) => {
    if (cloudFaqs !== null) return;
    await Promise.all(
      DEFAULT_FAQS.filter((f) => f.id !== excludeId).map((f) =>
        setDoc(doc(db, 'faqs', sanitizeDocId(f.id)), serializeFaqForFirestore(f))
      )
    );
  };

  const ensureCloudPoliciesSeeded = async (excludeId?: string) => {
    if (cloudPolicies !== null) return;
    await Promise.all(
      DEFAULT_POLICIES.filter((p) => p.id !== excludeId).map((p) =>
        setDoc(doc(db, 'policies', sanitizeDocId(p.id)), serializePolicyForFirestore(p))
      )
    );
  };

  const ensureCloudKnowledgeSeeded = async (excludeId?: string) => {
    if (cloudKnowledge !== null) return;
    await Promise.all(
      serverKnowledge
        .filter((k) => k.id !== excludeId)
        .map((k) =>
          setDoc(
            doc(db, 'knowledge_entries', sanitizeDocId(k.id)),
            serializeKnowledgeForFirestore(k)
          )
        )
    );
  };

  const ensureCloudNewsSeeded = async (excludeId?: string) => {
    if (cloudNewsBulletins !== null) return;
    await Promise.all(
      serverBulletins
        .filter((n) => n.id !== excludeId)
        .map((n) =>
          setDoc(
            doc(db, 'news_bulletins', sanitizeDocId(n.id)),
            serializeNewsBulletinForFirestore(n)
          )
        )
    );
  };

  // Learner Consent & Support Team actions (Zero "Admin" identity exposed to learners)
  const submitLearnerConsent = async (input: {
    handle: string;
    device: string;
    startingCourse: string;
    studyGoal: string;
  }) => {
    if (!user || !isVerifiedGoogleSession(user)) {
      throw new Error('Verified Google Sign-In is required.');
    }
    const email = getUserResolvedEmail(user);
    const now = new Date().toISOString();
    const cleanHandle = input.handle.trim().slice(0, 80);
    if (cleanHandle.length < 2) {
      throw new Error('Please enter a preferred name or handle.');
    }

    try {
      const profileRef = doc(db, 'learner_profiles', user.uid);
      const existingSnap = await getDoc(profileRef);
      const existing = existingSnap.exists()
        ? (existingSnap.data() as LearnerProfile)
        : learnerProfile;

      const payload: LearnerProfile = {
        uid: user.uid,
        email: email.slice(0, 160),
        displayName: (user.displayName || cleanHandle).slice(0, 120),
        handle: cleanHandle,
        device: input.device.slice(0, 60),
        startingCourse: input.startingCourse.slice(0, 60),
        studyGoal: input.studyGoal.trim().slice(0, 400),
        consentAccepted: true,
        consentVersion: 'v1.0',
        consentSubmittedAt: existing?.consentSubmittedAt || now,
        approved: existing?.approved ?? false,
        paymentConfirmed: existing?.paymentConfirmed ?? false,
        approvedCourses: existing?.approvedCourses ?? [],
        supportStatusNote:
          existing?.supportStatusNote ??
          'Registration submitted. Your Student Portal unlocks once readiness consent is confirmed, payment is verified by Jadai Studios, and review is completed.',
        createdAt: existing?.createdAt || now,
        updatedAt: now,
      };

      await setDoc(profileRef, payload);

      // Ensure private support thread exists AND records the learner's Gmail, track, and verification reason
      const threadRef = doc(db, 'support_threads', user.uid);
      const threadSnap = await getDoc(threadRef);
      const summaryBody = [
        `Verification Request (${payload.email})`,
        `Preferred Name: ${payload.handle}`,
        `Device: ${payload.device}`,
        `Requested Track: ${payload.startingCourse}`,
        payload.studyGoal
          ? `Reason / What I want to learn: ${payload.studyGoal}`
          : 'Consent confirmed — requesting enrolment review for CS101–CS106 access.',
      ].join(' · ');

      if (!threadSnap.exists()) {
        const sysMsgId = sanitizeDocId(`sys-${Date.now()}`);
        await setDoc(threadRef, {
          uid: user.uid,
          learnerEmail: payload.email,
          learnerHandle: payload.handle,
          lastMessagePreview: summaryBody.slice(0, 280),
          lastSenderRole: 'learner',
          unreadBySupport: true,
          unreadByLearner: true,
          updatedAt: now,
        });
        await setDoc(doc(db, 'support_threads', user.uid, 'messages', sysMsgId), {
          senderUid: 'system',
          senderRole: 'support_team',
          senderLabel: 'DIAS Support Team',
          category: 'system_update',
          body: 'System Update: Your verification request and Gmail address have been logged with the DIAS review team. You may return anytime or escalate on WhatsApp if approval has not updated yet.',
          createdAt: now,
        });
        const reqMsgId = sanitizeDocId(`req-${Date.now() + 1}`);
        await setDoc(doc(db, 'support_threads', user.uid, 'messages', reqMsgId), {
          senderUid: user.uid,
          senderRole: 'learner',
          senderLabel: payload.handle.slice(0, 80),
          category: 'message',
          body: summaryBody.slice(0, 2000),
          createdAt: new Date(Date.now() + 150).toISOString(),
        });
      } else {
        const reqMsgId = sanitizeDocId(`req-${Date.now()}`);
        await setDoc(threadRef, {
          uid: user.uid,
          learnerEmail: payload.email,
          learnerHandle: payload.handle,
          lastMessagePreview: summaryBody.slice(0, 280),
          lastSenderRole: 'learner',
          unreadBySupport: true,
          unreadByLearner: false,
          updatedAt: now,
        });
        await setDoc(doc(db, 'support_threads', user.uid, 'messages', reqMsgId), {
          senderUid: user.uid,
          senderRole: 'learner',
          senderLabel: payload.handle.slice(0, 80),
          category: 'message',
          body: summaryBody.slice(0, 2000),
          createdAt: now,
        });
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `learner_profiles/${user.uid}`);
    }
  };

  const sendLearnerSupportMessage = async (body: string) => {
    if (!user || !isVerifiedGoogleSession(user)) {
      throw new Error('Sign in with Google first.');
    }
    const email = getUserResolvedEmail(user);
    const clean = body.trim().slice(0, 2000);
    if (!clean) return;
    const now = new Date().toISOString();
    const msgId = sanitizeDocId(
      `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    );
    const handle =
      learnerProfile?.handle || user.displayName || email || 'Learner';
    try {
      await setDoc(doc(db, 'support_threads', user.uid), {
        uid: user.uid,
        learnerEmail: email.slice(0, 160),
        learnerHandle: handle.slice(0, 80),
        lastMessagePreview: clean.slice(0, 280),
        lastSenderRole: 'learner',
        unreadBySupport: true,
        unreadByLearner: false,
        updatedAt: now,
      });
      await setDoc(doc(db, 'support_threads', user.uid, 'messages', msgId), {
        senderUid: user.uid,
        senderRole: 'learner',
        senderLabel: handle.slice(0, 80),
        category: 'message',
        body: clean,
        createdAt: now,
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `support_threads/${user.uid}`);
    }
  };

  const markLearnerSupportRead = async () => {
    if (!user || !supportThread || !supportThread.unreadByLearner) return;
    try {
      await updateDoc(doc(db, 'support_threads', user.uid), {
        unreadByLearner: false,
      });
    } catch {
      // Ignore silent read-receipt errors
    }
  };

  const adminUpdateLearnerApproval = async (
    uid: string,
    patch: {
      approved: boolean;
      paymentConfirmed: boolean;
      approvedCourses: string[];
      supportStatusNote: string;
    }
  ) => {
    const existing = allLearnerProfiles.find((p) => p.uid === uid);
    if (!existing) return;
    const now = new Date().toISOString();
    const nextProfile: LearnerProfile = {
      ...existing,
      approved: patch.approved,
      paymentConfirmed: patch.paymentConfirmed,
      approvedCourses: patch.approvedCourses,
      supportStatusNote: patch.supportStatusNote.slice(0, 400),
      updatedAt: now,
    };
    const path = `learner_profiles/${uid}`;
    try {
      await setDoc(doc(db, 'learner_profiles', uid), nextProfile);

      // Post system update notification strictly from "DIAS Support Team" (never mention Admin)
      const unlocked = patch.approved && patch.paymentConfirmed;
      const updateText = unlocked
        ? `System Update: Payment confirmed and enrolment approved (${
            patch.approvedCourses.join(', ') || 'CS101–CS106'
          }). Your full Student Portal libraries, Knowledge Pack, Phone Command Centre, and Security RSS Reader are now unlocked.`
        : `System Notification: Enrolment status updated. ${patch.supportStatusNote}`;
      const existingThread = allSupportThreads.find((t) => t.uid === uid);
      await setDoc(doc(db, 'support_threads', uid), {
        uid,
        learnerEmail: existing.email,
        learnerHandle: existing.handle,
        lastMessagePreview: updateText.slice(0, 280),
        lastSenderRole: 'support_team',
        unreadBySupport: existingThread?.unreadBySupport ?? false,
        unreadByLearner: true,
        updatedAt: now,
      });
      const msgId = sanitizeDocId(`sys-${Date.now()}`);
      await setDoc(doc(db, 'support_threads', uid, 'messages', msgId), {
        senderUid: 'support_team',
        senderRole: 'support_team',
        senderLabel: 'DIAS Support Team',
        category: unlocked ? 'system_update' : 'notification',
        body: updateText,
        createdAt: now,
      });

      await recordAuditLog(
        'UPDATE_LEARNER_APPROVAL',
        uid,
        `Updated learner ${existing.email} -> approved=${patch.approved}, paid=${patch.paymentConfirmed}`
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    }
  };

  const adminUpdateLearnerProfile = async (
    uid: string,
    patch: {
      handle: string;
      device: string;
      startingCourse: string;
      studyGoal: string;
      approved?: boolean;
      paymentConfirmed?: boolean;
      approvedCourses?: string[];
      supportStatusNote?: string;
    }
  ) => {
    const existing = allLearnerProfiles.find((p) => p.uid === uid);
    if (!existing) return;
    const now = new Date().toISOString();
    const cleanHandle = (patch.handle || existing.handle).trim().slice(0, 80);
    const nextProfile: LearnerProfile = {
      ...existing,
      handle: cleanHandle.length >= 2 ? cleanHandle : existing.handle,
      device: (patch.device || existing.device).slice(0, 60),
      startingCourse: (patch.startingCourse || existing.startingCourse).slice(0, 60),
      studyGoal: (patch.studyGoal ?? existing.studyGoal).slice(0, 400),
      approved: patch.approved ?? existing.approved,
      paymentConfirmed: patch.paymentConfirmed ?? existing.paymentConfirmed,
      approvedCourses: patch.approvedCourses ?? existing.approvedCourses,
      supportStatusNote: (patch.supportStatusNote ?? existing.supportStatusNote).slice(0, 400),
      updatedAt: now,
    };
    const path = `learner_profiles/${uid}`;
    try {
      await setDoc(doc(db, 'learner_profiles', uid), nextProfile);
      const existingThread = allSupportThreads.find((t) => t.uid === uid);
      if (existingThread) {
        await updateDoc(doc(db, 'support_threads', uid), {
          learnerHandle: nextProfile.handle,
          updatedAt: now,
        });
      }
      await recordAuditLog(
        'UPDATE_LEARNER_PROFILE',
        uid,
        `Edited learner profile ${existing.email} (${nextProfile.handle}, ${nextProfile.device})`
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    }
  };

  const adminSendSupportReply = async (
    learnerUid: string,
    body: string,
    category: 'message' | 'system_update' | 'notification' = 'message'
  ) => {
    const clean = body.trim().slice(0, 2000);
    if (!clean) return;
    const now = new Date().toISOString();
    const profile = allLearnerProfiles.find((p) => p.uid === learnerUid);
    const thread = allSupportThreads.find((t) => t.uid === learnerUid);
    const msgId = sanitizeDocId(
      `rep-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    );
    try {
      await setDoc(doc(db, 'support_threads', learnerUid), {
        uid: learnerUid,
        learnerEmail: thread?.learnerEmail || profile?.email || '',
        learnerHandle: thread?.learnerHandle || profile?.handle || 'Learner',
        lastMessagePreview: clean.slice(0, 280),
        lastSenderRole: 'support_team',
        unreadBySupport: false,
        unreadByLearner: true,
        updatedAt: now,
      });
      await setDoc(doc(db, 'support_threads', learnerUid, 'messages', msgId), {
        senderUid: 'support_team',
        senderRole: 'support_team',
        senderLabel: 'DIAS Support Team',
        category,
        body: clean,
        createdAt: now,
      });
      await recordAuditLog(
        'SUPPORT_REPLY',
        learnerUid,
        `Sent DIAS Support Team ${category} to ${profile?.email || learnerUid}`
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `support_threads/${learnerUid}`);
    }
  };

  const saveProgrammeSnapshot = async (label: string) => {
    const cleanLabel = label.trim().slice(0, 140) || `Snapshot ${new Date().toLocaleDateString()}`;
    const id = sanitizeDocId(`snap-${Date.now()}`);
    const payload = {
      schemaVersion: 'dias-portal-backup-v3',
      siteSettings,
      courses,
      resources,
      faqs,
      policies,
      knowledgeEntries,
      newsBulletins,
    };
    const payloadJson = JSON.stringify(payload);
    if (payloadJson.length > 590000) {
      throw new Error('Snapshot payload exceeds Firestore document limit. Use JSON export backup.');
    }
    try {
      await setDoc(doc(db, 'programme_snapshots', id), {
        label: cleanLabel,
        createdAt: new Date().toISOString(),
        createdBy: (user?.email || 'admin').slice(0, 160),
        payloadJson,
      });
      await recordAuditLog('CREATE_SNAPSHOT', id, `Saved rollback snapshot: ${cleanLabel}`);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `programme_snapshots/${id}`);
    }
  };

  const rollbackProgrammeSnapshot = async (snapshotId: string) => {
    const snap = snapshots.find((s) => s.id === snapshotId);
    if (!snap) throw new Error('Snapshot not found.');
    await restoreProgrammeBackupJson(snap.payloadJson);
    await recordAuditLog(
      'ROLLBACK_SNAPSHOT',
      snapshotId,
      `Rolled back configuration to snapshot: ${snap.label}`
    );
  };

  const deleteProgrammeSnapshot = async (snapshotId: string) => {
    try {
      await deleteDoc(doc(db, 'programme_snapshots', snapshotId));
      await recordAuditLog('DELETE_SNAPSHOT', snapshotId, `Deleted snapshot ${snapshotId}`);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `programme_snapshots/${snapshotId}`);
    }
  };

  // Admin CRUD implementations
  const saveSiteSettings = async (
    patch: Partial<Omit<SiteSettings, 'updatedAt' | 'updatedBy'>>
  ) => {
    const actor = user?.email || user?.uid || 'admin';
    const next: SiteSettings = {
      ...siteSettings,
      ...patch,
    };
    const path = 'site_settings/global';
    try {
      await setDoc(
        doc(db, 'site_settings', 'global'),
        serializeSiteSettingsForFirestore(next, actor)
      );
      invalidatePublicCache();
      await recordAuditLog(
        'UPDATE_SETTINGS',
        'site_settings/global',
        `Updated global portal settings (${Object.keys(patch).join(', ')})`
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    }
  };

  const upsertCourse = async (course: CourseItem) => {
    const id = sanitizeDocId(course.code);
    const path = `courses/${id}`;
    try {
      await ensureCloudCoursesSeeded(course.code);
      await setDoc(doc(db, 'courses', id), serializeCourseForFirestore(course));
      invalidatePublicCache();
      await recordAuditLog('UPSERT_COURSE', id, `Saved course ${course.code} — ${course.title}`);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    }
  };

  const batchUpsertCourses = async (items: Partial<CourseItem>[]): Promise<number> => {
    const valid = items
      .filter((c) => Boolean(c && c.code && c.title))
      .slice(0, 20)
      .map((c, idx) =>
        normalizeCourseDoc(String(c.code || `CS${107 + idx}`), {
          ...c,
          order: c.order ?? courses.length + idx + 1,
        })
      );
    if (valid.length === 0) {
      throw new Error('No valid course objects found. Each entry needs at least "code" and "title".');
    }
    try {
      await ensureCloudCoursesSeeded();
      await Promise.all(
        valid.map((c) =>
          setDoc(doc(db, 'courses', sanitizeDocId(c.code)), serializeCourseForFirestore(c))
        )
      );
      invalidatePublicCache();
      await recordAuditLog(
        'BATCH_UPSERT_COURSES',
        'courses',
        `Batch uploaded ${valid.length} courses (${valid.map((c) => c.code).join(', ')})`
      );
      return valid.length;
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'courses');
    }
  };

  const deleteCourse = async (courseCode: string) => {
    const id = sanitizeDocId(courseCode);
    const path = `courses/${id}`;
    try {
      await ensureCloudCoursesSeeded(courseCode);
      await deleteDoc(doc(db, 'courses', id));
      invalidatePublicCache();
      await recordAuditLog('DELETE_COURSE', id, `Deleted course ${courseCode}`);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  const upsertResource = async (resource: ResourceItem) => {
    const id = sanitizeDocId(resource.id);
    const path = `resources/${id}`;
    try {
      await ensureCloudResourcesSeeded(resource.id);
      await setDoc(
        doc(db, 'resources', id),
        serializeResourceForFirestore(resource)
      );
      invalidatePublicCache();
      await recordAuditLog(
        'UPSERT_RESOURCE',
        id,
        `Saved resource ${resource.code}: ${resource.title}`
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    }
  };

  const deleteResource = async (resourceId: string) => {
    const id = sanitizeDocId(resourceId);
    const path = `resources/${id}`;
    try {
      await ensureCloudResourcesSeeded(resourceId);
      await deleteDoc(doc(db, 'resources', id));
      invalidatePublicCache();
      await recordAuditLog('DELETE_RESOURCE', id, `Deleted resource ${resourceId}`);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  const upsertFaq = async (faq: FaqItem) => {
    const id = sanitizeDocId(faq.id);
    const path = `faqs/${id}`;
    try {
      await ensureCloudFaqsSeeded(faq.id);
      await setDoc(doc(db, 'faqs', id), serializeFaqForFirestore(faq));
      invalidatePublicCache();
      await recordAuditLog('UPSERT_FAQ', id, `Saved FAQ: ${faq.question}`);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    }
  };

  const deleteFaq = async (faqId: string) => {
    const id = sanitizeDocId(faqId);
    const path = `faqs/${id}`;
    try {
      await ensureCloudFaqsSeeded(faqId);
      await deleteDoc(doc(db, 'faqs', id));
      invalidatePublicCache();
      await recordAuditLog('DELETE_FAQ', id, `Deleted FAQ ${faqId}`);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  const upsertPolicy = async (policy: PolicyItem) => {
    const id = sanitizeDocId(policy.id);
    const path = `policies/${id}`;
    try {
      await ensureCloudPoliciesSeeded(policy.id);
      await setDoc(doc(db, 'policies', id), serializePolicyForFirestore(policy));
      invalidatePublicCache();
      await recordAuditLog('UPSERT_POLICY', id, `Saved policy: ${policy.title}`);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    }
  };

  const deletePolicy = async (policyId: string) => {
    const id = sanitizeDocId(policyId);
    const path = `policies/${id}`;
    try {
      await ensureCloudPoliciesSeeded(policyId);
      await deleteDoc(doc(db, 'policies', id));
      invalidatePublicCache();
      await recordAuditLog('DELETE_POLICY', id, `Deleted policy ${policyId}`);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  const upsertKnowledgeEntry = async (entry: KnowledgeEntry) => {
    const id = sanitizeDocId(entry.id);
    const path = `knowledge_entries/${id}`;
    try {
      await ensureCloudKnowledgeSeeded(entry.id);
      await setDoc(
        doc(db, 'knowledge_entries', id),
        serializeKnowledgeForFirestore(entry)
      );
      invalidatePublicCache();
      await recordAuditLog(
        'UPSERT_KNOWLEDGE',
        id,
        `Saved ${entry.kind} entry: ${entry.title}`
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    }
  };

  const deleteKnowledgeEntry = async (entryId: string) => {
    const id = sanitizeDocId(entryId);
    const path = `knowledge_entries/${id}`;
    try {
      await ensureCloudKnowledgeSeeded(entryId);
      await deleteDoc(doc(db, 'knowledge_entries', id));
      invalidatePublicCache();
      await recordAuditLog(
        'DELETE_KNOWLEDGE',
        id,
        `Deleted knowledge entry ${entryId}`
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  const upsertNewsBulletin = async (bulletin: NewsBulletin) => {
    const id = sanitizeDocId(bulletin.id);
    const path = `news_bulletins/${id}`;
    try {
      await ensureCloudNewsSeeded(bulletin.id);
      await setDoc(
        doc(db, 'news_bulletins', id),
        serializeNewsBulletinForFirestore(bulletin)
      );
      invalidatePublicCache();
      await recordAuditLog(
        'UPSERT_NEWS',
        id,
        `Saved security bulletin: ${bulletin.title}`
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    }
  };

  const deleteNewsBulletin = async (bulletinId: string) => {
    const id = sanitizeDocId(bulletinId);
    const path = `news_bulletins/${id}`;
    try {
      await ensureCloudNewsSeeded(bulletinId);
      await deleteDoc(doc(db, 'news_bulletins', id));
      invalidatePublicCache();
      await recordAuditLog('DELETE_NEWS', id, `Deleted bulletin ${bulletinId}`);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  const createMediaAsset = async (
    asset: Omit<MediaAssetItem, 'id' | 'createdAt' | 'createdBy'> & { id?: string }
  ): Promise<MediaAssetItem> => {
    const id = sanitizeDocId(
      asset.id ||
        `media-${asset.kind}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    );
    const createdAt = new Date().toISOString();
    const createdBy = (user?.email || user?.uid || 'admin').slice(0, 128);
    const payload = {
      kind: asset.kind,
      label: asset.label.slice(0, 140),
      caption: asset.caption.slice(0, 240),
      sourceType: asset.sourceType,
      mimeType: asset.mimeType.slice(0, 64),
      dataOrUrl: asset.dataOrUrl,
      width: Number(asset.width) || 0,
      height: Number(asset.height) || 0,
      order: Number(asset.order) || 1,
      createdAt,
      createdBy,
    };
    const path = `media_assets/${id}`;
    try {
      await setDoc(doc(db, 'media_assets', id), payload);
      invalidatePublicCache();
      await recordAuditLog('CREATE_MEDIA', id, `Added ${asset.kind} media: ${asset.label}`);
      return { id, ...payload };
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, path);
    }
  };

  const updateMediaAsset = async (
    assetId: string,
    patch: Partial<Pick<MediaAssetItem, 'label' | 'caption' | 'order'>>
  ) => {
    const existing = mediaAssets.find((m) => m.id === assetId);
    if (!existing) return;
    const id = sanitizeDocId(assetId);
    const path = `media_assets/${id}`;
    try {
      await setDoc(doc(db, 'media_assets', id), {
        kind: existing.kind,
        label: (patch.label ?? existing.label).slice(0, 140),
        caption: (patch.caption ?? existing.caption).slice(0, 240),
        sourceType: existing.sourceType,
        mimeType: existing.mimeType,
        dataOrUrl: existing.dataOrUrl,
        width: existing.width,
        height: existing.height,
        order: Number(patch.order ?? existing.order) || 1,
        createdAt: existing.createdAt,
        createdBy: existing.createdBy,
      });
      invalidatePublicCache();
      await recordAuditLog('UPDATE_MEDIA', id, `Updated media asset ${existing.label}`);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    }
  };

  const deleteMediaAsset = async (assetId: string) => {
    const id = sanitizeDocId(assetId);
    const path = `media_assets/${id}`;
    try {
      await deleteDoc(doc(db, 'media_assets', id));
      invalidatePublicCache();
      await recordAuditLog('DELETE_MEDIA', id, `Deleted media asset ${assetId}`);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  const syncAllDefaultsToCloud = async () => {
    const actor = user?.email || user?.uid || 'admin';
    try {
      await setDoc(
        doc(db, 'site_settings', 'global'),
        serializeSiteSettingsForFirestore(siteSettings, actor)
      );
      await Promise.all([
        ...courses.map((c) =>
          setDoc(doc(db, 'courses', sanitizeDocId(c.code)), serializeCourseForFirestore(c))
        ),
        ...resources.map((r) =>
          setDoc(
            doc(db, 'resources', sanitizeDocId(r.id)),
            serializeResourceForFirestore(r)
          )
        ),
        ...faqs.map((f) =>
          setDoc(doc(db, 'faqs', sanitizeDocId(f.id)), serializeFaqForFirestore(f))
        ),
        ...policies.map((p) =>
          setDoc(
            doc(db, 'policies', sanitizeDocId(p.id)),
            serializePolicyForFirestore(p)
          )
        ),
        ...knowledgeEntries.map((k) =>
          setDoc(
            doc(db, 'knowledge_entries', sanitizeDocId(k.id)),
            serializeKnowledgeForFirestore(k)
          )
        ),
        ...newsBulletins.map((n) =>
          setDoc(
            doc(db, 'news_bulletins', sanitizeDocId(n.id)),
            serializeNewsBulletinForFirestore(n)
          )
        ),
      ]);
      invalidatePublicCache();
      await recordAuditLog(
        'SYNC_ALL_DEFAULTS',
        'portal-bundle',
        `Synchronised siteSettings, ${courses.length} courses, ${resources.length} resources, ${faqs.length} FAQs, ${policies.length} policies, ${knowledgeEntries.length} knowledge entries, and ${newsBulletins.length} news bulletins to Firestore`
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'site_settings/global');
    }
  };

  const updateInquiryStatus = async (
    inquiryId: string,
    status: OnboardingInquiryRecord['status']
  ) => {
    const existing = inquiries.find((i) => i.id === inquiryId);
    if (!existing) return;
    const id = sanitizeDocId(inquiryId);
    const path = `onboarding_inquiries/${id}`;
    try {
      await setDoc(doc(db, 'onboarding_inquiries', id), {
        handle: existing.handle,
        device: existing.device,
        startingCourse: existing.startingCourse,
        studyGoal: existing.studyGoal,
        status,
        submittedAt: existing.submittedAt,
      });
      await recordAuditLog(
        'UPDATE_INQUIRY',
        id,
        `Updated inquiry for ${existing.handle} to ${status}`
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    }
  };

  const deleteInquiry = async (inquiryId: string) => {
    const id = sanitizeDocId(inquiryId);
    const path = `onboarding_inquiries/${id}`;
    try {
      await deleteDoc(doc(db, 'onboarding_inquiries', id));
      await recordAuditLog('DELETE_INQUIRY', id, `Deleted inquiry ${inquiryId}`);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  const addAdminUser = async (uid: string, email: string) => {
    const id = sanitizeDocId(uid.trim());
    const path = `admins/${id}`;
    try {
      await setDoc(doc(db, 'admins', id), {
        email: email.trim().slice(0, 160),
        role: 'admin',
        addedAt: new Date().toISOString(),
        addedBy: (user?.email || user?.uid || 'admin').slice(0, 128),
      });
      await recordAuditLog('GRANT_ADMIN', id, `Granted co-admin access to ${email.trim()}`);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, path);
    }
  };

  const removeAdminUser = async (uid: string) => {
    const id = sanitizeDocId(uid.trim());
    const path = `admins/${id}`;
    try {
      await deleteDoc(doc(db, 'admins', id));
      await recordAuditLog('REVOKE_ADMIN', id, `Revoked co-admin access for UID ${id}`);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  const exportProgrammeBackupJson = () => {
    const payload = {
      schemaVersion: 'dias-portal-backup-v3',
      exportedAt: new Date().toISOString(),
      exportedBy: user?.email || 'admin',
      siteSettings,
      courses,
      resources,
      faqs,
      policies,
      knowledgeEntries,
      newsBulletins,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dias-foundation-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const restoreProgrammeBackupJson = async (jsonText: string) => {
    let parsed: {
      siteSettings?: Partial<SiteSettings>;
      courses?: Partial<CourseItem>[];
      resources?: Partial<ResourceItem>[];
      faqs?: Partial<FaqItem>[];
      policies?: Partial<PolicyItem>[];
      knowledgeEntries?: Partial<KnowledgeEntry>[];
      newsBulletins?: Partial<NewsBulletin>[];
    };
    try {
      parsed = JSON.parse(jsonText) as typeof parsed;
    } catch {
      throw new Error('Invalid JSON file. Please select a valid DIAS Foundation backup export.');
    }

    if (!parsed || typeof parsed !== 'object') {
      throw new Error('Backup JSON payload must be an object.');
    }

    const actor = user?.email || user?.uid || 'admin';
    const nextSettings: SiteSettings = {
      ...DEFAULT_SITE_SETTINGS,
      ...(parsed.siteSettings ?? {}),
    };

    const nextCourses = Array.isArray(parsed.courses)
      ? parsed.courses
          .slice(0, 20)
          .filter((c) => Boolean(c.code && c.title))
          .map((c, idx) =>
            normalizeCourseDoc(c.code || `CS${101 + idx}`, c)
          )
      : [];

    const nextResources = Array.isArray(parsed.resources)
      ? parsed.resources
          .slice(0, 50)
          .filter((r) => Boolean(r.title))
          .map((r, idx) =>
            normalizeResourceDoc(r.id || `res-${idx + 1}`, r)
          )
      : [];

    const nextFaqs = Array.isArray(parsed.faqs)
      ? parsed.faqs
          .slice(0, 40)
          .filter((f) => Boolean(f.question && f.answer))
          .map((f, idx) => ({
            id: sanitizeDocId(f.id || `faq-${idx + 1}`),
            question: String(f.question),
            answer: String(f.answer),
            category: String(f.category || 'General'),
            order: Number(f.order ?? idx + 1),
            updatedAt: new Date().toISOString(),
          }))
      : [];

    const nextPolicies = Array.isArray(parsed.policies)
      ? parsed.policies
          .slice(0, 20)
          .filter((p) => Boolean(p.title && p.body))
          .map((p, idx) => ({
            id: sanitizeDocId(p.id || `policy-${idx + 1}`),
            title: String(p.title),
            summary: String(p.summary || ''),
            body: String(p.body),
            lastReviewed: String(p.lastReviewed || 'Restored Policy'),
            order: Number(p.order ?? idx + 1),
            updatedAt: new Date().toISOString(),
          }))
      : [];

    const nextKnowledge = Array.isArray(parsed.knowledgeEntries)
      ? parsed.knowledgeEntries
          .slice(0, 120)
          .filter((k) => Boolean(k.title))
          .map((k, idx) =>
            normalizeKnowledgeDoc(k.id || `kn-${idx + 1}`, k)
          )
      : [];

    const nextNews = Array.isArray(parsed.newsBulletins)
      ? parsed.newsBulletins
          .slice(0, 40)
          .filter((n) => Boolean(n.title))
          .map((n, idx) =>
            normalizeNewsBulletinDoc(n.id || `bul-${idx + 1}`, n)
          )
      : [];

    try {
      if (parsed.siteSettings) {
        await setDoc(
          doc(db, 'site_settings', 'global'),
          serializeSiteSettingsForFirestore(nextSettings, actor)
        );
      }

      await Promise.all([
        ...nextCourses.map((c) =>
          setDoc(
            doc(db, 'courses', sanitizeDocId(c.code)),
            serializeCourseForFirestore(c)
          )
        ),
        ...nextResources.map((r) =>
          setDoc(
            doc(db, 'resources', sanitizeDocId(r.id)),
            serializeResourceForFirestore(r)
          )
        ),
        ...nextFaqs.map((f) =>
          setDoc(doc(db, 'faqs', sanitizeDocId(f.id)), serializeFaqForFirestore(f))
        ),
        ...nextPolicies.map((p) =>
          setDoc(
            doc(db, 'policies', sanitizeDocId(p.id)),
            serializePolicyForFirestore(p)
          )
        ),
        ...nextKnowledge.map((k) =>
          setDoc(
            doc(db, 'knowledge_entries', sanitizeDocId(k.id)),
            serializeKnowledgeForFirestore(k)
          )
        ),
        ...nextNews.map((n) =>
          setDoc(
            doc(db, 'news_bulletins', sanitizeDocId(n.id)),
            serializeNewsBulletinForFirestore(n)
          )
        ),
      ]);

      invalidatePublicCache();
      await recordAuditLog(
        'RESTORE_BACKUP',
        'portal-bundle',
        `Restored backup: ${nextCourses.length} courses, ${nextResources.length} resources, ${nextFaqs.length} FAQs, ${nextPolicies.length} policies, ${nextKnowledge.length} knowledge entries, ${nextNews.length} bulletins`
      );

      return {
        restoredCounts: {
          courses: nextCourses.length,
          resources: nextResources.length,
          faqs: nextFaqs.length,
          policies: nextPolicies.length,
          knowledgeEntries: nextKnowledge.length,
          newsBulletins: nextNews.length,
        },
      };
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'site_settings/global');
    }
  };

  return (
    <StudyContext.Provider
      value={{
        page,
        selectedCourseCode,
        portalTab,
        setPortalTab: updatePortalTab,
        navigate,
        theme,
        toggleTheme,
        setThemeMode,
        cycleTheme,
        liteMode,
        toggleLiteMode,
        matrixPaused,
        toggleMatrixPaused,
        authReady,
        user,
        resolvedUserEmail,
        isAdmin,
        learnerProfile,
        loadingLearnerProfile,
        isApprovedLearner,
        authError,
        signInWithGoogle,
        switchGoogleAccount,
        signOutUser,
        submitLearnerConsent,
        siteSettings,
        cloudSyncedSettings,
        loadingContent,
        courses,
        resources,
        faqs,
        policies,
        knowledgeEntries,
        newsBulletins,
        phoneBoundaries,
        loadingStudentLibrary,
        studentLibraryError,
        rssPreviewItems,
        rssPreviewStatus,
        rssFeedItems,
        rssSources,
        rssFeedStatus,
        rssFeedNote,
        refreshRssPreview,
        refreshProtectedRssFeed,
        mediaAssets,
        founderGallery,
        activeBackgroundUrl,
        syncError,
        refreshPublicData: () => refreshPublicData(true),
        supportThread,
        supportMessages,
        sendLearnerSupportMessage,
        markLearnerSupportRead,
        completedMilestones: state.completedMilestones,
        completedModules: state.completedModules,
        activeCourseCode: state.activeCourseCode,
        activeModuleIndex: state.activeModuleIndex,
        lastPortalTab: state.lastPortalTab,
        lastActiveDevice: state.lastActiveDevice,
        toggleMilestone,
        toggleCourseModule,
        setActiveStudyPointer,
        getCourseProgress,
        totalMilestonesProgress,
        mwfSessions: state.mwfSessions,
        updateMwfSession,
        onboardingChecklist: state.onboardingChecklist,
        toggleOnboardingCheck,
        allChecklistConfirmed,
        onboardingProfile: state.onboardingProfile,
        saveOnboardingProfile,
        resetOnboardingProfile,
        resetAllStudyProgress,
        exportStudyLog,
        terminalHistory: state.terminalHistory,
        terminalNotes: state.terminalNotes,
        recordTerminalCommand,
        addTerminalNote,
        deleteTerminalNote,
        clearTerminalHistory,
        saveSiteSettings,
        upsertCourse,
        batchUpsertCourses,
        deleteCourse,
        upsertResource,
        deleteResource,
        upsertFaq,
        deleteFaq,
        upsertPolicy,
        deletePolicy,
        upsertKnowledgeEntry,
        deleteKnowledgeEntry,
        upsertNewsBulletin,
        deleteNewsBulletin,
        createMediaAsset,
        updateMediaAsset,
        deleteMediaAsset,
        syncAllDefaultsToCloud,
        exportProgrammeBackupJson,
        restoreProgrammeBackupJson,
        allLearnerProfiles,
        adminUpdateLearnerApproval,
        adminUpdateLearnerProfile,
        allSupportThreads,
        adminSendSupportReply,
        snapshots,
        saveProgrammeSnapshot,
        rollbackProgrammeSnapshot,
        deleteProgrammeSnapshot,
        inquiries,
        updateInquiryStatus,
        deleteInquiry,
        adminUsers,
        addAdminUser,
        removeAdminUser,
        auditLogs,
      }}
    >
      {children}
    </StudyContext.Provider>
  );
}

export function useStudy() {
  const ctx = useContext(StudyContext);
  if (!ctx) {
    throw new Error('useStudy must be used within StudyProvider');
  }
  return ctx;
}
