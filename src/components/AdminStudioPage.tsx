import {
  AlertTriangle,
  ArrowUp,
  BookOpen,
  CheckCircle2,
  CloudUpload,
  Download,
  Eye,
  FileText,
  FolderOpen,
  History,
  ImagePlus,
  KeyRound,
  Layers,
  LogIn,
  LogOut,
  MessageSquare,
  Palette,
  RefreshCw,
  RotateCcw,
  Save,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { AUTHORIZED_ADMIN_EMAILS, useStudy } from '../context/StudyContext';
import {
  BACKGROUND_PRESETS,
  DEFAULT_INTERNATIONAL_PARTNERS,
  DEFAULT_TUITION_TIERS,
} from '../data/curriculum';
import { autoscaleImageFile, isSafeDisplayUrl } from '../lib/imageAutoscale';
import {
  FounderGalleryMode,
  InternationalPartnerSlot,
  TuitionTier,
} from '../types/programme';
import {
  AdminCommunityInquiriesTab,
  AdminFaqsPoliciesTab,
} from './AdminCommunityContentTab';
import {
  AdminCoursesTab,
  AdminResourcesTab,
} from './AdminCoursesResourcesTab';
import { AdminKnowledgeNewsTab } from './AdminKnowledgeNewsTab';
import { AdminLearnerSupportTab } from './AdminLearnerSupportTab';

type AdminTab =
  | 'overview'
  | 'learners'
  | 'appearance'
  | 'founder'
  | 'courses'
  | 'resources'
  | 'knowledge'
  | 'policies'
  | 'community'
  | 'audit';

interface ConfirmActionState {
  title: string;
  description: string;
  confirmLabel: string;
  onConfirm: () => Promise<void>;
}

export function AdminStudioPage() {
  const {
    authReady,
    user,
    resolvedUserEmail,
    isAdmin,
    authError,
    signInWithGoogle,
    switchGoogleAccount,
    signOutUser,
    siteSettings,
    cloudSyncedSettings,
    courses,
    resources,
    saveSiteSettings,
    mediaAssets,
    founderGallery,
    createMediaAsset,
    updateMediaAsset,
    deleteMediaAsset,
    syncAllDefaultsToCloud,
    exportProgrammeBackupJson,
    restoreProgrammeBackupJson,
    snapshots,
    saveProgrammeSnapshot,
    rollbackProgrammeSnapshot,
    deleteProgrammeSnapshot,
    allLearnerProfiles,
    allSupportThreads,
    auditLogs,
  } = useStudy();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [feedback, setFeedback] = useState<{ msg: string; isError: boolean } | null>(
    null
  );
  const [busy, setBusy] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [confirmState, setConfirmState] = useState<ConfirmActionState | null>(null);
  const [snapshotLabel, setSnapshotLabel] = useState('');

  // Overview state
  const [cohortBanner, setCohortBanner] = useState(siteSettings.cohortBanner);
  const [weeklyAnnouncement, setWeeklyAnnouncement] = useState(
    siteSettings.weeklyAnnouncement
  );
  const [relationshipStatement, setRelationshipStatement] = useState(
    siteSettings.relationshipStatement
  );
  const [lab05Integrated, setLab05Integrated] = useState(
    siteSettings.lab05Integrated
  );
  const [whatsappEscalationNumber, setWhatsappEscalationNumber] = useState(
    siteSettings.whatsappEscalationNumber || '2348127636057'
  );
  const [internationalFoundingNote, setInternationalFoundingNote] = useState(
    siteSettings.internationalFoundingNote || ''
  );
  const [internationalSponsorNote, setInternationalSponsorNote] = useState(
    siteSettings.internationalSponsorNote || ''
  );
  const [internationalPartners, setInternationalPartners] = useState<
    InternationalPartnerSlot[]
  >(siteSettings.internationalPartners ?? DEFAULT_INTERNATIONAL_PARTNERS);
  const [tuitionTiers, setTuitionTiers] = useState<TuitionTier[]>(
    siteSettings.tuitionTiers ?? DEFAULT_TUITION_TIERS
  );
  const [pricingNote, setPricingNote] = useState(
    siteSettings.pricingNote || ''
  );

  // Appearance state
  const [bgUrlInput, setBgUrlInput] = useState(siteSettings.backgroundUrl);
  const [bgOverlay, setBgOverlay] = useState(siteSettings.backgroundOverlayOpacity);
  const [bgLabelInput, setBgLabelInput] = useState('');

  // Founder state
  const [founderName, setFounderName] = useState(siteSettings.founderName);
  const [founderTitle, setFounderTitle] = useState(siteSettings.founderTitle);
  const [founderBio, setFounderBio] = useState(siteSettings.founderBio);
  const [founderGalleryMode, setFounderGalleryMode] = useState<FounderGalleryMode>(
    siteSettings.founderGalleryMode
  );
  const [founderPhotoLabel, setFounderPhotoLabel] = useState('');
  const [founderPhotoCaption, setFounderPhotoCaption] = useState('');
  const [founderPhotoUrl, setFounderPhotoUrl] = useState('');

  useEffect(() => {
    setCohortBanner(siteSettings.cohortBanner);
    setWeeklyAnnouncement(siteSettings.weeklyAnnouncement);
    setRelationshipStatement(siteSettings.relationshipStatement);
    setLab05Integrated(siteSettings.lab05Integrated);
    setWhatsappEscalationNumber(
      siteSettings.whatsappEscalationNumber || '2348127636057'
    );
    setInternationalFoundingNote(siteSettings.internationalFoundingNote || '');
    setInternationalSponsorNote(siteSettings.internationalSponsorNote || '');
    setInternationalPartners(
      siteSettings.internationalPartners ?? DEFAULT_INTERNATIONAL_PARTNERS
    );
    setTuitionTiers(siteSettings.tuitionTiers ?? DEFAULT_TUITION_TIERS);
    setPricingNote(siteSettings.pricingNote || '');
    setBgUrlInput(siteSettings.backgroundUrl);
    setBgOverlay(siteSettings.backgroundOverlayOpacity);
    setFounderName(siteSettings.founderName);
    setFounderTitle(siteSettings.founderTitle);
    setFounderBio(siteSettings.founderBio);
    setFounderGalleryMode(siteSettings.founderGalleryMode);
  }, [
    siteSettings.updatedAt,
    siteSettings.cohortBanner,
    siteSettings.weeklyAnnouncement,
    siteSettings.relationshipStatement,
    siteSettings.lab05Integrated,
    siteSettings.whatsappEscalationNumber,
    siteSettings.internationalFoundingNote,
    siteSettings.internationalSponsorNote,
    siteSettings.internationalPartners,
    siteSettings.tuitionTiers,
    siteSettings.pricingNote,
    siteSettings.backgroundUrl,
    siteSettings.backgroundOverlayOpacity,
    siteSettings.founderName,
    siteSettings.founderTitle,
    siteSettings.founderBio,
    siteSettings.founderGalleryMode,
  ]);

  const notify = (msg: string, isError = false) => {
    setFeedback({ msg, isError });
  };

  if (!authReady) {
    return (
      <section className="py-16 mx-auto max-w-4xl px-4 sm:px-6">
        <div className="glass-surface rounded-2xl p-8 text-center text-sm text-slate-500 dark:text-slate-400">
          Verifying cloud authentication session...
        </div>
      </section>
    );
  }

  if (!user || !isAdmin) {
    const currentEmail = resolvedUserEmail || user?.email || user?.uid || '';
    return (
      <section className="py-12 sm:py-16 mx-auto max-w-3xl px-4 sm:px-6">
        <div className="termux-surface rounded-2xl p-6 sm:p-10 space-y-5 border border-[#00FF66]/25 shadow-2xl">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold text-emerald-700 dark:text-[#00FF66]">
            <ShieldCheck className="h-4 w-4" />
            <span>DIAS Admin Studio · Restricted Cloud Gateway</span>
          </div>
          <h1 className="font-serif-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-[#E8ECF3]">
            DIAS Foundation Admin Studio
          </h1>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-[#9AA6B8]">
            Cloud write access is strictly locked to verified sessions for the authorised DIAS Foundation administrator Google accounts:
          </p>
          <div className="flex flex-wrap gap-2 font-mono text-xs">
            {AUTHORIZED_ADMIN_EMAILS.map((email) => (
              <span
                key={email}
                className="rounded-lg border border-emerald-500/30 dark:border-[#00FF66]/30 bg-emerald-500/10 dark:bg-[#020503] px-3 py-1.5 font-semibold text-emerald-800 dark:text-[#00FF66]"
              >
                {email}
              </span>
            ))}
          </div>

          {user && !isAdmin && (
            <div className="rounded-xl border border-[#C0392B]/45 bg-[#C0392B]/10 p-4 text-xs text-rose-900 dark:text-rose-200 space-y-3">
              <p className="font-semibold">
                Signed in as {currentEmail} — This Google account is not on the
                authorised DIAS Foundation admin allowlist.
              </p>
              <p>
                Switch Google account directly below and choose{' '}
                <code className="font-mono">jadaistudios.offcll@gmail.com</code> or{' '}
                <code className="font-mono">theodouglasjr@gmail.com</code>.
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => void switchGoogleAccount()}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 dark:bg-[#00FF66] dark:hover:bg-[#10B981] px-3.5 py-1.5 font-semibold text-white dark:text-[#020503]"
                >
                  <LogIn className="h-3.5 w-3.5" />
                  <span>Switch Gmail Account</span>
                </button>
                <button
                  type="button"
                  onClick={signOutUser}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#C0392B]/45 px-3 py-1.5 font-semibold"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}

          {authError && (
            <div className="rounded-xl border border-[#C0392B]/45 bg-[#C0392B]/10 p-3.5 text-xs text-rose-800 dark:text-rose-200">
              {authError}
            </div>
          )}

          {!user && (
            <button
              type="button"
              onClick={() => void signInWithGoogle()}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 dark:bg-[#00FF66] dark:hover:bg-[#10B981] px-6 py-2.5 text-sm font-semibold text-white dark:text-[#020503] transition-colors"
            >
              <LogIn className="h-4 w-4" />
              <span>Sign In with Google</span>
            </button>
          )}
        </div>
      </section>
    );
  }

  const uploadedBackgrounds = mediaAssets.filter((m) => m.kind === 'background');
  const cloudFounderAssets = mediaAssets.filter(
    (m) => m.kind === 'founder' && m.sourceType !== 'preset' && m.createdBy !== 'system'
  );

  const handleUploadBackgroundFile = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const scaled = await autoscaleImageFile(file, {
        maxWidth: 1600,
        maxHeight: 900,
        maxChars: 220000,
      });
      const created = await createMediaAsset({
        kind: 'background',
        label: bgLabelInput.trim() || file.name.replace(/\.[^.]+$/, ''),
        caption: `Autoscaled ${scaled.width}×${scaled.height}`,
        sourceType: 'upload',
        mimeType: scaled.mimeType,
        dataOrUrl: scaled.dataUrl,
        width: scaled.width,
        height: scaled.height,
        order: uploadedBackgrounds.length + 1,
      });
      await saveSiteSettings({
        backgroundMode: 'media',
        backgroundMediaId: created.id,
        backgroundOverlayOpacity: bgOverlay,
      });
      setBgLabelInput('');
      notify(
        `Uploaded autoscaled backdrop (${scaled.width}×${scaled.height}) and applied live.`
      );
    } catch (err) {
      notify(
        err instanceof Error ? err.message : 'Background upload failed.',
        true
      );
    } finally {
      setBusy(false);
      e.target.value = '';
    }
  };

  const handleUploadFounderFile = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const scaled = await autoscaleImageFile(file, {
        maxWidth: 1080,
        maxHeight: 1080,
        maxChars: 210000,
      });
      await createMediaAsset({
        kind: 'founder',
        label: founderPhotoLabel.trim() || file.name.replace(/\.[^.]+$/, ''),
        caption:
          founderPhotoCaption.trim() ||
          `Founder showcase image (${scaled.width}×${scaled.height})`,
        sourceType: 'upload',
        mimeType: scaled.mimeType,
        dataOrUrl: scaled.dataUrl,
        width: scaled.width,
        height: scaled.height,
        order: cloudFounderAssets.length + 1,
      });
      setFounderPhotoLabel('');
      setFounderPhotoCaption('');
      notify(
        `Added autoscaled Founder photo (${scaled.width}×${scaled.height}) to cloud gallery.`
      );
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Photo upload failed.', true);
    } finally {
      setBusy(false);
      e.target.value = '';
    }
  };

  const handleAddFounderUrl = async () => {
    const cleanUrl = founderPhotoUrl.trim();
    if (!isSafeDisplayUrl(cleanUrl)) {
      notify('Please enter a valid https:// image URL.', true);
      return;
    }
    setBusy(true);
    try {
      await createMediaAsset({
        kind: 'founder',
        label: founderPhotoLabel.trim() || 'Founder Portrait',
        caption: founderPhotoCaption.trim() || 'DIAS Foundation leadership',
        sourceType: 'url',
        mimeType: 'image/jpeg',
        dataOrUrl: cleanUrl,
        width: 1080,
        height: 1080,
        order: cloudFounderAssets.length + 1,
      });
      setFounderPhotoUrl('');
      setFounderPhotoLabel('');
      setFounderPhotoCaption('');
      notify('Added external Founder photo URL to live gallery.');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Failed to add photo.', true);
    } finally {
      setBusy(false);
    }
  };

  const handleBackupFileSelected = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const jsonText = await file.text();
      setConfirmState({
        title: 'Restore Portal Backup from JSON',
        description: `Are you sure you want to restore site settings, courses, resources, FAQs, and policies from "${file.name}"? Existing documents with matching IDs will be overwritten in Firestore.`,
        confirmLabel: 'Restore Backup',
        onConfirm: async () => {
          setBusy(true);
          try {
            const res = await restoreProgrammeBackupJson(jsonText);
            notify(
              `Restored backup: ${res.restoredCounts.courses} courses, ${res.restoredCounts.resources} resources, ${res.restoredCounts.faqs} FAQs, ${res.restoredCounts.policies} policies.`
            );
          } catch (err) {
            notify(
              err instanceof Error ? err.message : 'JSON restore failed.',
              true
            );
          } finally {
            setBusy(false);
          }
        },
      });
    } catch {
      notify('Could not read the selected JSON file.', true);
    } finally {
      e.target.value = '';
    }
  };

  const publishOverviewDraft = async () => {
    setBusy(true);
    try {
      await saveSiteSettings({
        cohortBanner: cohortBanner.trim(),
        weeklyAnnouncement: weeklyAnnouncement.trim(),
        relationshipStatement: relationshipStatement.trim(),
        lab05Integrated,
        whatsappEscalationNumber: whatsappEscalationNumber.trim(),
        internationalFoundingNote: internationalFoundingNote.trim(),
        internationalSponsorNote: internationalSponsorNote.trim(),
        internationalPartners: internationalPartners
          .filter((p) => p.name.trim().length > 0)
          .slice(0, 8),
        tuitionTiers: tuitionTiers
          .filter((t) => t.title.trim().length > 0)
          .slice(0, 8),
        pricingNote: pricingNote.trim(),
      });
      notify(
        'Published updated DIAS notices, WhatsApp desk, pricing tiers, and international backing live.'
      );
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Save failed.', true);
    } finally {
      setBusy(false);
    }
  };

  const unreadSupportCount = allSupportThreads.filter(
    (t) => t.unreadBySupport
  ).length;
  const pendingApprovalCount = allLearnerProfiles.filter(
    (l) => l.consentAccepted && (!l.approved || !l.paymentConfirmed)
  ).length;

  const TABS: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    {
      id: 'overview',
      label: 'Overview & Notices',
      icon: <Layers className="h-3.5 w-3.5" />,
    },
    {
      id: 'learners',
      label:
        unreadSupportCount > 0 || pendingApprovalCount > 0
          ? `Learners & Support (${pendingApprovalCount}/${unreadSupportCount})`
          : `Learners & Support (${allLearnerProfiles.length})`,
      icon: <Users className="h-3.5 w-3.5" />,
    },
    {
      id: 'appearance',
      label: 'Background & Theme',
      icon: <Palette className="h-3.5 w-3.5" />,
    },
    {
      id: 'founder',
      label: 'Founder & Gallery',
      icon: <Sparkles className="h-3.5 w-3.5" />,
    },
    {
      id: 'courses',
      label: 'Courses',
      icon: <FolderOpen className="h-3.5 w-3.5" />,
    },
    {
      id: 'resources',
      label: 'Resources',
      icon: <FileText className="h-3.5 w-3.5" />,
    },
    {
      id: 'knowledge',
      label: 'Knowledge & News',
      icon: <BookOpen className="h-3.5 w-3.5" />,
    },
    {
      id: 'policies',
      label: 'FAQs & Policies',
      icon: <ShieldCheck className="h-3.5 w-3.5" />,
    },
    {
      id: 'community',
      label: 'Discord & Inquiries',
      icon: <MessageSquare className="h-3.5 w-3.5" />,
    },
    {
      id: 'audit',
      label: `Snapshots & Audit (${auditLogs.length})`,
      icon: <History className="h-3.5 w-3.5" />,
    },
  ];

  return (
    <section className="py-10 sm:py-12 mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
      {/* Studio Header */}
      <div className="glass-surface-elevated rounded-2xl p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-400">
              <UserCheck className="h-4 w-4" />
              <span>Verified Admin · {resolvedUserEmail || user.email}</span>
            </span>
            <span className="text-slate-400">·</span>
            <span className="font-mono text-slate-500 dark:text-slate-400">
              {cloudSyncedSettings ? 'Cloud Live Synced' : 'Ready to Sync Defaults'}
            </span>
          </div>
          <h1 className="mt-1 font-serif-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-[#E8ECF3]">
            DIAS Foundation Admin Studio
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowPreviewModal(true)}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-3.5 py-2 text-xs font-semibold text-cyan-800 dark:text-cyan-300 hover:bg-cyan-500/20"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Preview Changes</span>
          </button>

          <button
            type="button"
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              try {
                await syncAllDefaultsToCloud();
                notify('All current portal data synced to Firestore.');
              } catch (err) {
                notify(
                  err instanceof Error ? err.message : 'Cloud sync failed.',
                  true
                );
              } finally {
                setBusy(false);
              }
            }}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 px-3.5 py-2 text-xs font-semibold text-white"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Sync All to Cloud</span>
          </button>

          <button
            type="button"
            onClick={exportProgrammeBackupJson}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-300 dark:border-white/15 bg-white/60 dark:bg-white/5 px-3.5 py-2 text-xs font-medium"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Backup JSON</span>
          </button>

          <label className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300 dark:border-white/15 bg-white/60 dark:bg-white/5 px-3.5 py-2 text-xs font-medium hover:bg-white dark:hover:bg-white/10">
            <Upload className="h-3.5 w-3.5" />
            <span>Restore JSON</span>
            <input
              type="file"
              accept="application/json,.json"
              onChange={handleBackupFileSelected}
              className="sr-only"
            />
          </label>

          <button
            type="button"
            onClick={signOutUser}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-300 dark:border-white/15 px-3.5 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-white/10"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div
          role="status"
          className={`rounded-xl border px-4 py-3 text-xs sm:text-sm flex items-center justify-between gap-3 ${
            feedback.isError
              ? 'border-rose-500/35 bg-rose-500/10 text-rose-800 dark:text-rose-200'
              : 'border-emerald-500/35 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200'
          }`}
        >
          <div className="flex items-center gap-2 font-medium">
            {feedback.isError ? (
              <AlertTriangle className="h-4 w-4 shrink-0" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            )}
            <span>{feedback.msg}</span>
          </div>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="text-xs underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Tab Bar */}
      <div
        role="tablist"
        aria-label="Admin Studio Sections"
        className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-slate-900/70 p-1.5"
      >
        {TABS.map((t) => {
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(t.id)}
              className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-cyan-600 text-white dark:bg-cyan-500 dark:text-slate-950 shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-white/5'
              }`}
            >
              {t.icon}
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="arch-surface rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                  Cohort Notice, Weekly Focus &amp; Attribution Controls
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Updates reflect across Hero, About, Courses, and Study Hub on every device.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowPreviewModal(true)}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-300 dark:border-white/15 px-3.5 text-xs font-semibold"
                >
                  <Eye className="h-4 w-4" />
                  <span>Preview</span>
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={publishOverviewDraft}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 px-4 text-xs font-semibold text-white"
                >
                  <Save className="h-4 w-4" />
                  <span>Save Notices</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1.5">
                Cohort Activity Banner Text
              </label>
              <textarea
                rows={2}
                value={cohortBanner}
                onChange={(e) => setCohortBanner(e.target.value)}
                className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 p-3 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1.5">
                Weekly MWF Announcement Callout
              </label>
              <textarea
                rows={2}
                value={weeklyAnnouncement}
                onChange={(e) => setWeeklyAnnouncement(e.target.value)}
                className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 p-3 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1.5">
                DIAS Foundation &amp; ETHQ Community Boundary (Separate Identity Notice)
              </label>
              <textarea
                rows={3}
                value={relationshipStatement}
                onChange={(e) => setRelationshipStatement(e.target.value)}
                className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 p-3 text-sm"
              />
            </div>

            <label className="flex min-h-[48px] items-center gap-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-white/5 px-4 py-3 text-xs sm:text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={lab05Integrated}
                onChange={(e) => setLab05Integrated(e.target.checked)}
                className="h-4 w-4 rounded"
              />
              <span>
                Mark <strong>CS103 LAB05</strong> corrected student package as
                permanently integrated into the six-course bundle
              </span>
            </label>

            {/* WhatsApp Escalation & International Backing Controls */}
            <div className="pt-4 border-t border-slate-200 dark:border-white/10 space-y-4">
              <div>
                <h3 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                  WhatsApp Direct Verification Desk &amp; International Backing
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Synced across Student Portal WhatsApp escalation, Promotion flier page, and About Founder.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium mb-1">
                    WhatsApp Number (Country code digits)
                  </label>
                  <input
                    type="text"
                    value={whatsappEscalationNumber}
                    onChange={(e) => setWhatsappEscalationNumber(e.target.value)}
                    placeholder="2348127636057"
                    className="min-h-[42px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">
                    International Founding Bodies Summary
                  </label>
                  <input
                    type="text"
                    value={internationalFoundingNote}
                    onChange={(e) => setInternationalFoundingNote(e.target.value)}
                    className="min-h-[42px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">
                    International Corporate Sponsors Summary
                  </label>
                  <input
                    type="text"
                    value={internationalSponsorNote}
                    onChange={(e) => setInternationalSponsorNote(e.target.value)}
                    className="min-h-[42px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {internationalPartners.map((partner, idx) => (
                  <div
                    key={partner.id}
                    className="rounded-xl border border-slate-200 dark:border-white/10 bg-white/50 dark:bg-white/5 p-3 space-y-2 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-bold text-cyan-700 dark:text-cyan-400">
                        {partner.category.toUpperCase()}
                      </span>
                      <input
                        type="text"
                        value={partner.region}
                        onChange={(e) => {
                          const val = e.target.value;
                          setInternationalPartners((prev) =>
                            prev.map((item, i) =>
                              i === idx ? { ...item, region: val } : item
                            )
                          );
                        }}
                        className="rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-2 py-1 text-[11px] w-44"
                        placeholder="Region / Mandate"
                      />
                    </div>
                    <input
                      type="text"
                      value={partner.name}
                      onChange={(e) => {
                        const val = e.target.value;
                        setInternationalPartners((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, name: val } : item
                          )
                        );
                      }}
                      className="min-h-[36px] w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5 text-xs font-semibold"
                    />
                    <textarea
                      rows={2}
                      value={partner.summary}
                      onChange={(e) => {
                        const val = e.target.value;
                        setInternationalPartners((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, summary: val } : item
                          )
                        );
                      }}
                      className="w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 p-2 text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Tuition Tiers & Scholarship Pricing Controls */}
            <div className="pt-4 border-t border-slate-200 dark:border-white/10 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                    Tuition Tiers &amp; Scholarship Plans
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Synced live across Courses, Promotion, Onboarding, and terminal pricing command. Click &ldquo;Save Notices&rdquo; above to publish.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={busy}
                  onClick={publishOverviewDraft}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-3.5 text-xs font-semibold text-white"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>Publish Pricing</span>
                </button>
              </div>

              <div>
                <label className="block text-xs font-medium mb-1">
                  Global Tuition &amp; Scholarship Note
                </label>
                <textarea
                  rows={2}
                  value={pricingNote}
                  onChange={(e) => setPricingNote(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 p-2.5 text-xs"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {tuitionTiers.map((tier, idx) => (
                  <div
                    key={tier.id}
                    className="rounded-xl border border-slate-200 dark:border-white/10 bg-white/50 dark:bg-white/5 p-3.5 space-y-2.5 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-bold text-cyan-700 dark:text-cyan-400">
                        PLAN 0{idx + 1} · {tier.id}
                      </span>
                      <select
                        aria-label={`CTA action for ${tier.title}`}
                        value={tier.actionType ?? 'portal'}
                        onChange={(e) => {
                          const val = e.target.value as NonNullable<
                            TuitionTier['actionType']
                          >;
                          setTuitionTiers((prev) =>
                            prev.map((item, i) =>
                              i === idx ? { ...item, actionType: val } : item
                            )
                          );
                        }}
                        className="rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-2 py-1 text-[11px]"
                      >
                        <option value="portal">Action: Open Portal</option>
                        <option value="whatsapp">Action: WhatsApp</option>
                        <option value="email">Action: Email Support</option>
                        <option value="enquiries">Action: Enquiries Page</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={tier.title}
                        onChange={(e) => {
                          const val = e.target.value;
                          setTuitionTiers((prev) =>
                            prev.map((item, i) =>
                              i === idx ? { ...item, title: val } : item
                            )
                          );
                        }}
                        placeholder="Plan title"
                        className="min-h-[36px] rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5 text-xs font-semibold"
                      />
                      <input
                        type="text"
                        value={tier.badge}
                        onChange={(e) => {
                          const val = e.target.value;
                          setTuitionTiers((prev) =>
                            prev.map((item, i) =>
                              i === idx ? { ...item, badge: val } : item
                            )
                          );
                        }}
                        placeholder="Badge label"
                        className="min-h-[36px] rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5 text-xs"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <input
                        type="text"
                        value={tier.priceUsd}
                        onChange={(e) => {
                          const val = e.target.value;
                          setTuitionTiers((prev) =>
                            prev.map((item, i) =>
                              i === idx ? { ...item, priceUsd: val } : item
                            )
                          );
                        }}
                        placeholder="USD (e.g. $95)"
                        className="min-h-[36px] rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5 text-xs font-mono"
                      />
                      <input
                        type="text"
                        value={tier.priceLocal}
                        onChange={(e) => {
                          const val = e.target.value;
                          setTuitionTiers((prev) =>
                            prev.map((item, i) =>
                              i === idx ? { ...item, priceLocal: val } : item
                            )
                          );
                        }}
                        placeholder="Local (e.g. ₦95,000)"
                        className="min-h-[36px] rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5 text-xs font-mono"
                      />
                      <input
                        type="text"
                        value={tier.ctaLabel}
                        onChange={(e) => {
                          const val = e.target.value;
                          setTuitionTiers((prev) =>
                            prev.map((item, i) =>
                              i === idx ? { ...item, ctaLabel: val } : item
                            )
                          );
                        }}
                        placeholder="Button CTA"
                        className="min-h-[36px] rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5 text-xs"
                      />
                    </div>

                    <input
                      type="text"
                      value={tier.cadence}
                      onChange={(e) => {
                        const val = e.target.value;
                        setTuitionTiers((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, cadence: val } : item
                          )
                        );
                      }}
                      placeholder="Billing cycle / cadence"
                      className="min-h-[36px] w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5 text-xs"
                    />

                    <textarea
                      rows={2}
                      value={tier.summary}
                      onChange={(e) => {
                        const val = e.target.value;
                        setTuitionTiers((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, summary: val } : item
                          )
                        );
                      }}
                      placeholder="Tier summary"
                      className="w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 p-2 text-xs"
                    />

                    <textarea
                      rows={3}
                      value={(tier.features ?? []).join('\n')}
                      onChange={(e) => {
                        const lines = e.target.value
                          .split('\n')
                          .map((s) => s.trim())
                          .filter(Boolean);
                        setTuitionTiers((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, features: lines } : item
                          )
                        );
                      }}
                      placeholder="Highlights (one per line)"
                      className="w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 p-2 text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Programme Readiness & Content Checklist */}
            <div className="pt-4 border-t border-slate-200 dark:border-white/10 space-y-3">
              <div>
                <h3 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                  Programme Readiness Checklist
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Live administrative check of downloadable course links, Discord/WhatsApp invites, and actual portraits of Theodore Douglas Jr.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {[
                  {
                    label: 'CS101–CS106 Package Links',
                    ready: courses.every((c) =>
                      c.packageAssets.some((a) => Boolean(a.downloadUrl))
                    ),
                    statusText: `${
                      courses.filter((c) =>
                        c.packageAssets.some((a) => Boolean(a.downloadUrl))
                      ).length
                    } / ${courses.length} courses have structured portals`,
                    tab: 'courses' as AdminTab,
                  },
                  {
                    label: 'CS103 LAB05 Integration',
                    ready: siteSettings.lab05Integrated,
                    statusText: siteSettings.lab05Integrated
                      ? 'Confirmed integrated'
                      : 'Permanent correction archive pending supply',
                    tab: 'overview' as AdminTab,
                  },
                  {
                    label: 'Discord & WhatsApp Links',
                    ready:
                      Boolean(siteSettings.discordInviteUrl) &&
                      Boolean(siteSettings.whatsappInviteUrl) &&
                      !siteSettings.discordInvitePendingVerify,
                    statusText: siteSettings.discordInvitePendingVerify
                      ? 'Discord link active (expiry verification flagged)'
                      : 'Invite links active & verified',
                    tab: 'community' as AdminTab,
                  },
                  {
                    label: 'Founder Bio & Actual Portraits',
                    ready: founderGallery.length >= 4,
                    statusText: `${founderGallery.length} founder exhibit(s) live · Mode: ${siteSettings.founderGalleryMode}`,
                    tab: 'founder' as AdminTab,
                  },
                  {
                    label: 'Resource Library Downloads',
                    ready: resources.every((r) => r.isReady),
                    statusText: `${resources.filter((r) => r.isReady).length} / ${
                      resources.length
                    } marked Ready`,
                    tab: 'resources' as AdminTab,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-white/5 p-3 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p
                        className={`font-semibold ${
                          item.ready
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-amber-700 dark:text-amber-400'
                        }`}
                      >
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-slate-600 dark:text-slate-300 truncate">
                        {item.statusText}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab(item.tab)}
                      className="min-h-[34px] rounded-lg border border-slate-300 dark:border-white/15 px-2.5 font-medium shrink-0 hover:bg-white dark:hover:bg-white/10"
                    >
                      Edit
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Locked Dual-Administrator Access & Account Recovery */}
          <div className="arch-surface rounded-2xl p-5 sm:p-6 space-y-3 border-emerald-500/25">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-[#00FF66]">
              <KeyRound className="h-4 w-4" />
              <span>Locked Dual-Administrator Access &amp; Account Recovery</span>
            </div>
            <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              <li>
                <strong>Exclusive Dual-Email Lock:</strong> Firestore Security Rules
                and Admin Studio strictly restrict all administrative reads/writes to{' '}
                <code className="font-mono text-xs">{AUTHORIZED_ADMIN_EMAILS[0]}</code>{' '}
                and{' '}
                <code className="font-mono text-xs">{AUTHORIZED_ADMIN_EMAILS[1]}</code>{' '}
                with verified Google emails.
              </li>
              <li>
                <strong>Built-In Redundancy:</strong> Both authorised accounts share
                full administrative privileges, so if either Google account
                requires recovery, the second authorised account retains full
                portal control and JSON backup restore capability.
              </li>
              <li>
                <strong>Emergency Key Rotation:</strong> Updating the allowlist in{' '}
                <code className="font-mono text-xs">firestore.rules</code> requires
                redeploying rules directly from the project owner environment.
              </li>
            </ol>
          </div>
        </div>
      )}

      {activeTab === 'appearance' && (
        <div className="space-y-6">
          <div className="arch-surface rounded-2xl p-5 sm:p-6 space-y-5">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                Global Portal Background Image
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Choose a curated backdrop, paste an image link, or upload &amp;
                autoscale a local photo. Reflected live across every page.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-slate-700 dark:text-slate-200 mb-2">
                Preset Backdrops
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {BACKGROUND_PRESETS.map((preset) => {
                  const isActive =
                    siteSettings.backgroundMode === 'preset' &&
                    siteSettings.backgroundUrl === preset.url;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={async () => {
                        await saveSiteSettings({
                          backgroundMode: 'preset',
                          backgroundUrl: preset.url,
                          backgroundMediaId: '',
                          backgroundOverlayOpacity: bgOverlay,
                        });
                        setBgUrlInput(preset.url);
                        notify(`Applied preset: ${preset.label}`);
                      }}
                      className={`rounded-xl border p-2.5 text-left transition-colors ${
                        isActive
                          ? 'border-cyan-500 bg-cyan-500/12'
                          : 'border-slate-200 dark:border-white/10 bg-white/50 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10'
                      }`}
                    >
                      <div className="h-20 w-full overflow-hidden rounded-lg bg-[#090D16] mb-2">
                        {preset.url ? (
                          <img
                            src={preset.url}
                            alt={preset.label}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="h-full w-full bg-gradient-to-br from-[#090D16] via-slate-900 to-cyan-950" />
                        )}
                      </div>
                      <span className="block text-xs font-semibold text-slate-900 dark:text-white">
                        {preset.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-3 border-t border-slate-200 dark:border-white/10">
              <div className="space-y-2">
                <label className="block text-xs font-semibold">
                  Insert Background Image URL (HTTPS)
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={bgUrlInput}
                    onChange={(e) => setBgUrlInput(e.target.value)}
                    placeholder="https://..."
                    className="min-h-[42px] flex-1 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
                  />
                  <button
                    type="button"
                    onClick={async () => {
                      if (!isSafeDisplayUrl(bgUrlInput)) {
                        notify('Enter a valid https:// image URL.', true);
                        return;
                      }
                      await saveSiteSettings({
                        backgroundMode: 'url',
                        backgroundUrl: bgUrlInput.trim(),
                        backgroundMediaId: '',
                        backgroundOverlayOpacity: bgOverlay,
                      });
                      notify('Applied custom background URL live.');
                    }}
                    className="min-h-[42px] rounded-xl bg-cyan-600 hover:bg-cyan-500 px-4 text-xs font-semibold text-white shrink-0"
                  >
                    Apply URL
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-semibold">
                  Upload Local Image (Auto-Scaled for Fast Sync)
                </label>
                <div className="flex flex-wrap gap-2 items-center">
                  <input
                    type="text"
                    value={bgLabelInput}
                    onChange={(e) => setBgLabelInput(e.target.value)}
                    placeholder="Backdrop label (optional)"
                    className="min-h-[42px] flex-1 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
                  />
                  <label className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 text-xs font-semibold text-white shrink-0">
                    <CloudUpload className="h-4 w-4" />
                    <span>Upload &amp; Apply</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleUploadBackgroundFile}
                      className="sr-only"
                    />
                  </label>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex-1">
                <label className="flex items-center justify-between text-xs font-semibold mb-1.5">
                  <span>Contrast Scrim Opacity (Protects Text Readability)</span>
                  <span className="font-mono">{Math.round(bgOverlay * 100)}%</span>
                </label>
                <input
                  type="range"
                  min={0.55}
                  max={0.94}
                  step={0.02}
                  value={bgOverlay}
                  onChange={(e) => setBgOverlay(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <button
                type="button"
                onClick={async () => {
                  await saveSiteSettings({ backgroundOverlayOpacity: bgOverlay });
                  notify('Updated backdrop contrast scrim.');
                }}
                className="min-h-[42px] rounded-xl border border-slate-300 dark:border-white/15 px-4 text-xs font-semibold shrink-0"
              >
                Save Opacity
              </button>
            </div>
          </div>

          {uploadedBackgrounds.length > 0 && (
            <div className="arch-surface rounded-2xl p-5 space-y-3">
              <h3 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                Uploaded Cloud Backdrops ({uploadedBackgrounds.length})
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {uploadedBackgrounds.map((asset) => {
                  const active =
                    siteSettings.backgroundMode === 'media' &&
                    siteSettings.backgroundMediaId === asset.id;
                  return (
                    <div
                      key={asset.id}
                      className={`rounded-xl border p-2.5 space-y-2 ${
                        active
                          ? 'border-cyan-500 bg-cyan-500/10'
                          : 'border-slate-200 dark:border-white/10'
                      }`}
                    >
                      <img
                        src={asset.dataOrUrl}
                        alt={asset.label}
                        className="h-24 w-full rounded-lg object-cover"
                      />
                      <p className="text-xs font-semibold truncate">{asset.label}</p>
                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={async () => {
                            await saveSiteSettings({
                              backgroundMode: 'media',
                              backgroundMediaId: asset.id,
                            });
                            notify(`Set "${asset.label}" as active background.`);
                          }}
                          className="min-h-[34px] flex-1 rounded-lg bg-cyan-600 text-white text-xs font-semibold"
                        >
                          {active ? 'Active' : 'Use Backdrop'}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setConfirmState({
                              title: 'Delete Uploaded Backdrop',
                              description: `Remove "${asset.label}" permanently from cloud media storage?`,
                              confirmLabel: 'Delete Backdrop',
                              onConfirm: async () => {
                                await deleteMediaAsset(asset.id);
                                notify('Deleted backdrop asset.');
                              },
                            })
                          }
                          aria-label="Delete backdrop"
                          className="inline-flex min-h-[34px] min-w-[34px] items-center justify-center rounded-lg border border-rose-500/30 text-rose-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'founder' && (
        <div className="space-y-6">
          <div className="arch-surface rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                  About the Founder &amp; Display Animation Mode
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Switch between Cascading Stack, 3D Rotating Cube, or Cross-Fade
                  for Founder imagery.
                </p>
              </div>
              <button
                type="button"
                disabled={busy}
                onClick={async () => {
                  setBusy(true);
                  try {
                    await saveSiteSettings({
                      founderName: founderName.trim(),
                      founderTitle: founderTitle.trim(),
                      founderBio: founderBio.trim(),
                      founderGalleryMode,
                    });
                    notify('Saved Founder profile and gallery mode live.');
                  } catch (err) {
                    notify(
                      err instanceof Error ? err.message : 'Save failed.',
                      true
                    );
                  } finally {
                    setBusy(false);
                  }
                }}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 px-4 text-xs font-semibold text-white"
              >
                <Save className="h-4 w-4" />
                <span>Save Founder Details</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                value={founderName}
                onChange={(e) => setFounderName(e.target.value)}
                placeholder="Founder Name"
                className="min-h-[42px] rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
              />
              <input
                type="text"
                value={founderTitle}
                onChange={(e) => setFounderTitle(e.target.value)}
                placeholder="Role / Designation"
                className="min-h-[42px] rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
              />
              <select
                value={founderGalleryMode}
                onChange={(e) =>
                  setFounderGalleryMode(e.target.value as FounderGalleryMode)
                }
                className="min-h-[42px] rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs font-semibold"
              >
                <option value="cascade">Cascading Photo Stack</option>
                <option value="cube">3D Rotating Cube</option>
                <option value="fade">Cross-Fade Slideshow</option>
              </select>
            </div>

            <textarea
              rows={4}
              value={founderBio}
              onChange={(e) => setFounderBio(e.target.value)}
              placeholder="Verified biography text..."
              className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 p-3 text-sm"
            />
          </div>

          <div className="arch-surface rounded-2xl p-5 sm:p-6 space-y-4">
            <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
              Add Founder Showcase Photo (Autoscaled Upload or URL)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={founderPhotoLabel}
                onChange={(e) => setFounderPhotoLabel(e.target.value)}
                placeholder="Photo title / label"
                className="min-h-[42px] rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
              />
              <input
                type="text"
                value={founderPhotoCaption}
                onChange={(e) => setFounderPhotoCaption(e.target.value)}
                placeholder="Brief caption"
                className="min-h-[42px] rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex flex-1 gap-2">
                <input
                  type="url"
                  value={founderPhotoUrl}
                  onChange={(e) => setFounderPhotoUrl(e.target.value)}
                  placeholder="https://... portrait URL"
                  className="min-h-[42px] flex-1 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
                />
                <button
                  type="button"
                  disabled={busy}
                  onClick={handleAddFounderUrl}
                  className="min-h-[42px] rounded-xl border border-slate-300 dark:border-white/15 px-4 text-xs font-semibold shrink-0"
                >
                  Add URL
                </button>
              </div>

              <label className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 text-xs font-semibold text-white shrink-0">
                <ImagePlus className="h-4 w-4" />
                <span>Upload Autoscaled Photo</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleUploadFounderFile}
                  className="sr-only"
                />
              </label>
            </div>

            <div className="pt-3 border-t border-slate-200 dark:border-white/10">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {cloudFounderAssets.length > 0
                    ? `Uploaded Founder Photographs (${cloudFounderAssets.length})`
                    : 'No custom Founder photographs uploaded yet. Upload actual photographs above.'}
                </p>
                {cloudFounderAssets.length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      setConfirmState({
                        title: 'Remove All Founder Photos',
                        description:
                          'Delete all uploaded Founder photographs from cloud storage so you can upload fresh portraits?',
                        confirmLabel: 'Remove All Photos',
                        onConfirm: async () => {
                          setBusy(true);
                          try {
                            await Promise.all(
                              cloudFounderAssets.map((item) => deleteMediaAsset(item.id))
                            );
                            notify('Cleared all Founder gallery photos.');
                          } finally {
                            setBusy(false);
                          }
                        },
                      })
                    }
                    className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-rose-500/35 bg-rose-500/10 px-3 text-xs font-semibold text-rose-700 dark:text-rose-300"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Clear All Photos</span>
                  </button>
                )}
              </div>

              {cloudFounderAssets.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {cloudFounderAssets.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl border border-slate-200 dark:border-white/10 p-3 space-y-2"
                    >
                      <img
                        src={item.dataOrUrl}
                        alt={item.label}
                        className="h-28 w-full rounded-lg object-cover object-top"
                      />
                      <p className="text-xs font-semibold truncate">{item.label}</p>
                      <p className="text-[11px] text-slate-500 truncate">
                        {item.caption}
                      </p>
                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={async () => {
                            await updateMediaAsset(item.id, {
                              order: Math.max(1, item.order - 1),
                            });
                            notify(`Moved "${item.label}" earlier in rotation.`);
                          }}
                          className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-300 dark:border-white/15 px-2.5 text-xs"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                          <span>Order: {item.order}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setConfirmState({
                              title: 'Remove Founder Photo',
                              description: `Delete "${item.label}" from the Founder Showcase gallery?`,
                              confirmLabel: 'Remove Photo',
                              onConfirm: async () => {
                                await deleteMediaAsset(item.id);
                                notify('Removed Founder photo.');
                              },
                            })
                          }
                          aria-label="Delete photo"
                          className="inline-flex min-h-[34px] min-w-[34px] items-center justify-center rounded-lg border border-rose-500/30 text-rose-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'learners' && <AdminLearnerSupportTab onFeedback={notify} />}
      {activeTab === 'courses' && <AdminCoursesTab onFeedback={notify} />}
      {activeTab === 'resources' && <AdminResourcesTab onFeedback={notify} />}
      {activeTab === 'knowledge' && <AdminKnowledgeNewsTab onFeedback={notify} />}
      {activeTab === 'policies' && <AdminFaqsPoliciesTab onFeedback={notify} />}
      {activeTab === 'community' && (
        <AdminCommunityInquiriesTab onFeedback={notify} />
      )}

      {activeTab === 'audit' && (
        <div className="space-y-6">
          {/* Programme Snapshots & Rollback Manager */}
          <div className="arch-surface rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                  Programme Snapshots &amp; One-Click Rollback
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Capture complete Firestore checkpoints before major curriculum or policy edits and restore any snapshot cleanly.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={snapshotLabel}
                  onChange={(e) => setSnapshotLabel(e.target.value)}
                  placeholder="Checkpoint label (e.g. Pre-CS103 Launch)"
                  className="min-h-[40px] w-full sm:w-64 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
                />
                <button
                  type="button"
                  disabled={busy}
                  onClick={async () => {
                    setBusy(true);
                    try {
                      await saveProgrammeSnapshot(
                        snapshotLabel.trim() || 'Manual Checkpoint'
                      );
                      setSnapshotLabel('');
                      notify('Saved programme checkpoint snapshot to cloud.');
                    } catch (err) {
                      notify(
                        err instanceof Error
                          ? err.message
                          : 'Snapshot save failed.',
                        true
                      );
                    } finally {
                      setBusy(false);
                    }
                  }}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 px-4 text-xs font-semibold text-white shrink-0"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>Save Snapshot</span>
                </button>
              </div>
            </div>

            {snapshots.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                No cloud snapshots captured yet.
              </p>
            ) : (
              <div className="divide-y divide-slate-200/80 dark:divide-white/10 rounded-xl border border-slate-200 dark:border-white/10">
                {snapshots.map((snap) => (
                  <div
                    key={snap.id}
                    className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <p className="font-semibold text-slate-950 dark:text-white truncate">
                        {snap.label}
                      </p>
                      <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        {snap.createdAt
                          ? new Date(snap.createdAt).toLocaleString()
                          : ''}{' '}
                        · by {snap.createdBy}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() =>
                          setConfirmState({
                            title: 'Rollback Programme Snapshot',
                            description: `Restore settings, courses, resources, FAQs, policies, knowledge, and news bulletins to "${snap.label}"? Current edits after this checkpoint will be overwritten.`,
                            confirmLabel: 'Confirm Rollback',
                            onConfirm: async () => {
                              setBusy(true);
                              try {
                                await rollbackProgrammeSnapshot(snap.id);
                                notify(`Rolled back portal state to "${snap.label}".`);
                              } catch (err) {
                                notify(
                                  err instanceof Error
                                    ? err.message
                                    : 'Rollback failed.',
                                  true
                                );
                              } finally {
                                setBusy(false);
                              }
                            },
                          })
                        }
                        className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 text-xs font-semibold text-amber-800 dark:text-amber-300 hover:bg-amber-500/20"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Rollback</span>
                      </button>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() =>
                          setConfirmState({
                            title: 'Delete Snapshot',
                            description: `Remove snapshot "${snap.label}" permanently?`,
                            confirmLabel: 'Delete Snapshot',
                            onConfirm: async () => {
                              await deleteProgrammeSnapshot(snap.id);
                              notify(`Deleted snapshot "${snap.label}".`);
                            },
                          })
                        }
                        aria-label={`Delete snapshot ${snap.label}`}
                        className="inline-flex min-h-[34px] min-w-[34px] items-center justify-center rounded-lg border border-rose-500/30 text-rose-600 hover:bg-rose-500/10"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="arch-surface rounded-2xl p-5 sm:p-6 space-y-4">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                Immutable Administrator Audit History
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Chronological record of published edits and deletions stored in{' '}
                <code className="font-mono">audit_logs</code>.
              </p>
            </div>
            {auditLogs.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                No audit log entries recorded yet.
              </p>
            ) : (
              <div className="divide-y divide-slate-200/80 dark:divide-white/10 rounded-xl border border-slate-200 dark:border-white/10">
                {auditLogs.map((entry) => (
                  <div
                    key={entry.id}
                    className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono font-bold text-cyan-700 dark:text-cyan-400">
                          {entry.action}
                        </span>
                        <span className="text-slate-400">·</span>
                        <span className="font-mono text-slate-600 dark:text-slate-300">
                          {entry.target}
                        </span>
                      </div>
                      <p className="text-slate-700 dark:text-slate-200">
                        {entry.summary}
                      </p>
                    </div>
                    <div className="text-right shrink-0 text-[11px] text-slate-500 dark:text-slate-400">
                      <p className="font-mono">{entry.actorEmail}</p>
                      <p>
                        {entry.createdAt
                          ? new Date(entry.createdAt).toLocaleString()
                          : ''}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Preview Before Publish Modal */}
      {showPreviewModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4"
          onClick={() => setShowPreviewModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass-surface-elevated w-full max-w-2xl rounded-2xl p-6 space-y-4 max-h-[86vh] overflow-y-auto shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-3">
              <div>
                <p className="text-xs font-semibold text-cyan-700 dark:text-cyan-400">
                  Staged Settings Preview
                </p>
                <h3
                  id="preview-modal-title"
                  className="font-serif-display text-lg font-bold text-slate-950 dark:text-white"
                >
                  Preview Before Publishing Live
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowPreviewModal(false)}
                aria-label="Close preview"
                className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-slate-200 dark:border-white/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs sm:text-sm">
              <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-white/5 p-3.5">
                <span className="font-semibold text-cyan-700 dark:text-cyan-400">
                  Cohort Notice Banner:
                </span>
                <p className="mt-1 text-slate-800 dark:text-slate-100">
                  {cohortBanner}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-white/5 p-3.5">
                <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                  Weekly MWF Announcement:
                </span>
                <p className="mt-1 text-slate-800 dark:text-slate-100">
                  {weeklyAnnouncement}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-white/5 p-3.5">
                <span className="font-semibold text-sky-700 dark:text-sky-400">
                  DIAS Foundation &amp; ETHQ Community Boundary:
                </span>
                <p className="mt-1 text-slate-800 dark:text-slate-100">
                  {relationshipStatement}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-white/5 p-3.5">
                  <span className="font-semibold">Founder Spotlight Draft:</span>
                  <p className="mt-1 font-bold">{founderName}</p>
                  <p className="text-xs text-slate-500">{founderTitle}</p>
                  <p className="mt-1 text-xs line-clamp-2">{founderBio}</p>
                  <p className="mt-1 font-mono text-[11px] text-cyan-600 dark:text-cyan-400">
                    Gallery Mode: {founderGalleryMode}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-white/5 p-3.5">
                  <span className="font-semibold">Backdrop &amp; LAB05 Status:</span>
                  <p className="mt-1 text-xs">
                    CS103 LAB05 Integrated:{' '}
                    <strong>{lab05Integrated ? 'Yes' : 'No (Pending)'}</strong>
                  </p>
                  <p className="mt-1 text-xs">
                    Scrim Opacity:{' '}
                    <strong>{Math.round(bgOverlay * 100)}%</strong>
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-white/10">
              <button
                type="button"
                onClick={() => setShowPreviewModal(false)}
                className="min-h-[40px] rounded-xl border border-slate-300 dark:border-white/15 px-4 text-xs font-medium"
              >
                Continue Editing
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={async () => {
                  await publishOverviewDraft();
                  setShowPreviewModal(false);
                }}
                className="min-h-[40px] rounded-xl bg-cyan-600 hover:bg-cyan-500 px-4 text-xs font-semibold text-white"
              >
                Publish Overview Draft Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Guard Modal */}
      {confirmState && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4"
          onClick={() => setConfirmState(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass-surface-elevated w-full max-w-md rounded-2xl p-6 space-y-4 shadow-2xl"
          >
            <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
              {confirmState.title}
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {confirmState.description}
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setConfirmState(null)}
                className="min-h-[40px] rounded-xl border border-slate-300 dark:border-white/15 px-4 text-xs font-medium"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={async () => {
                  const fn = confirmState.onConfirm;
                  setConfirmState(null);
                  await fn();
                }}
                className="min-h-[40px] rounded-xl bg-rose-600 hover:bg-rose-500 px-4 text-xs font-semibold text-white"
              >
                {confirmState.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
