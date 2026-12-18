import {
  ArrowRight,
  CheckSquare,
  Lock,
  Package,
  Shield,
  Square,
  X,
} from 'lucide-react';
import { useEffect } from 'react';
import { useStudy } from '../context/StudyContext';
import { CourseItem } from '../types/programme';

interface CourseDrawerProps {
  course: CourseItem | null;
  onClose: () => void;
}

export function CourseDrawer({ course, onClose }: CourseDrawerProps) {
  const {
    completedMilestones,
    toggleMilestone,
    getCourseProgress,
    isApprovedLearner,
    navigate,
  } = useStudy();

  useEffect(() => {
    if (!course) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [course, onClose]);

  if (!course) return null;

  const progress = getCourseProgress(course.code);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-drawer-title"
      className="fixed inset-0 z-50 flex items-end sm:items-stretch sm:justify-end bg-slate-950/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="glass-surface-elevated w-full sm:max-w-lg max-h-[88vh] sm:max-h-full sm:h-full rounded-t-3xl sm:rounded-none sm:rounded-l-2xl overflow-y-auto p-5 sm:p-7 flex flex-col justify-between shadow-2xl"
      >
        <div>
          <div className="sm:hidden mx-auto mb-4 h-1.5 w-10 rounded-full bg-slate-300 dark:bg-slate-700" />

          <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-white/10 pb-4">
            <div>
              <p className="font-mono tabular-nums text-xs font-semibold text-cyan-700 dark:text-cyan-400">
                {course.code}
                <span aria-hidden="true" className="mx-2 text-slate-400">
                  ·
                </span>
                <span className="font-sans">Course 0{course.order}</span>
                <span aria-hidden="true" className="mx-2 text-slate-400">
                  ·
                </span>
                <span>{course.version || 'v1.0'}</span>
              </p>
              <h3
                id="course-drawer-title"
                className="mt-1 font-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-white"
              >
                {course.title}
              </h3>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close course overview"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors shrink-0"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-5 space-y-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            <div>
              <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                Course Overview
              </h4>
              <p className="mt-1">{course.summary}</p>
            </div>

            <div>
              <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                Systems-Thinking Focus
              </h4>
              <p className="mt-1">{course.systemsFocus}</p>
            </div>

            <div>
              <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                Learning Objectives
              </h4>
              <ul className="mt-2 space-y-1.5 list-disc pl-5">
                {course.objectives.map((obj, idx) => (
                  <li key={`${idx}-${obj}`}>{obj}</li>
                ))}
              </ul>
            </div>

            {course.tools?.length > 0 && (
              <div>
                <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                  Required Tools
                </h4>
                <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                  {course.tools.join(' · ')}
                </p>
              </div>
            )}

            <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100/70 dark:bg-white/5 p-4 text-xs space-y-2">
              <div className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                <Shield className="h-4 w-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
                <span>Authorised Practice Scope &amp; Devices</span>
              </div>
              <p>{course.safePracticeScope}</p>
              <p className="text-slate-500 dark:text-slate-400">
                <strong>Devices:</strong> Android Termux, Linux terminal, Windows PowerShell / WSL, or macOS Shell.
              </p>
            </div>

            {isApprovedLearner ? (
              <>
                <div>
                  <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                    Student Materials
                  </h4>
                  <div className="mt-2.5 space-y-2">
                    {course.packageAssets.map((asset) => (
                      <div
                        key={asset.id}
                        className="rounded-xl border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-white/5 p-3.5 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
                            <Package className="h-4 w-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
                            <span>{asset.label}</span>
                          </div>
                          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                            {asset.formatNote} (In-app reading only)
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            navigate('foundation', course.code);
                          }}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 px-3 py-1.5 text-xs font-semibold text-white shrink-0"
                        >
                          <span>Study In-App</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                      Your Portal Study Checklist
                    </h4>
                    <span className="font-mono tabular-nums text-xs text-slate-500 dark:text-slate-400">
                      {progress.completed} / {progress.total} completed
                    </span>
                  </div>

                  <div className="mt-2.5 space-y-2">
                    {course.milestones.map((m) => {
                      const checked = Boolean(
                        completedMilestones[`${course.code}:${m.id}`]
                      );
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => toggleMilestone(course.code, m.id)}
                          className={`flex min-h-[44px] w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm transition-colors ${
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
              </>
            ) : (
              <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/8 p-4 text-xs space-y-2.5">
                <div className="flex items-center gap-1.5 font-semibold text-slate-900 dark:text-white">
                  <Lock className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                  <span>Protected Student Portal Course</span>
                </div>
                <p className="text-slate-600 dark:text-slate-300">
                  Study packages, milestone tracking, and support unlock inside
                  the Student Portal once Jadai Studios confirms your enrolment.
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      navigate('enquiries');
                    }}
                    className="inline-flex items-center gap-1 font-semibold text-cyan-700 dark:text-cyan-300 hover:underline"
                  >
                    <span>Enquire via Jadai Studios</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              navigate('foundation', course.code);
            }}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 dark:border-white/15 px-4 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-white dark:hover:bg-white/10"
          >
            <span>Full Course Page</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded-xl bg-slate-900 dark:bg-white px-5 py-2 text-xs sm:text-sm font-semibold text-white dark:text-slate-950 hover:opacity-90"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
