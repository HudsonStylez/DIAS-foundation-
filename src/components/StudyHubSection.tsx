import {
  BookOpen,
  CalendarCheck2,
  CheckCircle2,
  CheckSquare,
  ChevronRight,
  Clock,
  Cloud,
  Download,
  FolderOpen,
  Play,
  RotateCcw,
  Search,
  ShieldCheck,
  Square,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { useStudy } from '../context/StudyContext';
import {
  FIVE_PART_ASSIGNMENT_FORMAT,
  MWF_RHYTHM_GUIDE,
  SAFETY_PRINCIPLES,
  WORKSPACE_VISUAL_PATH,
} from '../data/curriculum';
import { StudyDayKey } from '../types/programme';
import { StudyHintBulb } from './StudyHintBulb';

type HubTab = 'tracker' | 'resources' | 'safety';
type LearnerTrack = 'existing' | 'new';

const DAYS: StudyDayKey[] = ['monday', 'wednesday', 'friday'];

export function StudyHubSection() {
  const {
    courses,
    resources,
    mwfSessions,
    updateMwfSession,
    getCourseProgress,
    totalMilestonesProgress,
    activeCourseCode,
    setActiveStudyPointer,
    resetAllStudyProgress,
    exportStudyLog,
    isApprovedLearner,
    learnerProfile,
    user,
    signInWithGoogle,
    navigate,
  } = useStudy();

  const [activeTab, setActiveTab] = useState<HubTab>('tracker');
  const [activeDay, setActiveDay] = useState<StudyDayKey>('monday');
  const [learnerMode, setLearnerMode] = useState<LearnerTrack>('existing');
  const [searchQuery, setSearchQuery] = useState('');
  const [courseFilter, setCourseFilter] = useState('all');
  const [weekFilter, setWeekFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [accessFilter, setAccessFilter] = useState('all');
  const [activeResourceId, setActiveResourceId] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [imgError, setImgError] = useState(false);

  const dayMeta = MWF_RHYTHM_GUIDE[activeDay];
  const session = mwfSessions[activeDay];
  const completedDaysCount = DAYS.filter((d) => mwfSessions[d].completed).length;

  // Filter published student & public resources cleanly
  const publicResources = useMemo(
    () =>
      resources.filter(
        (r) =>
          (r.accessLevel === 'Public' || r.accessLevel === 'Student') &&
          r.publishState !== 'draft'
      ),
    [resources]
  );

  const courseOptions = useMemo(
    () => Array.from(new Set(publicResources.map((r) => r.code))),
    [publicResources]
  );
  const weekOptions = useMemo(
    () => Array.from(new Set(publicResources.map((r) => r.week))),
    [publicResources]
  );
  const typeOptions = useMemo(
    () => Array.from(new Set(publicResources.map((r) => r.resourceType))),
    [publicResources]
  );

  const filteredResources = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return publicResources.filter((r) => {
      if (courseFilter !== 'all' && r.code !== courseFilter) return false;
      if (weekFilter !== 'all' && r.week !== weekFilter) return false;
      if (typeFilter !== 'all' && r.resourceType !== typeFilter) return false;
      if (accessFilter !== 'all' && r.accessLevel !== accessFilter) return false;
      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        r.code.toLowerCase().includes(q) ||
        r.source.toLowerCase().includes(q) ||
        r.resourceType.toLowerCase().includes(q) ||
        r.verifiedStatus.toLowerCase().includes(q)
      );
    });
  }, [publicResources, searchQuery, courseFilter, weekFilter, typeFilter, accessFilter]);

  const publishedCourses = useMemo(
    () => courses.filter((c) => c.publishState !== 'draft'),
    [courses]
  );

  const verticalTimelineSteps = useMemo(() => {
    return publishedCourses.map((c) => {
      const progress = getCourseProgress(c.code);
      const unlocked =
        isApprovedLearner &&
        (!learnerProfile?.approvedCourses?.length ||
          learnerProfile.approvedCourses.includes(c.code));

      let tone: 'emerald' | 'sky' | 'muted' = 'muted';
      let state = 'Pending course confirmation';

      if (unlocked) {
        if (progress.total > 0 && progress.completed >= progress.total) {
          tone = 'emerald';
          state = `Completed (${progress.completed}/${progress.total} milestones)`;
        } else if (progress.completed > 0) {
          tone = 'sky';
          state = `In progress (${progress.completed}/${progress.total} milestones)`;
        } else {
          tone = 'sky';
          state = `Unlocked · ${progress.total} milestones`;
        }
      }

      return {
        code: c.code,
        label: c.title,
        state,
        tone,
      };
    });
  }, [
    publishedCourses,
    getCourseProgress,
    isApprovedLearner,
    learnerProfile?.approvedCourses,
  ]);

  return (
    <section id="study-hub" className="py-6 sm:py-8">
      <div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <p className="text-xs font-semibold text-cyan-700 dark:text-cyan-400">
                02. Course Study Workbench &amp; Searchable Syllabi
              </p>
              <StudyHintBulb category="course" label="Study Tip" />
            </div>
            <h2 className="mt-1.5 font-display text-balance text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
              MWF Study Rhythm &amp; Lab Guides
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">
              No live classes are scheduled. Track Monday, Wednesday, and Friday
              independent study blocks, follow the five-part assignment structure,
              and browse protected in-app study guides.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Study Dashboard view"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-slate-900/80 p-1 self-start md:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'tracker'}
              onClick={() => setActiveTab('tracker')}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'tracker'
                  ? 'bg-cyan-600 text-white dark:bg-cyan-500 dark:text-slate-950'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              <CalendarCheck2 className="h-3.5 w-3.5" />
              <span>Study Planner &amp; Syllabi</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'resources'}
              onClick={() => setActiveTab('resources')}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'resources'
                  ? 'bg-cyan-600 text-white dark:bg-cyan-500 dark:text-slate-950'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              <FolderOpen className="h-3.5 w-3.5" />
              <span>Lab Guides &amp; Materials</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'safety'}
              onClick={() => setActiveTab('safety')}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'safety'
                  ? 'bg-cyan-600 text-white dark:bg-cyan-500 dark:text-slate-950'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Authorised Lab Scope</span>
            </button>
          </div>
        </div>

        {/* Unlocked Courses In-App Bento Launcher */}
        {isApprovedLearner && publishedCourses.length > 0 && (
          <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {publishedCourses.map((c) => {
              const prog = getCourseProgress(c.code);
              const pct =
                prog.total === 0
                  ? 0
                  : Math.round((prog.completed / prog.total) * 100);
              const isCurrent = activeCourseCode === c.code;
              return (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => {
                    setActiveStudyPointer(c.code, 0);
                    navigate('foundation', c.code);
                  }}
                  className={`arch-surface rounded-2xl p-4 text-left transition-colors border space-y-2.5 ${
                    isCurrent
                      ? 'border-cyan-500/50 bg-cyan-500/8'
                      : 'border-slate-200/80 dark:border-white/10 hover:border-emerald-500/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="font-bold text-cyan-700 dark:text-cyan-400">
                      {c.code}
                    </span>
                    <span
                      className={`font-semibold ${
                        isCurrent
                          ? 'text-emerald-700 dark:text-[#00FF66]'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {isCurrent ? 'Continue Here' : `${pct}% Complete`}
                    </span>
                  </div>
                  <p className="font-display text-sm font-bold text-slate-950 dark:text-white line-clamp-1">
                    {c.title}
                  </p>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                    <div
                      className="h-full rounded-full bg-emerald-600 dark:bg-[#00FF66]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-cyan-700 dark:text-cyan-300">
                    <Play className="h-3 w-3" />
                    <span>Open In-App Modules ({c.modules?.length || 0})</span>
                  </span>
                </button>
              );
            })}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Dashboard Overview + Vertical Pathway Stepper */}
          <div className="lg:col-span-5 arch-surface rounded-2xl overflow-hidden flex flex-col justify-between">
            <div>
              <div className="relative h-44 sm:h-48 w-full bg-slate-900">
                {!imgError ? (
                  <img
                    src={WORKSPACE_VISUAL_PATH}
                    alt="Study desk with laptop, Android Termux phone, and technical notes"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">
                    <BookOpen className="h-12 w-12 text-cyan-400/50" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 text-white">
                  <p className="text-xs font-medium text-cyan-300">
                    {user
                      ? `Cloud Progress Synced · ${user.email}`
                      : 'Local Student Dashboard · No Account Required'}
                  </p>
                  <p className="mt-0.5 font-display text-base font-semibold">
                    Android (Termux) &amp; Desktop Independent Pace
                  </p>
                </div>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/5 p-3.5">
                    <span className="block text-xs text-slate-500 dark:text-slate-400">
                      This Week (MWF)
                    </span>
                    <span className="mt-1 block font-mono tabular-nums text-xl font-bold text-slate-950 dark:text-white">
                      {completedDaysCount} / 3
                    </span>
                  </div>
                  <div className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/5 p-3.5">
                    <span className="block text-xs text-slate-500 dark:text-slate-400">
                      Course Milestones
                    </span>
                    <span className="mt-1 block font-mono tabular-nums text-xl font-bold text-slate-950 dark:text-white">
                      {totalMilestonesProgress.percent}%
                    </span>
                  </div>
                </div>

                {/* New Student vs Existing Learner Guidance */}
                <div className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/5 p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                      Guidance Track
                    </span>
                    <div className="inline-flex rounded-lg border border-slate-200 dark:border-white/10 p-0.5 text-[11px]">
                      <button
                        type="button"
                        onClick={() => setLearnerMode('existing')}
                        className={`rounded-md px-2.5 py-1 font-medium ${
                          learnerMode === 'existing'
                            ? 'bg-cyan-600 text-white dark:bg-cyan-500 dark:text-slate-950'
                            : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        Existing
                      </button>
                      <button
                        type="button"
                        onClick={() => setLearnerMode('new')}
                        className={`rounded-md px-2.5 py-1 font-medium ${
                          learnerMode === 'new'
                            ? 'bg-cyan-600 text-white dark:bg-cyan-500 dark:text-slate-950'
                            : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        New Student
                      </button>
                    </div>
                  </div>
                  {learnerMode === 'new' ? (
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      Starting fresh: set up Termux or local Python/Linux, open{' '}
                      <span className="font-mono font-semibold">CS101</span>{' '}
                      Study Guides, and track your three MWF study blocks at
                      your own pace.
                    </p>
                  ) : (
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      Continuing your pathway: work through your active focus
                      course (<span className="font-mono font-semibold">{session.focusCourse}</span>)
                      on Monday and Wednesday, then post your 5-part report in
                      Discord <span className="font-mono">#assignments</span> on
                      Friday.
                    </p>
                  )}
                </div>

                {/* Vertical Pathway Stepper Timeline */}
                <div>
                  <h3 className="font-display text-xs font-semibold text-slate-700 dark:text-slate-300 mb-3">
                    Programme Pathway Timeline
                  </h3>
                  <ol className="space-y-3">
                    {verticalTimelineSteps.map((step, index) => (
                      <li key={step.code} className="relative flex items-start gap-3">
                        <div className="flex flex-col items-center">
                          <span
                            className={`flex h-6 w-6 items-center justify-center rounded-lg text-[11px] font-mono font-semibold ${
                              step.tone === 'emerald'
                                ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/40'
                                : step.tone === 'sky'
                                ? 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-400 border border-cyan-500/50'
                                : 'bg-slate-200/70 dark:bg-white/10 text-slate-600 dark:text-slate-400 border border-slate-300 dark:border-white/15'
                            }`}
                          >
                            {index + 1}
                          </span>
                          {index < verticalTimelineSteps.length - 1 && (
                            <span className="mt-1 h-5 w-px bg-slate-200 dark:bg-white/15" />
                          )}
                        </div>
                        <div className="min-w-0 pb-1">
                          <button
                            type="button"
                            onClick={() => navigate('foundation', step.code)}
                            className="text-left text-xs font-semibold text-slate-900 dark:text-white hover:underline underline-offset-2"
                          >
                            <span className="font-mono tabular-nums mr-1.5">
                              {step.code}
                            </span>
                            <span>{step.label}</span>
                          </button>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {step.state}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>

            <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-2 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={exportStudyLog}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 dark:border-white/15 bg-white/70 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 transition-colors"
              >
                <Download className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                <span>Export Log (.md)</span>
              </button>

              {!user && (
                <button
                  type="button"
                  onClick={() => void signInWithGoogle()}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-cyan-500/30 bg-cyan-500/10 hover:bg-cyan-500/20 px-3.5 py-2 text-xs font-semibold text-cyan-800 dark:text-cyan-300 transition-colors"
                >
                  <Cloud className="h-4 w-4" />
                  <span>Sync Across Devices</span>
                </button>
              )}

              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      resetAllStudyProgress();
                      setConfirmReset(false);
                    }}
                    className="min-h-[40px] rounded-lg bg-amber-600 hover:bg-amber-500 px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    Confirm Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="min-h-[40px] rounded-lg border border-slate-300 dark:border-white/15 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Interactive Deck */}
          <div className="lg:col-span-7 arch-surface rounded-2xl p-5 sm:p-6">
            {activeTab === 'tracker' ? (
              <div className="flex flex-col h-full justify-between space-y-5">
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-2">
                    {DAYS.map((day) => {
                      const info = MWF_RHYTHM_GUIDE[day];
                      const dayDone = mwfSessions[day].completed;
                      const isSelected = activeDay === day;
                      return (
                        <button
                          key={day}
                          type="button"
                          onClick={() => setActiveDay(day)}
                          className={`min-h-[54px] rounded-xl border px-3 py-2 text-left transition-colors ${
                            isSelected
                              ? 'border-cyan-500 bg-cyan-500/12 text-slate-950 dark:text-white'
                              : 'border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-white/10'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1 text-xs font-semibold">
                            <span>{info.dayLabel}</span>
                            {dayDone && (
                              <span className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                                Done
                              </span>
                            )}
                          </div>
                          <span className="mt-0.5 block text-[11px] text-slate-500 dark:text-slate-400 truncate">
                            {info.suggestedMinutes}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/5 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-base sm:text-lg font-semibold text-slate-950 dark:text-white">
                        {dayMeta.dayLabel}: {dayMeta.phaseTitle}
                      </h3>
                      <span className="font-mono tabular-nums text-xs text-slate-500 dark:text-slate-400">
                        {dayMeta.suggestedMinutes}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {dayMeta.guidance}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="mwf-focus-course"
                        className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                      >
                        Focus Course for {dayMeta.dayLabel}
                      </label>
                      <select
                        id="mwf-focus-course"
                        value={session.focusCourse}
                        onChange={(e) =>
                          updateMwfSession(activeDay, {
                            focusCourse: e.target.value,
                          })
                        }
                        className="min-h-[44px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-sm text-slate-900 dark:text-slate-100"
                      >
                        {publishedCourses.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.code} — {c.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex items-end">
                      <button
                        type="button"
                        onClick={() =>
                          updateMwfSession(activeDay, {
                            completed: !session.completed,
                          })
                        }
                        className={`flex min-h-[44px] w-full items-center gap-2.5 rounded-xl border px-4 py-2 text-sm font-medium transition-colors ${
                          session.completed
                            ? 'border-emerald-500/40 bg-emerald-500/12 text-emerald-900 dark:text-emerald-200'
                            : 'border-slate-300 dark:border-white/15 bg-white/70 dark:bg-white/5 text-slate-800 dark:text-slate-100 hover:bg-white dark:hover:bg-white/10'
                        }`}
                      >
                        {session.completed ? (
                          <CheckSquare className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        ) : (
                          <Square className="h-4 w-4 text-slate-400 shrink-0" />
                        )}
                        <span>
                          {session.completed
                            ? `${dayMeta.dayLabel} Session Completed`
                            : `Mark ${dayMeta.dayLabel} Complete`}
                        </span>
                      </button>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="mwf-session-notes"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      {dayMeta.dayLabel} Evidence &amp; Study Notes
                    </label>
                    <textarea
                      id="mwf-session-notes"
                      rows={3}
                      value={session.notes}
                      onChange={(e) =>
                        updateMwfSession(activeDay, { notes: e.target.value })
                      }
                      placeholder={`Draft your 5-part evidence summary or lab notes for ${session.focusCourse}...`}
                      className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 p-3 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                    />
                  </div>
                </div>

                {/* Five-Part Friday Assignment Submission Format */}
                <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/5 p-4 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-display text-xs sm:text-sm font-bold text-slate-950 dark:text-white">
                      Required 5-Part Friday Submission Format (#assignments)
                    </h4>
                    <span className="text-[11px] font-mono text-cyan-700 dark:text-cyan-400">
                      Async · No Live Classes
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                    {FIVE_PART_ASSIGNMENT_FORMAT.map((part) => (
                      <div
                        key={part.step}
                        className="rounded-lg border border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-slate-900/60 p-2.5"
                      >
                        <span className="font-mono text-[10px] font-bold text-cyan-700 dark:text-cyan-400">
                          {part.step}
                        </span>
                        <p className="text-xs font-semibold text-slate-900 dark:text-white">
                          {part.label}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                          {part.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : activeTab === 'resources' ? (
              <div className="space-y-4">
                <div>
                  <h3 className="font-display text-base sm:text-lg font-semibold text-slate-950 dark:text-white">
                    Searchable Resource Library ({filteredResources.length})
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Filter by course, week, resource type, or access level.
                    Restricted DIAS Drive URLs and instructor answer keys remain
                    excluded.
                  </p>
                </div>

                {/* Search + Filter Controls */}
                <div className="space-y-2.5">
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search study guides, Linux reference, Termux, CS102 notes, quizzes..."
                      aria-label="Search resource library"
                      className="min-h-[42px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 pl-9 pr-3 text-xs sm:text-sm text-slate-900 dark:text-slate-100"
                    />
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <select
                      aria-label="Filter by course"
                      value={courseFilter}
                      onChange={(e) => setCourseFilter(e.target.value)}
                      className="min-h-[38px] rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5 text-xs"
                    >
                      <option value="all">Course: All</option>
                      {courseOptions.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>

                    <select
                      aria-label="Filter by week"
                      value={weekFilter}
                      onChange={(e) => setWeekFilter(e.target.value)}
                      className="min-h-[38px] rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5 text-xs"
                    >
                      <option value="all">Week: All</option>
                      {weekOptions.map((w) => (
                        <option key={w} value={w}>
                          {w}
                        </option>
                      ))}
                    </select>

                    <select
                      aria-label="Filter by resource type"
                      value={typeFilter}
                      onChange={(e) => setTypeFilter(e.target.value)}
                      className="min-h-[38px] rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5 text-xs"
                    >
                      <option value="all">Type: All</option>
                      {typeOptions.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>

                    <select
                      aria-label="Filter by access level"
                      value={accessFilter}
                      onChange={(e) => setAccessFilter(e.target.value)}
                      className="min-h-[38px] rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5 text-xs"
                    >
                      <option value="all">Access: All</option>
                      <option value="Public">Public</option>
                      <option value="Student">Student (Discord)</option>
                    </select>
                  </div>
                </div>

                {filteredResources.length === 0 ? (
                  <div className="rounded-xl border border-slate-200 dark:border-white/10 p-6 text-center text-xs text-slate-500 dark:text-slate-400">
                    No resources match your search filters. Reset filters to view
                    all {publicResources.length} resources.
                  </div>
                ) : (
                  <div className="divide-y divide-slate-200/80 dark:divide-white/10 rounded-xl border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-white/5 max-h-[470px] overflow-y-auto">
                    {filteredResources.map((item) => {
                      const isPinned = activeResourceId === item.id;
                      return (
                        <div
                          key={item.id}
                          className="group transition-colors hover:bg-slate-50/90 dark:hover:bg-white/5"
                        >
                          <button
                            type="button"
                            aria-expanded={isPinned}
                            onClick={() =>
                              setActiveResourceId((prev) =>
                                prev === item.id ? null : item.id
                              )
                            }
                            className="flex min-h-[54px] w-full items-center justify-between gap-3 px-4 py-3 text-left"
                          >
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                                <span className="font-mono tabular-nums font-bold text-cyan-700 dark:text-cyan-400">
                                  {item.code}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span>{item.week}</span>
                                <span aria-hidden="true">·</span>
                                <span>{item.resourceType}</span>
                                <span aria-hidden="true">·</span>
                                <span className="font-mono">{item.version}</span>
                                <span aria-hidden="true">·</span>
                                <span
                                  className={
                                    item.accessLevel === 'Public'
                                      ? 'font-semibold text-emerald-700 dark:text-emerald-400'
                                      : 'font-semibold text-violet-700 dark:text-violet-300'
                                  }
                                >
                                  {item.accessLevel}
                                </span>
                              </div>
                              <p className="mt-0.5 text-sm font-medium text-slate-900 dark:text-white truncate">
                                {item.title}
                              </p>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              {item.isReady ? (
                                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                              ) : (
                                <Clock className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                              )}
                              <ChevronRight
                                className={`h-4 w-4 text-slate-400 transition-transform duration-150 ${
                                  isPinned
                                    ? 'rotate-90 text-cyan-600 dark:text-cyan-400'
                                    : 'group-hover:translate-x-0.5'
                                }`}
                              />
                            </div>
                          </button>

                          <div
                            className={`${
                              isPinned
                                ? 'block opacity-100'
                                : 'hidden group-hover:block group-focus-within:block opacity-95'
                            } px-4 pb-3.5 pt-0.5 text-xs space-y-2`}
                          >
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">
                              Source: {item.source} · Date: {item.publishedDate}
                            </p>
                            <p className="font-medium text-emerald-700 dark:text-emerald-400">
                              {item.verifiedStatus}
                            </p>
                            <p className="text-slate-600 dark:text-slate-300">
                              {item.pendingNotice} · Protected In-App Study Only
                              (Downloads disabled).
                            </p>
                            <button
                              type="button"
                              onClick={() => navigate('foundation', item.code)}
                              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 px-3 py-1 text-xs font-semibold text-white"
                            >
                              <BookOpen className="h-3.5 w-3.5" />
                              <span>Study {item.code} Modules In-App</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SAFETY_PRINCIPLES.map((principle) => (
                  <div
                    key={principle.id}
                    className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/5 p-4"
                  >
                    <h3 className="font-display text-sm sm:text-base font-semibold text-slate-950 dark:text-white">
                      {principle.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-cyan-700 dark:text-cyan-400">
                      {principle.summary}
                    </p>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {principle.detail}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
