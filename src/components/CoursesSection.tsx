import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Compass,
  Lock,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { useStudy } from '../context/StudyContext';
import { CourseItem } from '../types/programme';
import { CourseDrawer } from './CourseDrawer';
import { TuitionPricingBand } from './TuitionPricingBand';

type CurriculumCategory = 'all' | 'systems_net' | 'code_secops' | 'logic_defence';

const CATEGORY_OPTIONS: {
  id: CurriculumCategory;
  label: string;
  codes: string[];
}[] = [
  { id: 'all', label: 'All Courses', codes: [] },
  {
    id: 'systems_net',
    label: 'OS & Networking (CS101–102)',
    codes: ['CS101', 'CS102'],
  },
  {
    id: 'code_secops',
    label: 'Python & SecOps (CS103–104)',
    codes: ['CS103', 'CS104'],
  },
  {
    id: 'logic_defence',
    label: 'Logic & Defence (CS105–106)',
    codes: ['CS105', 'CS106'],
  },
];

export function CoursesSection() {
  const {
    courses,
    getCourseProgress,
    isApprovedLearner,
    learnerProfile,
    isAdmin,
    navigate,
  } = useStudy();
  const [category, setCategory] = useState<CurriculumCategory>('all');
  const [selectedCourse, setSelectedCourse] = useState<CourseItem | null>(null);
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});
  const toggleCardMore = (code: string) => {
    setExpandedCards((prev) => ({ ...prev, [code]: !prev[code] }));
  };

  const publishedCourses = useMemo(
    () => courses.filter((c) => isAdmin || c.publishState !== 'draft'),
    [courses, isAdmin]
  );

  const visibleCourses = useMemo(() => {
    if (category === 'all') return publishedCourses;
    const def = CATEGORY_OPTIONS.find((opt) => opt.id === category);
    if (!def) return publishedCourses;
    return publishedCourses.filter((c) => def.codes.includes(c.code));
  }, [publishedCourses, category]);

  const isCourseUnlockedForUser = (code: string) => {
    if (isAdmin) return true;
    if (!isApprovedLearner) return false;
    if (!learnerProfile?.approvedCourses?.length) return true;
    return learnerProfile.approvedCourses.includes(code);
  };

  return (
    <section id="courses" className="py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-cyan-700 dark:text-[#00FF66]">
              01. DIAS Foundation Course Catalogue
            </p>
            <h2 className="mt-1.5 font-display text-balance text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
              Six Foundational Courses (CS101–CS106)
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Browse the structured six-course cybersecurity pathway by subject
              category. Full course guides, checklists, and lab materials open
              inside the authenticated Student Portal after enrolment approval.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter foundational courses by curriculum category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-slate-900/60 p-1 self-start lg:self-auto"
          >
            {CATEGORY_OPTIONS.map((opt) => {
              const active = category === opt.id;
              const count =
                opt.id === 'all'
                  ? publishedCourses.length
                  : publishedCourses.filter((c) => opt.codes.includes(c.code))
                      .length;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(opt.id)}
                  className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-cyan-600 text-white dark:bg-cyan-500 dark:text-slate-950 shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  {opt.label} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact Foundation Metrics Bento Strip */}
        <div className="mb-6 grid grid-cols-1 sm:grid-cols-3 gap-3 items-stretch">
          <div className="glass-surface rounded-xl px-4 py-3 flex items-center justify-between gap-3">
            <span className="font-mono text-[11px] font-semibold text-cyan-700 dark:text-cyan-400">
              FOUNDATION TRACK
            </span>
            <span className="font-mono tabular-nums text-xs font-bold text-slate-950 dark:text-white">
              {publishedCourses.length} Core Courses (CS101–CS106)
            </span>
          </div>
          <div className="glass-surface rounded-xl px-4 py-3 flex items-center justify-between gap-3">
            <span className="font-mono text-[11px] font-semibold text-emerald-700 dark:text-[#00FF66]">
              DELIVERY FORMAT
            </span>
            <span className="font-mono text-xs font-bold text-slate-950 dark:text-white">
              100% Online · Mon / Wed / Fri
            </span>
          </div>
          <div className="glass-surface rounded-xl px-4 py-3 flex items-center justify-between gap-3">
            <span className="font-mono text-[11px] font-semibold text-[#8A6D22] dark:text-[#C9A84C]">
              SUPPORTED PLATFORMS
            </span>
            <span className="font-mono text-xs font-bold text-slate-950 dark:text-white">
              Android Termux · Linux · Desktop
            </span>
          </div>
        </div>

        {/* Ordered CS101–CS106 Curriculum Pathway Sequence */}
        <div
          aria-label="Foundational learning pathway sequence"
          className="mb-6 glass-surface rounded-2xl p-3.5 sm:p-4 overflow-x-auto"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 px-1">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Sequential Curriculum Map (CS101 → CS106)
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              Select any stage to view its overview, outcomes, and requirements
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 items-stretch">
            {publishedCourses.map((course, idx) => {
              const unlocked = isCourseUnlockedForUser(course.code);
              const progress = getCourseProgress(course.code);

              return (
                <button
                  key={course.code}
                  type="button"
                  onClick={() => navigate('foundation', course.code)}
                  className={`group flex min-h-[54px] items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left transition-colors ${
                    unlocked
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-slate-950 dark:text-white'
                      : 'border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-white/10'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-xs">
                      <span className="font-mono tabular-nums font-bold">
                        {course.code}
                      </span>
                      {unlocked && (
                        <span className="text-[11px] font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                          {progress.completed}/{progress.total}
                        </span>
                      )}
                    </div>
                    <span className="mt-0.5 block text-[11px] truncate text-slate-500 dark:text-slate-400">
                      {unlocked ? 'Portal Unlocked' : course.cohortStatusLabel}
                    </span>
                  </div>
                  {idx < publishedCourses.length - 1 ? (
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-cyan-500 transition-colors hidden lg:block" />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {visibleCourses.map((course) => {
            const unlocked = isCourseUnlockedForUser(course.code);
            const progress = getCourseProgress(course.code);
            const pct =
              progress.total === 0
                ? 0
                : Math.round((progress.completed / progress.total) * 100);
            const showMore = Boolean(expandedCards[course.code]);

            return (
              <article
                key={course.code}
                className="glass-surface rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                      {course.code} · {course.version || 'v1.0'}
                    </span>

                    <CourseStatusText
                      course={course}
                      unlocked={unlocked}
                    />
                  </div>

                  <h3 className="mt-3 font-display text-lg sm:text-xl font-semibold tracking-tight text-slate-950 dark:text-white">
                    {course.title}
                  </h3>

                  <p
                    className={`mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 ${
                      showMore ? '' : 'line-clamp-2'
                    }`}
                  >
                    {course.summary}
                  </p>

                  <button
                    type="button"
                    aria-expanded={showMore}
                    onClick={() => toggleCardMore(course.code)}
                    className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:underline"
                  >
                    <span>
                      {showMore ? 'Show less' : 'Explore syllabus & tools'}
                    </span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${
                        showMore ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {showMore && (
                    <div className="mt-3 space-y-2.5 pt-2.5 border-t border-slate-200/70 dark:border-white/10">
                      {course.modules?.length > 0 && (
                        <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-200">
                          {course.modules.slice(0, 3).map((m) => (
                            <li key={m} className="truncate">
                              • {m}
                            </li>
                          ))}
                        </ul>
                      )}
                      {course.tools?.length > 0 && (
                        <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          Tools: {course.tools.slice(0, 4).join(' · ')}
                        </p>
                      )}
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {course.packageStatusNote}
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-white/10">
                  {unlocked ? (
                    <>
                      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                        <span>
                          Your Checklist ({course.modules?.length || 0} modules)
                        </span>
                        <span className="font-mono tabular-nums font-medium text-slate-700 dark:text-slate-200">
                          {progress.completed} / {progress.total}
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                        <div
                          className="h-full rounded-full bg-emerald-600 dark:bg-emerald-400 transition-all duration-200"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </>
                  ) : (
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <BookOpen className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                        <span>{course.modules?.length || 0} structured modules</span>
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-slate-600 dark:text-slate-300">
                        <Lock className="h-3 w-3" />
                        <span>Portal Access</span>
                      </span>
                    </div>
                  )}

                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedCourse(course)}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 px-3 py-2 text-xs font-medium text-slate-900 dark:text-slate-100 transition-colors"
                    >
                      <span>Quick Overview</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                    </button>

                    <button
                      type="button"
                      onClick={() => navigate('foundation', course.code)}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-cyan-600/10 hover:bg-cyan-600/20 dark:bg-cyan-500/15 dark:hover:bg-cyan-500/25 border border-cyan-500/30 px-3 py-2 text-xs font-semibold text-cyan-800 dark:text-cyan-300 transition-colors"
                    >
                      <span>Course Page</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Complete Tuition & Sponsor Scholarship Plans */}
        <div className="mt-12 pt-8 border-t border-slate-200/80 dark:border-white/10">
          <TuitionPricingBand />
        </div>
      </div>

      <CourseDrawer
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
      />
    </section>
  );
}

function CourseStatusText({
  course,
  unlocked,
}: {
  course: CourseItem;
  unlocked: boolean;
}) {
  if (unlocked) {
    return (
      <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-400">
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
        <span>Unlocked in Portal</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 font-medium text-cyan-700 dark:text-cyan-400">
      <Compass className="h-3.5 w-3.5 shrink-0" />
      <span>{course.cohortStatusLabel}</span>
    </span>
  );
}
