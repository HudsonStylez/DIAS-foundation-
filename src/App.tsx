import { ArrowRight, Globe2, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { AboutFounderPage } from './components/AboutFounderPage';
import { AdminStudioPage } from './components/AdminStudioPage';
import { AdminTerminalModal } from './components/AdminTerminalModal';
import { AmbientStageBackdrop } from './components/AmbientStageBackdrop';
import { CourseDetailPage } from './components/CourseDetailPage';
import { CoursesSection } from './components/CoursesSection';
import { CubeShowcase } from './components/CubeShowcase';
import { DiscoverPage } from './components/DiscoverPage';
import { ErrorBoundary } from './components/ErrorBoundary';
import { EvaluatorsSection } from './components/EvaluatorsSection';
import { FluentSection } from './components/FluentSection';
import { Footer } from './components/Footer';
import { FounderGallery } from './components/FounderGallery';
import { HeroSection } from './components/HeroSection';
import { LearningExperiencePage } from './components/LearningExperiencePage';
import { Navbar } from './components/Navbar';
import { OnboardingSection } from './components/OnboardingSection';
import { PoliciesFaqPage } from './components/PoliciesFaqPage';
import { PromotionPage } from './components/PromotionPage';
import { StudentPortalPage } from './components/StudentPortalPage';
import { StudyProvider, useStudy } from './context/StudyContext';
import { PROMOTION_FLIER_URL } from './data/curriculum';

function HomeMidsectionShowcase() {
  const { courses, isAdmin, navigate, siteSettings, founderGallery } = useStudy();
  const visibleCourseCount = courses.filter(
    (c) => isAdmin || c.publishState !== 'draft'
  ).length;

  const cubeFaces = [
    {
      id: 'cube-courses',
      eyebrow: 'Curriculum Track',
      title: 'Six Foundational Courses',
      metric: `CS101–CS106 (${visibleCourseCount})`,
      summary:
        'A structured progression from Computing, OS & Linux and Networking through Python Automation, Security Operations, Discrete Logic, and Applied Defence.',
      accent: 'sky' as const,
      ctaLabel: 'Browse Foundation',
      onCtaClick: () => navigate('foundation'),
    },
    {
      id: 'cube-mwf',
      eyebrow: 'Study Rhythm',
      title: 'Independent Async Pace',
      metric: 'Mon · Wed · Fri',
      summary:
        'Flexible self-paced study with no scheduled live classes: Monday reading and objectives, Wednesday practical labs, and Friday synthesis reviews.',
      accent: 'emerald' as const,
      ctaLabel: 'Learning Experience',
      onCtaClick: () => navigate('experience'),
    },
    {
      id: 'cube-labs',
      eyebrow: 'Practical Scope',
      title: 'Android & Desktop Safe Labs',
      metric: 'Authorised Only',
      summary:
        'Hands-on terminal drills built for Android Termux and laptops inside isolated local sandboxes and authorised training hosts.',
      accent: 'cyan' as const,
      ctaLabel: 'Open Discover',
      onCtaClick: () => navigate('discover'),
    },
    {
      id: 'cube-portal',
      eyebrow: 'Student Workspace',
      title: 'Student Portal & ETHQ',
      metric: 'Verified Access',
      summary:
        'Approved learners study CS101–CS106 modules in-app with synced multi-device continuation, Knowledge Pack, Termux Command Centre, and RSS.',
      accent: 'amber' as const,
      ctaLabel: 'Open Student Portal',
      onCtaClick: () => navigate('portal'),
    },
  ];

  return (
    <section
      aria-label="What DIAS offers and leadership spotlight"
      className="py-8 sm:py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
        <div className="aurora-divider" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Four Core Pillars */}
          <div className="lg:col-span-6 glass-surface rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="font-mono text-xs font-semibold text-cyan-700 dark:text-[#00FF66]">
                  01 · What DIAS Offers
                </p>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-[#E8ECF3]">
                  Four Core Pillars
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('experience')}
                className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:underline underline-offset-4"
              >
                <span>Study Architecture</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
            <CubeShowcase
              faces={cubeFaces}
              stepLabel="Pillar"
              heightClass="h-[310px] sm:h-[340px]"
              ariaLabel="DIAS Foundation four core pillars showcase"
            />
          </div>

          {/* Founder & Leadership Spotlight */}
          <div className="lg:col-span-6 glass-surface rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#8A6D22] dark:text-[#C9A84C]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>02 · Leadership &amp; Founder</span>
                </p>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-[#E8ECF3]">
                  {siteSettings.founderName}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => navigate('about')}
                className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:underline underline-offset-4"
              >
                <span>Read 4 Founder Essays</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <FounderGallery
              items={founderGallery}
              mode={siteSettings.founderGalleryMode}
            />
          </div>
        </div>

        {/* Sleek Promotion Flier & International Backing Bento Row */}
        <div className="glass-surface rounded-2xl p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          <div className="md:col-span-3">
            <img
              src={PROMOTION_FLIER_URL}
              alt="Official DIAS Foundation Marketing Flier"
              referrerPolicy="no-referrer"
              className="w-full max-h-44 object-contain rounded-xl bg-[#071426] p-1.5 border border-[#C9A84C]/35"
            />
          </div>
          <div className="md:col-span-9 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#8A6D22] dark:text-[#C9A84C]">
                <Globe2 className="h-3.5 w-3.5" />
                <span>INTERNATIONAL BODIES &amp; CORPORATE SPONSORS</span>
              </p>
              <span className="font-mono text-[11px] text-emerald-700 dark:text-[#00FF66]">
                100% Online · Affordable For Everyone
              </span>
            </div>
            <h3 className="font-serif-display text-xl font-bold text-slate-950 dark:text-[#E8ECF3]">
              “In my 60 plus years on this earth, I&apos;ve learned that it&apos;s never too late to learn...”
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-[#CBD5E1] leading-relaxed">
              Explore the official DIAS promotional campaign, international founding bodies,
              and corporate sponsors making rigorous systems education attainable globally.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => navigate('promotion')}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 px-4 text-xs font-semibold text-white"
              >
                <span>Open Marketing &amp; Promotion</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => navigate('about')}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-300 dark:border-white/15 bg-white/60 dark:bg-white/5 px-3.5 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-white dark:hover:bg-white/10"
              >
                <span>Founder Message &amp; Gallery</span>
              </button>
            </div>
          </div>
        </div>

        {/* Categorized Institute Directory Bento Grid */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="font-mono text-xs font-semibold text-emerald-700 dark:text-[#00FF66]">
                03 · Categorized Portal Directory
              </p>
              <h2 className="mt-0.5 font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-950 dark:text-[#E8ECF3]">
                Explore Every Wing of DIAS Foundation
              </h2>
            </div>
            <span className="font-mono text-xs text-slate-500 dark:text-[#9AA6B8]">
              Aligned · Synced · Non-Downloadable Structured Learning
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            {[
              {
                kicker: 'TRACK 01 · CURRICULUM',
                title: 'Foundation (CS101–CS106)',
                desc: 'Six progressive cybersecurity courses, objectives, tools, and structured module checklists.',
                cta: 'Browse Courses',
                target: 'foundation' as const,
                accent: 'text-cyan-700 dark:text-cyan-300',
              },
              {
                kicker: 'TRACK 02 · METHOD',
                title: 'Learning Experience',
                desc: 'Mon/Wed/Fri async cadence, Android Termux setup, authorised rules, and ETHQ community.',
                cta: 'View Rhythm',
                target: 'experience' as const,
                accent: 'text-emerald-700 dark:text-[#00FF66]',
              },
              {
                kicker: 'TRACK 03 · SHOWCASE',
                title: 'Discover & Briefings',
                desc: 'Interactive 8-scene lab demos, systems challenges, and live threat advisory RSS previews.',
                cta: 'Open Discover',
                target: 'discover' as const,
                accent: 'text-[#8A6D22] dark:text-[#C9A84C]',
              },
              {
                kicker: 'TRACK 04 · GOVERNANCE',
                title: 'Enquiries & Trust Policies',
                desc: 'Jadai Studios availability guidance, onboarding readiness cards, FAQ, and trust standards.',
                cta: 'Enquire or Read FAQ',
                target: 'enquiries' as const,
                accent: 'text-violet-700 dark:text-violet-300',
              },
            ].map((item) => (
              <button
                key={item.kicker}
                type="button"
                onClick={() => navigate(item.target)}
                className="arch-surface rounded-2xl p-5 text-left flex flex-col justify-between gap-4 transition-all hover:-translate-y-0.5 hover:border-cyan-500/40"
              >
                <div className="space-y-1.5">
                  <p className={`font-mono text-[10px] font-bold ${item.accent}`}>
                    {item.kicker}
                  </p>
                  <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-[#9AA6B8]">
                    {item.desc}
                  </p>
                </div>
                <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${item.accent}`}>
                  <span>{item.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PortalShell() {
  const {
    page,
    selectedCourseCode,
    courses,
    isAdmin,
    activeBackgroundUrl,
    siteSettings,
    theme,
    liteMode,
    matrixPaused,
    syncError,
  } = useStudy();
  const [terminalOpen, setTerminalOpen] = useState(false);

  const selectedCourse = selectedCourseCode
    ? courses.find(
        (c) =>
          (isAdmin || c.publishState !== 'draft') &&
          c.code.toUpperCase() === selectedCourseCode.toUpperCase()
      ) ?? null
    : null;

  const scrimOpacity = Math.min(
    0.88,
    Math.max(0.48, siteSettings.backgroundOverlayOpacity || 0.72)
  );

  return (
    <div
      id="top"
      className="isolate relative min-h-screen overflow-x-clip text-[var(--ds-text-primary)] antialiased"
    >
      {/* Synced Sliding Architectural Photography + Stark Kinetic HUD + Matrix Rain Across Every Page */}
      <AmbientStageBackdrop
        activeBackgroundUrl={activeBackgroundUrl}
        theme={theme}
        liteMode={liteMode}
        matrixPaused={matrixPaused}
        scrimOpacity={scrimOpacity}
      />

      <Navbar />

      {syncError && (
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 pt-3">
          <p className="rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-2 text-xs font-medium text-amber-900 dark:text-amber-200">
            {syncError}
          </p>
        </div>
      )}

      <main className="relative z-10">
        {page === 'home' && (
          <>
            <FluentSection accent="cyan" padding="py-12 sm:py-16 animateIn">
              <HeroSection />
            </FluentSection>
            <FluentSection accent="emerald" padding="py-12 sm:py-16 animateIn" blur={24} opacity={0.05}>
              <HomeMidsectionShowcase />
            </FluentSection>
          </>
        )}

        {page === 'foundation' &&
          (selectedCourse ? (
            <FluentSection accent="cyan" padding="py-8 sm:py-12 animateIn">
              <CourseDetailPage course={selectedCourse} />
            </FluentSection>
          ) : (
            <>
              <FluentSection accent="cyan" padding="py-10 sm:py-14 animateIn">
                <CoursesSection />
              </FluentSection>
              <FluentSection accent="violet" padding="py-10 sm:py-14 animateIn" blur={22} opacity={0.04}>
                <EvaluatorsSection />
              </FluentSection>
            </>
          ))}

        {page === 'experience' && (
          <FluentSection accent="emerald" padding="py-10 sm:py-14 animateIn">
            <LearningExperiencePage />
          </FluentSection>
        )}

        {page === 'discover' && (
          <FluentSection accent="amber" padding="py-10 sm:py-14 animateIn">
            <DiscoverPage />
          </FluentSection>
        )}

        {page === 'promotion' && (
          <FluentSection accent="amber" padding="py-10 sm:py-14 animateIn">
            <PromotionPage />
          </FluentSection>
        )}

        {page === 'enquiries' && (
          <FluentSection accent="violet" padding="py-10 sm:py-14 animateIn">
            <OnboardingSection />
          </FluentSection>
        )}

        {page === 'portal' && (
          <FluentSection accent="cyan" padding="py-8 sm:py-10 animateIn">
            <StudentPortalPage />
          </FluentSection>
        )}

        {page === 'about' && (
          <FluentSection accent="violet" padding="py-10 sm:py-14 animateIn">
            <AboutFounderPage />
          </FluentSection>
        )}

        {page === 'policies' && (
          <FluentSection accent="emerald" padding="py-10 sm:py-14 animateIn">
            <PoliciesFaqPage />
          </FluentSection>
        )}

        {page === 'admin' && (
          <FluentSection accent="emerald" padding="py-8 sm:py-12 animateIn">
            <AdminStudioPage />
          </FluentSection>
        )}
      </main>

      <div className="relative z-10">
        <Footer onOpenAdminTerminal={() => setTerminalOpen(true)} />
      </div>

      <AdminTerminalModal
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <StudyProvider>
        <PortalShell />
      </StudyProvider>
    </ErrorBoundary>
  );
}
