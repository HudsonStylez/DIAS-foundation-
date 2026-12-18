import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  FileCode2,
  FlaskConical,
  Search,
  ShieldCheck,
  Terminal,
  Wrench,
} from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { useStudy } from '../context/StudyContext';
import { isSafeExternalUrl } from '../lib/imageAutoscale';
import { KnowledgeEntryKind } from '../types/programme';

type PackKindFilter =
  | 'all'
  | 'glossary'
  | 'command'
  | 'tool'
  | 'cheatsheet'
  | 'minilab';

const KIND_TABS: {
  id: PackKindFilter;
  label: string;
  icon: React.ReactNode;
}[] = [
  { id: 'all', label: 'All Knowledge', icon: <BookOpen className="h-3.5 w-3.5" /> },
  { id: 'glossary', label: 'Glossary', icon: <BookOpen className="h-3.5 w-3.5" /> },
  { id: 'command', label: 'Command Library', icon: <Terminal className="h-3.5 w-3.5" /> },
  { id: 'tool', label: 'Tool Directory', icon: <Wrench className="h-3.5 w-3.5" /> },
  { id: 'cheatsheet', label: 'Cheat Sheets', icon: <FileCode2 className="h-3.5 w-3.5" /> },
  { id: 'minilab', label: 'Mini-Labs', icon: <FlaskConical className="h-3.5 w-3.5" /> },
];

const KIND_LABELS: Record<KnowledgeEntryKind, string> = {
  glossary: 'Glossary Term',
  command: 'Command Reference',
  tool: 'Approved Tool',
  cheatsheet: 'Cheat Sheet',
  minilab: 'Safe Mini-Lab',
  phone: 'Phone Termux Module',
};

