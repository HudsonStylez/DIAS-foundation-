import { BookOpen, Newspaper, Plus, Save, Search, Trash2 } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useStudy } from '../context/StudyContext';
import { KnowledgeEntry, KnowledgeEntryKind, NewsBulletin } from '../types/programme';

const ENTRY_KINDS: { id: KnowledgeEntryKind; label: string }[] = [
  { id: 'glossary', label: 'Glossary Term' },
  { id: 'command', label: 'Command Reference' },
  { id: 'tool', label: 'Approved Tool' },
  { id: 'cheatsheet', label: 'Cheat Sheet' },
  { id: 'minilab', label: 'Practical Mini-Lab' },
  { id: 'phone', label: 'Phone Command Centre' },
];

export function AdminKnowledgeNewsTab({
  onFeedback,
}: {
  onFeedback: (msg: string, isError?: boolean) => void;
}) {
  const {
    knowledgeEntries,
    newsBulletins,
    courses,
    upsertKnowledgeEntry,
    deleteKnowledgeEntry,
    upsertNewsBulletin,
    deleteNewsBulletin,
  } = useStudy();

  const [mode, setMode] = useState<'knowledge' | 'news'>('knowledge');
  const [saving, setSaving] = useState(false);

  // Knowledge state
  const [kindFilter, setKindFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedKnowledgeId, setSelectedKnowledgeId] = useState(
    knowledgeEntries[0]?.id ?? ''
  );
  const [knowledgeDraft, setKnowledgeDraft] = useState<KnowledgeEntry | null>(
    knowledgeEntries[0] ?? null
  );
  const [confirmDeleteKnowledge, setConfirmDeleteKnowledge] = useState<string | null>(
    null
  );

  // News state
  const [selectedBulletinId, setSelectedBulletinId] = useState(
    newsBulletins[0]?.id ?? ''
  );
  const [bulletinDraft, setBulletinDraft] = useState<NewsBulletin | null>(
    newsBulletins[0] ?? null
  );
  const [confirmDeleteBulletin, setConfirmDeleteBulletin] = useState<string | null>(
    null
  );

  useEffect(() => {
    if (!selectedKnowledgeId && knowledgeEntries[0]) {
      setSelectedKnowledgeId(knowledgeEntries[0].id);
      setKnowledgeDraft(
        JSON.parse(JSON.stringify(knowledgeEntries[0])) as KnowledgeEntry
      );
    }
  }, [knowledgeEntries, selectedKnowledgeId]);

  useEffect(() => {
    if (!selectedBulletinId && newsBulletins[0]) {
      setSelectedBulletinId(newsBulletins[0].id);
      setBulletinDraft(JSON.parse(JSON.stringify(newsBulletins[0])) as NewsBulletin);
    }
  }, [newsBulletins, selectedBulletinId]);

  const filteredKnowledge = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return knowledgeEntries.filter((k) => {
      if (kindFilter !== 'all' && k.kind !== kindFilter) return false;
      if (!q) return true;
      return (
        k.title.toLowerCase().includes(q) ||
        k.category.toLowerCase().includes(q) ||
        k.summary.toLowerCase().includes(q)
      );
    });
  }, [knowledgeEntries, kindFilter, searchTerm]);

  const handleCreateKnowledge = () => {
    const fresh: KnowledgeEntry = {
      id: `kn-custom-${Date.now().toString(36)}`,
      kind: 'glossary',
      category: 'Networking',
      title: 'New Knowledge Entry',
      summary: 'Concise definition or technical objective.',
      practicalDetail: 'Explain real cybersecurity relevance and verification workflow.',
      commandSyntax: '',
      argumentsNote: '',
      exampleOutput: '',
      osSupport: 'Android Termux · Linux',
      safetyNote: 'Self-owned hardware or authorised sandbox only.',
      officialUrl: '',
      relatedTerms: '',
      linkedCourses: ['CS102'],
      order: knowledgeEntries.length + 1,
      updatedAt: '',
    };
    setSelectedKnowledgeId(fresh.id);
    setKnowledgeDraft(fresh);
  };

  const handleSaveKnowledge = async () => {
    if (!knowledgeDraft) return;
    if (!knowledgeDraft.title.trim() || !knowledgeDraft.category.trim()) {
      onFeedback('Title and category are required for knowledge entries.', true);
      return;
    }
    setSaving(true);
    try {
      await upsertKnowledgeEntry(knowledgeDraft);
      onFeedback(`Published "${knowledgeDraft.title}" to Knowledge Pack.`);
    } catch (err) {
      onFeedback(
        err instanceof Error ? err.message : 'Failed to save knowledge entry.',
        true
      );
    } finally {
      setSaving(false);
    }
  };

  const handleCreateBulletin = () => {
    const fresh: NewsBulletin = {
      id: `bul-${Date.now().toString(36)}`,
      title: 'New Security or Cohort Briefing',
      category: 'Security Briefing',
      summary: 'Summary of advisory, patch priority, or DIAS MWF study announcement.',
      sourceLabel: 'DIAS Foundation Curriculum Desk',
      sourceUrl: '',
      publishedDate: new Date().toISOString().slice(0, 10),
      linkedCourse: 'CS102',
      pinned: false,
      order: newsBulletins.length + 1,
      updatedAt: '',
    };
    setSelectedBulletinId(fresh.id);
    setBulletinDraft(fresh);
  };

  const handleSaveBulletin = async () => {
    if (!bulletinDraft) return;
    if (bulletinDraft.title.trim().length < 2) {
      onFeedback('Bulletin headline must be at least 2 characters.', true);
      return;
    }
    setSaving(true);
    try {
      await upsertNewsBulletin(bulletinDraft);
      onFeedback(`Published coordinator bulletin: "${bulletinDraft.title}".`);
    } catch (err) {
      onFeedback(
        err instanceof Error ? err.message : 'Failed to save security bulletin.',
        true
      );
    } finally {
      setSaving(false);
    }
  };

  const toggleCourseLink = (code: string) => {
    if (!knowledgeDraft) return;
    const exists = knowledgeDraft.linkedCourses.includes(code);
    const next = exists
      ? knowledgeDraft.linkedCourses.filter((c) => c !== code)
      : [...knowledgeDraft.linkedCourses, code].slice(0, 6);
    setKnowledgeDraft({ ...knowledgeDraft, linkedCourses: next });
  };

  return (
    <div className="space-y-5">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setMode('knowledge')}
          className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 text-xs font-semibold transition-colors ${
            mode === 'knowledge'
              ? 'bg-emerald-600 text-white dark:bg-[#00FF66] dark:text-[#020503]'
              : 'border border-slate-300 dark:border-white/15 bg-white/60 dark:bg-white/5'
          }`}
        >
          <BookOpen className="h-3.5 w-3.5" />
          <span>Knowledge Pack &amp; Phone Centre ({knowledgeEntries.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setMode('news')}
          className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 text-xs font-semibold transition-colors ${
            mode === 'news'
              ? 'bg-[#C9A84C] text-slate-950'
              : 'border border-slate-300 dark:border-white/15 bg-white/60 dark:bg-white/5'
          }`}
        >
          <Newspaper className="h-3.5 w-3.5" />
          <span>Cybersecurity News Bulletins ({newsBulletins.length})</span>
        </button>
      </div>

      {mode === 'knowledge' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Entry Selector */}
          <div className="lg:col-span-4 arch-surface rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                Knowledge Entries ({filteredKnowledge.length})
              </h2>
              <button
                type="button"
                onClick={handleCreateKnowledge}
                className="inline-flex min-h-[34px] items-center gap-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-2.5 text-xs font-semibold text-white"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Entry</span>
              </button>
            </div>

            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Filter entries..."
                className="min-h-[36px] w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 pl-8 pr-2 text-xs"
              />
            </div>

            <select
              value={kindFilter}
              onChange={(e) => setKindFilter(e.target.value)}
              className="min-h-[36px] w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5 text-xs"
            >
              <option value="all">All Types ({knowledgeEntries.length})</option>
              {ENTRY_KINDS.map((k) => (
                <option key={k.id} value={k.id}>
                  {k.label}
                </option>
              ))}
            </select>

            <div className="space-y-1.5 max-h-[460px] overflow-y-auto pr-1">
              {filteredKnowledge.map((entry) => {
                const active = entry.id === selectedKnowledgeId;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => {
                      setSelectedKnowledgeId(entry.id);
                      setKnowledgeDraft(
                        JSON.parse(JSON.stringify(entry)) as KnowledgeEntry
                      );
                    }}
                    className={`w-full rounded-xl border p-2.5 text-left text-xs transition-colors ${
                      active
                        ? 'border-cyan-500 bg-cyan-500/12'
                        : 'border-slate-200 dark:border-white/10 hover:bg-white dark:hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <p className="font-mono text-[10px] font-bold text-cyan-700 dark:text-cyan-400">
                        {entry.kind.toUpperCase()} · {entry.category}
                      </p>
                      {entry.publishState === 'draft' && (
                        <span className="rounded bg-amber-500/20 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-amber-700 dark:text-amber-300">
                          Draft
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 font-semibold text-slate-950 dark:text-white truncate">
                      {entry.title}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Knowledge Editor */}
          <div className="lg:col-span-8 arch-surface rounded-2xl p-5 space-y-4">
            {knowledgeDraft ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-white/10 pb-3">
                  <div>
                    <p className="font-mono text-xs text-cyan-700 dark:text-cyan-400">
                      ID: {knowledgeDraft.id}
                    </p>
                    <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
                      {knowledgeDraft.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    {confirmDeleteKnowledge === knowledgeDraft.id ? (
                      <>
                        <button
                          type="button"
                          onClick={async () => {
                            await deleteKnowledgeEntry(knowledgeDraft.id);
                            setConfirmDeleteKnowledge(null);
                            setKnowledgeDraft(null);
                            setSelectedKnowledgeId('');
                            onFeedback('Deleted knowledge entry.');
                          }}
                          className="min-h-[38px] rounded-lg bg-rose-600 px-3 text-xs font-semibold text-white"
                        >
                          Confirm Delete
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteKnowledge(null)}
                          className="min-h-[38px] rounded-lg border border-slate-300 dark:border-white/15 px-3 text-xs"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteKnowledge(knowledgeDraft.id)}
                        className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-rose-500/35 px-3 text-xs font-semibold text-rose-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Delete</span>
                      </button>
                    )}

                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => void handleSaveKnowledge()}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 px-4 text-xs font-semibold text-white"
                    >
                      <Save className="h-3.5 w-3.5" />
                      <span>{saving ? 'Saving...' : 'Save Entry'}</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <label className="block font-medium mb-1">Entry Type</label>
                    <select
                      value={knowledgeDraft.kind}
                      onChange={(e) =>
                        setKnowledgeDraft({
                          ...knowledgeDraft,
                          kind: e.target.value as KnowledgeEntryKind,
                        })
                      }
                      className="min-h-[38px] w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5"
                    >
                      {ENTRY_KINDS.map((k) => (
                        <option key={k.id} value={k.id}>
                          {k.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-medium mb-1">Category</label>
                    <input
                      type="text"
                      value={knowledgeDraft.category}
                      onChange={(e) =>
                        setKnowledgeDraft({
                          ...knowledgeDraft,
                          category: e.target.value,
                        })
                      }
                      className="min-h-[38px] w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5"
                    />
                  </div>
                  <div>
                    <label className="block font-medium mb-1">Sort Order</label>
                    <input
                      type="number"
                      value={knowledgeDraft.order}
                      onChange={(e) =>
                        setKnowledgeDraft({
                          ...knowledgeDraft,
                          order: Number(e.target.value) || 1,
                        })
                      }
                      className="min-h-[38px] w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5"
                    />
                  </div>
                </div>

                <div className="text-xs">
                  <label className="block font-medium mb-1">Title</label>
                  <input
                    type="text"
                    value={knowledgeDraft.title}
                    onChange={(e) =>
                      setKnowledgeDraft({ ...knowledgeDraft, title: e.target.value })
                    }
                    className="min-h-[38px] w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3"
                  />
                </div>

                <div className="text-xs">
                  <label className="block font-medium mb-1">Summary</label>
                  <textarea
                    rows={2}
                    value={knowledgeDraft.summary}
                    onChange={(e) =>
                      setKnowledgeDraft({ ...knowledgeDraft, summary: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 p-2.5"
                  />
                </div>

                <div className="text-xs">
                  <label className="block font-medium mb-1">
                    Practical Detail / Lab Steps
                  </label>
                  <textarea
                    rows={3}
                    value={knowledgeDraft.practicalDetail}
                    onChange={(e) =>
                      setKnowledgeDraft({
                        ...knowledgeDraft,
                        practicalDetail: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 p-2.5"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="block font-medium mb-1">
                      Command Syntax (if applicable)
                    </label>
                    <input
                      type="text"
                      value={knowledgeDraft.commandSyntax}
                      onChange={(e) =>
                        setKnowledgeDraft({
                          ...knowledgeDraft,
                          commandSyntax: e.target.value,
                        })
                      }
                      className="min-h-[38px] w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block font-medium mb-1">
                      Supported OS / Environment
                    </label>
                    <input
                      type="text"
                      value={knowledgeDraft.osSupport}
                      onChange={(e) =>
                        setKnowledgeDraft({
                          ...knowledgeDraft,
                          osSupport: e.target.value,
                        })
                      }
                      className="min-h-[38px] w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="block font-medium mb-1">Arguments Note</label>
                    <textarea
                      rows={2}
                      value={knowledgeDraft.argumentsNote}
                      onChange={(e) =>
                        setKnowledgeDraft({
                          ...knowledgeDraft,
                          argumentsNote: e.target.value,
                        })
                      }
                      className="w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 p-2.5"
                    />
                  </div>
                  <div>
                    <label className="block font-medium mb-1">
                      Illustrative Format / Reference Output
                    </label>
                    <textarea
                      rows={2}
                      value={knowledgeDraft.exampleOutput}
                      onChange={(e) =>
                        setKnowledgeDraft({
                          ...knowledgeDraft,
                          exampleOutput: e.target.value,
                        })
                      }
                      className="w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 p-2.5 font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <label className="block font-medium mb-1">Safety Note</label>
                    <input
                      type="text"
                      value={knowledgeDraft.safetyNote}
                      onChange={(e) =>
                        setKnowledgeDraft({
                          ...knowledgeDraft,
                          safetyNote: e.target.value,
                        })
                      }
                      className="min-h-[38px] w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5"
                    />
                  </div>
                  <div>
                    <label className="block font-medium mb-1">
                      Official HTTPS URL (Tools/Refs)
                    </label>
                    <input
                      type="url"
                      value={knowledgeDraft.officialUrl}
                      onChange={(e) =>
                        setKnowledgeDraft({
                          ...knowledgeDraft,
                          officialUrl: e.target.value,
                        })
                      }
                      placeholder="https://..."
                      className="min-h-[38px] w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5"
                    />
                  </div>
                  <div>
                    <label className="block font-medium mb-1">
                      Visibility State
                    </label>
                    <select
                      value={knowledgeDraft.publishState ?? 'published'}
                      onChange={(e) =>
                        setKnowledgeDraft({
                          ...knowledgeDraft,
                          publishState: e.target.value as 'published' | 'draft',
                        })
                      }
                      className="min-h-[38px] w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5 font-semibold"
                    >
                      <option value="published">Published (Portal Live)</option>
                      <option value="draft">Draft (Admin Only)</option>
                    </select>
                  </div>
                </div>

                <div className="text-xs space-y-1.5">
                  <span className="block font-medium">
                    Linked Foundation Courses (max 6)
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {courses.map((c) => {
                      const active = knowledgeDraft.linkedCourses.includes(c.code);
                      return (
                        <button
                          key={c.code}
                          type="button"
                          onClick={() => toggleCourseLink(c.code)}
                          className={`rounded-lg border px-2.5 py-1 font-mono text-xs font-semibold ${
                            active
                              ? 'border-cyan-500 bg-cyan-500/20 text-cyan-800 dark:text-cyan-300'
                              : 'border-slate-300 dark:border-white/15 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {c.code}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            ) : (
              <p className="text-xs text-slate-500">Select an entry on the left to edit.</p>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* News Selector */}
          <div className="lg:col-span-4 arch-surface rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                Security Bulletins ({newsBulletins.length})
              </h2>
              <button
                type="button"
                onClick={handleCreateBulletin}
                className="inline-flex min-h-[34px] items-center gap-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-2.5 text-xs font-semibold text-white"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Bulletin</span>
              </button>
            </div>

            <div className="space-y-1.5 max-h-[420px] overflow-y-auto">
              {newsBulletins.map((b) => {
                const active = b.id === selectedBulletinId;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => {
                      setSelectedBulletinId(b.id);
                      setBulletinDraft(JSON.parse(JSON.stringify(b)) as NewsBulletin);
                    }}
                    className={`w-full rounded-xl border p-3 text-left text-xs transition-colors ${
                      active
                        ? 'border-cyan-500 bg-cyan-500/12'
                        : 'border-slate-200 dark:border-white/10 hover:bg-white dark:hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <p className="font-mono text-[10px] text-[#8A6D22] dark:text-[#C9A84C]">
                        {b.category} · {b.linkedCourse}
                      </p>
                      {b.publishState === 'draft' && (
                        <span className="rounded bg-amber-500/20 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-amber-700 dark:text-amber-300">
                          Draft
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 font-semibold text-slate-950 dark:text-white truncate">
                      {b.title}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* News Editor */}
          <div className="lg:col-span-8 arch-surface rounded-2xl p-5 space-y-4">
            {bulletinDraft ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-white/10 pb-3">
                  <div>
                    <p className="font-mono text-xs text-[#8A6D22] dark:text-[#C9A84C]">
                      Bulletin ID: {bulletinDraft.id}
                    </p>
                    <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
                      {bulletinDraft.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2">
                    {confirmDeleteBulletin === bulletinDraft.id ? (
                      <>
                        <button
                          type="button"
                          onClick={async () => {
                            await deleteNewsBulletin(bulletinDraft.id);
                            setConfirmDeleteBulletin(null);
                            setBulletinDraft(null);
                            setSelectedBulletinId('');
                            onFeedback('Deleted security bulletin.');
                          }}
                          className="min-h-[38px] rounded-lg bg-rose-600 px-3 text-xs font-semibold text-white"
                        >
                          Confirm Delete
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteBulletin(null)}
                          className="min-h-[38px] rounded-lg border border-slate-300 dark:border-white/15 px-3 text-xs"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteBulletin(bulletinDraft.id)}
                        className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-rose-500/35 px-3 text-xs font-semibold text-rose-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Delete</span>
                      </button>
                    )}

                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => void handleSaveBulletin()}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 px-4 text-xs font-semibold text-white"
                    >
                      <Save className="h-3.5 w-3.5" />
                      <span>{saving ? 'Saving...' : 'Save Bulletin'}</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <label className="block font-medium mb-1">Category</label>
                    <input
                      type="text"
                      value={bulletinDraft.category}
                      onChange={(e) =>
                        setBulletinDraft({
                          ...bulletinDraft,
                          category: e.target.value,
                        })
                      }
                      className="min-h-[38px] w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5"
                    />
                  </div>
                  <div>
                    <label className="block font-medium mb-1">Linked Course</label>
                    <input
                      type="text"
                      value={bulletinDraft.linkedCourse}
                      onChange={(e) =>
                        setBulletinDraft({
                          ...bulletinDraft,
                          linkedCourse: e.target.value,
                        })
                      }
                      className="min-h-[38px] w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block font-medium mb-1">Order</label>
                    <input
                      type="number"
                      value={bulletinDraft.order}
                      onChange={(e) =>
                        setBulletinDraft({
                          ...bulletinDraft,
                          order: Number(e.target.value) || 1,
                        })
                      }
                      className="min-h-[38px] w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5"
                    />
                  </div>
                </div>

                <div className="text-xs">
                  <label className="block font-medium mb-1">Headline</label>
                  <input
                    type="text"
                    value={bulletinDraft.title}
                    onChange={(e) =>
                      setBulletinDraft({ ...bulletinDraft, title: e.target.value })
                    }
                    className="min-h-[38px] w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3"
                  />
                </div>

                <div className="text-xs">
                  <label className="block font-medium mb-1">Briefing Summary</label>
                  <textarea
                    rows={3}
                    value={bulletinDraft.summary}
                    onChange={(e) =>
                      setBulletinDraft({ ...bulletinDraft, summary: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 p-2.5"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <label className="block font-medium mb-1">Source Label</label>
                    <input
                      type="text"
                      value={bulletinDraft.sourceLabel}
                      onChange={(e) =>
                        setBulletinDraft({
                          ...bulletinDraft,
                          sourceLabel: e.target.value,
                        })
                      }
                      className="min-h-[38px] w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5"
                    />
                  </div>
                  <div>
                    <label className="block font-medium mb-1">Source URL</label>
                    <input
                      type="url"
                      value={bulletinDraft.sourceUrl}
                      onChange={(e) =>
                        setBulletinDraft({
                          ...bulletinDraft,
                          sourceUrl: e.target.value,
                        })
                      }
                      placeholder="https://..."
                      className="min-h-[38px] w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5"
                    />
                  </div>
                  <div>
                    <label className="block font-medium mb-1">Published Date</label>
                    <input
                      type="text"
                      value={bulletinDraft.publishedDate}
                      onChange={(e) =>
                        setBulletinDraft({
                          ...bulletinDraft,
                          publishedDate: e.target.value,
                        })
                      }
                      className="min-h-[38px] w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <label className="flex items-center gap-2 text-xs font-medium cursor-pointer">
                    <input
                      type="checkbox"
                      checked={bulletinDraft.pinned}
                      onChange={(e) =>
                        setBulletinDraft({
                          ...bulletinDraft,
                          pinned: e.target.checked,
                        })
                      }
                      className="h-4 w-4 rounded"
                    />
                    <span>Pin this briefing at the top of the Cybersecurity News Feed</span>
                  </label>

                  <select
                    aria-label="Bulletin visibility"
                    value={bulletinDraft.publishState ?? 'published'}
                    onChange={(e) =>
                      setBulletinDraft({
                        ...bulletinDraft,
                        publishState: e.target.value as 'published' | 'draft',
                      })
                    }
                    className="min-h-[38px] rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5 text-xs font-semibold"
                  >
                    <option value="published">Published (Live)</option>
                    <option value="draft">Draft (Hidden from Public)</option>
                  </select>
                </div>
              </>
            ) : (
              <p className="text-xs text-slate-500">Select a bulletin on the left to edit.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
