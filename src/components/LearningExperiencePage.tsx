import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Laptop,
  MessageSquare,
  Radio,
  Shield,
  Smartphone,
  Terminal,
} from 'lucide-react';
import { useState } from 'react';
import { useStudy } from '../context/StudyContext';
import { MWF_RHYTHM_GUIDE, SAFETY_PRINCIPLES } from '../data/curriculum';
import { StudyDayKey } from '../types/programme';

type ExperienceCategory = 'all' | 'rhythm' | 'devices' | 'community';

const DAYS: StudyDayKey[] = ['monday', 'wednesday', 'friday'];

const SUPPORTED_ENVIRONMENT_CARDS: {
  device: string;
  role: string;
  steps: string[];
}[] = [
  {
    device: 'Android Phone (Termux)',
    role: 'Primary portable Linux shell for learners studying on Android without a laptop.',
    steps: [
      'Install Termux from F-Droid or official GitHub releases (avoid outdated Play Store builds).',
      'Run pkg update && pkg upgrade, then install python, git, openssh, and dnsutils.',
      'Practice all exercises strictly inside Termux local user space with zero root access required.',
    ],
  },
  {
    device: 'Desktop / Laptop (Linux, macOS, or Windows WSL)',
    role: 'Full workstation environment for Python automation, network diagnostics, and isolated VMs.',
    steps: [
      'Use a native Ubuntu/Debian shell, macOS terminal, or Windows Terminal with WSL 2.',
      'Isolate lab files inside dedicated project folders or personal snapshots.',
      'Keep loopback checks and text processing scripts scoped strictly to sample files.',
    ],
  },
  {
    device: 'Browser & Sandbox Targets (OverTheWire Bandit)',
    role: 'Pre-approved beginner Linux command drills complementary to CS101–CS106 labs.',
    steps: [
      'Connect via OpenSSH from either Termux or Desktop to authorised sandbox challenges.',
      'Never probe or scan third-party websites, university systems, or unapproved servers.',
      'Document observed command outputs accurately for your Friday five-part submission.',
    ],
  },
];

