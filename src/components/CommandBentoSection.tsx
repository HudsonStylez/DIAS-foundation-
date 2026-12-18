import {
  Activity,
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronDown,
  Compass,
  Cpu,
  Database,
  ExternalLink,
  Lock,
  MessageSquare,
  Newspaper,
  RefreshCw,
  Rss,
  Smartphone,
  Wrench,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { useStudy } from '../context/StudyContext';
import { MWF_RHYTHM_GUIDE } from '../data/curriculum';
import {
  PHONE_COMMAND_IMAGE,
  SYSTEMS_CHALLENGES,
} from '../data/knowledgePack';
import { isSafeExternalUrl } from '../lib/imageAutoscale';
import { StudyDayKey } from '../types/programme';

const DAYS: StudyDayKey[] = ['monday', 'wednesday', 'friday'];

const TEASER_TOOLS = [
  'Nmap (Authorised Scope)',
  'Wireshark / tcpdump',
  'Python 3 Automation',
  'Termux CLI',
  'dig & nslookup',
  'OpenSSL Diagnostics',
];

interface CommandBentoSectionProps {
  teaserMode?: boolean;
}

export function CommandBentoSection({
  teaserMode = false,
}: CommandBentoSectionProps) {
  const {
    courses,
    knowledgeEntries,
    newsBulletins,
    rssPreviewItems,
    rssPreviewStatus,
    refreshRssPreview,
    totalMilestonesProgress,
    mwfSessions,
    siteSettings,
    isApprovedLearner,
    isAdmin,
    navigate,
  } = useStudy();

  const visibleCourses = useMemo(
    () => courses.filter((c) => isAdmin || c.publishState !== 'draft'),
    [courses, isAdmin]
  );

  const visibleBulletins = useMemo(
    () => newsBulletins.filter((b) => isAdmin || b.publishState !== 'draft'),
    [newsBulletins, isAdmin]
  );

  const [selectedCourseCode, setSelectedCourseCode] = useState('CS101');
  const [selectedDay, setSelectedDay] = useState<StudyDayKey>('monday');
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [revealAnswer, setRevealAnswer] = useState(false);
  const [newsModalOpen, setNewsModalOpen] = useState(false);
  const [showCourseDetails, setShowCourseDetails] = useState(false);
  const [showActivityNotice, setShowActivityNotice] = useState(false);
  const [showPackBreakdown, setShowPackBreakdown] = useState(false);
  const [showMoreHeadlines, setShowMoreHeadlines] = useState(false);

  const selectedCourse =
    visibleCourses.find((c) => c.code === selectedCourseCode) ??
    visibleCourses[0];

  const activeFocusCourse = visibleCourses[0];

  const knowledgeCounts = useMemo(() => {
    if (!isApprovedLearner || knowledgeEntries.length === 0) {
      return {
        glossary: 20,
        command: 12,
        tool: 12,
        cheatsheet: 10,
        minilab: 5,
        phone: 6,
      };
    }
    const count = (kind: string) =>
      knowledgeEntries.filter((k) => k.kind === kind).length;
    return {
      glossary: count('glossary'),
      command: count('command'),
      tool: count('tool'),
      cheatsheet: count('cheatsheet'),
      minilab: count('minilab'),
      phone: count('phone'),
    };
  }, [isApprovedLearner, knowledgeEntries]);

  const featuredTools = useMemo(() => {
    if (!isApprovedLearner || knowledgeEntries.length === 0) {
      return TEASER_TOOLS.map((title, i) => ({
        id: `teaser-tool-${i}`,
        title,
      }));
    }
    return knowledgeEntries.filter((k) => k.kind === 'tool').slice(0, 6);
  }, [isApprovedLearner, knowledgeEntries]);

  const activeChallenge =
    SYSTEMS_CHALLENGES[challengeIdx] ?? SYSTEMS_CHALLENGES[0];
  const dayGuide = MWF_RHYTHM_GUIDE[selectedDay];
  const daySession = mwfSessions[selectedDay];

  return (
    <section id="command-bento" className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold text-cyan-700 dark:text-[#00FF66]">
              {teaserMode
                ? '01. Foundation Ecosystem Preview'
                : '01. Visual Bento Command Grid'}
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-[#E8ECF3]">
              {teaserMode
                ? 'Inside the DIAS Study Environment'
                : 'DIAS Learning Ecosystem at a Glance'}
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-[#9AA6B8]">
            {teaserMode
              ? 'Preview the six-course sequence and current headlines. Sign in to unlock full study guides, commands, and feeds.'
              : 'Structured overview spanning coursework, security headlines, systems challenges, tools, and Android Termux workflows.'}
          </p>
        </div>

        {/* Asymmetric 12-Column Visual Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-6">
          {/* Tile 1: Foundation Pathway (7 cols) */}
          <div className="md:col-span-6 lg:col-span-7 glass-surface rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] font-semibold text-cyan-700 dark:text-cyan-400">
                  01 · FOUNDATION PATHWAY
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-slate-950 dark:text-white">
                  CS101–CS106 Progressive Sequence
                </h3>
              </div>
              <button
                type="button"
                onClick={() =>
                  navigate('foundation', selectedCourse?.code || null)
                }
                className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-cyan-500/35 bg-cyan-500/10 px-3 text-xs font-semibold text-cyan-800 dark:text-cyan-300 hover:bg-cyan-500/20 shrink-0"
              >
                <span>Open {selectedCourse?.code}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {visibleCourses.map((c) => {
                const isSelected = c.code === selectedCourse?.code;
                return (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => setSelectedCourseCode(c.code)}
                    className={`min-h-[54px] rounded-xl border p-2 text-left transition-all ${
                      isSelected
                        ? 'border-cyan-500 bg-cyan-500/15 text-slate-950 dark:text-white'
                        : 'border-slate-200 dark:border-white/10 bg-white/60 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-white/10'
                    }`}
                  >
                    <span className="block font-mono text-xs font-bold">
                      {c.code}
                    </span>
                    <span className="mt-0.5 block text-[10px] truncate text-slate-500 dark:text-slate-400">
                      Stage 0{c.order}
                    </span>
                  </button>
                );
              })}
            </div>

            {selectedCourse && (
              <div className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/80 dark:bg-[#020503]/65 p-4 text-xs space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {selectedCourse.code} — {selectedCourse.title}
                  </p>
                  <button
                    type="button"
                    aria-expanded={showCourseDetails}
                    onClick={() => setShowCourseDetails((prev) => !prev)}
                    className="inline-flex items-center gap-1 font-semibold text-cyan-700 dark:text-cyan-400 hover:underline"
                  >
                    <span>{showCourseDetails ? 'Hide details' : 'Read more'}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${
                        showCourseDetails ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>
                {showCourseDetails ? (
                  <p className="text-slate-600 dark:text-[#9AA6B8] leading-relaxed">
                    {selectedCourse.summary}
                  </p>
                ) : (
                  <p className="text-slate-500 dark:text-[#9AA6B8] line-clamp-1">
                    {selectedCourse.summary}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Tile 2: Learning Focus & Progress (5 cols) */}
          <div className="md:col-span-6 lg:col-span-5 termux-surface rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5 border border-[#00FF66]/20">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#00FF66]">
                  <Activity className="h-3.5 w-3.5" />
                  <span>02 · STUDY ENVIRONMENT</span>
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-[#E8ECF3]">
                  {activeFocusCourse
                    ? `${activeFocusCourse.code}: ${activeFocusCourse.title}`
                    : 'CS101 Foundation Entry'}
                </h3>
              </div>
              {isApprovedLearner && (
                <span className="font-mono tabular-nums text-lg font-bold text-[#C9A84C]">
                  {totalMilestonesProgress.percent}%
                </span>
              )}
            </div>

            {isApprovedLearner ? (
              <div className="space-y-2">
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-[#00FF66] transition-all duration-300"
                    style={{ width: `${totalMilestonesProgress.percent}%` }}
                  />
                </div>
                <p className="font-mono tabular-nums text-xs text-[#9AA6B8]">
                  {totalMilestonesProgress.completed} of{' '}
                  {totalMilestonesProgress.total} personal milestones completed
                </p>
              </div>
            ) : (
              <p className="text-xs leading-relaxed text-[#9AA6B8]">
                Independent Monday, Wednesday, and Friday study pathway across six
                foundational modules. Personal progress tracking activates inside
                the Student Portal.
              </p>
            )}

            <div className="space-y-3 pt-2 border-t border-white/10">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  aria-expanded={showActivityNotice}
                  onClick={() => setShowActivityNotice((prev) => !prev)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#9AA6B8] hover:text-white"
                >
                  <span>
                    {showActivityNotice ? 'Hide overview' : 'Programme summary'}
                  </span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${
                      showActivityNotice ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    navigate('foundation', activeFocusCourse?.code || 'CS101')
                  }
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#00FF66] hover:bg-[#10B981] px-3.5 text-xs font-semibold text-[#020503] shrink-0"
                >
                  <span>View Course</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {showActivityNotice && (
                <p className="text-xs leading-relaxed text-[#9AA6B8]">
                  {siteSettings.cohortBanner}
                </p>
              )}
            </div>
          </div>

          {/* Tile 4: Resource Intelligence & Built-in Knowledge Pack (4 cols) */}
          <div className="md:col-span-3 lg:col-span-4 arch-surface rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-[#00FF66]">
                  <Database className="h-3.5 w-3.5" />
                  <span>03 · KNOWLEDGE LIBRARY</span>
                </p>
                {!isApprovedLearner && (
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-amber-700 dark:text-amber-400">
                    <Lock className="h-3 w-3" />
                    <span>Portal</span>
                  </span>
                )}
              </div>
              <h3 className="mt-1 font-display text-base font-bold text-slate-950 dark:text-white">
                Built-In Knowledge Data Pack
              </h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-[#9AA6B8]">
                {isApprovedLearner
                  ? 'Unlocked: terminology, syntax cards, cheat sheets, and safe mini-labs linked to CS101–CS106.'
                  : 'Curated glossary, command cards, cheat sheets, and mini-labs unlocked inside the approved Student Portal.'}
              </p>
            </div>

            <div>
              <button
                type="button"
                aria-expanded={showPackBreakdown}
                onClick={() => setShowPackBreakdown((prev) => !prev)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:underline"
              >
                <span>
                  {showPackBreakdown
                    ? 'Hide pack contents'
                    : 'Explore what is included'}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    showPackBreakdown ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {showPackBreakdown && (
                <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => navigate('portal', null, 'knowledge')}
                    className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 p-2.5 text-left hover:border-cyan-500/40"
                  >
                    <span className="block font-mono tabular-nums font-bold text-slate-950 dark:text-white">
                      {knowledgeCounts.glossary} Terms
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      10 Categories
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('portal', null, 'knowledge')}
                    className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 p-2.5 text-left hover:border-cyan-500/40"
                  >
                    <span className="block font-mono tabular-nums font-bold text-slate-950 dark:text-white">
                      {knowledgeCounts.command} Commands
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      7 OS Suites
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('portal', null, 'knowledge')}
                    className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 p-2.5 text-left hover:border-cyan-500/40"
                  >
                    <span className="block font-mono tabular-nums font-bold text-slate-950 dark:text-white">
                      {knowledgeCounts.cheatsheet} Sheets
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      Quick References
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('portal', null, 'knowledge')}
                    className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 p-2.5 text-left hover:border-cyan-500/40"
                  >
                    <span className="block font-mono tabular-nums font-bold text-slate-950 dark:text-white">
                      {knowledgeCounts.minilab} Mini-Labs
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      Safe Practice
                    </span>
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => navigate('portal', null, 'knowledge')}
              className="inline-flex min-h-[40px] items-center justify-between rounded-xl bg-emerald-600 hover:bg-emerald-500 dark:bg-[#00FF66] dark:hover:bg-[#10B981] px-3.5 text-xs font-semibold text-white dark:text-[#020503]"
            >
              <span>
                {isApprovedLearner
                  ? 'Open Knowledge Pack'
                  : 'Sign In to Unlock Pack'}
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Tile 5: Cybersecurity News Preview & RSS Proxy Headline Feed (4 cols) */}
          <div className="md:col-span-3 lg:col-span-4 arch-surface rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#8A6D22] dark:text-[#C9A84C]">
                  <Newspaper className="h-3.5 w-3.5" />
                  <span>04 · SECURITY HEADLINES</span>
                </p>
                <h3 className="mt-1 font-display text-base font-bold text-slate-950 dark:text-white">
                  Bulletins &amp; RSS Preview
                </h3>
              </div>
              <button
                type="button"
                onClick={() => void refreshRssPreview()}
                title="Refresh public RSS security headline preview"
                className="inline-flex min-h-[34px] min-w-[34px] items-center justify-center rounded-lg border border-slate-200 dark:border-white/15 hover:bg-slate-50 dark:hover:bg-white/10"
                aria-label="Refresh security headlines"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400 ${
                    rssPreviewStatus === 'loading' ? 'animate-spin' : ''
                  }`}
                />
              </button>
            </div>

            <div className="space-y-2.5">
              {rssPreviewItems
                .slice(0, showMoreHeadlines ? 3 : 1)
                .map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/5 p-3.5 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-slate-500 dark:text-slate-400">
                      <span>{item.sourceName}</span>
                      <span>{item.topic}</span>
                    </div>
                    <p className="mt-1 font-semibold text-slate-900 dark:text-white line-clamp-2">
                      {item.title}
                    </p>
                  </div>
                ))}

              {rssPreviewItems.length === 0 &&
                visibleBulletins
                  .slice(0, showMoreHeadlines ? 3 : 1)
                  .map((b) => (
                    <div
                      key={b.id}
                      className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/5 p-3.5 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-slate-500 dark:text-slate-400">
                        <span>{b.category}</span>
                        <span>{b.linkedCourse}</span>
                      </div>
                      <p className="mt-1 font-semibold text-slate-900 dark:text-white line-clamp-2">
                        {b.title}
                      </p>
                    </div>
                  ))}

              {(rssPreviewItems.length > 1 || visibleBulletins.length > 1) && (
                <button
                  type="button"
                  onClick={() => setShowMoreHeadlines((prev) => !prev)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:underline"
                >
                  <span>
                    {showMoreHeadlines ? 'Show fewer headlines' : 'Explore more headlines'}
                  </span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${
                      showMoreHeadlines ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setNewsModalOpen(true)}
              className="inline-flex min-h-[40px] items-center justify-between rounded-xl border border-[#C9A84C]/40 bg-[#C9A84C]/10 hover:bg-[#C9A84C]/20 px-3.5 text-xs font-semibold text-[#7A5E18] dark:text-[#C9A84C]"
            >
              <span>
                Read Briefings ({rssPreviewItems.length + visibleBulletins.length})
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Tile 6: Practical Lab Environment & Phone Command Centre (4 cols on teaser, 6 cols full) */}
          <div
            className={`md:col-span-6 ${
              teaserMode ? 'lg:col-span-4' : 'lg:col-span-6'
            } glass-surface rounded-2xl overflow-hidden grid grid-cols-1 sm:grid-cols-12`}
          >
            <div className="sm:col-span-5 relative min-h-[170px] bg-[#0A0F13]">
              <img
                src={PHONE_COMMAND_IMAGE}
                alt="Android phone running Termux terminal command centre for mobile cybersecurity learning"
                className="h-full w-full object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020503]/90 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 font-mono text-[11px] text-[#00FF66]">
                {knowledgeCounts.phone} Termux Modules
              </div>
            </div>

            <div className="sm:col-span-7 p-5 flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center justify-between gap-1">
                  <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-[#00FF66]">
                    <Smartphone className="h-3.5 w-3.5" />
                    <span>05 · MOBILE LABS</span>
                  </p>
                  {!isApprovedLearner && (
                    <Lock className="h-3 w-3 text-amber-600 dark:text-amber-400" />
                  )}
                </div>
                <h3 className="mt-1 font-display text-base font-bold text-slate-950 dark:text-white">
                  Phone Command Centre
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-[#9AA6B8]">
                  Rootless Termux labs covering Android storage, DNS diagnostics,
                  and portable Python scripting in local user space.
                </p>
              </div>

              <button
                type="button"
                onClick={() => navigate('portal', null, 'phone')}
                className="inline-flex min-h-[40px] items-center justify-between rounded-xl border border-emerald-500/35 bg-emerald-500/10 hover:bg-emerald-500/20 px-3.5 text-xs font-semibold text-emerald-800 dark:text-[#00FF66]"
              >
                <span>
                  {isApprovedLearner
                    ? 'Open Phone Centre'
                    : 'Sign In for Termux Guides'}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Tile 7: ETHQ Discord Community & Enquiries (12 cols or 6 cols) */}
          {teaserMode ? (
            <div className="md:col-span-6 lg:col-span-12 arch-surface rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1.5 max-w-2xl">
                <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-cyan-700 dark:text-cyan-400">
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>06 · ETHQ COMMUNITY &amp; ENROLMENT GUIDANCE</span>
                </p>
                <h3 className="font-display text-base sm:text-lg font-bold text-slate-950 dark:text-white">
                  ETHQ Student Community &amp; Jadai Studios Enquiries
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-[#9AA6B8]">
                  Elite Terminal HQ (ETHQ) operates peer discussion on Discord and
                  MWF updates on WhatsApp. Ready to enrol? Contact Jadai Studios
                  or enter the Student Portal to complete verification.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => navigate('enquiries')}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 px-4 text-xs font-semibold text-white"
                >
                  <span>Enquiries &amp; Enrolment</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('discover')}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-300 dark:border-white/15 px-4 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-white dark:hover:bg-white/10"
                >
                  <span>Explore Discover Gallery</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Full Mode Extra Tiles: Course Catalogue, ETHQ Community, Systems Challenges, MWF Schedule, Tool Directory */}
              <div className="md:col-span-3 lg:col-span-4 arch-surface rounded-2xl p-5 flex flex-col justify-between gap-4">
                <div>
                  <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-cyan-700 dark:text-cyan-400">
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>06 · COURSE CATALOGUE</span>
                  </p>
                  <h3 className="mt-1 font-display text-base font-bold text-slate-950 dark:text-white">
                    Six Structured Syllabi
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-[#9AA6B8]">
                    Each unit pairs systems-thinking theory with local practical
                    exercises, authorised safety scope, and structured
                    assessments.
                  </p>
                </div>

                <div className="space-y-1.5 font-mono text-xs">
                  <div className="flex items-center justify-between rounded-lg bg-slate-100/80 dark:bg-white/5 px-3 py-1.5">
                    <span className="text-slate-700 dark:text-slate-200">
                      CS101 · Linux &amp; Systems
                    </span>
                    <span className="text-emerald-700 dark:text-[#00FF66]">
                      Done
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-slate-100/80 dark:bg-white/5 px-3 py-1.5">
                    <span className="text-slate-700 dark:text-slate-200">
                      CS102 · Networking
                    </span>
                    <span className="text-cyan-700 dark:text-cyan-400">
                      Active
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-slate-100/80 dark:bg-white/5 px-3 py-1.5">
                    <span className="text-slate-700 dark:text-slate-200">
                      CS103–106 · Code → Defence
                    </span>
                    <span className="text-slate-500">Queue</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => navigate('foundation')}
                  className="inline-flex min-h-[40px] items-center justify-between rounded-xl border border-slate-200 dark:border-white/12 px-3.5 text-xs font-semibold text-slate-800 dark:text-white hover:bg-white dark:hover:bg-white/10"
                >
                  <span>Inspect Full Catalogue</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="md:col-span-3 lg:col-span-6 arch-surface rounded-2xl p-5 flex flex-col justify-between gap-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-cyan-700 dark:text-cyan-400">
                      <MessageSquare className="h-3.5 w-3.5" />
                      <span>07 · ETHQ COMMUNITY CLASSROOM</span>
                    </p>
                    <h3 className="mt-1 font-display text-base sm:text-lg font-bold text-slate-950 dark:text-white">
                      ETHQ Discord Server &amp; WhatsApp Updates
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    Separate from DIAS branding
                  </span>
                </div>

                <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-[#9AA6B8]">
                  {siteSettings.discordDescription}
                </p>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => navigate('enquiries')}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 px-4 text-xs font-semibold text-white"
                  >
                    <span>Enquiries &amp; Community Invites</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                  {isSafeExternalUrl(siteSettings.discordInviteUrl) && (
                    <a
                      href={siteSettings.discordInviteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-300 dark:border-white/15 px-3.5 text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-white dark:hover:bg-white/10"
                    >
                      <span>Join Discord</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>

              <div className="md:col-span-6 lg:col-span-5 glass-surface rounded-2xl p-5 flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-cyan-700 dark:text-[#00FF66]">
                    <Cpu className="h-3.5 w-3.5" />
                    <span>08 · SYSTEMS CHALLENGES</span>
                  </p>
                  <div className="flex items-center gap-1">
                    {SYSTEMS_CHALLENGES.map((sc, i) => (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => {
                          setChallengeIdx(i);
                          setRevealAnswer(false);
                        }}
                        className={`min-h-[28px] rounded-md px-2 font-mono text-[11px] font-semibold transition-colors ${
                          i === challengeIdx
                            ? 'bg-cyan-600 text-white dark:bg-[#00FF66] dark:text-[#020503]'
                            : 'bg-slate-200/70 dark:bg-white/10 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        #{i + 1}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-slate-950 dark:text-white">
                      {activeChallenge.title}
                    </span>
                    <span className="font-mono text-[11px] text-cyan-700 dark:text-cyan-400">
                      {activeChallenge.course} · {activeChallenge.focus}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-[#9AA6B8]">
                    {activeChallenge.scenario}
                  </p>
                  <p className="text-xs font-medium text-slate-800 dark:text-slate-200">
                    {activeChallenge.question}
                  </p>

                  {revealAnswer && (
                    <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3 text-xs text-emerald-900 dark:text-emerald-200">
                      <strong>Diagnostic Reasoning:</strong>{' '}
                      {activeChallenge.keyTakeaway}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setRevealAnswer((prev) => !prev)}
                  className="inline-flex min-h-[38px] items-center justify-center rounded-xl border border-cyan-500/35 bg-cyan-500/10 hover:bg-cyan-500/20 px-3.5 text-xs font-semibold text-cyan-800 dark:text-cyan-300"
                >
                  {revealAnswer ? 'Hide Reasoning' : 'Reveal Systems Reasoning'}
                </button>
              </div>

              <div className="md:col-span-3 lg:col-span-4 arch-surface rounded-2xl p-5 flex flex-col justify-between gap-4">
                <div>
                  <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>09 · MWF STUDY SCHEDULE</span>
                  </p>
                  <h3 className="mt-1 font-display text-base font-bold text-slate-950 dark:text-white">
                    Async Weekly Cadence
                  </h3>
                </div>

                <div className="grid grid-cols-3 gap-1.5">
                  {DAYS.map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setSelectedDay(d)}
                      className={`min-h-[36px] rounded-lg border text-xs font-semibold transition-colors ${
                        selectedDay === d
                          ? 'border-cyan-500 bg-cyan-500/15 text-slate-950 dark:text-white'
                          : 'border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {MWF_RHYTHM_GUIDE[d].dayLabel.slice(0, 3)}
                    </button>
                  ))}
                </div>

                <div className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-white/5 p-3 text-xs space-y-1">
                  <div className="flex items-center justify-between font-semibold text-slate-900 dark:text-white">
                    <span>{dayGuide.phaseTitle}</span>
                    <span className="font-mono text-[11px] text-cyan-700 dark:text-cyan-400">
                      {daySession.focusCourse}
                    </span>
                  </div>
                  <p className="text-slate-600 dark:text-[#9AA6B8] line-clamp-2">
                    {dayGuide.guidance}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => navigate('portal', null, 'overview')}
                  className="inline-flex min-h-[38px] items-center justify-between rounded-xl border border-slate-200 dark:border-white/12 px-3.5 text-xs font-semibold text-slate-800 dark:text-white hover:bg-white dark:hover:bg-white/10"
                >
                  <span>Log MWF Session in Portal</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="md:col-span-3 lg:col-span-3 arch-surface rounded-2xl p-5 flex flex-col justify-between gap-4">
                <div>
                  <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-cyan-700 dark:text-cyan-400">
                    <Wrench className="h-3.5 w-3.5" />
                    <span>10 · TOOL DIRECTORY</span>
                  </p>
                  <h3 className="mt-1 font-display text-base font-bold text-slate-950 dark:text-white">
                    {knowledgeCounts.tool} Approved Tools
                  </h3>
                </div>

                <div className="space-y-1.5 text-xs">
                  {featuredTools.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => navigate('portal', null, 'knowledge')}
                      className="flex w-full items-center justify-between rounded-lg bg-slate-100/80 dark:bg-white/5 px-2.5 py-1.5 text-left hover:bg-cyan-500/10"
                    >
                      <span className="font-medium text-slate-900 dark:text-slate-100 truncate">
                        {t.title}
                      </span>
                      <Compass className="h-3 w-3 text-cyan-600 dark:text-cyan-400 shrink-0" />
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => navigate('portal', null, 'knowledge')}
                  className="inline-flex min-h-[38px] items-center justify-between rounded-xl border border-slate-200 dark:border-white/12 px-3 text-xs font-semibold text-slate-800 dark:text-white hover:bg-white dark:hover:bg-white/10"
                >
                  <span>Browse All {knowledgeCounts.tool}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Cybersecurity News Preview Modal */}
      {newsModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4"
          onClick={() => setNewsModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass-surface-elevated w-full max-w-3xl rounded-2xl p-6 space-y-5 max-h-[88vh] overflow-y-auto shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 dark:border-white/10 pb-3">
              <div>
                <p className="font-mono text-xs font-semibold text-[#8A6D22] dark:text-[#C9A84C]">
                  CURATED PUBLIC PREVIEW · SECURITY RSS &amp; BULLETINS
                </p>
                <h3
                  id="news-modal-title"
                  className="mt-0.5 font-serif-display text-xl font-bold text-slate-950 dark:text-white"
                >
                  Cybersecurity Headlines Preview
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setNewsModalOpen(false)}
                aria-label="Close news preview"
                className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-slate-200 dark:border-white/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h4 className="flex items-center gap-1.5 font-display text-sm font-bold text-slate-950 dark:text-white">
                  <Rss className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                  <span>Top Security Headlines ({rssPreviewItems.length})</span>
                </h4>
                <button
                  type="button"
                  onClick={() => void refreshRssPreview()}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-slate-300 dark:border-white/15 px-3 text-xs font-semibold"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${
                      rssPreviewStatus === 'loading' ? 'animate-spin' : ''
                    }`}
                  />
                  <span>Refresh Preview</span>
                </button>
              </div>

              <div className="space-y-2">
                {rssPreviewItems.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-white/5 p-3.5 text-xs space-y-1"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-cyan-700 dark:text-cyan-400">
                        {item.sourceName} · {item.topic}
                      </span>
                      <span>{item.publishedAt}</span>
                    </div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {item.title}
                    </p>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.summary}
                    </p>
                    {isSafeExternalUrl(item.link) && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 pt-1 font-semibold text-cyan-700 dark:text-cyan-400 hover:underline"
                      >
                        <span>Read Source Article</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {visibleBulletins.length > 0 && (
              <div className="space-y-2.5 pt-3 border-t border-slate-200 dark:border-white/10">
                <h4 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                  DIAS Programme Notices ({visibleBulletins.length})
                </h4>
                {visibleBulletins.slice(0, 3).map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-white/5 p-3.5 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      <span>
                        {item.category} · {item.publishedDate}
                      </span>
                      <span className="text-cyan-700 dark:text-cyan-400 font-semibold">
                        {item.linkedCourse}
                      </span>
                    </div>
                    <p className="font-semibold text-slate-950 dark:text-white">
                      {item.title}
                    </p>
                    <p className="text-slate-600 dark:text-slate-300">
                      {item.summary}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs text-emerald-950 dark:text-emerald-100">
                <p className="font-semibold">
                  Want the full multi-source Security RSS Reader with topic filtering?
                </p>
                <p className="text-emerald-800 dark:text-emerald-200/80 mt-0.5">
                  Approved students read CISA, NCSC, SANS ISC, BleepingComputer,
                  and The Hacker News inside the Student Portal.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setNewsModalOpen(false);
                  navigate('portal', null, 'rss');
                }}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 text-xs font-semibold text-white shrink-0"
              >
                <span>Open Full Security RSS Reader in Student Portal</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
