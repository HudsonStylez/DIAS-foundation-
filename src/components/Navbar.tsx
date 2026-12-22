import { Lock, Menu, Moon, ShieldCheck, Sun, Sunrise, Search, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useStudy } from '../context/StudyContext';
import { PageId, PortalTabId } from '../types/programme';
import { DiasLogoMark } from './DiasLogoMark';
import { JadaiStudiosMark } from './JadaiStudiosMark';
import { UserAvatar } from './UserAvatar';

const THEME_PROMPT_DISMISSED_KEY = 'dias_theme_prompt_dismissed_v1';

const NAV_ITEMS: { page: PageId; label: string }[] = [
  { page: 'home', label: 'Home' },
  { page: 'foundation', label: 'Foundation' },
  { page: 'experience', label: 'Learning Experience' },
  { page: 'discover', label: 'Discover' },
  { page: 'enquiries', label: 'Enquiries' },
];

export function Navbar() {
  const {
    page,
    portalTab,
    navigate,
    isAdmin,
    isApprovedLearner,
    user,
    resolvedUserEmail,
    learnerProfile,
    theme,
    cycleTheme,
    setThemeMode,
  } = useStudy();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showComfortPrompt, setShowComfortPrompt] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(THEME_PROMPT_DISMISSED_KEY) !== '1') {
        setShowComfortPrompt(true);
      }
    } catch {
      setShowComfortPrompt(true);
    }
  }, []);

  const dismissComfortPrompt = () => {
    setShowComfortPrompt(false);
    try {
      window.localStorage.setItem(THEME_PROMPT_DISMISSED_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  };

  const handleThemeCycle = () => {
    cycleTheme();
    dismissComfortPrompt();
  };

  const handleNavigate = (target: PageId, tab?: PortalTabId) => {
    setMobileOpen(false);
    navigate(target, null, tab);
  };

  const userDisplayLabel =
    learnerProfile?.handle || user?.displayName || resolvedUserEmail || user?.email || '';

  const nextThemeLabel =
    theme === 'light'
      ? 'Dark Obsidian'
      : theme === 'dark'
      ? 'Sunrise Vignette'
      : 'Luminous Light';

  const currentThemeTitle =
    theme === 'light'
      ? 'Light Display'
      : theme === 'dark'
      ? 'Dark Display'
      : 'Sunrise Vignette Display';

  const renderThemeIcon = () => {
    if (theme === 'dark') {
      return <Moon className="h-4 w-4 text-[#00FF66] transition-transform duration-300 group-hover:rotate-12" />;
    }
    if (theme === 'vignette') {
      return <Sunrise className="h-4 w-4 text-amber-300 transition-transform duration-300 group-hover:scale-110" />;
    }
    return <Sun className="h-4 w-4 text-amber-600 transition-transform duration-300 group-hover:rotate-45" />;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-[#10B981]/20 bg-white/75 dark:bg-[#05070D]/74 backdrop-blur-xl transition-colors duration-300">
      <div className="mx-auto flex h-14 md:h-16 max-w-6xl items-center justify-between gap-3 sm:gap-5 px-4 sm:px-6">
        {/* Zone 1: DIAS Foundation HD Crest & Wordmark */}
        <div className="flex items-center min-w-0 shrink-0">
          <button
            type="button"
            onClick={() => handleNavigate('home')}
            className="text-slate-950 dark:text-[#E8ECF3] whitespace-nowrap shrink-0 text-left hover:text-cyan-700 dark:hover:text-[#00FF66] transition-colors"
          >
            <DiasLogoMark variant="navbar" />
          </button>
        </div>

        {/* Zone 2: Concise single-line links + signed-in Resources shortcut */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-4 text-sm font-medium text-slate-600 dark:text-[#9AA6B8]"
        >
          {NAV_ITEMS.map((item) => {
            const active = page === item.page;
            return (
              <button
                key={item.page}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => handleNavigate(item.page)}
                className={`relative whitespace-nowrap shrink-0 min-h-[36px] px-2 py-1 rounded-lg transition-colors duration-150 motion-quick ${
                  active
                    ? 'text-cyan-700 dark:text-[#00FF66] font-semibold bg-cyan-500/10 dark:bg-[#00FF66]/8'
                    : 'hover:text-slate-950 dark:hover:text-[#E8ECF3] hover:bg-slate-900/5 dark:hover:bg-white/5'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute left-2 right-2 -bottom-0.5 h-0.5 rounded-full bg-cyan-500 dark:bg-[#00FF66] opacity-70" />
                )}
              </button>
            );
          })}
          {/* Inline Portal Search */}
          <div className="relative w-48">
            <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search courses, RSS, or knowledge..."
              className="pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-[#0A0F13]/70 text-xs sm:text-sm font-medium placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-colors"
              aria-label="Global search"
            />
          </div>

          {user && (
            <button
              type="button"
              aria-current={page === 'portal' && portalTab === 'knowledge' ? 'page' : undefined}
              onClick={() => handleNavigate('portal', 'knowledge')}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors duration-150 ${
                page === 'portal' && portalTab === 'knowledge'
                  ? 'text-cyan-700 dark:text-[#00FF66] font-semibold underline underline-offset-4 decoration-cyan-500 dark:decoration-[#00FF66]'
                  : 'text-emerald-700 dark:text-emerald-300 hover:text-emerald-900 dark:hover:text-[#00FF66] hover:underline underline-offset-4 decoration-emerald-500'
              }`}
            >
              Resources
            </button>
          )}
        </nav>

        {/* Zone 3: Highlighted Icon-Only Display Switcher + Admin Studio + Student Portal + Mobile Menu */}
        <div className="relative flex items-center gap-2 shrink-0">
          {/* Animated Icon-Only Theme Switcher (Light -> Dark -> Sunrise Vignette) */}
          <div className="relative">
            <button
              type="button"
              onClick={handleThemeCycle}
              title={`${currentThemeTitle} — Click to switch to ${nextThemeLabel}`}
              aria-label={`${currentThemeTitle}. Switch display mode to ${nextThemeLabel}`}
              className={`group relative inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-300 shrink-0 ${
                theme === 'vignette'
                  ? 'border-amber-400/75 bg-gradient-to-br from-amber-500/25 via-slate-900/90 to-emerald-500/20 shadow-[0_0_18px_-3px_rgba(245,158,11,0.55)]'
                  : theme === 'dark'
                  ? 'border-[#00FF66]/65 bg-[#06120B]/90 shadow-[0_0_16px_-3px_rgba(0,255,102,0.45)] hover:border-[#00FF66]'
                  : 'border-amber-500/60 bg-gradient-to-br from-amber-50 via-white to-cyan-50 shadow-[0_0_14px_-3px_rgba(245,158,11,0.45)] hover:border-cyan-500'
              }`}
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute -inset-0.5 rounded-xl border opacity-60 animate-pulse ${
                  theme === 'vignette'
                    ? 'border-amber-400/60'
                    : theme === 'dark'
                    ? 'border-[#00FF66]/55'
                    : 'border-amber-400/55'
                }`}
              />
              {renderThemeIcon()}
            </button>

            {/* Friendly Dismissible Display-Comfort Prompt */}
            {showComfortPrompt && (
              <div
                role="dialog"
                aria-label="Display theme comfort suggestion"
                className="absolute right-0 top-12 z-50 w-64 rounded-2xl glass-surface-elevated p-3.5 text-left shadow-xl border border-amber-500/40 dark:border-amber-400/35"
              >
              <div className="flex items-start justify-between gap-2">
                <p className="text-[11px] font-semibold text-slate-950 dark:text-amber-200 leading-normal">
                  Not comfy with this display?
                </p>
                <button
                  type="button"
                  onClick={dismissComfortPrompt}
                  aria-label="Dismiss display comfort prompt"
                  className="rounded-md p-0.5 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                Switch smoothly anytime between Light, Dark, or the dual-blend Sunrise Vignette.
              </p>
              <div className="mt-2.5 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setThemeMode('light');
                    dismissComfortPrompt();
                  }}
                  title="Light"
                  aria-label="Choose Light display"
                  className={`flex-1 inline-flex h-8 items-center justify-center rounded-lg border text-xs transition-colors ${
                    theme === 'light'
                      ? 'border-amber-500 bg-amber-500/15 text-amber-800 dark:text-amber-200'
                      : 'border-slate-200 dark:border-white/15 hover:bg-slate-100 dark:hover:bg-white/10'
                  }`}
                >
                  <Sun className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setThemeMode('dark');
                    dismissComfortPrompt();
                  }}
                  title="Dark"
                  aria-label="Choose Dark display"
                  className={`flex-1 inline-flex h-8 items-center justify-center rounded-lg border text-xs transition-colors ${
                    theme === 'dark'
                      ? 'border-[#00FF66] bg-[#00FF66]/15 text-emerald-800 dark:text-[#00FF66]'
                      : 'border-slate-200 dark:border-white/15 hover:bg-slate-100 dark:hover:bg-white/10'
                  }`}
                >
                  <Moon className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setThemeMode('vignette');
                    dismissComfortPrompt();
                  }}
                  title="Sunrise Vignette"
                  aria-label="Choose Sunrise Vignette display"
                  className={`flex-1 inline-flex h-8 items-center justify-center rounded-lg border text-xs transition-colors ${
                    theme === 'vignette'
                      ? 'border-amber-400 bg-amber-500/20 text-amber-700 dark:text-amber-300'
                      : 'border-slate-200 dark:border-white/15 hover:bg-slate-100 dark:hover:bg-white/10'
                  }`}
                >
                  <Sunrise className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            )}
          </div>

          {isAdmin && (
            <button
              type="button"
              onClick={() => handleNavigate('admin')}
              className={`hidden sm:inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 border ${
                page === 'admin'
                  ? 'border-[#00FF66] bg-[#00FF66] text-[#020503]'
                  : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-[#00FF66] hover:bg-emerald-500/20'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
              <span>Admin Studio</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => handleNavigate('portal')}
            aria-label={
              user
                ? `Open Student Portal (${userDisplayLabel})`
                : 'Open Student Portal'
            }
            className={`hidden sm:inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
              page === 'portal'
                ? 'bg-[#00FF66] text-[#020503]'
                : 'bg-cyan-600 hover:bg-cyan-500 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-slate-950'
            }`}
          >
            {user ? (
              <UserAvatar
                photoURL={user.photoURL}
                name={userDisplayLabel}
                email={resolvedUserEmail || user.email}
                size="xs"
                showOnlineDot={isApprovedLearner}
              />
            ) : (
              !isApprovedLearner && <Lock className="h-3.5 w-3.5 shrink-0" />
            )}
            <span>Student Portal</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 text-slate-700 dark:text-[#E8ECF3] hover:bg-slate-200/60 dark:hover:bg-white/10 transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200/80 dark:border-[#10B981]/20 bg-white/90 dark:bg-[#05070D]/92 backdrop-blur-xl px-4 py-3">
          <div className="mb-2 flex items-center justify-between px-3 py-1.5 text-[11px] text-slate-500 dark:text-[#9AA6B8]">
            <span>Design &amp; engineering</span>
            <JadaiStudiosMark variant="compact" />
          </div>
          {user && (
            <div className="mb-2 flex items-center gap-2.5 rounded-xl border border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-white/5 px-3 py-2">
              <UserAvatar
                photoURL={user.photoURL}
                name={userDisplayLabel}
                email={user.email}
                size="sm"
                showOnlineDot={isApprovedLearner}
              />
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-slate-900 dark:text-white">
                  {userDisplayLabel}
                </p>
                <p className="truncate font-mono text-[10px] text-slate-500 dark:text-slate-400">
                  {isApprovedLearner
                    ? 'Verified · Multi-Device Sync'
                    : 'Submitted · Pending Verification'}
                </p>
              </div>
            </div>
          )}
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = page === item.page;
              return (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => handleNavigate(item.page)}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-left text-sm font-medium transition-colors ${
                    active
                      ? 'bg-emerald-500/15 text-emerald-800 dark:text-[#00FF66] font-semibold'
                      : 'text-slate-800 dark:text-[#E8ECF3] hover:bg-slate-200/60 dark:hover:bg-white/10'
                  }`}
                >
                  {item.label}
              </button>
            );
          })}
          {user && (
              <button
                type="button"
                onClick={() => handleNavigate('portal', 'knowledge')}
                className={`flex min-h-[44px] items-center rounded-lg px-3 text-left text-sm font-medium transition-colors ${
                  page === 'portal' && portalTab === 'knowledge'
                    ? 'bg-emerald-500/15 text-emerald-800 dark:text-[#00FF66] font-semibold'
                    : 'text-emerald-700 dark:text-emerald-300 hover:bg-slate-200/60 dark:hover:bg-white/10'
                }`}
              >
                Resources
              </button>
            )}
            {isAdmin && (
              <button
                type="button"
                onClick={() => handleNavigate('admin')}
                className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-4 py-2 text-sm font-semibold text-emerald-800 dark:text-[#00FF66]"
              >
                <ShieldCheck className="h-4 w-4 shrink-0" />
                <span>Admin Studio</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => handleNavigate('portal')}
              className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-cyan-600 dark:bg-cyan-500 px-4 py-2 text-sm font-semibold text-white dark:text-slate-950"
            >
              {user ? (
                <UserAvatar
                  photoURL={user.photoURL}
                  name={userDisplayLabel}
                  email={resolvedUserEmail || user.email}
                  size="xs"
                  showOnlineDot={isApprovedLearner}
                />
              ) : (
                !isApprovedLearner && <Lock className="h-3.5 w-3.5 shrink-0" />
              )}
              <span>Student Portal</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
