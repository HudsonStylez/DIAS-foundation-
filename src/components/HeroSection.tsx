import {
  ArrowRight,
  ChevronDown,
  Compass,
  Gauge,
  Globe2,
  Laptop,
  LogIn,
  RefreshCw,
  ShieldCheck,
  Building2,
} from 'lucide-react';
import { useState } from 'react';
import { useStudy } from '../context/StudyContext';
import { DiasLogoMark } from './DiasLogoMark';
import { InteractiveTerminal } from './InteractiveTerminal';
import { StudyHintBulb } from './StudyHintBulb';
import { UserAvatar } from './UserAvatar';

export function HeroSection() {
  const {
    liteMode,
    toggleLiteMode,
    siteSettings,
    user,
    resolvedUserEmail,
    isAdmin,
    learnerProfile,
    isApprovedLearner,
    activeCourseCode,
    activeModuleIndex,
    lastActiveDevice,
    totalMilestonesProgress,
    signInWithGoogle,
    switchGoogleAccount,
    navigate,
  } = useStudy();
  const [showScopeDetails, setShowScopeDetails] = useState(false);

  const userDisplayLabel =
    learnerProfile?.handle ||
    user?.displayName ||
    resolvedUserEmail ||
    user?.email ||
    '';
  const accountEmail = resolvedUserEmail || user?.email || '';

  return (
    <section id="programme" className="pt-8 pb-8 sm:pt-10 sm:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-5">
        {/* Hero Institute Identity & Comfort Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 dark:border-[#10B981]/20 pb-3.5">
          <div className="flex flex-wrap items-center gap-3">
            <DiasLogoMark variant="full" />
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <StudyHintBulb category="course" label="Study Tip" />
            <button
              type="button"
              onClick={toggleLiteMode}
              aria-pressed={liteMode}
              title="Reduces blur, matrix animation, and 3D transitions for low-powered Android devices"
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                liteMode
                  ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-800 dark:text-[#00FF66]'
                  : 'border-slate-200 dark:border-white/12 bg-white/85 dark:bg-[#0A0F13]/80 text-slate-700 dark:text-[#E8ECF3] hover:bg-white dark:hover:bg-[#101820]'
              }`}
            >
              <Gauge className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>{liteMode ? 'Matrix Off (Lite)' : 'Performance Mode'}</span>
            </button>
          </div>
        </div>

        {/* Active Account & Cross-Device Sync Bar (Always Active User Presence) */}
        <div className="glass-surface rounded-2xl px-4 py-3 sm:px-5 flex flex-wrap items-center justify-between gap-3">
          {user ? (
            <>
              <div className="flex items-center gap-3 min-w-0">
                <UserAvatar
                  photoURL={user.photoURL}
                  name={userDisplayLabel}
                  email={accountEmail}
                  size="sm"
                  showOnlineDot={isApprovedLearner}
                />
                <div className="min-w-0">
                  <p className="truncate text-xs sm:text-sm font-semibold text-slate-950 dark:text-white">
                    {userDisplayLabel}{' '}
                    {accountEmail && (
                      <span className="font-mono text-[11px] font-normal text-slate-500 dark:text-[#9AA6B8]">
                        · {accountEmail}
                      </span>
                    )}
                  </p>
                  <p className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-emerald-700 dark:text-[#00FF66]">
                    <Laptop className="h-3 w-3 shrink-0" />
                    <span>
                      {isAdmin
                        ? `Verified Faculty Session · Synced via ${lastActiveDevice}`
                        : isApprovedLearner
                        ? `Verified · Auto-Continue ${activeCourseCode} Unit ${
                            activeModuleIndex + 1
                          } (${totalMilestonesProgress.percent}%) · Synced via ${lastActiveDevice}`
                        : 'Submitted · Pending DIAS Verification Review'}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => navigate('admin')}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/12 hover:bg-emerald-500/20 px-3 text-xs font-semibold text-emerald-800 dark:text-[#00FF66] whitespace-nowrap"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>Admin Studio</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => void switchGoogleAccount()}
                  title="Choose a different Gmail account"
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/15 bg-white/80 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 px-3 text-xs font-medium text-slate-700 dark:text-slate-200 whitespace-nowrap"
                >
                  <RefreshCw className="h-3 w-3" />
                  <span>Switch Gmail</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    isApprovedLearner
                      ? navigate('foundation', activeCourseCode)
                      : navigate('portal')
                  }
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 dark:bg-[#00FF66] dark:hover:bg-[#10B981] px-3.5 text-xs font-semibold text-white dark:text-[#020503] whitespace-nowrap"
                >
                  <span>
                    {isApprovedLearner
                      ? `Resume ${activeCourseCode}`
                      : 'View Verification Queue'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-3 min-w-0">
                <UserAvatar
                  name="DIAS Student"
                  size="sm"
                  showOnlineDot={false}
                />
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-semibold text-slate-950 dark:text-white">
                    Cross-Device Student Sync &amp; Verified Course Access
                  </p>
                  <p className="font-mono text-[11px] text-slate-600 dark:text-[#9AA6B8]">
                    Sign in with Gmail to request verification, unlock CS101–CS106 &amp; RSS, and sync progress.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 dark:bg-cyan-500 dark:hover:bg-cyan-400 px-3.5 text-xs font-semibold text-white dark:text-slate-950 whitespace-nowrap shrink-0"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>Sign In with Gmail</span>
              </button>
            </>
          )}
        </div>

        {/* Hero Compact Bento Split */}
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch relative overflow-hidden"
        >
          {/* Subtle Systems-Thinking Overlays */}
          <div className="absolute inset-0 z-0 pointer-events-none systems-grain hud-grid-overlay scanline-layer" />
          {/* Primary DIAS Foundation Institute Hero */}
          <div className="lg:col-span-7 glass-surface rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
            {/* Subtle System-Map Backdrop SVG */}
            <svg
              aria-hidden="true"
              viewBox="0 0 420 220"
              className="pointer-events-none absolute -right-10 -bottom-6 w-72 h-40 opacity-[0.06] dark:opacity-[0.14] text-cyan-700 dark:text-[#00FF66]"
              fill="none"
            >
              <circle cx="80" cy="60" r="20" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="210" cy="40" r="24" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="340" cy="80" r="20" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="150" cy="160" r="22" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="290" cy="170" r="18" stroke="currentColor" strokeWidth="1.5" />
              <line x1="100" y1="56" x2="186" y2="44" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 4" />
              <line x1="234" y1="46" x2="320" y2="75" stroke="currentColor" strokeWidth="1.2" />
              <line x1="205" y1="64" x2="160" y2="140" stroke="currentColor" strokeWidth="1.2" />
              <line x1="172" y1="162" x2="272" y2="170" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" />
              <line x1="330" y1="98" x2="298" y2="154" stroke="currentColor" strokeWidth="1.2" />
            </svg>

            <div className="relative z-10 space-y-4">
              <p className="font-mono text-[11px] sm:text-xs font-semibold text-cyan-700 dark:text-[#00FF66]">
                100% Online · Authorised Local Practice · Mon / Wed / Fri Pace
              </p>

              <h1 className="font-serif-display text-balance text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold tracking-tight leading-[1.08] text-slate-950 dark:text-[#E8ECF3]">
                Understand the System.
                <span className="block bg-gradient-to-r from-cyan-600 to-emerald-500 bg-clip-text text-transparent dark:from-[#00FF66] dark:to-[#14b8a6]">
                  Master the Signal.
                </span>
              </h1>

              {/* Founder Message Teaser CTA */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => navigate('about')}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#C9A84C]/90 hover:bg-[#C9A84C] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#1C1506] transition-all duration-300 shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40"
                >
                  <span>A Dream Greater Than Myself</span>
                  <ChevronDown className="h-3.5 w-3.5 transition-transform duration-300" />
                </button>
              </div>

              <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-slate-700 dark:text-[#E8ECF3]/90 font-medium">
                University-calibre foundational cybersecurity study (CS101–CS106) built
                for Android Termux and laptops, structured into verified in-app lessons.
              </p>

              {/* International Founding & Sponsorship Bento Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="rounded-xl border border-[#C9A84C]/35 bg-amber-500/8 dark:bg-[#C9A84C]/10 p-3 backdrop-blur-sm">
                  <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#8A6D22] dark:text-[#C9A84C]">
                    <Globe2 className="h-3.5 w-3.5 shrink-0" />
                    <span>Founded by International Bodies</span>
                  </p>
                  <p className="mt-1 text-xs text-slate-700 dark:text-[#CBD5E1] leading-snug line-clamp-2">
                    {siteSettings.internationalFoundingNote ||
                      'Cross-border technical curriculum & authorised practice standards.'}
                  </p>
                </div>
                <div className="rounded-xl border border-cyan-500/35 bg-cyan-500/8 dark:bg-cyan-500/10 p-3 backdrop-blur-sm">
                  <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-cyan-800 dark:text-cyan-300">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                    <span>Sponsored by Global Companies</span>
                  </p>
                  <p className="mt-1 text-xs text-slate-700 dark:text-[#CBD5E1] leading-snug line-clamp-2">
                    {siteSettings.internationalSponsorNote ||
                      'Corporate backing keeps rigorous study affordable for every achiever.'}
                  </p>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  aria-expanded={showScopeDetails}
                  onClick={() => setShowScopeDetails((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-700 dark:text-[#00FF66] hover:underline underline-offset-4"
                >
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    {showScopeDetails
                      ? 'Hide authorised study & community scope'
                      : 'Read more about DIAS governance & ETHQ'}
                  </span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${
                      showScopeDetails ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {showScopeDetails && (
                  <div className="mt-3 rounded-xl border border-slate-200 dark:border-[#10B981]/25 bg-white/90 dark:bg-[#020503]/75 backdrop-blur-md p-4 space-y-1.5">
                    <p className="text-xs font-semibold text-emerald-700 dark:text-[#00FF66]">
                      Authorised Learning &amp; Community Boundary
                    </p>
                    <p className="text-xs leading-relaxed text-slate-700 dark:text-[#CBD5E1]">
                      {siteSettings.relationshipStatement} Practical work stays
                      strictly inside self-owned hardware, rootless Termux shells,
                      and explicitly authorised sandboxes.
                    </p>
                  </div>
                )}

                {/* Trust & Authority Strip */}
                <div className="mt-3 flex items-center gap-3 text-xs font-medium text-emerald-600 dark:text-[#00FF66]">
                  <ShieldCheck className="h-3 w-3" /> Certified Secure
                  <ShieldCheck className="h-3 w-3" /> FIPS-aligned
                  <Globe2 className="h-3 w-3" /> Google AI Studio
                  <Building2 className="h-3 w-3" /> Independent Non-Accredited
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-6 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => navigate('portal')}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 dark:bg-cyan-500 dark:hover:bg-cyan-400 px-4 py-2 text-xs sm:text-sm font-semibold text-white dark:text-slate-950 transition-colors whitespace-nowrap shrink-0"
              >
                <Compass className="h-4 w-4" />
                <span>Sign In &amp; Student Portal</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('foundation')}
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 px-4 py-2 text-xs sm:text-sm font-semibold text-emerald-800 dark:text-[#00FF66] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Six Courses (CS101–CS106)</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={() => navigate('promotion')}
                className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-[#C9A84C]/35 bg-[#C9A84C]/10 hover:bg-[#C9A84C]/20 px-3.5 py-2 text-xs font-semibold text-[#8A6D22] dark:text-[#C9A84C] whitespace-nowrap shrink-0"
              >
                Flier &amp; International Backing
              </button>
            </div>
          </div>

          {/* Working Interactive Hacker Workbench Terminal & Dispatch Shell */}
          <div className="lg:col-span-5 flex flex-col">
            <InteractiveTerminal compact />
          </div>
        </div>
      </div>
    </section>
  );
}
