import {
  ArrowRight,
  Bell,
  BookOpen,
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  Clock,
  ExternalLink,
  Hash,
  Laptop,
  LifeBuoy,
  Lock,
  LogIn,
  LogOut,
  Mail,
  MessageCircle,
  MessageSquare,
  Phone,
  Play,
  RefreshCw,
  Rss,
  Send,
  ShieldCheck,
  Smartphone,
  Square,
  Users,
} from 'lucide-react';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useStudy } from '../context/StudyContext';
import {
  DISCORD_PUBLIC_CHANNELS,
  DISCORD_STUDENT_CHANNELS,
} from '../data/curriculum';
import { isSafeExternalUrl } from '../lib/imageAutoscale';
import { DiasLogoMark } from './DiasLogoMark';
import { InteractiveTerminal } from './InteractiveTerminal';
import { KnowledgePackSection } from './KnowledgePackSection';
import { LearningEnvironmentSwitcher } from './LearningEnvironmentSwitcher';
import { PhoneCommandCentre } from './PhoneCommandCentre';
import { StudyHintBulb } from './StudyHintBulb';
import { StudyHubSection } from './StudyHubSection';
import { UserAvatar } from './UserAvatar';

function StudentDiscordClassroomCard({
  mode,
}: {
  mode: 'pending' | 'verified';
}) {
  const { theme, siteSettings } = useStudy();
  const [showChannels, setShowChannels] = useState(mode === 'verified');
  const hasDiscordLink = isSafeExternalUrl(siteSettings.discordInviteUrl);
  const validDiscordWidgetId = /^\d{17,22}$/.test(
    (siteSettings.discordServerId || '').trim()
  )
    ? siteSettings.discordServerId.trim()
    : '';

  return (
    <div className="glass-surface rounded-2xl border border-cyan-500/30 p-5 sm:p-6 space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold">
            <span className="inline-flex items-center gap-1.5 text-cyan-700 dark:text-cyan-400">
              <MessageSquare className="h-3.5 w-3.5 shrink-0" />
              <span>ETHQ DISCORD CLASSROOM</span>
            </span>
            {siteSettings.discordMemberCount > 0 && (
              <>
                <span className="text-slate-400">·</span>
                <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-[#00FF66]">
                  <Users className="h-3 w-3 shrink-0" />
                  <span>{siteSettings.discordMemberCount} Members</span>
                </span>
              </>
            )}
            <span className="text-slate-400">·</span>
            <span className="text-slate-500 dark:text-slate-400">
              {mode === 'verified'
                ? 'Student channels unlocked'
                : 'Public #welcome & lobby open'}
            </span>
          </div>

          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-950 dark:text-white">
            Elite Terminal HQ (ETHQ) Discord Server
          </h2>
          <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-[#CBD5E1]">
            {siteSettings.discordDescription ||
              'Connect with DIAS Foundation peers, receive Mon/Wed/Fri material drops, and post Friday synthesis summaries inside #assignments.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            aria-expanded={showChannels}
            onClick={() => setShowChannels((prev) => !prev)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/15 bg-white/80 dark:bg-white/5 px-3.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-white/10"
          >
            <span>{showChannels ? 'Hide Channels' : 'Channels'}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${
                showChannels ? 'rotate-180' : ''
              }`}
            />
          </button>

          {hasDiscordLink ? (
            <a
              href={siteSettings.discordInviteUrl.trim()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 dark:bg-cyan-500 dark:hover:bg-cyan-400 px-4 text-xs sm:text-sm font-semibold text-white dark:text-slate-950 transition-colors"
            >
              <MessageSquare className="h-4 w-4 shrink-0" />
              <span>Open ETHQ Discord</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" />
            </a>
          ) : (
            <span className="inline-flex min-h-[40px] items-center rounded-xl border border-amber-500/35 bg-amber-500/10 px-3.5 text-xs font-medium text-amber-800 dark:text-amber-200">
              Discord invite link pending update
            </span>
          )}
        </div>
      </div>

      {showChannels && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-slate-200/80 dark:border-white/10">
          <div className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-white/75 dark:bg-white/5 p-3.5 space-y-2">
            <p className="font-mono text-[11px] font-semibold text-cyan-700 dark:text-cyan-400">
              PUBLIC LOBBY CHANNELS
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {DISCORD_PUBLIC_CHANNELS.slice(0, 4).map((ch) => (
                <div key={ch.name} className="text-[11px]">
                  <span className="inline-flex items-center gap-1 font-mono font-semibold text-slate-900 dark:text-white">
                    <Hash className="h-3 w-3 text-cyan-600 dark:text-cyan-400 shrink-0" />
                    <span>{ch.name.replace(/^#/, '')}</span>
                  </span>
                  <p className="text-slate-600 dark:text-slate-400 leading-snug">
                    {ch.purpose}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-white/75 dark:bg-white/5 p-3.5 space-y-2">
            <p className="font-mono text-[11px] font-semibold text-emerald-700 dark:text-[#00FF66]">
              {mode === 'verified'
                ? 'VERIFIED STUDENT CLASSROOM CHANNELS'
                : 'UNLOCKED AFTER VERIFICATION'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {DISCORD_STUDENT_CHANNELS.slice(0, 4).map((ch) => (
                <div key={ch.name} className="text-[11px]">
                  <span className="inline-flex items-center gap-1 font-mono font-semibold text-emerald-800 dark:text-[#00FF66]">
                    <Hash className="h-3 w-3 shrink-0" />
                    <span>{ch.name.replace(/^#/, '')}</span>
                  </span>
                  <p className="text-slate-600 dark:text-slate-400 leading-snug">
                    {ch.purpose}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {validDiscordWidgetId && (
        <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-white/10 bg-slate-900">
          <iframe
            title="ETHQ Official Discord Server Widget"
            src={`https://discord.com/widget?id=${validDiscordWidgetId}&theme=${
              theme === 'light' ? 'light' : 'dark'
            }`}
            width="100%"
            height="220"
            sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
          />
        </div>
      )}
    </div>
  );
}

function SupportInboxPanel() {
  const {
    learnerProfile,
    supportThread,
    supportMessages,
    sendLearnerSupportMessage,
    markLearnerSupportRead,
  } = useStudy();
  const [draftMsg, setDraftMsg] = useState('');
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');

  useEffect(() => {
    if (supportThread?.unreadByLearner) {
      void markLearnerSupportRead();
    }
  }, [supportThread?.unreadByLearner, markLearnerSupportRead]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    const body = draftMsg.trim();
    if (!body) return;
    setSendError('');
    setSending(true);
    try {
      await sendLearnerSupportMessage(body);
      setDraftMsg('');
    } catch (err) {
      setSendError(
        err instanceof Error
          ? err.message
          : 'Unable to send message to DIAS Support Team right now.'
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="arch-surface rounded-2xl p-6 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200/80 dark:border-white/10 pb-4">
        <div>
          <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-violet-700 dark:text-violet-300">
            <LifeBuoy className="h-4 w-4" />
            <span>DIAS SUPPORT TEAM &amp; SYSTEM UPDATES</span>
          </p>
          <h2 className="mt-1 font-display text-lg sm:text-xl font-bold text-slate-950 dark:text-white">
            System Updates &amp; Notifications
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Receive enrolment progress notices, payment confirmation status, and
            direct guidance from the DIAS Support Team.
          </p>
        </div>

        {learnerProfile?.supportStatusNote && (
          <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-2 text-xs text-cyan-900 dark:text-cyan-200 max-w-sm">
            <span className="font-mono font-semibold block text-[10px] uppercase">
              Current Status Notice
            </span>
            <span>{learnerProfile.supportStatusNote}</span>
          </div>
        )}
      </div>

      <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
        {supportMessages.length === 0 ? (
          <div className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/80 dark:bg-white/5 p-5 text-center text-xs text-slate-500 dark:text-slate-400">
            No messages or system notifications yet. Use the form below to reach
            the DIAS Support Team with onboarding or study questions.
          </div>
        ) : (
          supportMessages.map((msg) => {
            const isLearner = msg.senderRole === 'learner';
            const badgeLabel =
              msg.category === 'system_update'
                ? 'System Update'
                : msg.category === 'notification'
                ? 'Notification'
                : isLearner
                ? msg.senderLabel || 'You'
                : 'DIAS Support Team';

            return (
              <div
                key={msg.id}
                className={`rounded-xl border p-3.5 text-xs sm:text-sm space-y-1.5 ${
                  isLearner
                    ? 'ml-4 sm:ml-10 border-cyan-500/30 bg-cyan-500/10 text-slate-900 dark:text-slate-100'
                    : msg.category === 'system_update' ||
                      msg.category === 'notification'
                    ? 'mr-4 sm:mr-10 border-amber-500/35 bg-amber-500/10 text-slate-900 dark:text-slate-100'
                    : 'mr-4 sm:mr-10 border-violet-500/30 bg-slate-50 dark:bg-white/5 text-slate-900 dark:text-slate-100'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                  <span
                    className={`inline-flex items-center gap-1 font-semibold ${
                      isLearner
                        ? 'text-cyan-700 dark:text-cyan-300'
                        : msg.category !== 'message'
                        ? 'text-amber-700 dark:text-amber-300'
                        : 'text-violet-700 dark:text-violet-300'
                    }`}
                  >
                    {(msg.category === 'system_update' ||
                      msg.category === 'notification') && (
                      <Bell className="h-3 w-3" />
                    )}
                    <span>{badgeLabel}</span>
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">
                    {msg.createdAt
                      ? new Date(msg.createdAt).toLocaleString()
                      : ''}
                  </span>
                </div>
                <p className="whitespace-pre-wrap leading-relaxed">{msg.body}</p>
              </div>
            );
          })
        )}
      </div>

      <form onSubmit={handleSend} className="space-y-2.5 pt-2 border-t border-slate-200/80 dark:border-white/10">
        {sendError && (
          <p className="rounded-lg border border-rose-500/35 bg-rose-500/10 px-3 py-2 text-xs text-rose-700 dark:text-rose-200">
            {sendError}
          </p>
        )}
        <div className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={draftMsg}
            onChange={(e) => setDraftMsg(e.target.value)}
            placeholder="Write a message to DIAS Support Team..."
            aria-label="Write a message to DIAS Support Team"
            className="min-h-[44px] flex-1 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3.5 text-sm text-slate-900 dark:text-slate-100"
          />
          <button
            type="submit"
            disabled={sending || !draftMsg.trim()}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 px-5 text-xs font-semibold text-white shrink-0"
          >
            <Send className="h-3.5 w-3.5" />
            <span>{sending ? 'Sending...' : 'Send to Support Team'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

function ProtectedRssReaderPanel() {
  const {
    rssFeedItems,
    rssSources,
    rssFeedStatus,
    rssFeedNote,
    refreshProtectedRssFeed,
  } = useStudy();
  const [selectedSource, setSelectedSource] = useState('all');
  const [selectedTopic, setSelectedTopic] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (rssFeedStatus === 'idle') {
      void refreshProtectedRssFeed('all', 'all');
    }
  }, [rssFeedStatus, refreshProtectedRssFeed]);

  const topics = useMemo(() => {
    const base = Array.from(new Set(rssFeedItems.map((i) => i.topic))).sort();
    return ['all', ...base];
  }, [rssFeedItems]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rssFeedItems.filter((item) => {
      if (selectedSource !== 'all' && item.sourceId !== selectedSource) {
        return false;
      }
      if (selectedTopic !== 'all' && item.topic !== selectedTopic) {
        return false;
      }
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.sourceName.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q)
      );
    });
  }, [rssFeedItems, selectedSource, selectedTopic, searchQuery]);

  return (
    <section className="py-4 space-y-5">
      <div className="glass-surface rounded-2xl p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-cyan-700 dark:text-cyan-400">
              <Rss className="h-3.5 w-3.5" />
              <span>APPROVED STUDENT SECURITY RSS READER</span>
            </p>
            <h1 className="mt-1 font-serif-display text-2xl font-bold text-slate-950 dark:text-white">
              Trusted Cybersecurity Feed Digest
            </h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {rssFeedNote ||
                'Server-verified allowlisted security advisories from CISA, NCSC, SANS ISC, BleepingComputer, and The Hacker News.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              void refreshProtectedRssFeed(selectedSource, selectedTopic)
            }
            disabled={rssFeedStatus === 'loading'}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 px-4 text-xs font-semibold text-white shrink-0"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${
                rssFeedStatus === 'loading' ? 'animate-spin' : ''
              }`}
            />
            <span>Refresh Feed</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter headlines by keyword or CVE..."
            aria-label="Filter RSS headlines"
            className="min-h-[40px] rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
          />

          <select
            aria-label="Filter RSS source"
            value={selectedSource}
            onChange={(e) => {
              const val = e.target.value;
              setSelectedSource(val);
              void refreshProtectedRssFeed(val, selectedTopic);
            }}
            className="min-h-[40px] rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs font-medium"
          >
            <option value="all">All Trusted Sources ({rssSources.length})</option>
            {rssSources.map((src) => (
              <option key={src.id} value={src.id}>
                {src.name}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter RSS topic"
            value={selectedTopic}
            onChange={(e) => setSelectedTopic(e.target.value)}
            className="min-h-[40px] rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs font-medium"
          >
            {topics.map((tp) => (
              <option key={tp} value={tp}>
                {tp === 'all' ? 'Topic: All Domains' : tp}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div className="arch-surface rounded-2xl p-8 text-center text-xs text-slate-500 dark:text-slate-400">
          {rssFeedStatus === 'loading'
            ? 'Loading verified RSS articles...'
            : 'No security articles match your current filter.'}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="arch-surface rounded-2xl p-5 flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-cyan-700 dark:text-cyan-400">
                    {item.sourceName} · {item.topic}
                  </span>
                  <span>{item.publishedAt}</span>
                </div>
                <h2 className="font-display text-base font-bold text-slate-950 dark:text-white">
                  {item.title}
                </h2>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.summary}
                </p>
              </div>

              {isSafeExternalUrl(item.link) && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:underline pt-2 border-t border-slate-200/70 dark:border-white/10"
                >
                  <span>Open Original Source</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export function StudentPortalPage() {
  const {
    authReady,
    user,
    resolvedUserEmail,
    isAdmin,
    authError,
    signInWithGoogle,
    switchGoogleAccount,
    signOutUser,
    learnerProfile,
    loadingLearnerProfile,
    isApprovedLearner,
    submitLearnerConsent,
    portalTab,
    setPortalTab,
    loadingStudentLibrary,
    studentLibraryError,
    navigate,
    siteSettings,
    courses,
    activeCourseCode,
    activeModuleIndex,
    lastActiveDevice,
    totalMilestonesProgress,
  } = useStudy();

  const accountEmail = resolvedUserEmail || user?.email || '';

  const [consentHandle, setConsentHandle] = useState(
    user?.displayName || ''
  );
  const [consentDevice, setConsentDevice] = useState('Android Phone (Termux)');
  const [consentCourse, setConsentCourse] = useState('CS101–CS106 Foundation');
  const [consentGoal, setConsentGoal] = useState('');
  const [pledgeAuthorised, setPledgeAuthorised] = useState(false);
  const [pledgeAsync, setPledgeAsync] = useState(false);
  const [submittingConsent, setSubmittingConsent] = useState(false);
  const [consentErr, setConsentErr] = useState('');
  const [consentSavedNotice, setConsentSavedNotice] = useState(false);
  const [editConsentOpen, setEditConsentOpen] = useState(false);
  const [showSupportInbox, setShowSupportInbox] = useState(true);
  const hydratedProfileKeyRef = useRef<string>('');

  useEffect(() => {
    const profileKey = `${learnerProfile?.uid ?? user?.uid ?? ''}:${learnerProfile?.updatedAt ?? ''}`;
    if (!profileKey || hydratedProfileKeyRef.current === profileKey) return;
    hydratedProfileKeyRef.current = profileKey;

    if (learnerProfile) {
      setConsentHandle(learnerProfile.handle || user?.displayName || '');
      if (learnerProfile.device) setConsentDevice(learnerProfile.device);
      if (learnerProfile.startingCourse) {
        setConsentCourse(learnerProfile.startingCourse);
      }
      setConsentGoal(learnerProfile.studyGoal || '');
      if (learnerProfile.consentAccepted) {
        setPledgeAuthorised(true);
        setPledgeAsync(true);
      }
    } else if (user?.displayName) {
      setConsentHandle(user.displayName);
    }
  }, [learnerProfile, user?.uid, user?.displayName]);

  const handleConsentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pledgeAuthorised || !pledgeAsync) {
      setConsentErr(
        'Please confirm both the authorised isolated-practice consent and the independent study expectations.'
      );
      return;
    }
    if (consentHandle.trim().length < 2) {
      setConsentErr('Please enter your preferred name or study handle.');
      return;
    }
    setConsentErr('');
    setSubmittingConsent(true);
    try {
      await submitLearnerConsent({
        handle: consentHandle.trim(),
        device: consentDevice,
        startingCourse: consentCourse,
        studyGoal: consentGoal.trim(),
      });
      setConsentSavedNotice(true);
      setEditConsentOpen(false);
    } catch (err) {
      setConsentErr(
        err instanceof Error
          ? err.message
          : 'Could not save your verification request.'
      );
    } finally {
      setSubmittingConsent(false);
    }
  };

  if (!authReady || (user && loadingLearnerProfile)) {
    return (
      <section className="py-14 mx-auto max-w-4xl px-4 sm:px-6">
        <div className="glass-surface rounded-2xl p-8 text-center text-sm text-slate-600 dark:text-slate-300">
          Verifying Student Portal session and enrolment profile...
        </div>
      </section>
    );
  }

  const cleanWaNumber = (
    siteSettings.whatsappEscalationNumber || '2348127636057'
  ).replace(/[^\d]/g, '');

  // Gate 1: Sign In (Sleek Bento Entry)
  if (!user) {
    return (
      <section className="py-10 sm:py-14 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-7 glass-surface rounded-2xl p-6 sm:p-9 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <DiasLogoMark variant="full" />
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-cyan-700 dark:text-[#00FF66]">
                <Lock className="h-3.5 w-3.5" />
                <span>DIAS Student Portal · Gmail Entry</span>
              </div>
              <h1 className="font-serif-display text-2xl sm:text-4xl font-bold text-slate-950 dark:text-[#E8ECF3] leading-tight">
                Sign In with Gmail to Request Verification &amp; Unlock Your Courses
              </h1>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-[#9AA6B8]">
                Sign in with your Google account, send your email, chosen track,
                and study reason to our verification desk, and unlock CS101–CS106
                structured in-app lessons, Knowledge Pack drills, and Security
                RSS updates synced automatically across your phone and desktop.
              </p>

              {authError && (
                <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3.5 text-xs text-rose-800 dark:text-rose-200">
                  {authError}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 dark:bg-[#00FF66] dark:hover:bg-[#10B981] px-6 text-sm font-semibold text-white dark:text-[#020503] shadow-sm"
              >
                <LogIn className="h-4 w-4" />
                <span>Sign In with Gmail</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('promotion')}
                className="inline-flex min-h-[46px] items-center gap-1.5 rounded-xl border border-slate-300 dark:border-white/20 px-4 text-xs sm:text-sm font-semibold text-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-white/10"
              >
                <span>Flier &amp; International Backing</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* 4-Step Compact Bento Journey */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
            {[
              {
                step: '01 · GMAIL SIGN-IN',
                title: 'Authenticate with Google',
                detail:
                  'Your verified Gmail anchors your student record and multi-device resume state.',
                tone: 'border-cyan-500/30 text-cyan-700 dark:text-cyan-300',
              },
              {
                step: '02 · SUBMIT REQUEST',
                title: 'Send Email, Track & Reason',
                detail:
                  'Tell the DIAS Support Team which courses you want and what you aim to learn.',
                tone: 'border-emerald-500/30 text-emerald-700 dark:text-[#00FF66]',
              },
              {
                step: '03 · WHATSAPP FAST-TRACK',
                title: 'Direct Message Anytime',
                detail:
                  'Pending update? Message directly on WhatsApp with your Gmail pre-filled to explain your request.',
                tone: 'border-[#C9A84C]/35 text-[#8A6D22] dark:text-[#C9A84C]',
              },
              {
                step: '04 · IN-APP AUTO-CONTINUE',
                title: 'Study Structured Courses Across Devices',
                detail:
                  'Once verified, CS101–CS106 structured in-app modules and RSS sync across mobile and desktop.',
                tone: 'border-violet-500/30 text-violet-700 dark:text-violet-300',
              },
            ].map((item) => (
              <div
                key={item.step}
                className={`arch-surface rounded-2xl border p-4 space-y-1 ${item.tone.split(' ')[0]}`}
              >
                <span className={`font-mono text-[11px] font-bold ${item.tone.split(' ').slice(1).join(' ')}`}>
                  {item.step}
                </span>
                <h2 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                  {item.title}
                </h2>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Gate 2 & 3 Unified: Post-Gmail "Submitted" Confirmation + Study Reason Request + WhatsApp Escalation
  if (!isApprovedLearner) {
    const consentConfirmed = Boolean(learnerProfile?.consentAccepted);
    const showConsentForm = !consentConfirmed || editConsentOpen;
    const submittedDateText = learnerProfile?.createdAt
      ? new Date(learnerProfile.createdAt).toLocaleString()
      : 'Saved to your Google account';

    const whatsappEscalationText = [
      `Hello DIAS Foundation Support,`,
      `I signed into the DIAS Student Portal with Gmail: ${accountEmail || 'Not provided'}`,
      `Name / Handle: ${consentHandle || learnerProfile?.handle || user.displayName || 'Learner'}`,
      `Requested Track: ${consentCourse}`,
      `Device: ${consentDevice}`,
      `Reason & What I want to learn: ${consentGoal.trim() || 'Requesting foundational course verification & access.'}`,
    ].join('\n');

    const whatsappHref = `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
      whatsappEscalationText
    )}`;

    return (
      <section className="py-10 sm:py-14 mx-auto max-w-5xl px-4 sm:px-6 space-y-6">
        {/* Top Bento Grid: Submission Summary + WhatsApp Fast-Track */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-7 glass-surface rounded-2xl p-6 sm:p-7 space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200/80 dark:border-white/10 pb-4">
                <div className="flex items-start gap-3.5 min-w-0">
                  <UserAvatar
                    photoURL={user.photoURL}
                    name={learnerProfile?.handle || user.displayName}
                    email={accountEmail}
                    size="lg"
                    showOnlineDot={false}
                  />
                  <div className="space-y-1 min-w-0">
                    <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-700 dark:text-[#00FF66]">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>SUBMITTED · GMAIL ACCOUNT LINKED</span>
                    </p>
                    <h1 className="font-serif-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
                      Verification Submitted — Review Queue
                    </h1>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-[#9AA6B8]">
                      Recorded for{' '}
                      <strong className="text-slate-900 dark:text-white">
                        {learnerProfile?.handle || user.displayName || accountEmail}
                      </strong>{' '}
                      ({accountEmail}) · {submittedDateText}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void switchGoogleAccount()}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-300 dark:border-white/20 px-3 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/10"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>Switch Gmail</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void signOutUser()}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-300 dark:border-white/20 px-3 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/10"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>

              {/* 3-Step Compact Status Tiles */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3.5">
                  <span className="font-mono text-[10px] font-semibold text-emerald-700 dark:text-[#00FF66]">
                    1. GMAIL SIGN-IN
                  </span>
                  <p className="mt-1 font-semibold text-slate-950 dark:text-white">
                    Submitted
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300 truncate">
                    {accountEmail}
                  </p>
                </div>

                <div
                  className={`rounded-xl border p-3.5 ${
                    consentConfirmed
                      ? 'border-emerald-500/35 bg-emerald-500/10'
                      : 'border-cyan-500/35 bg-cyan-500/10'
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] font-semibold ${
                      consentConfirmed
                        ? 'text-emerald-700 dark:text-[#00FF66]'
                        : 'text-cyan-700 dark:text-cyan-300'
                    }`}
                  >
                    2. TRACK &amp; REASON
                  </span>
                  <p className="mt-1 font-semibold text-slate-950 dark:text-white">
                    {consentConfirmed ? 'Sent to Support Team' : 'Send Below'}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">
                    {consentConfirmed
                      ? 'Authorised scope confirmed'
                      : 'Tell us what you want to learn'}
                  </p>
                </div>

                <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3.5">
                  <span className="font-mono text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                    3. VERIFICATION
                  </span>
                  <p className="mt-1 font-semibold text-slate-950 dark:text-white">
                    {learnerProfile?.approved && learnerProfile?.paymentConfirmed
                      ? 'Verified & Unlocked'
                      : learnerProfile?.paymentConfirmed
                      ? 'Payment Confirmed · Pending'
                      : learnerProfile?.approved
                      ? 'Approved · Confirming'
                      : 'Under Review'}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">
                    Unlocks CS101–CS106 &amp; RSS
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/80 dark:bg-white/5 p-3.5 flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300">
              <Clock className="h-4 w-4 text-cyan-700 dark:text-cyan-400 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                You can leave this page and return anytime with{' '}
                <strong>{accountEmail}</strong>. Once verified, all foundational
                courses and RSS feeds unlock inside the app and sync progress
                across every device you sign in on.
              </p>
            </div>
          </div>

          {/* Dedicated WhatsApp Escalation Bento Card */}
          <div className="lg:col-span-5 glass-surface rounded-2xl p-6 sm:p-7 border border-emerald-500/30 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-emerald-700 dark:text-[#00FF66]">
                <MessageCircle className="h-4 w-4" />
                <span>DIRECT WHATSAPP ESCALATION</span>
              </div>
              <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                Still Waiting for Verification? Message on WhatsApp
              </h2>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-[#9AA6B8]">
                If your account has not updated yet, message me directly on
                WhatsApp to explain your reason, background, and which courses
                you want to start. Your Gmail and study request are pre-filled
                automatically.
              </p>

              <div className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-white/5 p-3 text-[11px] font-mono text-slate-600 dark:text-slate-300 space-y-1">
                <p>
                  <strong className="text-slate-900 dark:text-white">Gmail:</strong>{' '}
                  {accountEmail}
                </p>
                <p>
                  <strong className="text-slate-900 dark:text-white">Track:</strong>{' '}
                  {consentCourse}
                </p>
                {consentGoal.trim() && (
                  <p className="line-clamp-2">
                    <strong className="text-slate-900 dark:text-white">Reason:</strong>{' '}
                    {consentGoal.trim()}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 dark:bg-[#00FF66] dark:hover:bg-[#10B981] px-4 text-xs sm:text-sm font-semibold text-white dark:text-[#020503]"
              >
                <Phone className="h-4 w-4" />
                <span>Message on WhatsApp (+{cleanWaNumber})</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href="mailto:jadaistudios.offcll@gmail.com"
                  className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 dark:border-white/15 px-3 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-white/10"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Email Desk</span>
                </a>
                <button
                  type="button"
                  onClick={() => navigate('foundation')}
                  className="inline-flex min-h-[38px] items-center justify-center gap-1 rounded-xl border border-slate-300 dark:border-white/15 px-3 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-white/10"
                >
                  <span>Preview CS101–CS106</span>
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Send Gmail Verification Request & Reason Form */}
        <div className="arch-surface rounded-2xl p-6 sm:p-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-semibold text-cyan-700 dark:text-[#00FF66]">
                STEP 2 · VERIFICATION REQUEST &amp; STUDY REASON
              </p>
              <h2 className="mt-1 font-display text-lg sm:text-xl font-bold text-slate-950 dark:text-white">
                {consentConfirmed
                  ? 'Study Reason & Readiness Request Sent'
                  : 'Send Your Track Request & Why You Want to Learn'}
              </h2>
            </div>

            {consentConfirmed && (
              <button
                type="button"
                aria-expanded={editConsentOpen}
                onClick={() => setEditConsentOpen((prev) => !prev)}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-300 dark:border-white/15 px-3.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/10"
              >
                <span>
                  {editConsentOpen ? 'Hide details' : 'Edit request & reason'}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    editConsentOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            )}
          </div>

          {consentSavedNotice && (
            <p className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-2.5 text-xs font-medium text-emerald-900 dark:text-emerald-200">
              Your Gmail request and study reason were dispatched to DIAS Support
              Team. Return here anytime or message on WhatsApp if your access has
              not updated yet.
            </p>
          )}

          {showConsentForm && (
            <form
              onSubmit={handleConsentSubmit}
              className="space-y-4 pt-3 border-t border-slate-200/80 dark:border-white/10"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium mb-1">
                    Verified Gmail (Submitted Automatically)
                  </label>
                  <input
                    type="text"
                    readOnly
                    value={accountEmail}
                    className="min-h-[42px] w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 text-xs font-mono text-slate-600 dark:text-slate-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">
                    Full Name / Study Handle
                  </label>
                  <input
                    type="text"
                    value={consentHandle}
                    onChange={(e) => setConsentHandle(e.target.value)}
                    placeholder="e.g. Alex M. or @alexm"
                    className="min-h-[42px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">
                    Primary Learning Device
                  </label>
                  <select
                    value={consentDevice}
                    onChange={(e) => setConsentDevice(e.target.value)}
                    className="min-h-[42px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-sm"
                  >
                    <option value="Android Phone (Termux)">
                      Android Phone (Termux)
                    </option>
                    <option value="Desktop / Laptop (Linux / WSL)">
                      Desktop / Laptop (Linux / WSL)
                    </option>
                    <option value="Android + Desktop">Android + Desktop</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium mb-1">
                    Courses / Pathway Requested
                  </label>
                  <select
                    value={consentCourse}
                    onChange={(e) => setConsentCourse(e.target.value)}
                    className="min-h-[42px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-sm"
                  >
                    <option value="All Foundation Courses (CS101–CS106)">
                      All Foundation Courses (CS101–CS106) + RSS
                    </option>
                    <option value="CS101–CS106 Foundation">
                      CS101–CS106 Progressive Track
                    </option>
                    <option value="CS101 Computing & Linux">
                      CS101 Computing &amp; Linux
                    </option>
                    <option value="CS102 Networking & Security">
                      CS102 Networking &amp; Security
                    </option>
                    <option value="CS103 Cryptography & Web Security">
                      CS103 Cryptography &amp; Web Security
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">
                    Your Reason &amp; What You Want to Learn
                  </label>
                  <input
                    type="text"
                    value={consentGoal}
                    onChange={(e) => setConsentGoal(e.target.value)}
                    placeholder="e.g. Build Linux, networking & defensive cybersecurity career skills"
                    className="min-h-[42px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-sm"
                  />
                </div>
              </div>

              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setPledgeAuthorised((prev) => !prev)}
                  className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-xs sm:text-sm ${
                    pledgeAuthorised
                      ? 'border-emerald-500/40 bg-emerald-500/10'
                      : 'border-slate-200 dark:border-white/10'
                  }`}
                >
                  {pledgeAuthorised ? (
                    <CheckSquare className="h-4 w-4 text-emerald-600 dark:text-[#00FF66] shrink-0 mt-0.5" />
                  ) : (
                    <Square className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                  )}
                  <span>
                    I agree to run all DIAS Foundation exercises strictly within
                    my own device, local Termux sandbox, or explicitly
                    authorised training targets, and follow non-downloadable
                    in-app study rules.
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setPledgeAsync((prev) => !prev)}
                  className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-xs sm:text-sm ${
                    pledgeAsync
                      ? 'border-emerald-500/40 bg-emerald-500/10'
                      : 'border-slate-200 dark:border-white/10'
                  }`}
                >
                  {pledgeAsync ? (
                    <CheckSquare className="h-4 w-4 text-emerald-600 dark:text-[#00FF66] shrink-0 mt-0.5" />
                  ) : (
                    <Square className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                  )}
                  <span>
                    I understand DIAS Foundation delivers structured asynchronous
                    cybersecurity study (Mon/Wed/Fri rhythm) across verified
                    student accounts.
                  </span>
                </button>
              </div>

              {consentErr && (
                <p className="rounded-xl border border-amber-500/35 bg-amber-500/10 px-3.5 py-2.5 text-xs font-medium text-amber-900 dark:text-amber-200">
                  {consentErr}
                </p>
              )}

              <button
                type="submit"
                disabled={submittingConsent}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 px-5 text-sm font-semibold text-white"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>
                  {submittingConsent
                    ? 'Sending Request...'
                    : consentConfirmed
                    ? 'Update & Resend Verification Request'
                    : 'Send Gmail Verification Request'}
                </span>
              </button>
            </form>
          )}
        </div>

        {/* ETHQ Discord Classroom & Lobby inside User Panel */}
        <StudentDiscordClassroomCard mode="pending" />

        {/* Dedicated DIAS Support Team & System Updates Inbox */}
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <p className="font-mono text-xs font-semibold text-violet-700 dark:text-violet-300">
              SYSTEM UPDATES &amp; DIAS SUPPORT TEAM
            </p>
            <button
              type="button"
              aria-expanded={showSupportInbox}
              onClick={() => setShowSupportInbox((prev) => !prev)}
              className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-300 dark:border-white/15 px-3 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-white/10"
            >
              <span>{showSupportInbox ? 'Hide inbox' : 'Open inbox'}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  showSupportInbox ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>
          {showSupportInbox && <SupportInboxPanel />}
        </div>
      </section>
    );
  }

  // Gate 4: Approved Learner Unlocked Workspace + Cross-Device Auto-Continue
  const resumeCourse =
    courses.find((c) => c.code === activeCourseCode) ?? courses[0];
  const safeModuleIndex = resumeCourse
    ? Math.min(
        Math.max(0, activeModuleIndex),
        Math.max(0, (resumeCourse.modules?.length ?? 1) - 1)
      )
    : 0;
  const resumeModuleTitle =
    resumeCourse?.modules?.[safeModuleIndex] || 'Structured Study Guide';

  return (
    <section className="py-8 sm:py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-5">
        {/* Status Bar */}
        <div className="glass-surface flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/30 px-4 py-2.5 text-xs">
          <div className="flex flex-wrap items-center gap-2.5 text-emerald-800 dark:text-[#00FF66] font-medium">
            <UserAvatar
              photoURL={user.photoURL}
              name={learnerProfile?.handle || user.displayName}
              email={accountEmail}
              size="xs"
              showOnlineDot={true}
            />
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>
              {isAdmin ? 'Admin Studio Access' : 'Verified Student Account'} ·{' '}
              {learnerProfile?.handle || accountEmail} ({accountEmail})
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {loadingStudentLibrary && (
              <span className="text-slate-500 dark:text-slate-400">
                Syncing Study Library...
              </span>
            )}
            {isAdmin && (
              <button
                type="button"
                onClick={() => navigate('admin')}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/12 hover:bg-emerald-500/20 px-3 text-xs font-semibold text-emerald-800 dark:text-[#00FF66]"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Open Admin Studio</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => void switchGoogleAccount()}
              className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-200 dark:border-white/15 px-2.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-white/10"
            >
              <RefreshCw className="h-3 w-3" />
              <span>Switch Gmail</span>
            </button>
            <button
              type="button"
              onClick={() => void signOutUser()}
              className="inline-flex items-center gap-1 font-medium text-slate-600 dark:text-slate-300 hover:underline"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {studentLibraryError && (
          <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-900 dark:text-amber-200">
            {studentLibraryError}
          </div>
        )}

        {/* Cross-Device Auto-Continue Bento Banner */}
        <div className="glass-surface rounded-2xl p-5 sm:p-6 border border-cyan-500/30">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-7 space-y-2">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold">
                <span className="inline-flex items-center gap-1.5 text-cyan-700 dark:text-cyan-400">
                  <Laptop className="h-3.5 w-3.5" />
                  <span>MULTI-DEVICE AUTO-CONTINUE ACTIVE</span>
                </span>
                <span className="text-slate-400">·</span>
                <span className="text-emerald-700 dark:text-[#00FF66]">
                  Last synced on {lastActiveDevice}
                </span>
              </div>
              <h2 className="font-serif-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">
                Continue {resumeCourse?.code || activeCourseCode}:{' '}
                {resumeCourse?.title || 'Foundational Syllabus'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-[#9AA6B8]">
                Active Syllabus Unit:{' '}
                <span className="font-semibold text-slate-900 dark:text-white">
                  {resumeModuleTitle}
                </span>{' '}
                · Protected in-app study reader (downloads disabled).
              </p>

              <div className="pt-1 max-w-md space-y-1">
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  <span>Course Checkpoint Completion</span>
                  <span>
                    {totalMilestonesProgress.completed} /{' '}
                    {totalMilestonesProgress.total} ({totalMilestonesProgress.percent}
                    %)
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                  <div
                    className="h-full rounded-full bg-emerald-600 dark:bg-[#00FF66] transition-all duration-200"
                    style={{ width: `${totalMilestonesProgress.percent}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-2.5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    navigate('foundation', resumeCourse?.code || activeCourseCode)
                  }
                  className="flex-1 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 px-5 text-xs sm:text-sm font-semibold text-white"
                >
                  <Play className="h-4 w-4" />
                  <span>
                    Resume {resumeCourse?.code || activeCourseCode} Unit{' '}
                    {safeModuleIndex + 1}
                  </span>
                </button>
                <StudyHintBulb category="portal" label="Tip" />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => setPortalTab('knowledge')}
                  className="inline-flex min-h-[38px] items-center justify-center gap-1 rounded-xl border border-slate-300 dark:border-white/15 bg-white/60 dark:bg-white/5 px-2 text-slate-700 dark:text-slate-200 hover:border-emerald-500/40"
                >
                  <BookOpen className="h-3.5 w-3.5 text-emerald-600 dark:text-[#00FF66]" />
                  <span>Resources</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('discover')}
                  className="inline-flex min-h-[38px] items-center justify-center gap-1 rounded-xl border border-slate-300 dark:border-white/15 bg-white/60 dark:bg-white/5 px-2 text-slate-700 dark:text-slate-200 hover:border-amber-500/40"
                >
                  <ArrowRight className="h-3.5 w-3.5 text-amber-500" />
                  <span>Discover</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPortalTab('phone')}
                  className="inline-flex min-h-[38px] items-center justify-center gap-1 rounded-xl border border-slate-300 dark:border-white/15 bg-white/60 dark:bg-white/5 px-2 text-slate-700 dark:text-slate-200 hover:border-[#C9A84C]/40"
                >
                  <Smartphone className="h-3.5 w-3.5 text-[#C9A84C]" />
                  <span>Termux Lab</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPortalTab('rss')}
                  className="inline-flex min-h-[38px] items-center justify-center gap-1 rounded-xl border border-slate-300 dark:border-white/15 bg-white/60 dark:bg-white/5 px-2 text-slate-700 dark:text-slate-200 hover:border-cyan-500/40"
                >
                  <Rss className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                  <span>Advisory RSS</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <StudentDiscordClassroomCard mode="verified" />

        {/* Verified Cloud-Synced Interactive Hacker Workbench */}
        <InteractiveTerminal />

        <LearningEnvironmentSwitcher active={portalTab} />

        {portalTab === 'overview' && <StudyHubSection />}
        {portalTab === 'knowledge' && <KnowledgePackSection />}
        {portalTab === 'phone' && <PhoneCommandCentre />}
        {portalTab === 'rss' && <ProtectedRssReaderPanel />}
        {portalTab === 'support' && <SupportInboxPanel />}
      </div>
    </section>
  );
}
