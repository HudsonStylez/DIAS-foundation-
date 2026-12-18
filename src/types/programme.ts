export type CohortStatus = 'completed' | 'current_focus' | 'upcoming';

export type PackageHostingStatus =
  | 'hosting_granted_file_list_pending'
  | 'correction_pending_integration';

export type InfoClassification =
  | 'confirmed'
  | 'awaiting_confirmation'
  | 'proposed_feature';

export type PublishState = 'published' | 'draft';

export type PageId =
  | 'home'
  | 'foundation'
  | 'experience'
  | 'discover'
  | 'promotion'
  | 'enquiries'
  | 'portal'
  | 'about'
  | 'policies'
  | 'admin';

export type PortalTabId = 'overview' | 'knowledge' | 'phone' | 'rss' | 'support';

export type FounderGalleryMode = 'cascade' | 'cube' | 'fade';

export type ThemeMode = 'light' | 'dark' | 'vignette';

export interface TuitionTier {
  id: string;
  title: string;
  badge: string;
  priceUsd: string;
  priceLocal: string;
  cadence: string;
  summary: string;
  features: string[];
  ctaLabel: string;
  actionType?: 'portal' | 'whatsapp' | 'email' | 'enquiries';
}

export interface TerminalNoteItem {
  id: string;
  text: string;
  createdAt: string;
}

export interface InternationalPartnerSlot {
  id: string;
  name: string;
  category: 'Founding Body' | 'Corporate Sponsor' | 'Academic Alliance';
  region: string;
  summary: string;
  websiteUrl?: string;
}

export interface FounderExhibitItem {
  id: string;
  imageUrl: string;
  title: string;
  roleLabel: string;
  caption: string;
  quoteText?: string;
  writeupParagraphs: string[];
  highlights: string[];
}

export interface CourseMilestone {
  id: string;
  label: string;
}

export interface PackageAssetSlot {
  id: string;
  label: string;
  filenameSlot: string;
  formatNote: string;
  status: 'awaiting_file_supply' | 'pending_bundle_integration' | 'ready';
  downloadUrl?: string;
}

export interface CourseItem {
  code: string;
  order: number;
  title: string;
  cohortStatus: CohortStatus;
  cohortStatusLabel: string;
  packageStatus: PackageHostingStatus;
  packageStatusNote: string;
  summary: string;
  systemsFocus: string;
  objectives: string[];
  modules: string[];
  exercises: string[];
  assessments: string[];
  tools: string[];
  version: string;
  completionInfo: string;
  safePracticeScope: string;
  discordRoutingNote: string;
  packageAssets: PackageAssetSlot[];
  milestones: CourseMilestone[];
  specialNotice?: string;
  publishState?: PublishState;
  updatedAt?: string;
}

export interface EvaluatorTemplate {
  code: string;
  title: string;
  documentType: 'Evaluation Template';
  classification: InfoClassification;
  focusArea: string;
  summary: string;
  criteria: string[];
}

export interface FutureSpecialisationTrack {
  id: string;
  codeRange: string;
  title: string;
  statusNote: string;
  summary: string;
}

export interface SafetyPrinciple {
  id: string;
  title: string;
  summary: string;
  detail: string;
}

export type StudyDayKey = 'monday' | 'wednesday' | 'friday';

export interface MwfSessionState {
  completed: boolean;
  focusCourse: string;
  notes: string;
}

export interface OnboardingProfile {
  handle: string;
  device: 'Android Phone' | 'Desktop / Laptop' | 'Android + Desktop';
  startingCourse: string;
  studyGoal: string;
  submittedAt: string;
}

export interface LearnerProfile {
  uid: string;
  email: string;
  displayName: string;
  handle: string;
  device: string;
  startingCourse: string;
  studyGoal: string;
  consentAccepted: boolean;
  consentVersion: string;
  consentSubmittedAt: string;
  approved: boolean;
  paymentConfirmed: boolean;
  approvedCourses: string[];
  supportStatusNote: string;
  createdAt: string;
  updatedAt: string;
}

export interface SupportThread {
  uid: string;
  learnerEmail: string;
  learnerHandle: string;
  lastMessagePreview: string;
  lastSenderRole: 'learner' | 'support_team';
  unreadBySupport: boolean;
  unreadByLearner: boolean;
  updatedAt: string;
}

export interface SupportMessage {
  id: string;
  senderUid: string;
  senderRole: 'learner' | 'support_team';
  senderLabel: string;
  category: 'message' | 'system_update' | 'notification';
  body: string;
  createdAt: string;
}

