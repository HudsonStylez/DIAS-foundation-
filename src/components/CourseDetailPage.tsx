import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  Laptop,
  Lock,
  Package,
  Shield,
  Smartphone,
  Square,
  Wrench,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useStudy } from '../context/StudyContext';
import { CourseItem } from '../types/programme';

interface CourseDetailPageProps {
  course: CourseItem;
}

export function CourseDetailPage({ course }: CourseDetailPageProps) {
  const {
    courses,
    navigate,
    completedMilestones,
    toggleMilestone,
    completedModules,
    toggleCourseModule,
    activeCourseCode,
    activeModuleIndex,
    lastActiveDevice,
    setActiveStudyPointer,
    getCourseProgress,
    knowledgeEntries,
    isApprovedLearner,
    isAdmin,
  } = useStudy();

  const [openCategory, setOpenCategory] = useState<'syllabus' | 'tools' | 'access'>(
    'syllabus'
  );
  const totalMods = Math.max(1, course.modules?.length ?? 0);
  const [selectedModIdx, setSelectedModIdx] = useState<number>(() =>
    activeCourseCode === course.code
      ? Math.min(Math.max(0, activeModuleIndex), totalMods - 1)
      : 0
  );

  useEffect(() => {
    if (activeCourseCode === course.code) {
      setSelectedModIdx(Math.min(Math.max(0, activeModuleIndex), totalMods - 1));
    } else {
      setSelectedModIdx(0);
    }
  }, [course.code, activeCourseCode, activeModuleIndex, totalMods]);

  const handleSelectModule = (idx: number) => {
    setSelectedModIdx(idx);
    if (isApprovedLearner) {
      setActiveStudyPointer(course.code, idx);
    }
  };

  const handleCompleteAndContinue = () => {
    const isDone = Boolean(completedModules[`${course.code}:mod-${selectedModIdx}`]);
    if (!isDone) {
      toggleCourseModule(course.code, selectedModIdx);
    }
    const nextIdx = selectedModIdx + 1;
    if (course.modules && nextIdx < course.modules.length) {
      setSelectedModIdx(nextIdx);
      setActiveStudyPointer(course.code, nextIdx);
    }
  };

  const visibleCourses = courses.filter(
    (c) => isAdmin || c.publishState !== 'draft'
  );

  const linkedKnowledge = isApprovedLearner
    ? knowledgeEntries
        .filter((entry) => entry.linkedCourses.includes(course.code))
        .slice(0, 6)
    : [];

  const currentIdx = visibleCourses.findIndex((c) => c.code === course.code);
  const prevCourse = currentIdx > 0 ? visibleCourses[currentIdx - 1] : null;
  const nextCourse =
    currentIdx >= 0 && currentIdx < visibleCourses.length - 1
      ? visibleCourses[currentIdx + 1]
      : null;

  const progress = getCourseProgress(course.code);
  const pct =
    progress.total === 0
      ? 0
      : Math.round((progress.completed / progress.total) * 100);

  const modulesList = course.modules ?? [];
  const activeModuleTitle =
    modulesList[selectedModIdx] || `${course.code} Structured Study Unit`;
  const activeModuleDone = Boolean(
    completedModules[`${course.code}:mod-${selectedModIdx}`]
  );

  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
        {/* Top Breadcrumb + Sibling Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate('foundation')}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 dark:border-white/12 bg-white/70 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 px-4 py-2 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-100 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>All Six Courses</span>
          </button>

          <div className="flex items-center gap-2">
            {prevCourse && (
              <button
                type="button"
                onClick={() => navigate('foundation', prevCourse.code)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/12 bg-white/60 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span className="font-mono">{prevCourse.code}</span>
              </button>
            )}
            {nextCourse && (
              <button
                type="button"
                onClick={() => navigate('foundation', nextCourse.code)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/12 bg-white/60 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200"
              >
                <span className="font-mono">{nextCourse.code}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Hero Header Card */}
        <div className="glass-surface rounded-2xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="font-mono tabular-nums font-bold text-cyan-700 dark:text-cyan-400">
              {course.code}
              <span aria-hidden="true" className="mx-2 text-slate-400">
                ·
              </span>
              <span className="font-sans text-slate-600 dark:text-slate-300">
                Course {course.order} of {visibleCourses.length}
              </span>
              <span aria-hidden="true" className="mx-2 text-slate-400">
                ·
              </span>
              <span className="font-mono text-slate-500 dark:text-slate-400">
                {course.version || 'v1.0'}
              </span>
            </span>

            {isApprovedLearner ? (
              <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
                <span>Unlocked In-App · Multi-Device Sync</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 font-semibold text-slate-600 dark:text-slate-300">
                <Lock className="h-3.5 w-3.5" />
                <span>Protected Portal Course</span>
              </span>
            )}
          </div>

          <h1 className="mt-2 font-serif-display text-balance text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
            {course.title}
          </h1>
          <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {course.summary}
          </p>
        </div>

        {/* Structured In-App Course Module Reader (Approved Verified Accounts Only) */}
        {isApprovedLearner && modulesList.length > 0 && (
          <div className="glass-surface rounded-2xl p-5 sm:p-7 border border-emerald-500/30 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 dark:border-white/10 pb-4">
              <div>
                <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-700 dark:text-[#00FF66]">
                  <BookOpen className="h-4 w-4" />
                  <span>STRUCTURED IN-APP LESSON READER (DOWNLOADS DISABLED)</span>
                </p>
                <h2 className="mt-1 font-display text-lg sm:text-xl font-bold text-slate-950 dark:text-white">
                  {course.code} Guided Modules &amp; Cross-Device Progress
                </h2>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 font-mono text-[11px] font-semibold text-cyan-800 dark:text-cyan-300">
                <Laptop className="h-3.5 w-3.5" />
                <span>Auto-Continue Synced ({lastActiveDevice})</span>
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* Module Selector Column */}
              <div className="lg:col-span-5 space-y-2">
                {modulesList.map((modTitle, idx) => {
                  const isActive = idx === selectedModIdx;
                  const isDone = Boolean(
                    completedModules[`${course.code}:mod-${idx}`]
                  );
                  return (
                    <button
                      key={`${course.code}-mod-${idx}`}
                      type="button"
                      onClick={() => handleSelectModule(idx)}
                      className={`w-full rounded-xl border p-3.5 text-left transition-colors flex items-start gap-3 ${
                        isActive
                          ? 'border-cyan-500 bg-cyan-500/12 text-slate-950 dark:text-white'
                          : 'border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-white/5 text-slate-700 dark:text-slate-300 hover:border-cyan-500/35'
                      }`}
                    >
                      <span className="mt-0.5 shrink-0">
                        {isDone ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-[#00FF66]" />
                        ) : (
                          <span className="inline-flex h-5 w-5 items-center justify-center rounded-md border border-slate-300 dark:border-white/20 font-mono text-[10px] font-bold">
                            {idx + 1}
                          </span>
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <span className="block font-mono text-[10px] font-semibold text-cyan-700 dark:text-cyan-400">
                          UNIT {idx + 1} OF {modulesList.length}
                          {isDone ? ' · COMPLETED' : ''}
                        </span>
                        <span className="block text-xs sm:text-sm font-semibold leading-snug mt-0.5">
                          {modTitle}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Module Structured Reading Pane */}
              <div className="lg:col-span-7 arch-surface rounded-2xl p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-cyan-700 dark:text-cyan-400">
                    {course.code} · MODULE {selectedModIdx + 1} OF{' '}
                    {modulesList.length}
                  </span>
                  <span
                    className={`font-mono text-[11px] font-semibold ${
                      activeModuleDone
                        ? 'text-emerald-700 dark:text-[#00FF66]'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {activeModuleDone ? 'Completed' : 'Active Reading'}
                  </span>
                </div>

                <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">
                  {activeModuleTitle}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-white/5 p-3.5 space-y-1">
                    <span className="font-mono text-[10px] font-bold text-cyan-700 dark:text-cyan-400 uppercase">
                      Core Systems Focus
                    </span>
                    <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                      {course.systemsFocus}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-white/5 p-3.5 space-y-1">
                    <span className="font-mono text-[10px] font-bold text-emerald-700 dark:text-[#00FF66] uppercase">
                      Target Objective
                    </span>
                    <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                      {course.objectives[
                        selectedModIdx % Math.max(1, course.objectives.length)
                      ] || course.summary}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/80 dark:bg-white/5 p-4 space-y-2 text-xs sm:text-sm">
                  <p className="font-semibold text-slate-950 dark:text-white">
                    Structured Practice &amp; Checkpoints
                  </p>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    <strong>Practical Drill:</strong>{' '}
                    {course.exercises[
                      selectedModIdx % Math.max(1, course.exercises.length)
                    ] || 'Complete hands-on inspection in Termux or local sandbox.'}
                  </p>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    <strong>Toolkit:</strong>{' '}
                    <span className="font-mono text-xs">
                      {course.tools.join(' · ')}
                    </span>
                  </p>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    <strong>Submission Checkpoint:</strong>{' '}
                    {course.assessments[
                      selectedModIdx % Math.max(1, course.assessments.length)
                    ] || 'Document 5-part factual observation log.'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => toggleCourseModule(course.code, selectedModIdx)}
                    className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-4 text-xs font-semibold transition-colors ${
                      activeModuleDone
                        ? 'border-emerald-500/45 bg-emerald-500/15 text-emerald-800 dark:text-[#00FF66]'
                        : 'border-slate-300 dark:border-white/15 bg-white/70 dark:bg-white/5 text-slate-800 dark:text-slate-100'
                    }`}
                  >
                    {activeModuleDone ? (
                      <CheckSquare className="h-4 w-4" />
                    ) : (
                      <Square className="h-4 w-4" />
                    )}
                    <span>
                      {activeModuleDone
                        ? 'Module Marked Complete'
                        : 'Mark Module Complete'}
                    </span>
                  </button>

                  {selectedModIdx < modulesList.length - 1 ? (
                    <button
                      type="button"
                      onClick={handleCompleteAndContinue}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 px-4 text-xs font-semibold text-white"
                    >
                      <span>Save &amp; Continue Next Module</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    nextCourse && (
                      <button
                        type="button"
                        onClick={() => {
                          if (!activeModuleDone) {
                            toggleCourseModule(course.code, selectedModIdx);
                          }
                          setActiveStudyPointer(nextCourse.code, 0);
                          navigate('foundation', nextCourse.code);
                        }}
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 dark:bg-[#00FF66] dark:hover:bg-[#10B981] px-4 text-xs font-semibold text-white dark:text-[#020503]"
                      >
                        <span>Continue to {nextCourse.code}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Two-column Structured Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Expandable Subcategories */}
          <div className="lg:col-span-7 space-y-4">
            {/* Category 1: Syllabus & Outcomes */}
            <div className="arch-surface rounded-2xl overflow-hidden">
              <button
                type="button"
                aria-expanded={openCategory === 'syllabus'}
                onClick={() =>
                  setOpenCategory((prev) =>
                    prev === 'syllabus' ? 'tools' : 'syllabus'
                  )
                }
                className="flex w-full items-center justify-between gap-3 p-5 sm:p-6 text-left hover:bg-slate-50/70 dark:hover:bg-white/5 transition-colors"
              >
                <div>
                  <p className="font-mono text-[11px] font-semibold text-cyan-700 dark:text-cyan-400">
                    01 · OVERVIEW &amp; CURRICULUM
                  </p>
                  <h2 className="mt-0.5 font-display text-lg font-bold text-slate-950 dark:text-white">
                    What You Will Learn &amp; Syllabus Modules
                  </h2>
                </div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                    openCategory === 'syllabus' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openCategory === 'syllabus' && (
                <div className="px-5 sm:px-6 pb-6 space-y-5 border-t border-slate-200/80 dark:border-white/10 pt-5">
                  <div>
                    <h3 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                      Systems-Thinking Focus
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {course.systemsFocus}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                      Learning Objectives
                    </h3>
                    <ul className="mt-2 space-y-1.5 list-disc pl-5 text-sm text-slate-600 dark:text-slate-300">
                      {course.objectives.map((obj, idx) => (
                        <li key={`${idx}-${obj}`}>{obj}</li>
                      ))}
                    </ul>
                  </div>

                  {course.modules?.length > 0 && (
                    <div>
                      <h3 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                        Course Modules
                      </h3>
                      <ol className="mt-2 space-y-1.5 list-decimal pl-5 text-sm text-slate-600 dark:text-slate-300">
                        {course.modules.map((mod, idx) => (
                          <li key={`${idx}-${mod}`}>{mod}</li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Category 2: Practice, Tools & Prerequisites */}
            <div className="arch-surface rounded-2xl overflow-hidden">
              <button
                type="button"
                aria-expanded={openCategory === 'tools'}
                onClick={() =>
                  setOpenCategory((prev) =>
                    prev === 'tools' ? 'access' : 'tools'
                  )
                }
                className="flex w-full items-center justify-between gap-3 p-5 sm:p-6 text-left hover:bg-slate-50/70 dark:hover:bg-white/5 transition-colors"
              >
                <div>
                  <p className="font-mono text-[11px] font-semibold text-emerald-700 dark:text-[#00FF66]">
                    02 · PRACTICE &amp; REQUIREMENTS
                  </p>
                  <h2 className="mt-0.5 font-display text-lg font-bold text-slate-950 dark:text-white">
                    Exercises, Tools, Prerequisites &amp; Devices
                  </h2>
                </div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                    openCategory === 'tools' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openCategory === 'tools' && (
                <div className="px-5 sm:px-6 pb-6 space-y-5 border-t border-slate-200/80 dark:border-white/10 pt-5">
                  {(course.exercises?.length > 0 ||
                    course.assessments?.length > 0) && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {course.exercises?.length > 0 && (
                        <div>
                          <h3 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                            Practical Approach
                          </h3>
                          <ul className="mt-2 space-y-1.5 list-disc pl-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                            {course.exercises.map((ex, idx) => (
                              <li key={`${idx}-${ex}`}>{ex}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {course.assessments?.length > 0 && (
                        <div>
                          <h3 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                            Participation &amp; Checkpoints
                          </h3>
                          <ul className="mt-2 space-y-1.5 list-disc pl-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                            {course.assessments.map((as, idx) => (
                              <li key={`${idx}-${as}`}>{as}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}

                  {course.tools?.length > 0 && (
                    <div>
                      <div className="flex items-center gap-2 text-sm font-bold text-slate-950 dark:text-white">
                        <Wrench className="h-4 w-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
                        <span>Core Tools</span>
                      </div>
                      <p className="mt-1.5 font-mono text-xs text-slate-600 dark:text-slate-300">
                        {course.tools.join(' · ')}
                      </p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm pt-2 border-t border-slate-200/80 dark:border-white/10">
                    <div>
                      <h3 className="font-display font-bold text-slate-950 dark:text-white">
                        Prerequisites
                      </h3>
                      <p className="mt-1 text-slate-600 dark:text-slate-300">
                        {course.code === 'CS101'
                          ? 'None confirmed — entry-level course for new learners.'
                          : `Prior familiarity with earlier courses leading to ${course.code}.`}
                      </p>
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-slate-950 dark:text-white">
                        Supported Learning Devices
                      </h3>
                      <p className="mt-1 text-slate-600 dark:text-slate-300">
                        Android phone (Termux), Linux terminal, Windows
                        PowerShell / WSL, or macOS shell.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Category 3: Course Availability & Protected Access */}
            <div className="arch-surface rounded-2xl overflow-hidden">
              <button
                type="button"
                aria-expanded={openCategory === 'access'}
                onClick={() =>
                  setOpenCategory((prev) =>
                    prev === 'access' ? 'syllabus' : 'access'
                  )
                }
                className="flex w-full items-center justify-between gap-3 p-5 sm:p-6 text-left hover:bg-slate-50/70 dark:hover:bg-white/5 transition-colors"
              >
                <div>
                  <p className="font-mono text-[11px] font-semibold text-amber-700 dark:text-[#C9A84C]">
                    03 · AVAILABILITY &amp; ENROLMENT
                  </p>
                  <h2 className="mt-0.5 font-display text-lg font-bold text-slate-950 dark:text-white">
                    Protected Materials &amp; How to Enrol
                  </h2>
                </div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                    openCategory === 'access' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openCategory === 'access' && (
                <div className="px-5 sm:px-6 pb-6 space-y-4 border-t border-slate-200/80 dark:border-white/10 pt-5">
                  {isApprovedLearner ? (
                    <div className="space-y-2.5">
                      {course.packageAssets.map((asset) => (
                        <div
                          key={asset.id}
                          className="rounded-xl border border-emerald-500/25 bg-white/60 dark:bg-white/5 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 text-sm font-semibold text-slate-950 dark:text-white">
                              <Package className="h-4 w-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
                              <span>{asset.label}</span>
                            </div>
                            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                              {asset.formatNote} · Protected In-App Study Only
                              (File downloads disabled)
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              window.scrollTo({ top: 140, behavior: 'smooth' })
                            }
                            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/12 px-4 text-xs font-semibold text-emerald-800 dark:text-[#00FF66] shrink-0"
                          >
                            <BookOpen className="h-3.5 w-3.5" />
                            <span>Study In-App Above</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-white/5 p-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 space-y-2">
                      <p className="font-semibold text-slate-900 dark:text-white">
                        Protected Student Materials
                      </p>
                      <p>
                        Course workbooks, command cards, and approved study files
                        are reserved exclusively for verified students inside the
                        Student Portal.
                      </p>
                    </div>
                  )}

                  <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/8 p-4 text-xs sm:text-sm space-y-3">
                    <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                      Interested in joining {course.code} or the full Foundation
                      pathway? Contact Jadai Studios for course availability,
                      pricing, and enrolment guidance.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => navigate('enquiries')}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 px-4 text-xs font-semibold text-white"
                      >
                        <span>Enquire via Jadai Studios</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate('portal')}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-300 dark:border-white/15 px-4 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-white dark:hover:bg-white/10"
                      >
                        <span>Open Student Portal</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Private Personal Progress (if approved) OR Clean Portal CTA */}
          <div className="lg:col-span-5 space-y-5">
            {isApprovedLearner ? (
              <div className="arch-surface rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                    Your Course Milestones
                  </h2>
                  <span className="font-mono tabular-nums text-xs font-semibold text-cyan-700 dark:text-cyan-400">
                    {progress.completed} / {progress.total} ({pct}%)
                  </span>
                </div>

                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-cyan-600 dark:bg-cyan-400 transition-all duration-200"
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <div className="space-y-2">
                  {course.milestones.map((m) => {
                    const checked = Boolean(
                      completedMilestones[`${course.code}:${m.id}`]
                    );
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => toggleMilestone(course.code, m.id)}
                        className={`flex min-h-[46px] w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm transition-colors ${
                          checked
                            ? 'border-emerald-500/35 bg-emerald-500/10 text-slate-900 dark:text-slate-100'
                            : 'border-slate-200 dark:border-white/10 bg-white/60 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-white/10'
                        }`}
                      >
                        {checked ? (
                          <CheckSquare className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        ) : (
                          <Square className="h-4 w-4 text-slate-400 shrink-0" />
                        )}
                        <span>{m.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="arch-surface rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-950 dark:text-white">
                  <Lock className="h-4 w-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
                  <span>Student Portal Workspace</span>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Personal study milestone tracking, full guides, interactive
                  Termux drills, and direct DIAS Support Team messages unlock
                  inside your private Student Portal once approved.
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => navigate('portal')}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 px-4 text-xs font-semibold text-white"
                  >
                    <span>Enter Student Portal</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('enquiries')}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-300 dark:border-white/15 px-4 text-xs font-semibold text-slate-800 dark:text-slate-100"
                  >
                    <span>Enquire First</span>
                  </button>
                </div>
              </div>
            )}

            {/* Authorised Scope Card */}
            <div className="arch-surface rounded-2xl p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-950 dark:text-white">
                <Shield className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>Authorised Lab Scope</span>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {course.safePracticeScope}
              </p>
            </div>
          </div>
        </div>

        {/* Cross-Linked Built-In Knowledge Pack & Phone Termux References (Approved Learners Only) */}
        {linkedKnowledge.length > 0 && (
          <div className="arch-surface rounded-2xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-700 dark:text-[#00FF66]">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>CROSS-LINKED KNOWLEDGE &amp; COMMAND PACK</span>
                </p>
                <h2 className="mt-1 font-display text-lg font-bold text-slate-950 dark:text-white">
                  Built-In References &amp; Safe Labs for {course.code}
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => navigate('portal', null, 'knowledge')}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-cyan-500/35 bg-cyan-500/10 px-3.5 text-xs font-semibold text-cyan-800 dark:text-cyan-300"
                >
                  <span>Full Knowledge Pack</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('portal', null, 'phone')}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#C9A84C]/35 bg-[#C9A84C]/10 px-3.5 text-xs font-semibold text-[#7A5E18] dark:text-[#C9A84C]"
                >
                  <Smartphone className="h-3.5 w-3.5" />
                  <span>Phone Command Centre</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {linkedKnowledge.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() =>
                    navigate(
                      'portal',
                      null,
                      entry.kind === 'phone' ? 'phone' : 'knowledge'
                    )
                  }
                  className="rounded-xl border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-white/5 p-3.5 text-left hover:border-cyan-500/45 transition-colors space-y-1.5"
                >
                  <span className="block font-mono text-[10px] font-bold text-cyan-700 dark:text-cyan-400">
                    {entry.kind.toUpperCase()} · {entry.category}
                  </span>
                  <p className="text-sm font-semibold text-slate-950 dark:text-white">
                    {entry.title}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-[#9AA6B8] line-clamp-2">
                    {entry.summary}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