export function KnowledgePackSection() {
  const { knowledgeEntries, courses, navigate, setPortalTab } = useStudy();

  const [kindFilter, setKindFilter] = useState<PackKindFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [courseFilter, setCourseFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const packEntries = useMemo(
    () => knowledgeEntries.filter((k) => k.kind !== 'phone'),
    [knowledgeEntries]
  );

  const availableCategories = useMemo(() => {
    const subset =
      kindFilter === 'all'
        ? packEntries
        : packEntries.filter((k) => k.kind === kindFilter);
    return Array.from(new Set(subset.map((k) => k.category))).sort();
  }, [packEntries, kindFilter]);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return packEntries.filter((item) => {
      if (kindFilter !== 'all' && item.kind !== kindFilter) return false;
      if (categoryFilter !== 'all' && item.category !== categoryFilter) {
        return false;
      }
      if (courseFilter !== 'all' && !item.linkedCourses.includes(courseFilter)) {
        return false;
      }
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.commandSyntax.toLowerCase().includes(q) ||
        item.relatedTerms.toLowerCase().includes(q) ||
        item.practicalDetail.toLowerCase().includes(q)
      );
    });
  }, [packEntries, kindFilter, categoryFilter, courseFilter, searchQuery]);

  const handleCopyCommand = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <section className="py-6 sm:py-8 relative overflow-hidden">
      {/* Systems-thinking background grain */}
      <div className="absolute inset-0 z-0 pointer-events-none systems-grain hud-grid-overlay" />
      <div className="relative z-10 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold text-emerald-700 dark:text-[#00FF66]">
              DIAS Built-In Reference Ecosystem
            </p>
            <h1 className="mt-1 font-serif-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-[#E8ECF3]">
              Cybersecurity Knowledge Data Pack
            </h1>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-[#9AA6B8]">
              Searchable glossary definitions across 10 domains, safe multi-OS
              command syntax, verified tool guides, cheat sheets, and
              beginner mini-labs cross-linked to CS101–CS106.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setPortalTab('phone')}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#C9A84C]/45 bg-[#C9A84C]/12 hover:bg-[#C9A84C]/22 px-4 text-xs font-semibold text-[#7A5E18] dark:text-[#C9A84C]"
            >
              <span>Open Phone Command Centre</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

         {/* Filter Bar */}
        <div className="glass-surface-elevated rounded-2xl p-4 sm:p-5 space-y-4 border-cyan-500/20 dark:border-cyan-500/30">
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Knowledge section filter">
            {KIND_TABS.map((tab) => {
              const count =
                tab.id === 'all'
                  ? packEntries.length
                  : packEntries.filter((e) => e.kind === tab.id).length;
              const active = kindFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setKindFilter(tab.id);
                    setCategoryFilter('all');
                  }}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-cyan-600 text-white dark:bg-[#00FF66] dark:text-[#020503]'
                      : 'border border-slate-200 dark:border-white/12 bg-white/60 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-white/10'
                  }`}
                >
                  {tab.icon}
                  <span>
                    {tab.label} ({count})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
            <div className="sm:col-span-6 relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search terms, commands (e.g. sha256sum, ip), tools, or mini-labs..."
                aria-label="Search Knowledge Data Pack"
                className="min-h-[42px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 pl-9 pr-3 text-xs sm:text-sm text-slate-900 dark:text-slate-100"
              />
            </div>

            <div className="sm:col-span-3">
              <select
                aria-label="Filter by category"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="min-h-[42px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs font-medium"
              >
                <option value="all">Category: All ({availableCategories.length})</option>
                {availableCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-3">
              <select
                aria-label="Filter by linked course"
                value={courseFilter}
                onChange={(e) => setCourseFilter(e.target.value)}
                className="min-h-[42px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs font-medium"
              >
                <option value="all">Course Link: All (CS101–CS106)</option>
                {courses.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code} — {c.title}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Entries List */}
        {filteredEntries.length === 0 ? (
          <div className="arch-surface rounded-2xl p-8 text-center space-y-3">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
              No Knowledge Pack entries match your active filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setKindFilter('all');
                setCategoryFilter('all');
                setCourseFilter('all');
                setSearchQuery('');
              }}
              className="min-h-[38px] rounded-xl border border-slate-300 dark:border-white/15 px-4 text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredEntries.map((item) => {
              const isExpanded = expandedId === item.id;
              const hasOfficialUrl = isSafeExternalUrl(item.officialUrl);
              return (
                <article
                  key={item.id}
                  className="glass-surface rounded-2xl p-5 flex flex-col justify-between gap-3 hover:-translate-y-0.5 transition-transform duration-150"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] font-semibold text-cyan-700 dark:text-cyan-400">
                          {KIND_LABELS[item.kind]} · {item.category}
                        </p>
                        <h2 className="mt-0.5 font-display text-base sm:text-lg font-bold text-slate-950 dark:text-white">
                          {item.title}
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId((prev) => (prev === item.id ? null : item.id))
                        }
                        aria-expanded={isExpanded}
                        aria-label={`Toggle details for ${item.title}`}
                        className="inline-flex min-h-[34px] min-w-[34px] items-center justify-center rounded-lg border border-slate-200 dark:border-white/15 hover:bg-white dark:hover:bg-white/10 shrink-0"
                      >
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </button>
                    </div>

                    <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-[#9AA6B8]">
                      {item.summary}
                    </p>

                    {item.commandSyntax && (
                      <div className="rounded-xl border border-[#10B981]/30 bg-[#020503] px-3 py-2 flex items-center justify-between gap-2">
                        <code className="font-mono text-xs text-[#00FF66] overflow-x-auto whitespace-nowrap">
                          {item.commandSyntax}
                        </code>
                        <button
                          type="button"
                          onClick={() => void handleCopyCommand(item.id, item.commandSyntax)}
                          title="Copy command syntax"
                          aria-label={`Copy ${item.commandSyntax}`}
                          className="inline-flex min-h-[30px] min-w-[30px] items-center justify-center rounded-md border border-white/15 text-slate-300 hover:text-[#00FF66] shrink-0"
                        >
                          {copiedId === item.id ? (
                            <Check className="h-3.5 w-3.5 text-[#00FF66]" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    )}

                    {isExpanded && (
                      <div className="pt-2 border-t border-slate-200/80 dark:border-white/10 space-y-2.5 text-xs">
                        {item.practicalDetail && (
                          <p className="leading-relaxed text-slate-700 dark:text-slate-200 whitespace-pre-line">
                            {item.practicalDetail}
                          </p>
                        )}
                        {item.argumentsNote && (
                          <p className="text-slate-600 dark:text-slate-300">
                            <strong className="text-slate-900 dark:text-white">
                              Arguments / Structure:{' '}
                            </strong>
                            {item.argumentsNote}
                          </p>
                        )}
                        {item.exampleOutput && (
                          <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-900 text-slate-200 p-3 font-mono text-[11px] whitespace-pre-wrap">
                            {item.exampleOutput}
                          </div>
                        )}
                        {item.osSupport && (
                          <p className="text-slate-600 dark:text-slate-300">
                            <strong>Environments: </strong>
                            {item.osSupport}
                          </p>
                        )}
                        {item.safetyNote && (
                          <p className="flex items-start gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-2.5 text-emerald-900 dark:text-emerald-200">
                            <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5" />
                            <span>{item.safetyNote}</span>
                          </p>
                        )}
                        {item.relatedTerms && (
                          <p className="text-slate-500 dark:text-slate-400">
                            <strong>Related: </strong>
                            {item.relatedTerms}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Card Footer: Cross-linked courses + Expand/Official link */}
                  <div className="pt-2 border-t border-slate-200/70 dark:border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {item.linkedCourses.map((code) => (
                        <button
                          key={code}
                          type="button"
                          onClick={() => navigate('foundation', code)}
                          className="rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-cyan-800 dark:text-cyan-300 hover:bg-cyan-500/20"
                        >
                          {code}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      {hasOfficialUrl && (
                        <a
                          href={item.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-cyan-700 dark:text-cyan-400 hover:underline"
                        >
                          <span>Official Site</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId((prev) => (prev === item.id ? null : item.id))
                        }
                        className="font-semibold text-slate-700 dark:text-slate-200 hover:underline"
                      >
                        {isExpanded ? 'Collapse' : 'Read Full Note'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