export interface ProgrammeSnapshotRecord {
  id: string;
  label: string;
  createdAt: string;
  createdBy: string;
  payloadJson: string;
}

export interface SanitizedRssItem {
  id: string;
  title: string;
  summary: string;
  link: string;
  sourceId: string;
  sourceName: string;
  topic: string;
  publishedAt: string;
}

export interface RssSourceInfo {
  id: string;
  name: string;
  topic: string;
  status?: string;
}

export interface SiteSettings {
  cohortBanner: string;
  weeklyAnnouncement: string;
  lab05Integrated: boolean;
  relationshipStatement: string;
  enrolmentFormUrl: string;
  discordInviteUrl: string;
  discordInvitePendingVerify: boolean;
  discordServerId: string;
  discordMemberCount: number;
  discordCountNote: string;
  discordDescription: string;
  whatsappInviteUrl: string;
  whatsappTypeLabel: string;
  whatsappEscalationNumber?: string;
  internationalFoundingNote?: string;
  internationalSponsorNote?: string;
  internationalPartners?: InternationalPartnerSlot[];
  tuitionTiers?: TuitionTier[];
  pricingNote?: string;
  backgroundMode: 'preset' | 'url' | 'media';
  backgroundUrl: string;
  backgroundMediaId: string;
  backgroundOverlayOpacity: number;
  founderName: string;
  founderTitle: string;
  founderBio: string;
  founderGalleryMode: FounderGalleryMode;
  updatedAt: string;
  updatedBy: string;
}

export type ResourceAccessLevel = 'Public' | 'Student' | 'Admin Only';

export interface ResourceItem {
  id: string;
  code: string;
  title: string;
  category: 'packages' | 'evaluators' | 'guides';
  categoryLabel: string;
  week: string;
  resourceType: string;
  source: string;
  version: string;
  publishedDate: string;
  accessLevel: ResourceAccessLevel;
  verifiedStatus: string;
  pendingNotice: string;
  downloadUrl: string;
  isReady: boolean;
  order: number;
  publishState?: PublishState;
  updatedAt: string;
}

export type KnowledgeEntryKind =
  | 'glossary'
  | 'command'
  | 'tool'
  | 'cheatsheet'
  | 'minilab'
  | 'phone';

export interface KnowledgeEntry {
  id: string;
  kind: KnowledgeEntryKind;
  category: string;
  title: string;
  summary: string;
  practicalDetail: string;
  commandSyntax: string;
  argumentsNote: string;
  exampleOutput: string;
  osSupport: string;
  safetyNote: string;
  officialUrl: string;
  relatedTerms: string;
  linkedCourses: string[];
  order: number;
  publishState?: PublishState;
  updatedAt: string;
}

export interface NewsBulletin {
  id: string;
  title: string;
  category: string;
  summary: string;
  sourceLabel: string;
  sourceUrl: string;
  publishedDate: string;
  linkedCourse: string;
  pinned: boolean;
  order: number;
  publishState?: PublishState;
  updatedAt: string;
}

export interface LiveAdvisoryItem {
  cveID: string;
  vendorProject: string;
  product: string;
  vulnerabilityName: string;
  dateAdded: string;
  shortDescription: string;
  requiredAction: string;
  dueDate: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  order: number;
  updatedAt: string;
}

export interface PolicyItem {
  id: string;
  title: string;
  summary: string;
  body: string;
  lastReviewed: string;
  order: number;
  updatedAt: string;
}

export interface MediaAssetItem {
  id: string;
  kind: 'background' | 'founder';
  label: string;
  caption: string;
  sourceType: 'upload' | 'url' | 'preset';
  mimeType: string;
  dataOrUrl: string;
  width: number;
  height: number;
  order: number;
  createdAt: string;
  createdBy: string;
}

export interface OnboardingInquiryRecord {
  id: string;
  handle: string;
  device: string;
  startingCourse: string;
  studyGoal: string;
  status: 'pending_review' | 'reviewed' | 'archived';
  submittedAt: string;
}

export interface AuditLogRecord {
  id: string;
  action: string;
  target: string;
  summary: string;
  actorUid: string;
  actorEmail: string;
  createdAt: string;
}

export interface AssetInventoryItem {
  id: string;
  asset: string;
  purpose: string;
  accessLevel: 'Public' | 'Student / Invited' | 'Restricted';
  availability: string;
  location: string;
}
