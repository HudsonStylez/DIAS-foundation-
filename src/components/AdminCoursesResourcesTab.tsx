import { CheckCircle2, Download, FileJson, Plus, Save, Trash2, Upload } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useStudy } from '../context/StudyContext';
import {
  CohortStatus,
  CourseItem,
  PackageAssetSlot,
  ResourceAccessLevel,
  ResourceItem,
} from '../types/programme';

function linesToArray(raw: string): string[] {
  return raw
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);
}

export function AdminCoursesTab({
  onFeedback,
}: {
  onFeedback: (msg: string, isError?: boolean) => void;
}) {
  const { courses, upsertCourse, batchUpsertCourses, deleteCourse } = useStudy();
  const [selectedCode, setSelectedCode] = useState<string>(courses[0]?.code ?? '');
  const [draft, setDraft] = useState<CourseItem | null>(courses[0] ?? null);
  const [saving, setSaving] = useState(false);
  const [confirmDeleteCode, setConfirmDeleteCode] = useState<string | null>(null);
  const [showBatchUploader, setShowBatchUploader] = useState(false);
  const [batchJsonText, setBatchJsonText] = useState('');
  const [batchUploading, setBatchUploading] = useState(false);

  useEffect(() => {
    if (!selectedCode && courses[0]) {
      setSelectedCode(courses[0].code);
      setDraft(JSON.parse(JSON.stringify(courses[0])) as CourseItem);
    }
  }, [courses, selectedCode]);

  const selectCourse = (course: CourseItem) => {
    setSelectedCode(course.code);
    setDraft(JSON.parse(JSON.stringify(course)) as CourseItem);
  };

  const handleCreateNew = () => {
    const nextNum = 101 + courses.length;
    const code = `CS${nextNum}`;
    const fresh: CourseItem = {
      code,
      order: courses.length + 1,
      title: 'New Foundational Module',
      cohortStatus: 'upcoming',
      cohortStatusLabel: 'Upcoming in sequence',
      packageStatus: 'hosting_granted_file_list_pending',
      packageStatusNote: 'DIAS material permitted · Coordinated via ETHQ Discord',
      summary: 'Course summary pending coordinator details.',
      systemsFocus: 'Core systems-thinking focus.',
      objectives: ['Map core system boundaries'],
      modules: ['Module 1: Core Architecture & Scope'],
      exercises: ['Isolated local sandbox practical exercise'],
      assessments: ['Friday 5-part MWF assignment submission'],
      tools: ['Termux / Local Terminal'],
      version: 'v1.0',
      completionInfo: 'Tracked via weekly milestones and 5-part participation submissions.',
      safePracticeScope: 'Isolated local or authorised sandbox only.',
      discordRoutingNote: 'Materials coordinated via ETHQ Discord #resources.',
      packageAssets: [
        {
          id: `${code.toLowerCase()}-main`,
          label: `${code} Student Package`,
          filenameSlot: 'Student Portal & ETHQ Discord #resources',
          formatNote: 'DIAS Foundation student package · Student Portal',
          status: 'ready',
          downloadUrl: '',
        },
      ],
      milestones: [{ id: 'overview', label: `Review ${code} overview` }],
      specialNotice: '',
    };
    setSelectedCode(code);
    setDraft(fresh);
  };

  const handleSave = async () => {
    if (!draft) return;
    if (!draft.code.trim() || !draft.title.trim()) {
      onFeedback('Course code and title are required.', true);
      return;
    }
    setSaving(true);
    try {
      await upsertCourse(draft);
      onFeedback(`Saved ${draft.code} across all devices.`);
    } catch (err) {
      onFeedback(
        err instanceof Error ? err.message : 'Failed to save course.',
        true
      );
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!confirmDeleteCode) return;
    const code = confirmDeleteCode;
    setConfirmDeleteCode(null);
    setSaving(true);
    try {
      await deleteCourse(code);
      const remaining = courses.filter((c) => c.code !== code);
      if (remaining[0]) {
        selectCourse(remaining[0]);
      } else {
        setDraft(null);
        setSelectedCode('');
      }
      onFeedback(`Deleted course ${code}.`);
    } catch (err) {
      onFeedback(
        err instanceof Error ? err.message : 'Failed to delete course.',
        true
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-4 arch-surface rounded-2xl p-4 space-y-2">
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-white/10">
          <h3 className="font-display text-sm font-bold text-slate-950 dark:text-white">
            Courses ({courses.length})
          </h3>
          <button
            type="button"
            onClick={handleCreateNew}
            className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-cyan-600 hover:bg-cyan-500 px-2.5 py-1 text-xs font-semibold text-white"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Course</span>
          </button>
        </div>

        <div className="space-y-1.5">
          {courses.map((course) => {
            const active = selectedCode === course.code;
            return (
              <button
                key={course.code}
                type="button"
                onClick={() => selectCourse(course)}
                className={`flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-xs transition-colors ${
                  active
                    ? 'border-cyan-500 bg-cyan-500/12 text-slate-950 dark:text-white'
                    : 'border-slate-200 dark:border-white/10 bg-white/50 dark:bg-white/5 text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-white/10'
                }`}
              >
                <div className="min-w-0 flex items-center justify-between gap-2 w-full">
                  <span className="truncate">
                    <span className="font-mono font-bold mr-1.5">{course.code}</span>
                    {course.title}
                  </span>
                  {course.publishState === 'draft' && (
                    <span className="rounded bg-amber-500/20 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-amber-700 dark:text-amber-300 shrink-0">
                      Draft
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        <div className="pt-2 border-t border-slate-200 dark:border-white/10 space-y-2">
          <button
            type="button"
            onClick={() => setShowBatchUploader((prev) => !prev)}
            className="inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 hover:bg-emerald-500/20 px-3 text-xs font-semibold text-emerald-800 dark:text-[#00FF66]"
          >
            <FileJson className="h-3.5 w-3.5" />
            <span>{showBatchUploader ? 'Hide Batch JSON Uploader' : 'Batch Upload Courses (.json)'}</span>
          </button>

          {showBatchUploader && (
            <div className="rounded-xl border border-emerald-500/30 bg-white/75 dark:bg-slate-900/80 p-3 space-y-2.5 text-xs">
              <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                Upload or paste a JSON array of courses (max 20 per batch). Each object requires <code className="font-mono">code</code> and <code className="font-mono">title</code>.
              </p>

              <div className="flex flex-wrap gap-1.5">
                <label className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 px-2.5 text-[11px] font-medium hover:bg-slate-50 dark:hover:bg-white/10">
                  <Upload className="h-3 w-3" />
                  <span>Load .json File</span>
                  <input
                    type="file"
                    accept="application/json,.json"
                    className="sr-only"
                    onChange={async (e: React.ChangeEvent<HTMLInputElement>) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      try {
                        const text = await file.text();
                        setBatchJsonText(text);
                      } catch {
                        onFeedback('Could not read the selected JSON file.', true);
                      } finally {
                        e.target.value = '';
                      }
                    }}
                  />
                </label>

                <button
                  type="button"
                  onClick={() => {
                    const blob = new Blob([JSON.stringify(courses, null, 2)], {
                      type: 'application/json',
                    });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = 'dias-courses-template.json';
                    a.click();
                    URL.revokeObjectURL(url);
                  }}
                  className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 px-2.5 text-[11px] font-medium hover:bg-slate-50 dark:hover:bg-white/10"
                >
                  <Download className="h-3 w-3" />
                  <span>Export Current</span>
                </button>
              </div>

              <textarea
                rows={5}
                value={batchJsonText}
                onChange={(e) => setBatchJsonText(e.target.value)}
                placeholder='[{"code":"CS107","title":"Applied Cloud Hardening","summary":"...","modules":["Module 1: IAM Boundaries"]}]'
                className="w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-950 p-2 font-mono text-[11px]"
              />

              <button
                type="button"
                disabled={batchUploading || !batchJsonText.trim()}
                onClick={async () => {
                  setBatchUploading(true);
                  try {
                    const parsed = JSON.parse(batchJsonText);
                    const list = Array.isArray(parsed)
                      ? parsed
                      : Array.isArray(parsed?.courses)
                      ? parsed.courses
                      : null;
                    if (!list) {
                      throw new Error('JSON must be an array of course objects or { "courses": [...] }.');
                    }
                    const count = await batchUpsertCourses(list);
                    setBatchJsonText('');
                    setShowBatchUploader(false);
                    onFeedback(`Uploaded and synced ${count} course(s) across all devices.`);
                  } catch (err) {
                    onFeedback(
                      err instanceof Error ? err.message : 'Batch course upload failed.',
                      true
                    );
                  } finally {
                    setBatchUploading(false);
                  }
                }}
                className="inline-flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 px-3 text-xs font-semibold text-white"
              >
                <Upload className="h-3.5 w-3.5" />
                <span>{batchUploading ? 'Uploading Batch...' : 'Upload Batch Courses'}</span>
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="lg:col-span-8 arch-surface rounded-2xl p-5 sm:p-6 space-y-4">
        {!draft ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Select a course on the left or click Add Course to edit.
          </p>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-white/10 pb-3">
              <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                Edit {draft.code}
              </h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => setConfirmDeleteCode(draft.code)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-rose-500/35 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-500/20"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Delete</span>
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={handleSave}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 dark:bg-cyan-500 dark:hover:bg-cyan-400 px-4 py-1.5 text-xs font-semibold text-white dark:text-slate-950"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>{saving ? 'Saving...' : 'Save Course'}</span>
                </button>
              </div>
            </div>

            {confirmDeleteCode === draft.code && (
              <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
                <p className="font-medium text-rose-800 dark:text-rose-200">
                  Confirm permanent deletion of <strong>{draft.code}</strong>?
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteCode(null)}
                    className="min-h-[34px] rounded-lg border border-slate-300 dark:border-white/20 px-3 font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmDelete}
                    className="min-h-[34px] rounded-lg bg-rose-600 px-3 font-semibold text-white"
                  >
                    Confirm Delete
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">Course Code</label>
                <input
                  type="text"
                  value={draft.code}
                  onChange={(e) =>
                    setDraft({ ...draft, code: e.target.value.toUpperCase() })
                  }
                  className="min-h-[42px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Order</label>
                <input
                  type="number"
                  value={draft.order}
                  onChange={(e) =>
                    setDraft({ ...draft, order: Number(e.target.value) || 1 })
                  }
                  className="min-h-[42px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Cohort Status</label>
                <select
                  value={draft.cohortStatus}
                  onChange={(e) => {
                    const status = e.target.value as CohortStatus;
                    const labelMap: Record<CohortStatus, string> = {
                      completed: 'Stage 01 · Entry Foundation',
                      current_focus: 'Active Foundation Stage',
                      upcoming: 'Upcoming in Sequence',
                    };
                    setDraft({
                      ...draft,
                      cohortStatus: status,
                      cohortStatusLabel: labelMap[status],
                    });
                  }}
                  className="min-h-[42px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-sm"
                >
                  <option value="completed">Completed</option>
                  <option value="current_focus">Current Study Focus</option>
                  <option value="upcoming">Upcoming</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">Course Title</label>
                <input
                  type="text"
                  value={draft.title}
                  onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                  className="min-h-[42px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Status Label</label>
                <input
                  type="text"
                  value={draft.cohortStatusLabel}
                  onChange={(e) =>
                    setDraft({ ...draft, cohortStatusLabel: e.target.value })
                  }
                  className="min-h-[42px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Version Tag</label>
                <input
                  type="text"
                  value={draft.version ?? 'v1.0'}
                  onChange={(e) => setDraft({ ...draft, version: e.target.value })}
                  className="min-h-[42px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Visibility</label>
                <select
                  value={draft.publishState ?? 'published'}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      publishState: e.target.value as 'published' | 'draft',
                    })
                  }
                  className="min-h-[42px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-sm font-semibold"
                >
                  <option value="published">Published (Live)</option>
                  <option value="draft">Draft (Admin Preview Only)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">Summary</label>
              <textarea
                rows={2}
                value={draft.summary}
                onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
                className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 p-3 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">
                  Systems-Thinking Focus
                </label>
                <textarea
                  rows={2}
                  value={draft.systemsFocus}
                  onChange={(e) =>
                    setDraft({ ...draft, systemsFocus: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 p-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">
                  Safe Practice Scope
                </label>
                <textarea
                  rows={2}
                  value={draft.safePracticeScope}
                  onChange={(e) =>
                    setDraft({ ...draft, safePracticeScope: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 p-3 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">
                Completion &amp; Participation Record Note
              </label>
              <input
                type="text"
                value={draft.completionInfo ?? ''}
                onChange={(e) =>
                  setDraft({ ...draft, completionInfo: e.target.value })
                }
                className="min-h-[42px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">
                Special Notice (Optional — displayed on course detail page)
              </label>
              <input
                type="text"
                value={draft.specialNotice ?? ''}
                onChange={(e) =>
                  setDraft({ ...draft, specialNotice: e.target.value })
                }
                className="min-h-[42px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-sm"
              />
            </div>

            {/* Structured Course Lists (Modules, Exercises, Assessments, Tools) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-200 dark:border-white/10">
              <div>
                <label className="block text-xs font-medium mb-1">
                  Modules (one per line)
                </label>
                <textarea
                  rows={3}
                  value={(draft.modules ?? []).join('\n')}
                  onChange={(e) =>
                    setDraft({ ...draft, modules: linesToArray(e.target.value) })
                  }
                  className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 p-2.5 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">
                  Practical Exercises (one per line)
                </label>
                <textarea
                  rows={3}
                  value={(draft.exercises ?? []).join('\n')}
                  onChange={(e) =>
                    setDraft({ ...draft, exercises: linesToArray(e.target.value) })
                  }
                  className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 p-2.5 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">
                  Assessments &amp; Checkpoints (one per line)
                </label>
                <textarea
                  rows={2}
                  value={(draft.assessments ?? []).join('\n')}
                  onChange={(e) =>
                    setDraft({ ...draft, assessments: linesToArray(e.target.value) })
                  }
                  className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 p-2.5 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">
                  Tools &amp; Sandbox Utilities (one per line)
                </label>
                <textarea
                  rows={2}
                  value={(draft.tools ?? []).join('\n')}
                  onChange={(e) =>
                    setDraft({ ...draft, tools: linesToArray(e.target.value) })
                  }
                  className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 p-2.5 text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">
                  Package Status Note
                </label>
                <input
                  type="text"
                  value={draft.packageStatusNote}
                  onChange={(e) =>
                    setDraft({ ...draft, packageStatusNote: e.target.value })
                  }
                  className="min-h-[42px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">
                  Discord Routing Note
                </label>
                <input
                  type="text"
                  value={draft.discordRoutingNote}
                  onChange={(e) =>
                    setDraft({ ...draft, discordRoutingNote: e.target.value })
                  }
                  className="min-h-[42px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
                />
              </div>
            </div>

            {/* Study Objectives */}
            <div className="pt-2 border-t border-slate-200 dark:border-white/10 space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  Key Study Objectives
                </h4>
                <button
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      objectives: [...draft.objectives, 'New learning objective'],
                    })
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-white/15 px-2.5 py-1 text-xs font-medium"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Objective</span>
                </button>
              </div>
              {draft.objectives.map((obj, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={obj}
                    onChange={(e) => {
                      const next = [...draft.objectives];
                      next[idx] = e.target.value;
                      setDraft({ ...draft, objectives: next });
                    }}
                    className="min-h-[38px] flex-1 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        objectives: draft.objectives.filter((_, i) => i !== idx),
                      })
                    }
                    aria-label="Remove objective"
                    className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-rose-500/30 text-rose-600 dark:text-rose-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Package Asset Slots */}
            <div className="pt-2 border-t border-slate-200 dark:border-white/10 space-y-2.5">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  Student Package Slots &amp; Download URLs
                </h4>
                <button
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      packageAssets: [
                        ...draft.packageAssets,
                        {
                          id: `slot-${Date.now()}`,
                          label: 'Additional Student Material',
                          filenameSlot: 'Student Portal & ETHQ Discord #resources',
                          formatNote: 'DIAS Foundation student material',
                          status: 'ready',
                          downloadUrl: '',
                        },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-white/15 px-2.5 py-1 text-xs font-medium"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Package Slot</span>
                </button>
              </div>

              {draft.packageAssets.map((slot, idx) => (
                <div
                  key={slot.id}
                  className="rounded-xl border border-slate-200 dark:border-white/10 bg-white/50 dark:bg-white/5 p-3 space-y-2"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={slot.label}
                      onChange={(e) => {
                        const next = [...draft.packageAssets];
                        next[idx] = { ...slot, label: e.target.value };
                        setDraft({ ...draft, packageAssets: next });
                      }}
                      placeholder="Slot label"
                      className="min-h-[38px] rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5 text-xs"
                    />
                    <input
                      type="text"
                      value={slot.filenameSlot}
                      onChange={(e) => {
                        const next = [...draft.packageAssets];
                        next[idx] = { ...slot, filenameSlot: e.target.value };
                        setDraft({ ...draft, packageAssets: next });
                      }}
                      placeholder="Exact filename"
                      className="min-h-[38px] rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5 text-xs font-mono"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 items-center">
                    <input
                      type="url"
                      value={slot.downloadUrl ?? ''}
                      onChange={(e) => {
                        const next = [...draft.packageAssets];
                        next[idx] = { ...slot, downloadUrl: e.target.value };
                        setDraft({ ...draft, packageAssets: next });
                      }}
                      placeholder="https://... download URL (optional)"
                      className="sm:col-span-2 min-h-[38px] rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5 text-xs"
                    />
                    <div className="flex items-center gap-2">
                      <select
                        value={slot.status}
                        onChange={(e) => {
                          const next = [...draft.packageAssets];
                          next[idx] = {
                            ...slot,
                            status: e.target.value as PackageAssetSlot['status'],
                          };
                          setDraft({ ...draft, packageAssets: next });
                        }}
                        className="min-h-[38px] flex-1 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-2 text-xs"
                      >
                        <option value="awaiting_file_supply">Awaiting File</option>
                        <option value="pending_bundle_integration">
                          Pending Integration
                        </option>
                        <option value="ready">Ready</option>
                      </select>
                      <button
                        type="button"
                        onClick={() =>
                          setDraft({
                            ...draft,
                            packageAssets: draft.packageAssets.filter(
                              (_, i) => i !== idx
                            ),
                          })
                        }
                        aria-label="Remove package slot"
                        className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-rose-500/30 text-rose-600 dark:text-rose-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Study Milestones */}
            <div className="pt-2 border-t border-slate-200 dark:border-white/10 space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  Course Checklist Milestones
                </h4>
                <button
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      milestones: [
                        ...draft.milestones,
                        { id: `ms-${Date.now()}`, label: 'New study milestone' },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-white/15 px-2.5 py-1 text-xs font-medium"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Milestone</span>
                </button>
              </div>

              {draft.milestones.map((m, idx) => (
                <div key={m.id} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={m.label}
                    onChange={(e) => {
                      const next = [...draft.milestones];
                      next[idx] = { ...m, label: e.target.value };
                      setDraft({ ...draft, milestones: next });
                    }}
                    className="min-h-[40px] flex-1 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        milestones: draft.milestones.filter((_, i) => i !== idx),
                      })
                    }
                    aria-label="Remove milestone"
                    className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-rose-500/30 text-rose-600 dark:text-rose-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export function AdminResourcesTab({
  onFeedback,
}: {
  onFeedback: (msg: string, isError?: boolean) => void;
}) {
  const { resources, upsertResource, deleteResource } = useStudy();
  const [editing, setEditing] = useState<ResourceItem | null>(null);
  const [saving, setSaving] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const startNew = () => {
    setEditing({
      id: `res-${Date.now()}`,
      code: 'CS102',
      title: 'New Study Resource',
      category: 'guides',
      categoryLabel: 'Study Guide',
      week: 'Week 1',
      resourceType: 'Study Guide',
      source: 'DIAS Foundation (via ETHQ Discord)',
      version: 'v1.0',
      publishedDate: 'Foundation Sequence',
      accessLevel: 'Public',
      verifiedStatus: 'Verified resource',
      pendingNotice: 'Available via ETHQ Discord #resources.',
      downloadUrl: '',
      isReady: true,
      order: resources.length + 1,
      updatedAt: '',
    });
  };

  const handleSave = async () => {
    if (!editing || !editing.title.trim()) {
      onFeedback('Resource title is required.', true);
      return;
    }
    setSaving(true);
    try {
      await upsertResource(editing);
      setEditing(null);
      onFeedback(`Saved resource ${editing.code}.`);
    } catch (err) {
      onFeedback(
        err instanceof Error ? err.message : 'Failed to save resource.',
        true
      );
    } finally {
      setSaving(false);
    }
  };

  const handleToggleReady = async (res: ResourceItem) => {
    try {
      await upsertResource({ ...res, isReady: !res.isReady });
      onFeedback(`Marked ${res.code} as ${!res.isReady ? 'Ready' : 'Pending'}.`);
    } catch (err) {
      onFeedback(
        err instanceof Error ? err.message : 'Failed to update status.',
        true
      );
    }
  };

  const handleConfirmDelete = async (id: string) => {
    setConfirmDeleteId(null);
    try {
      await deleteResource(id);
      if (editing?.id === id) setEditing(null);
      onFeedback('Resource deleted.');
    } catch (err) {
      onFeedback(
        err instanceof Error ? err.message : 'Failed to delete resource.',
        true
      );
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
            Resource Library Items ({resources.length})
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Manage metadata (course, week, type, source, version, access level) and download links.
          </p>
        </div>
        <button
          type="button"
          onClick={startNew}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 px-4 py-2 text-xs font-semibold text-white"
        >
          <Plus className="h-4 w-4" />
          <span>Add Resource</span>
        </button>
      </div>

      {editing && (
        <div className="arch-surface rounded-2xl p-5 space-y-3 border-cyan-500/40">
          <div className="flex items-center justify-between">
            <h4 className="font-display text-sm font-bold text-slate-950 dark:text-white">
              Edit Resource: {editing.code}
            </h4>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="min-h-[38px] rounded-lg border border-slate-300 dark:border-white/15 px-3 text-xs font-medium"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={handleSave}
                className="min-h-[38px] rounded-lg bg-cyan-600 hover:bg-cyan-500 px-4 text-xs font-semibold text-white"
              >
                {saving ? 'Saving...' : 'Save Resource'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              value={editing.code}
              onChange={(e) => setEditing({ ...editing, code: e.target.value })}
              placeholder="Course / Code (e.g. CS102)"
              className="min-h-[40px] rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs font-mono"
            />
            <input
              type="text"
              value={editing.title}
              onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              placeholder="Title"
              className="sm:col-span-2 min-h-[40px] rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <select
              value={editing.category}
              onChange={(e) => {
                const cat = e.target.value as ResourceItem['category'];
                const label =
                  cat === 'packages'
                    ? 'Course Package'
                    : cat === 'evaluators'
                    ? 'Evaluation Rubrics'
                    : 'Study Guide';
                setEditing({ ...editing, category: cat, categoryLabel: label });
              }}
              className="min-h-[40px] rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
            >
              <option value="packages">Course Package</option>
              <option value="evaluators">Evaluation Rubrics</option>
              <option value="guides">Study Guide</option>
            </select>

            <input
              type="text"
              value={editing.week}
              onChange={(e) => setEditing({ ...editing, week: e.target.value })}
              placeholder="Week (e.g. Week 1)"
              className="min-h-[40px] rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
            />

            <input
              type="text"
              value={editing.resourceType}
              onChange={(e) =>
                setEditing({ ...editing, resourceType: e.target.value })
              }
              placeholder="Type (Guide, Lab, Quiz...)"
              className="min-h-[40px] rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
            />

            <select
              value={editing.accessLevel}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  accessLevel: e.target.value as ResourceAccessLevel,
                })
              }
              className="min-h-[40px] rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs font-semibold"
            >
              <option value="Public">Public</option>
              <option value="Student">Student</option>
              <option value="Admin Only">Admin Only</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              value={editing.source}
              onChange={(e) => setEditing({ ...editing, source: e.target.value })}
              placeholder="Source (e.g. DIAS Foundation)"
              className="min-h-[40px] rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
            />
            <input
              type="text"
              value={editing.version}
              onChange={(e) => setEditing({ ...editing, version: e.target.value })}
              placeholder="Version (e.g. v1.0)"
              className="min-h-[40px] rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs font-mono"
            />
            <input
              type="text"
              value={editing.publishedDate}
              onChange={(e) =>
                setEditing({ ...editing, publishedDate: e.target.value })
              }
              placeholder="Published date / cohort label"
              className="min-h-[40px] rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
            />
          </div>

          <input
            type="url"
            value={editing.downloadUrl}
            onChange={(e) =>
              setEditing({ ...editing, downloadUrl: e.target.value })
            }
            placeholder="https://... download URL (optional)"
            className="min-h-[40px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={editing.verifiedStatus}
              onChange={(e) =>
                setEditing({ ...editing, verifiedStatus: e.target.value })
              }
              placeholder="Verified status summary"
              className="min-h-[40px] rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
            />
            <input
              type="text"
              value={editing.pendingNotice}
              onChange={(e) =>
                setEditing({ ...editing, pendingNotice: e.target.value })
              }
              placeholder="Pending / availability note"
              className="min-h-[40px] rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={editing.isReady}
                onChange={(e) =>
                  setEditing({ ...editing, isReady: e.target.checked })
                }
              />
              <span>Mark resource Ready / Available</span>
            </label>

            <select
              aria-label="Resource visibility"
              value={editing.publishState ?? 'published'}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  publishState: e.target.value as 'published' | 'draft',
                })
              }
              className="min-h-[38px] rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs font-semibold"
            >
              <option value="published">Published (Live)</option>
              <option value="draft">Draft (Hidden from Learners)</option>
            </select>
          </div>
        </div>
      )}

      <div className="arch-surface rounded-2xl divide-y divide-slate-200/80 dark:divide-white/10">
        {resources.map((res) => (
          <div key={res.id} className="p-4 space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-mono font-bold text-cyan-700 dark:text-cyan-400">
                    {res.code}
                  </span>
                  <span className="text-slate-400">·</span>
                  <span className="font-semibold text-slate-950 dark:text-white">
                    {res.title}
                  </span>
                  <span className="text-slate-400">·</span>
                  <span className="font-mono text-[11px] text-slate-500">
                    {res.accessLevel} · {res.week} · {res.version}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {res.verifiedStatus}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleToggleReady(res)}
                  className={`inline-flex min-h-[36px] items-center gap-1 rounded-lg border px-2.5 text-xs font-medium ${
                    res.isReady
                      ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : 'border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>{res.isReady ? 'Ready' : 'Pending'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setEditing(res)}
                  className="min-h-[36px] rounded-lg border border-slate-300 dark:border-white/15 px-3 text-xs font-medium"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDeleteId(res.id)}
                  aria-label={`Delete ${res.title}`}
                  className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg border border-rose-500/30 text-rose-600 dark:text-rose-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {confirmDeleteId === res.id && (
              <div className="rounded-lg border border-rose-500/35 bg-rose-500/10 px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-rose-800 dark:text-rose-200 font-medium">
                  Delete &ldquo;{res.title}&rdquo;?
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(null)}
                    className="rounded border border-slate-300 dark:border-white/20 px-2.5 py-1"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => handleConfirmDelete(res.id)}
                    className="rounded bg-rose-600 px-2.5 py-1 font-semibold text-white"
                  >
                    Confirm Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
