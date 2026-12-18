import {
  ArrowRight,
  ChevronDown,
  Cpu,
  ExternalLink,
  Globe2,
  Lock,
  RefreshCw,
  Rss,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import { useStudy } from '../context/StudyContext';
import { PROMOTION_FLIER_URL } from '../data/curriculum';
import { SYSTEMS_CHALLENGES } from '../data/knowledgePack';
import { isSafeExternalUrl } from '../lib/imageAutoscale';
import { InteractiveVisualGallery } from './InteractiveVisualGallery';

type DiscoverCategory = 'all' | 'gallery' | 'scenarios' | 'briefings';

export function DiscoverPage() {
  const {
    rssPreviewItems,
    rssPreviewStatus,
    refreshRssPreview,
    isApprovedLearner,
    navigate,
  } = useStudy();
  const [category, setCategory] = useState<DiscoverCategory>('all');
  const [expandedScenarioIds, setExpandedScenarioIds] = useState<
    Record<string, boolean>
  >({});
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [expandedNewsIds, setExpandedNewsIds] = useState<
    Record<string, boolean>
  >({});

  const toggleScenario = (id: string) => {
    setExpandedScenarioIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleNews = (id: string) => {
    setExpandedNewsIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-10 pb-16">
      {/* Compact Marketing Flier & International Backing Bento Spotlight */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-8">
        <div className="glass-surface rounded-2xl p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          <div className="md:col-span-3">
            <img
              src={PROMOTION_FLIER_URL}
              alt="DIAS Foundation Marketing Flier — A Brighter Future Is Still Yours"
              referrerPolicy="no-referrer"
              className="w-full max-h-44 object-contain rounded-xl bg-[#071426] p-1.5 border border-[#C9A84C]/35"
            />
          </div>
          <div className="md:col-span-9 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#8A6D22] dark:text-[#C9A84C]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>PROMOTION &amp; INTERNATIONAL BACKING</span>
              </p>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-cyan-700 dark:text-cyan-400">
                <Globe2 className="h-3.5 w-3.5" />
                <span>International Bodies · Global Corporate Sponsors</span>
              </span>
            </div>
            <h2 className="font-serif-display text-lg sm:text-xl font-bold text-slate-950 dark:text-[#E8ECF3]">
              Official DIAS Foundation Marketing Flier &amp; Sponsor Overview
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-[#9AA6B8] leading-relaxed">
              See the full promotion poster, founder manifesto, international founding charter,
              and corporate affordability sponsors powering CS101–CS106.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => navigate('promotion')}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 px-4 text-xs font-semibold text-white"
              >
                <span>Open Promotion &amp; Partners Page</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => navigate('about')}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-300 dark:border-white/15 px-3.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/10"
              >
                <span>About Founder Exhibition</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Category Switcher */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          role="tablist"
          aria-label="Filter Discover categories"
          className="glass-surface inline-flex flex-wrap items-center gap-1.5 rounded-xl p-1"
        >
          {(
            [
              { id: 'all', label: 'All Views (3)' },
              { id: 'gallery', label: '01 · Interactive Visuals' },
              { id: 'scenarios', label: '02 · Diagnostic Scenarios' },
              { id: 'briefings', label: '03 · Security Briefings' },
            ] as const
          ).map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(tab.id)}
                className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-cyan-600 text-white dark:bg-cyan-500 dark:text-slate-950 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Category 1: Educational Visual Gallery */}
      {(category === 'all' || category === 'gallery') && (
        <InteractiveVisualGallery teaserMode={!isApprovedLearner} />
      )}

      {/* Category 2: Public Cybersecurity Awareness: Systems-Thinking Challenges */}
      {(category === 'all' || category === 'scenarios') && (
        <section className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-cyan-700 dark:text-[#00FF66]">
                <Cpu className="h-3.5 w-3.5" />
                <span>02 · PUBLIC SYSTEMS-THINKING AWARENESS</span>
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                Diagnostic Scenarios Without Guesswork
              </h2>
            </div>
            <p className="max-w-md text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Explore how DIAS students isolate DNS, permission, and log anomalies step by step.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {SYSTEMS_CHALLENGES.map((sc) => {
              const expanded = Boolean(expandedScenarioIds[sc.id]);
              const shown = Boolean(revealedIds[sc.id]);
              return (
                <div
                  key={sc.id}
                  className="arch-surface rounded-2xl p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between font-mono text-[11px] text-cyan-700 dark:text-cyan-400">
                      <span>{sc.course}</span>
                      <span>{sc.focus}</span>
                    </div>
                    <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
                      {sc.title}
                    </h3>
                    <p
                      className={`text-xs leading-relaxed text-slate-600 dark:text-slate-300 ${
                        expanded ? '' : 'line-clamp-2'
                      }`}
                    >
                      {sc.scenario}
                    </p>

                    {expanded && (
                      <div className="space-y-3 pt-2 border-t border-slate-200/70 dark:border-white/10">
                        <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                          {sc.question}
                        </p>
                        {shown && (
                          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-950 dark:text-emerald-100">
                            <strong>Reasoning:</strong> {sc.keyTakeaway}
                          </div>
                        )}
                        <button
                          type="button"
                          onClick={() => toggleReveal(sc.id)}
                          className="inline-flex min-h-[36px] w-full items-center justify-center rounded-xl border border-cyan-500/35 bg-cyan-500/10 hover:bg-cyan-500/20 px-3 text-xs font-semibold text-cyan-800 dark:text-cyan-300"
                        >
                          {shown ? 'Hide Reasoning' : 'Reveal Systems Reasoning'}
                        </button>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => toggleScenario(sc.id)}
                    className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/15 px-3 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/10"
                  >
                    <span>{expanded ? 'Show less' : 'Explore scenario'}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${
                        expanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Category 3: Curated Public RSS Headlines Preview */}
      {(category === 'all' || category === 'briefings') && (
        <section className="mx-auto max-w-6xl px-4 sm:px-6 space-y-4">
          <div className="glass-surface rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#8A6D22] dark:text-[#C9A84C]">
                  <Rss className="h-3.5 w-3.5" />
                  <span>03 · PUBLIC SECURITY HEADLINES PREVIEW</span>
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-slate-950 dark:text-white">
                  Curated Threat &amp; Advisory Briefings
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => void refreshRssPreview()}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-300 dark:border-white/15 px-3 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/10"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${
                      rssPreviewStatus === 'loading' ? 'animate-spin' : ''
                    }`}
                  />
                  <span>Refresh</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('portal', null, 'rss')}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 px-4 text-xs font-semibold text-white"
                >
                  <span>Open Full Security RSS Reader in Student Portal</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
              {rssPreviewItems.map((item) => {
                const newsExpanded = Boolean(expandedNewsIds[item.id]);
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/5 p-5 text-xs space-y-2.5 flex flex-col justify-between"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between font-mono text-[10px] text-slate-500 dark:text-slate-400">
                        <span className="text-cyan-700 dark:text-cyan-400 font-semibold">
                          {item.sourceName}
                        </span>
                        <span>{item.topic}</span>
                      </div>
                      <p className="text-sm font-semibold text-slate-950 dark:text-white">
                        {item.title}
                      </p>
                      {newsExpanded && (
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                          {item.summary}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200/70 dark:border-white/10">
                      <button
                        type="button"
                        onClick={() => toggleNews(item.id)}
                        className="inline-flex items-center gap-1 font-semibold text-cyan-700 dark:text-cyan-400 hover:underline"
                      >
                        <span>{newsExpanded ? 'Hide summary' : 'Read more'}</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform ${
                            newsExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isSafeExternalUrl(item.link) && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-slate-600 dark:text-slate-300 hover:underline"
                        >
                          <span>Source</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Protected Knowledge Pack & Termux Teaser Strip */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="glass-surface rounded-2xl p-6 border border-emerald-500/30 dark:border-[#00FF66]/20 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-2xl">
            <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-700 dark:text-[#00FF66]">
              {isApprovedLearner ? (
                <Smartphone className="h-3.5 w-3.5" />
              ) : (
                <Lock className="h-3.5 w-3.5" />
              )}
              <span>
                {isApprovedLearner
                  ? 'STUDENT PORTAL LIBRARIES UNLOCKED'
                  : 'PROTECTED STUDENT LEARNING RESOURCES'}
              </span>
            </p>
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-950 dark:text-[#E8ECF3]">
              Built-In Knowledge Data Pack &amp; Termux Phone Command Centre
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-[#9AA6B8] leading-relaxed">
              Full command cards, glossary references, rootless Android Termux
              modules, and course mini-labs remain reserved inside the Student
              Portal after Jadai Studios enrolment confirmation.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => navigate('portal', null, 'knowledge')}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 dark:bg-[#00FF66] dark:hover:bg-[#10B981] px-4 text-xs font-semibold text-white dark:text-[#020503]"
            >
              <span>Knowledge Data Pack</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => navigate('portal', null, 'phone')}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-300 dark:border-white/20 px-4 text-xs font-semibold text-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-white/10"
            >
              <span>Phone Command Centre</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
