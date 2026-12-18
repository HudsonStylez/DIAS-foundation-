import {
  ArrowRight,
  Ban,
  Check,
  CheckCircle2,
  Copy,
  Search,
  ShieldAlert,
  Smartphone,
  Terminal,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { useStudy } from '../context/StudyContext';
import { PHONE_COMMAND_IMAGE } from '../data/knowledgePack';

export function PhoneCommandCentre() {
  const { knowledgeEntries, phoneBoundaries, navigate, setPortalTab } =
    useStudy();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const phoneModules = useMemo(
    () => knowledgeEntries.filter((k) => k.kind === 'phone'),
    [knowledgeEntries]
  );

  const categories = useMemo(
    () => Array.from(new Set(phoneModules.map((m) => m.category))),
    [phoneModules]
  );

  const filteredModules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return phoneModules.filter((m) => {
      if (selectedCategory !== 'all' && m.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        m.title.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q) ||
        m.summary.toLowerCase().includes(q) ||
        m.commandSyntax.toLowerCase().includes(q) ||
        m.practicalDetail.toLowerCase().includes(q)
      );
    });
  }, [phoneModules, selectedCategory, searchQuery]);

  const handleCopy = async (id: string, cmd: string) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <section className="py-6 sm:py-8">
      <div className="space-y-6">
        {/* Dedicated Hero Split */}
        <div className="glass-surface rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-700 dark:text-[#00FF66]">
                <Smartphone className="h-4 w-4" />
                <span>PHONE COMMAND CENTRE · ANDROID &amp; TERMUX</span>
              </p>
              <h1 className="mt-2 font-serif-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-[#E8ECF3]">
                Mobile Cybersecurity Command Reference
              </h1>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-[#9AA6B8]">
                Many DIAS Foundation learners complete CS101–CS106 directly from
                an Android handset using Termux. Use these modules to master
                device inspection, directory structure, DNS checks, Python, and
                rootless security hygiene safely.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setPortalTab('knowledge')}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 px-4 text-xs font-semibold text-white"
              >
                <span>Open Full Knowledge Pack</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[220px] bg-[#0A0F13]">
            <img
              src={PHONE_COMMAND_IMAGE}
              alt="Android smartphone displaying Termux terminal workspace"
              className="h-full w-full object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#020503]/90 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 font-mono text-xs text-[#E8ECF3]">
              <span className="text-[#00FF66] font-semibold">
                $ termux-info --rootless-sandbox
              </span>
              <p className="mt-1 text-[11px] text-[#9AA6B8]">
                Zero root required · All commands stay inside Android&apos;s
                standard SELinux sandbox.
              </p>
            </div>
          </div>
        </div>

        {/* Can vs Cannot Access Without Android Root Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="arch-surface rounded-2xl p-5 sm:p-6 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-emerald-700 dark:text-[#00FF66]">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>What Termux CAN Do Without Root Privileges</span>
            </div>
            <div className="space-y-2.5">
              {phoneBoundaries.canDo.map((row) => (
                <div
                  key={row.title}
                  className="rounded-xl border border-emerald-500/25 bg-emerald-500/8 p-3 text-xs"
                >
                  <p className="font-semibold text-slate-950 dark:text-white">
                    {row.title}
                  </p>
                  <p className="mt-1 text-slate-600 dark:text-slate-300 leading-relaxed">
                    {row.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="arch-surface rounded-2xl p-5 sm:p-6 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-rose-700 dark:text-rose-400">
              <Ban className="h-4 w-4 shrink-0" />
              <span>What Termux CANNOT Access Without Android Root</span>
            </div>
            <div className="space-y-2.5">
              {phoneBoundaries.cannotDo.map((row) => (
                <div
                  key={row.title}
                  className="rounded-xl border border-rose-500/25 bg-rose-500/8 p-3 text-xs"
                >
                  <p className="font-semibold text-slate-950 dark:text-white">
                    {row.title}
                  </p>
                  <p className="mt-1 text-slate-600 dark:text-slate-300 leading-relaxed">
                    {row.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Search & Domain Filter */}
        <div className="glass-surface rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Android/Termux modules (storage, DNS, Python, ip addr, pkg)..."
              aria-label="Search Phone Command Centre modules"
              className="min-h-[42px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 pl-9 pr-3 text-xs sm:text-sm"
            />
          </div>

          <select
            aria-label="Filter Phone modules by domain"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="min-h-[42px] rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs font-medium"
          >
            <option value="all">All 10 Android/Termux Domains</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* 10 Domain Reference Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredModules.map((mod) => (
            <article
              key={mod.id}
              className="arch-surface rounded-2xl p-5 flex flex-col justify-between gap-3"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-mono text-[11px] font-semibold text-[#8A6D22] dark:text-[#C9A84C]">
                      {mod.category}
                    </p>
                    <h2 className="mt-0.5 font-display text-base sm:text-lg font-bold text-slate-950 dark:text-white">
                      {mod.title}
                    </h2>
                  </div>
                  <Terminal className="h-4 w-4 text-emerald-600 dark:text-[#00FF66] shrink-0" />
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-[#9AA6B8] leading-relaxed">
                  {mod.summary}
                </p>

                {mod.commandSyntax && (
                  <div className="rounded-xl border border-[#00FF66]/25 bg-[#020503] px-3 py-2 flex items-center justify-between gap-2">
                    <code className="font-mono text-xs text-[#00FF66] overflow-x-auto whitespace-nowrap">
                      {mod.commandSyntax}
                    </code>
                    <button
                      type="button"
                      onClick={() => void handleCopy(mod.id, mod.commandSyntax)}
                      aria-label={`Copy ${mod.commandSyntax}`}
                      className="inline-flex min-h-[30px] min-w-[30px] items-center justify-center rounded-md border border-white/15 text-slate-300 hover:text-[#00FF66] shrink-0"
                    >
                      {copiedId === mod.id ? (
                        <Check className="h-3.5 w-3.5 text-[#00FF66]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                )}

                {mod.practicalDetail && (
                  <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                    {mod.practicalDetail}
                  </p>
                )}

                {mod.argumentsNote && (
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    <strong>Syntax Notes: </strong>
                    {mod.argumentsNote}
                  </p>
                )}

                {mod.exampleOutput && (
                  <div className="rounded-xl bg-slate-900 text-slate-200 p-3 font-mono text-[11px] whitespace-pre-wrap border border-white/10">
                    {mod.exampleOutput}
                  </div>
                )}

                {mod.safetyNote && (
                  <p className="flex items-start gap-1.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-2.5 text-xs text-amber-900 dark:text-amber-200">
                    <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
                    <span>{mod.safetyNote}</span>
                  </p>
                )}
              </div>

              <div className="pt-2 border-t border-slate-200/70 dark:border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap gap-1.5">
                  {mod.linkedCourses.map((code) => (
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
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  {mod.osSupport}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
