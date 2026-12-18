import {
  ArrowRight,
  Building2,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  Compass,
  Expand,
  Globe2,
  Quote,
  ShieldCheck,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { useStudy } from '../context/StudyContext';
import {
  FOUNDER_EXHIBITS,
  FOUNDER_FULL_MESSAGE,
  FOUNDER_MESSAGE_QUOTE,
  SAFETY_PRINCIPLES,
} from '../data/curriculum';
import { FounderExhibitItem } from '../types/programme';
import { DiasLogoMark } from './DiasLogoMark';
import { FounderGallery } from './FounderGallery';

type AboutCategory = 'all' | 'founder' | 'exhibits' | 'institution';

export function AboutFounderPage() {
  const { siteSettings, founderGallery, courses, navigate } = useStudy();
  const [category, setCategory] = useState<AboutCategory>('all');
  const [showFullBio, setShowFullBio] = useState(false);
  const [showFullMessage, setShowFullMessage] = useState(false);
  const [expandedPrinciples, setExpandedPrinciples] = useState<
    Record<string, boolean>
  >({});
  const [activeExhibit, setActiveExhibit] = useState<FounderExhibitItem | null>(
    null
  );

  return (
    <div className="py-10 sm:py-14 space-y-10">
      {/* Compact Header & Category Filter */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-5">
        <div className="glass-surface rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <DiasLogoMark variant="full" />
            <h1 className="font-serif-display text-balance text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-[#E8ECF3] pt-1">
              About the Founder &amp; International Foundation
            </h1>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-[#9AA6B8]">
              Explore Theodore Douglas Jr.’s verbatim Message from the Founder, all four
              documented Founder Exhibition essays, and the international founding and
              corporate sponsorship structure backing DIAS.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter About DIAS & Founder sections"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-slate-900/70 p-1 self-start lg:self-auto"
          >
            {(
              [
                { id: 'all', label: 'All Views (3)' },
                { id: 'founder', label: '01 · Founder Message' },
                { id: 'exhibits', label: '02 · Four Exhibits & Essays' },
                { id: 'institution', label: '03 · Standards & Backing' },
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
                  className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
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
      </div>

      {/* Category 1: Verbatim Message from the Founder + Live Showcase */}
      {(category === 'all' || category === 'founder') && (
        <section className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Message from the Founder Bento */}
            <div className="lg:col-span-7 glass-surface rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#8A6D22] dark:text-[#C9A84C]">
                    <Quote className="h-3.5 w-3.5" />
                    <span>OFFICIAL MESSAGE FROM THE FOUNDER</span>
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-cyan-700 dark:text-cyan-400">
                    Knowledge Without Limits
                  </span>
                </div>

                <blockquote className="rounded-xl border border-[#C9A84C]/35 bg-amber-500/8 dark:bg-[#C9A84C]/8 p-5 font-serif-display text-lg sm:text-xl leading-relaxed text-slate-950 dark:text-[#E8ECF3]">
                  “{FOUNDER_MESSAGE_QUOTE}”
                  <footer className="mt-3 text-xs font-sans font-semibold text-[#8A6D22] dark:text-[#C9A84C]">
                    — {siteSettings.founderName} · {siteSettings.founderTitle}
                  </footer>
                </blockquote>

                <div className="space-y-2">
                  <p
                    className={`text-sm leading-relaxed text-slate-600 dark:text-[#9AA6B8] whitespace-pre-line ${
                      showFullBio ? '' : 'line-clamp-3'
                    }`}
                  >
                    {siteSettings.founderBio}
                  </p>
                  <button
                    type="button"
                    aria-expanded={showFullBio}
                    onClick={() => setShowFullBio((prev) => !prev)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:underline"
                  >
                    <span>{showFullBio ? 'Show less' : 'Read full biography'}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${
                        showFullBio ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <button
                    type="button"
                    aria-expanded={showFullMessage}
                    onClick={() => setShowFullMessage((prev) => !prev)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 dark:text-[#C9A84C] hover:underline"
                  >
                    <span>
                      {showFullMessage
                        ? 'Hide full founder message'
                        : "Read the Founder's Full Message"}
                    </span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${
                        showFullMessage ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {showFullMessage && (
                    <div className="mt-3 rounded-xl border border-[#C9A84C]/35 bg-amber-500/8 dark:bg-[#C9A84C]/10 p-4 text-sm leading-relaxed text-slate-800 dark:text-[#E8ECF3] whitespace-pre-line font-serif-display">
                      {FOUNDER_FULL_MESSAGE}
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => navigate('promotion')}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 dark:bg-cyan-500 dark:hover:bg-cyan-400 px-4 py-2 text-xs font-semibold text-white dark:text-slate-950 transition-colors"
                >
                  <span>Marketing Flier &amp; Sponsors</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('foundation')}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-300 dark:border-white/15 bg-white/75 dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10 px-4 py-2 text-xs font-semibold text-slate-800 dark:text-[#E8ECF3] transition-colors"
                >
                  <span>Explore Six Courses</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('portal')}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 px-4 py-2 text-xs font-semibold text-emerald-800 dark:text-[#00FF66] transition-colors"
                >
                  <span>Student Portal</span>
                </button>
              </div>
            </div>

            {/* Interactive Portrait Stack / Cube */}
            <div className="lg:col-span-5 glass-surface rounded-2xl p-5 flex flex-col justify-center">
              <FounderGallery
                items={founderGallery}
                mode={siteSettings.founderGalleryMode}
              />
            </div>
          </div>
        </section>
      )}

      {/* Category 2: Dedicated Four-Exhibit Exhibition with Individual Write-Ups */}
      {(category === 'all' || category === 'exhibits') && (
        <section className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#8A6D22] dark:text-[#C9A84C]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>02 · DOCUMENTED FOUNDER EXHIBITION</span>
              </p>
              <h2 className="mt-1 font-serif-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-[#E8ECF3]">
                Four Portraits &amp; Foundational Essays
              </h2>
            </div>
            <p className="max-w-md text-xs sm:text-sm text-slate-600 dark:text-[#9AA6B8] leading-relaxed">
              Each official image carries its own dedicated write-up explaining the
              philosophy, international backing, and systems discipline behind DIAS.
            </p>
          </div>

          <div className="space-y-6">
            {FOUNDER_EXHIBITS.map((exhibit, index) => {
              const isPoster =
                exhibit.id === 'founder-exhibit-flier' ||
                exhibit.id === 'founder-exhibit-morning';
              const flipOnDesktop = index % 2 === 1;

              return (
                <article
                  key={exhibit.id}
                  className="glass-surface rounded-2xl p-5 sm:p-7"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    {/* Visual Panel */}
                    <div
                      className={`lg:col-span-5 ${
                        flipOnDesktop ? 'lg:order-2' : ''
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveExhibit(exhibit)}
                        aria-label={`Inspect ${exhibit.title}`}
                        className="group relative block w-full overflow-hidden rounded-2xl border border-slate-200/80 dark:border-white/15 bg-[#071426] p-2 shadow-lg"
                      >
                        <img
                          src={exhibit.imageUrl}
                          alt={exhibit.title}
                          referrerPolicy="no-referrer"
                          className={`w-full rounded-xl transition-transform duration-300 group-hover:scale-[1.015] ${
                            isPoster
                              ? 'h-auto max-h-[420px] object-contain mx-auto'
                              : 'h-[320px] sm:h-[360px] object-cover object-top'
                          }`}
                        />
                        <div className="mt-2 flex items-center justify-between px-2 pb-1 text-[11px] font-mono text-slate-300">
                          <span className="truncate">{exhibit.roleLabel}</span>
                          <span className="inline-flex items-center gap-1 text-cyan-300 shrink-0">
                            <Expand className="h-3 w-3" />
                            <span>Enlarge</span>
                          </span>
                        </div>
                      </button>
                    </div>

                    {/* Dedicated Multi-Paragraph Write-Up */}
                    <div
                      className={`lg:col-span-7 space-y-4 ${
                        flipOnDesktop ? 'lg:order-1' : ''
                      }`}
                    >
                      <div className="space-y-1.5">
                        <p className="font-mono text-xs font-semibold text-cyan-700 dark:text-[#00FF66]">
                          {exhibit.roleLabel}
                        </p>
                        <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-[#E8ECF3]">
                          {exhibit.title}
                        </h3>
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {exhibit.caption}
                        </p>
                      </div>

                      {exhibit.quoteText && (
                        <blockquote className="rounded-xl border border-[#C9A84C]/35 bg-amber-500/8 dark:bg-[#C9A84C]/8 p-4 text-xs sm:text-sm italic leading-relaxed text-slate-900 dark:text-slate-100">
                          “{exhibit.quoteText}”
                        </blockquote>
                      )}

                      <div className="space-y-3 text-sm leading-relaxed text-slate-700 dark:text-[#CBD5E1]">
                        {exhibit.writeupParagraphs.map((paragraph, pIdx) => (
                          <p key={pIdx}>{paragraph}</p>
                        ))}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-slate-200/80 dark:border-white/10">
                        {exhibit.highlights.map((item) => (
                          <div
                            key={item}
                            className="flex items-start gap-2 rounded-xl border border-slate-200/70 dark:border-white/10 bg-white/60 dark:bg-white/5 p-3 text-xs text-slate-700 dark:text-slate-200"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-[#00FF66] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Category 3: International Institutional Charter & Authorised Practice */}
      {(category === 'all' || category === 'institution') && (
        <section className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
          {/* International Backing Bento */}
          <div className="glass-surface rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-semibold text-cyan-700 dark:text-[#00FF66]">
                <Building2 className="h-3.5 w-3.5" />
                <span>DIAS FOUNDATION · {courses[0]?.code ?? 'CS101'}–{courses[courses.length - 1]?.code ?? 'CS106'}</span>
              </div>
              <h2 className="font-serif-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-[#E8ECF3]">
                International Founding Bodies, Corporate Sponsorship &amp; Practice Standards
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-xl border border-[#C9A84C]/30 bg-amber-500/8 dark:bg-[#C9A84C]/8 p-5 space-y-2">
                <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#8A6D22] dark:text-[#C9A84C]">
                  <Globe2 className="h-4 w-4" />
                  <span>Founded by International Bodies</span>
                </p>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  {siteSettings.internationalFoundingNote}
                </p>
              </div>
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/8 dark:bg-[#020503]/70 p-5 space-y-2">
                <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-700 dark:text-[#00FF66]">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Sponsored by International Companies</span>
                </p>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  {siteSettings.internationalSponsorNote}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-200/80 dark:border-white/10">
              <div className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-white/5 p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-cyan-700 dark:text-cyan-400">
                  <Compass className="h-4 w-4 shrink-0" />
                  <span>Systems-Thinking Method</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-[#9AA6B8] leading-relaxed">
                  Operating system layers, packet paths, and logging built from first
                  principles.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-white/5 p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-[#00FF66]">
                  <CalendarClock className="h-4 w-4 shrink-0" />
                  <span>MWF Independent Cadence</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-[#9AA6B8] leading-relaxed">
                  Monday readings, Wednesday labs, and Friday five-part notes with
                  zero live-class scheduling conflict.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-white/5 p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-sky-700 dark:text-sky-400">
                  <Smartphone className="h-4 w-4 shrink-0" />
                  <span>In-App Verified Curriculum</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-[#9AA6B8] leading-relaxed">
                  Protected structured lessons remain exclusively readable inside the
                  Portal with synced progress across mobile and desktop.
                </p>
              </div>
            </div>
          </div>

          {/* Authorised Practice Principles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {SAFETY_PRINCIPLES.map((item) => {
              const expanded = Boolean(expandedPrinciples[item.id]);
              return (
                <div
                  key={item.id}
                  className="arch-surface rounded-2xl p-6 space-y-2.5 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-semibold text-slate-950 dark:text-[#E8ECF3]">
                      <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-[#00FF66] shrink-0" />
                      <span>{item.title}</span>
                    </div>
                    <p className="text-xs font-medium text-cyan-700 dark:text-cyan-400">
                      {item.summary}
                    </p>
                    {expanded && (
                      <p className="pt-2 border-t border-slate-200/70 dark:border-white/10 text-sm leading-relaxed text-slate-600 dark:text-[#9AA6B8]">
                        {item.detail}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() =>
                      setExpandedPrinciples((prev) => ({
                        ...prev,
                        [item.id]: !prev[item.id],
                      }))
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:underline self-start pt-1"
                  >
                    <span>{expanded ? 'Hide details' : 'Read more'}</span>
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

      {/* Fullscreen Exhibit Inspector Modal */}
      {activeExhibit && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeExhibit.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-md p-4"
          onClick={() => setActiveExhibit(null)}
        >
          <div
            className="relative max-w-3xl w-full rounded-2xl border border-[#C9A84C]/35 bg-[#071426] p-4 shadow-2xl space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="font-mono text-[11px] font-semibold text-[#C9A84C]">
                  {activeExhibit.roleLabel}
                </p>
                <p className="text-sm font-bold text-white truncate">
                  {activeExhibit.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveExhibit(null)}
                aria-label="Close exhibit viewer"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img
              src={activeExhibit.imageUrl}
              alt={activeExhibit.title}
              referrerPolicy="no-referrer"
              className="w-full max-h-[75vh] object-contain rounded-xl mx-auto bg-black/30"
            />
          </div>
        </div>
      )}
    </div>
  );
}