export function LearningExperiencePage() {
  const { siteSettings, isApprovedLearner, navigate } = useStudy();
  const [category, setCategory] = useState<ExperienceCategory>('all');
  const [selectedDay, setSelectedDay] = useState<StudyDayKey>('monday');
  const [expandedDevices, setExpandedDevices] = useState<Record<string, boolean>>({});
  const [showAllSafety, setShowAllSafety] = useState(false);

  const activeDayInfo = MWF_RHYTHM_GUIDE[selectedDay];

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
        {/* Hero / Header */}
        <div className="glass-surface rounded-2xl p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs font-semibold text-cyan-700 dark:text-[#00FF66]">
              03. LEARNING EXPERIENCE &amp; STUDY ARCHITECTURE
            </p>
            <h1 className="font-serif-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
              How Independent Study Works at DIAS Foundation
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Study runs asynchronously on a Monday, Wednesday, and Friday rhythm
              with zero fixed live lectures—using Android Termux or desktop shells.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('portal')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 dark:bg-[#00FF66] dark:hover:bg-[#10B981] px-4 text-xs sm:text-sm font-semibold text-white dark:text-[#020503]"
            >
              <span>
                {isApprovedLearner
                  ? 'Enter Learning Environment'
                  : 'Open Student Portal'}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate('enquiries')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 dark:border-white/15 px-4 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-white/10"
            >
              <span>Course Enquiries</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter learning experience sections"
          className="glass-surface inline-flex flex-wrap items-center gap-1.5 rounded-xl p-1"
        >
          {(
            [
              { id: 'all', label: 'All Categories (3)' },
              { id: 'rhythm', label: '01 · Mon / Wed / Fri Rhythm' },
              { id: 'devices', label: '02 · Supported Devices' },
              { id: 'community', label: '03 · Boundaries & ETHQ' },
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

        {/* Category 1: MWF Study Rhythm (Interactive Single-Panel Selector) */}
        {(category === 'all' || category === 'rhythm') && (
          <div className="arch-surface rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-700 dark:text-[#00FF66]">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>01 · MONDAY · WEDNESDAY · FRIDAY RHYTHM</span>
                </p>
                <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">
                  Weekly Study Cadence (No Live Lectures)
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('foundation')}
                className="text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:underline"
              >
                Explore CS101–CS106 Sequence →
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {DAYS.map((day) => {
                const info = MWF_RHYTHM_GUIDE[day];
                const isSelected = selectedDay === day;
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => setSelectedDay(day)}
                    className={`rounded-xl border px-3.5 py-3 text-left transition-colors ${
                      isSelected
                        ? 'border-cyan-500 bg-cyan-500/12 text-slate-950 dark:text-white'
                        : 'border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-white/10'
                    }`}
                  >
                    <span className="block font-mono text-xs font-bold text-cyan-700 dark:text-cyan-400">
                      {info.dayLabel.toUpperCase()}
                    </span>
                    <span className="mt-0.5 block text-xs font-semibold truncate">
                      {info.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/80 dark:bg-white/5 p-5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-base sm:text-lg font-bold text-slate-950 dark:text-white">
                  {activeDayInfo.dayLabel}: {activeDayInfo.phaseTitle}
                </h3>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {activeDayInfo.suggestedMinutes}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-200">
                {activeDayInfo.guidance}
              </p>
            </div>
          </div>
        )}

        {/* Category 2: Supported Devices Matrix with Expandable Subcategories */}
        {(category === 'all' || category === 'devices') && (
          <div className="space-y-5">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-cyan-700 dark:text-cyan-400">
                <Smartphone className="h-3.5 w-3.5" />
                <span>02 · SUPPORTED STUDY ENVIRONMENTS</span>
              </p>
              <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">
                Android Termux or Desktop Terminal Setup
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {SUPPORTED_ENVIRONMENT_CARDS.map((card) => {
                const showSteps = Boolean(expandedDevices[card.device]);
                return (
                  <div
                    key={card.device}
                    className="glass-surface rounded-2xl p-6 space-y-3 flex flex-col justify-between"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2 font-display text-base font-bold text-slate-950 dark:text-white">
                        {card.device.toLowerCase().includes('android') ? (
                          <Smartphone className="h-4 w-4 text-emerald-600 dark:text-[#00FF66] shrink-0" />
                        ) : card.device.toLowerCase().includes('windows') ||
                          card.device.toLowerCase().includes('desktop') ? (
                          <Laptop className="h-4 w-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
                        ) : (
                          <Terminal className="h-4 w-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
                        )}
                        <span>{card.device}</span>
                      </div>
                      <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {card.role}
                      </p>

                      {showSteps && (
                        <ul className="space-y-2 pt-2 border-t border-slate-200/70 dark:border-white/10 text-xs text-slate-700 dark:text-slate-200">
                          {card.steps.map((s) => (
                            <li key={s} className="flex items-start gap-2">
                              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-[#00FF66] shrink-0 mt-0.5" />
                              <span>{s}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <button
                      type="button"
                      aria-expanded={showSteps}
                      onClick={() =>
                        setExpandedDevices((prev) => ({
                          ...prev,
                          [card.device]: !prev[card.device],
                        }))
                      }
                      className="inline-flex items-center gap-1 pt-2 text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:underline self-start"
                    >
                      <span>
                        {showSteps
                          ? 'Hide setup steps'
                          : `Explore setup steps (${card.steps.length})`}
                      </span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${
                          showSteps ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Category 3: Authorised Practice Boundaries & ETHQ Community */}
        {(category === 'all' || category === 'community') && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-6 glass-surface rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-display text-lg font-bold text-slate-950 dark:text-white">
                  <Shield className="h-5 w-5 text-emerald-600 dark:text-[#00FF66] shrink-0" />
                  <span>Authorised Practical Boundaries</span>
                </div>
                <button
                  type="button"
                  aria-expanded={showAllSafety}
                  onClick={() => setShowAllSafety((prev) => !prev)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:underline"
                >
                  <span>
                    {showAllSafety
                      ? 'Show fewer'
                      : `Explore all (${SAFETY_PRINCIPLES.length})`}
                  </span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${
                      showAllSafety ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>
              <div className="space-y-3">
                {(showAllSafety
                  ? SAFETY_PRINCIPLES
                  : SAFETY_PRINCIPLES.slice(0, 2)
                ).map((sp) => (
                  <div
                    key={sp.title}
                    className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/5 p-4 text-xs space-y-1"
                  >
                    <p className="font-semibold text-slate-950 dark:text-white">
                      {sp.title}
                    </p>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      {sp.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-surface rounded-2xl p-6 space-y-4 border border-emerald-500/30 dark:border-[#00FF66]/20 lg:col-span-6 flex flex-col justify-between">
              <div className="space-y-3">
                <p className="font-mono text-xs font-semibold text-emerald-700 dark:text-[#00FF66]">
                  ASSOCIATED COMMUNITY · SEPARATE FROM DIAS INSTITUTION BRANDING
                </p>
                <h2 className="font-display text-xl font-bold text-slate-950 dark:text-[#E8ECF3]">
                  Elite Terminal HQ (ETHQ) Student Community
                </h2>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-[#9AA6B8]">
                  {siteSettings.relationshipStatement}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-white/5 p-3.5 text-xs space-y-1">
                    <div className="flex items-center gap-1.5 font-semibold text-cyan-700 dark:text-cyan-300">
                      <MessageSquare className="h-3.5 w-3.5" />
                      <span>ETHQ Discord Classroom</span>
                    </div>
                    <p className="text-slate-600 dark:text-[#9AA6B8]">
                      Organised study channels for CS101–CS106 discussions,
                      approved resource notices, and 5-part lab summaries.
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-white/5 p-3.5 text-xs space-y-1">
                    <div className="flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-[#00FF66]">
                      <Radio className="h-3.5 w-3.5" />
                      <span>ETHQ WhatsApp Updates</span>
                    </div>
                    <p className="text-slate-600 dark:text-[#9AA6B8]">
                      Lightweight MWF cadence reminders and study announcements
                      supporting asynchronous consistency.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-3 border-t border-slate-200/80 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => navigate('enquiries')}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 dark:bg-cyan-500 dark:hover:bg-cyan-400 px-4 text-xs font-semibold text-white dark:text-slate-950"
                >
                  <span>Enrolment &amp; Community Invites</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('discover')}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-300 dark:border-white/15 px-4 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/10"
                >
                  <span>Explore Visual Demos</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
